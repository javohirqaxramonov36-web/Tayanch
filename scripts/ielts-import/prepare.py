"""Prepare additional local collections with the existing Tayanch extractors."""
import argparse
import contextlib
import hashlib
from html import unescape
import json
import os
from pathlib import Path
import re
import sys
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from zipfile import ZipFile
from xml.etree import ElementTree

COLLECTIONS = {'03': 'mixed', '04': 'reading', '05': 'listening', '06': 'reading'}
NUMBER = re.compile(r'^\s*(?:\*\*)?(\d{1,2})(?:\s*[,–-]\s*(\d{1,2}))?(?:\*\*)?(?:[.)]|\s+-\s+)?\s+(.+?)\s*$')
DIAGRAM = re.compile(r'label\s+(?:the|this)\s+(?:map|plan|diagram)|(?:on|in|from) the (?:map|plan|diagram)|look at the (?:map|plan|diagram)', re.I)


def question_numbers(group):
    if group['type'] == 'gap':
        return [int(n) for line in group['lines'] for n in re.findall(r'\[\[(\d+)\]\]', line)]
    if group['type'] == 'multi':
        return group['nums']
    return [item['n'] for item in group['items']]


def keys_from_text(text):
    """Keep answer numbers and Part boundaries supplied by the source."""
    keys = {}
    text = re.sub(r'(?m)^(\s*\[?\d{1,2})[.)]\s*(?=\S)', r'\1 ', text)
    text = re.sub(r'(?m)^(\s*\d{1,2})([A-I])$', r'\1 \2', text)
    text = re.sub(r'(?m)^\[', '', text)
    offset, pending = 0, None
    for line in text.splitlines():
        line = line.strip().replace('**', '')
        part = re.match(r'^(?:Part|Section)\s*([1-4])\b', line, re.I)
        if part:
            offset = (int(part[1]) - 1) * 10
            pending = None
            continue
        match = NUMBER.match(line)
        if match:
            n, end, answer = int(match[1]), match[2], match[3]
            ns = range(n, int(end) + 1) if end else [n]
            nums = [x + offset if x <= 10 and (x + offset) <= 49 else x for x in ns]
            answer = re.sub(r'\s*\(?in either order\)?\s*', '', answer, flags=re.I).strip().lstrip('-– ').strip()
            if not answer:
                pending = nums
                continue
            pending = None
        elif pending and re.fullmatch(r'[A-Za-z](?:\s*[,/]\s*[A-Za-z])+', line):
            nums, answer, pending = pending, line, None
        else:
            continue
        variants = re.split(r'\s*(?:/|\bor\b)\s*', answer, flags=re.I)
        if re.fullmatch(r'[A-Za-z](?:\s*[,/]\s*[A-Za-z])+', answer):
            variants = re.split(r'\s*[,/]\s*', answer)
        for x in nums:
            keys.setdefault(x, [v.strip() for v in variants if v.strip()])
    return keys



def restore_html_groups(groups, source):
    """Recover option text and in-sentence controls lost in the flattened HTML."""
    blanks = {}
    for para in re.findall(r'<p(?:\s[^>]*)?>(.*?)</p>', source, re.S | re.I):
        with_slots = re.sub(
            r'<select\b[^>]*\b(?:name|id)=["\']q(\d+)["\'][^>]*>.*?</select>',
            r'[[\1]]', para, flags=re.I | re.S,
        )
        if with_slots == para:
            continue
        text = ' '.join(unescape(re.sub(r'<[^>]+>', '', with_slots)).split())
        numbers = re.findall(r'\[\[(\d+)\]\]', text)
        if len(numbers) == 1:
            blanks[int(numbers[0])] = text

    changed = False
    for index, group in enumerate(groups):
        if group['type'] != 'match':
            continue
        options = group.get('options', [])
        lines = group.get('instr', '').splitlines()
        missing = {label for label, value in options if label == value}
        found = {}
        instructions = []
        for line in lines:
            label, _, value = line.partition(' ')
            if label in missing and value.strip():
                found[label] = value.strip()
            else:
                instructions.append(line)
        if missing and set(found) == missing:
            options = [[label, found.get(label, value)] for label, value in options]
            group['options'] = options
            group['instr'] = '\n'.join(instructions)
            changed = True
        if not options or any(label == value for label, value in options):
            continue
        numbers = question_numbers(group)
        instruction = group.get('instr', '')
        if re.search(r'complete the summary', instruction, re.I) and all(n in blanks for n in numbers):
            groups[index] = {k: v for k, v in group.items() if k != 'items'}
            groups[index].update(type='gap', lines=[blanks[n] for n in numbers], optionsFirst=True)
            changed = True
        elif re.search(r'choose\s+(?:two|three)\s+letters', instruction, re.I) and all(
            re.fullmatch(r'Reason \d+', item['q']) for item in group['items']
        ):
            prompt = next((line for line in instruction.splitlines() if line.endswith('?')), '')
            if prompt:
                groups[index] = {
                    'type': 'multi', 'title': group['title'], 'nums': numbers, 'q': prompt, 'o': options,
                    'instr': '\n'.join(line for line in instruction.splitlines() if line != prompt),
                }
                changed = True
    return changed


def permitted(group, number, key):
    kind = group['type']
    if kind == 'tfng': return key.upper() in {'TRUE', 'FALSE', 'NOT GIVEN'}
    if kind == 'ynng': return key.upper() in {'YES', 'NO', 'NOT GIVEN'}
    if kind == 'multi': options = group.get('o', [])
    elif kind == 'choice': options = next(i.get('o', []) for i in group['items'] if i['n'] == number)
    else: options = group.get('options', [])
    return not options or any(str(o[0]).strip().casefold() == key.casefold() for o in options)


def validated_groups(groups, answers):
    chosen, keys = [], {}
    for group in groups:
        ns = question_numbers(group)
        if not ns or len(ns) != len(set(ns)) or set(ns) & keys.keys():
            continue
        if DIAGRAM.search(group.get('instr', '') + ' ' + ' '.join(group.get('lines', []))) or group.get('image'):
            continue
        kind = group['type']
        if kind in {'choice', 'match', 'tfng', 'ynng'} and any(len(i.get('q', '').strip()) < 3 for i in group['items']):
            continue
        if kind == 'choice' and any(len(i.get('o', [])) < 2 for i in group['items']):
            continue
        if kind == 'match' and (len(group.get('options', [])) < 2 or (not group.get('hideBox') and any(o[0] == o[1] for o in group['options']))):
            continue
        if kind == 'gap' and any(len(line) > 900 for line in group['lines']):
            continue
        group_keys = {}
        for n in ns:
            variants = answers.get(n) or answers.get(str(n)) or []
            if isinstance(variants, str): variants = [variants]
            norm = []
            for answer in variants:
                value = re.sub(r'\s+', ' ', answer).strip()
                value = re.sub(r'^not\s*given$', 'NOT GIVEN', value, flags=re.I)
                if kind in {'choice', 'multi', 'tfng', 'ynng'} or group.get('options'):
                    opts = group.get('options', []) or group.get('o', [])
                    fallback = value.lower() if re.fullmatch(r'[ivx]+', value, re.I) and len(value) > 1 else value.upper()
                    value = next((o[0] for o in opts if o[0].lower() == value.lower()), fallback)
                if value and permitted(group, n, value): norm.append(value)
            if norm: group_keys[n] = list(dict.fromkeys(norm))
        if len(group_keys) != len(ns): continue
        if kind == 'multi':
            both = list(dict.fromkeys(a for n in ns for a in group_keys[n]))
            if len(both) != len(ns) or len(group.get('o', [])) <= len(ns) or len(group.get('q', '').strip()) < 3:
                continue
            group_keys = {n: both for n in ns}
        keys.update(group_keys)
        chosen.append(group)
    return chosen, keys


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--source-root', type=Path, required=True)
    ap.add_argument('--out', type=Path, required=True)
    ap.add_argument('--ocr', type=Path, help='Folder of OCR results from local scans')
    ap.add_argument('--keys', type=Path, help='Local answer transcriptions, named by set slug')
    ap.add_argument('--only', choices=COLLECTIONS, help='Refresh one collection in an existing output folder')
    ap.add_argument('--extra-passages', action='store_true', help='Include standalone Reading passages from collection 02')
    args = ap.parse_args()
    root, out = args.source_root.resolve(), args.out.resolve()
    out.mkdir(parents=True, exist_ok=True)
    helpers = root / '01.ielts tests/_imtihon/qurish'
    sys.path.insert(0, str(helpers))
    with contextlib.chdir(helpers):
        from avto import convert
        from drag01 import normalizatsiya
        import pdfL01
        import pdfR01
        from qur02 import renumber
    ocr_pages = {}
    if args.ocr:
        for path in args.ocr.glob('*.json'):
            result = json.loads(path.read_text())
            pages = {}
            for i, page in enumerate(result['result'], 1):
                if page['confidence'] >= 72:
                    pages[i] = page['text'].splitlines()
            if pages:
                ocr_pages[result['file']] = pages
    original_pdf_text = pdfL01.pdf_text
    original_reading_pages = pdfR01.sahifalar
    def prefer_pdf_text(path):
        pages = original_pdf_text(path)
        count = sum(len(line) for page in pages.values() for line in page)
        broken = any(re.search(r'\bQues\s+ons?\b', line, re.I) for page in pages.values() for line in page)
        if count < 260 or broken:
            text = {**pages, **ocr_pages.get(path, {})}
        else:
            text = pages
        return {n: [re.sub(r'\b(Ques)\s+on(s?)\b', r'\1tion\2', line, flags=re.I) for line in page] for n, page in text.items()}

    pdfL01.pdf_text = prefer_pdf_text
    pdfR01.sahifalar = lambda path, ocr=False: prefer_pdf_text(path) if path in ocr_pages else original_reading_pages(path, ocr)
    selected_collections = [args.only] if args.only else COLLECTIONS
    catalog = [(c, d) for c in selected_collections for d in sorted((root / f'{c}.ielts tests').glob('*Mock *'))]

    def title_key(name):
        title = re.sub(r'^P[1-3]\s*-\s*', '', name, flags=re.I)
        return re.sub(r'[^a-z0-9]+', '', re.sub(r'^the\s+', '', title, flags=re.I).lower())

    def digest(path):
        with path.open('rb') as stream:
            return hashlib.file_digest(stream, 'sha256').digest()

    identical = {}
    identical_listening = {}
    for collection in ('01', '02'):
        for path in (root / f'{collection}.ielts tests').glob('*/imtihon-data.js'):
            raw = path.read_text().split('=', 1)[1].strip().rstrip(';')
            sections = json.loads(raw)
            reading = sections.get('reading', {})
            listening = sections.get('listening')
            typed_papers = list((path.parent/'1-Listening').glob('Savollar*.pdf'))
            if listening and len(typed_papers) == 1 and not any(group.get('image') for part in listening['parts'] for group in part['groups']):
                audio = (path.parent/listening['audio']).resolve()
                if audio.is_relative_to(path.parent.resolve()) and audio.is_file():
                    identical_listening[(digest(typed_papers[0]), digest(audio))] = listening
            for pdf in (path.parent/'2-Reading').glob('*.pdf'):
                key = title_key(pdf.stem)
                matching = [passage for passage in reading.get('passages', []) if title_key(passage['title']) == key]
                if len(matching) == 1 and not any(group.get('image') for group in matching[0]['groups']) and not matching[0].get('image'):
                    identical[digest(pdf)] = {**matching[0], 'answers': reading['answers'], 'explain': reading.get('explain', {})}

    def answer_file(file):
        if file.suffix == '.docx':
            ns = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
            with ZipFile(file) as doc:
                xml = ElementTree.fromstring(doc.read('word/document.xml'))
            paragraphs = [''.join(t.text or '' for t in p.iter(f'{ns}t')).strip() for p in xml.iter(f'{ns}p')]
            paragraphs = [p for p in paragraphs if p]
            lines = [re.split(r'\s+\([^)]*[\u3400-\u9fff]', paragraph, maxsplit=1)[0] for paragraph in paragraphs]
            keys = keys_from_text('\n'.join(lines))
            if len(lines) in {40, 49} and len(keys) <= 2 and not any(len(line) > 55 for line in lines):
                keys = {i: [line.rstrip(' ?')] for i, line in enumerate(lines, 1)}
            return keys
        layers = []
        if file.suffix == '.pdf':
            layers.append(original_pdf_text(str(file)))
        if str(file) in ocr_pages:
            layers.append(ocr_pages[str(file)])
        keys = {}
        for pages in layers:
            text = '\n'.join('\n'.join(page) for page in pages.values())
            for number, answers in keys_from_text(text).items():
                keys.setdefault(number, answers)
        return keys

    def one(job):
        c, d = job
        slug = f'{c}-mock-{int(d.name.split()[-1]):02}'
        data = {'id': slug, 'missing': [], 'reviewSections': []}
        shortfalls = []
        md = (d/'javoblar.md').read_text()
        if COLLECTIONS[c] in {'reading', 'mixed'}:
            by_title = {}
            for p in sorted((d/'2-Reading').glob('*')):
                if p.suffix not in {'.pdf','.html'}: continue
                key = re.sub(r'\s*\(interaktiv\)$', '', p.stem, flags=re.I)
                files = by_title.setdefault(key,{})
                files[p.suffix] = p
            blocks = re.findall(r'```\s*\n(.*?)```', md.split('## Reading',1)[-1].split('## Writing',1)[0], re.S)
            passages, answers, explain = [], {}, {}
            changed_layout = False
            for i, (title, files) in enumerate(by_title.items()):
                rendered = {}
                if '.html' in files:
                    f = files['.html']
                    source = f.read_text(errors='replace')
                    rendered = convert({'src': str(f), 'dom': source, 'globals': {}})
                    normalizatsiya(rendered)
                    if c in {'03', '06'}:
                        groups = rendered.get('groups', [])
                        changed_layout |= restore_html_groups(groups, source)
                        out_of_order = [i for i, g in enumerate(groups) if question_numbers(g) != sorted(question_numbers(g))]
                        if out_of_order and '.pdf' in files:
                            pdf_groups = pdfR01.pdf_passage(str(files['.pdf']))['groups']
                            for i in out_of_order:
                                old_group = groups[i]
                                numbers = sorted(question_numbers(old_group))
                                candidates = [g for g in pdf_groups if g['type'] == old_group['type'] and question_numbers(g) == numbers]
                                if len(candidates) == 1:
                                    groups[i] = candidates[0]
                                    changed_layout = True
                elif c == '04':
                    rendered = pdfR01.pdf_passage(str(files['.pdf']))
                    declared = keys_from_text(blocks[i]) if i < len(blocks) else {}
                    rendered['answers'] = declared
                elif '.pdf' in files:
                    # The same bytes and the same passage name identify previously validated content.
                    matched = identical.get(digest(files['.pdf']))
                    if matched:
                        rendered = json.loads(json.dumps(matched))
                if not rendered.get('paragraphs') or sum(len(p.get('t','')) for p in rendered['paragraphs']) < 350:
                    shortfalls.append(['reading',i+1,'passage unavailable']); continue
                groups, keys = validated_groups(rendered.get('groups', []), rendered.get('answers', {}))
                if not groups:
                    shortfalls.append(['reading',i+1,'missing questions or answer keys']); continue
                if len(keys) < 8 or len(groups) < len(rendered['groups']):
                    shortfalls.append(['reading',i+1,'some questions unavailable']);
                passage = {'title': re.sub(r'^P[1-3]\s*-\s*','',title), 'paragraphs': rendered['paragraphs'], 'groups':groups}
                mapping = renumber(passage, len(answers))
                passages.append(passage)
                for old, new in mapping.items():
                    answers[str(new)] = keys[old]
                    notes = rendered.get('explain', {})
                    ev = notes.get(old) or notes.get(str(old))
                    if ev: explain[str(new)] = ev
            if passages:
                data['reading'] = {'minutes':20*len(passages), 'passages':passages, 'answers':answers, 'explain':explain}
                if c == '04': data['reviewSections'].append('reading')
                if changed_layout:
                    # Old answer positions belonged to the incomplete set.
                    data['id'] = f'{slug}-v2'
                if c == '06' and len(passages) < 3:
                    shortfalls.append(['reading', 0, 'source collection has fewer than three passages'])
        if COLLECTIONS[c] in {'listening','mixed'}:
            p = d/'1-Listening'
            audios = sorted(p.glob('Audio*'))
            questions = sorted(p.glob('Savollar*.pdf'))
            key_blocks = re.findall(r'```\s*\n(.*?)```', md.split('## Listening',1)[-1].split('## Reading',1)[0], re.S)
            keys = keys_from_text('\n'.join(key_blocks))
            for f in sorted(p.glob('Javoblar*')):
                if f.suffix in {'.pdf', '.jpg', '.png', '.docx'}:
                    keys.update(answer_file(f))
            if args.keys and (args.keys / f'{slug}.txt').is_file():
                keys.update(keys_from_text((args.keys / f'{slug}.txt').read_text()))
            if len(questions) == len(audios) == 1:
                match = identical_listening.get((digest(questions[0]), digest(audios[0])))
                if match:
                    data['listening'] = {k:v for k,v in match.items() if k != 'audio'}
                    data['listening']['audioSources'] = [str(audios[0].relative_to(d))]
                    if shortfalls:
                        data['missing'].append('Some sections or questions are unavailable in this practice set.')
                    return slug, data, shortfalls
            parts, answers = [], {}
            part_index = 0
            if not audios or not questions or not keys:
                shortfalls.append(['listening',0,'missing audio, readable questions or key'])
            else:
                for f in questions:
                    pdf = pdfL01.pdf_parts(str(f))
                    if not pdf.get('parts'):
                        shortfalls.append(['listening',0,'unable to extract section questions'])
                    for part in pdf.get('parts', []):
                        part_index += 1
                        gr = [g for g in part.get('groups', []) if not set(question_numbers(g)) & pdf.get('pages', {}).keys()]
                        local_numbering = c == '05' and int(d.name.split()[-1]) >= 13
                        part_keys = {n:keys.get(n+(part_index-1)*10,[]) for n in range(1,11)} if local_numbering else keys
                        groups, selected = validated_groups(gr, part_keys)
                        if not groups:
                            shortfalls.append(['listening',part_index,'no usable question groups']); continue
                        if len(groups) != len(gr) or len(selected) < 10:
                            shortfalls.append(['listening',part_index,'some questions unavailable'])
                        newpart = {'title': f'Part {part_index}', 'groups':groups}
                        mapping = renumber(newpart, len(answers))
                        parts.append(newpart)
                        for old, new in mapping.items(): answers[str(new)] = selected[old]
                if parts:
                    data['listening'] = {'minutes':30, 'parts':parts, 'answers':answers, 'audioSources':[str(a.relative_to(d)) for a in audios]}
                    data['reviewSections'].append('listening')
        if shortfalls:
            data['missing'].append('Some sections or questions are unavailable in this practice set.')
        return slug, data, shortfalls

    report_path = out / 'report.json'
    reports = json.loads(report_path.read_text()) if args.only and report_path.is_file() else {}
    with ThreadPoolExecutor(5) as pool:
        for slug, data, shortfalls in pool.map(one,catalog):
            reports[slug] = {'shortfalls':shortfalls, 'sections': {s:len(data[s]['answers']) for s in ('reading','listening') if s in data}}
            export = out/f'{slug}.json'
            if reports[slug]['sections']:
                export.write_text(json.dumps(data,ensure_ascii=False))
            else:
                export.unlink(missing_ok=True)
    if args.extra_passages:
        source_dir = root / "02.ielts tests/Qo'shimcha passage'lar"
        index = json.loads((helpers/'xom/index.json').read_text())
        sources = sorted(source_dir.glob('*.html'))
        for number, source_file in enumerate(sources, 1):
            slug = f'02-passage-{number:02}'
            source = source_file.read_text(errors='replace')
            cached_path = index.get(str(source_file))
            if cached_path:
                raw = json.loads((helpers/cached_path).read_text())
            else:
                raw = {'src': str(source_file), 'dom': source, 'globals': {}}
            rendered = convert(raw)
            normalizatsiya(rendered)
            restore_html_groups(rendered.get('groups', []), source)
            all_groups = rendered.get('groups', [])
            groups, answers = validated_groups(all_groups, rendered.get('answers', {}))
            partial = len(groups) != len(all_groups) or bool(rendered.get('xato'))
            if not groups or not rendered.get('paragraphs'):
                reports[slug] = {'shortfalls': [['reading', 1, 'no usable questions and answer key']], 'sections': {}}
                (out/f'{slug}.json').unlink(missing_ok=True)
                continue
            title = re.sub(r'^P[1-3]\s*-\s*', '', source_file.stem)
            title = re.sub(r'\s*\(boshqa versiya\)$', '', title)
            passage = {'title':title, 'paragraphs':rendered['paragraphs'], 'groups':groups}
            mapping = renumber(passage, 0)
            data = {
                'id': slug, 'passagePractice': True,
                'missing': ['Some questions are unavailable in this practice set.'] if partial else [],
                'reviewSections': ['reading'] if partial else [],
                'reading': {
                    'minutes':20, 'passages':[passage],
                    'answers':{str(new):answers[old] for old,new in mapping.items()},
                    'explain':{str(new):rendered['explain'][old] for old,new in mapping.items() if old in rendered.get('explain', {})},
                },
            }
            reports[slug] = {
                'shortfalls': [['reading',1,'some questions unavailable']] if partial else [],
                'sections': {'reading':len(mapping)},
            }
            (out/f'{slug}.json').write_text(json.dumps(data, ensure_ascii=False))
        print('Standalone passages', len(sources), 'from collection 02', flush=True)
    report_path.write_text(json.dumps(reports,ensure_ascii=False,indent=2)+'\n')
    for collection in selected_collections:
        subset = [x for slug,x in reports.items() if slug.startswith(f'{collection}-mock-')]
        print(collection, 'sets', sum(bool(x['sections']) for x in subset), '/', len(subset),
              dict(Counter(s for x in subset for s in x['sections'])), flush=True)

if __name__ == '__main__': main()
