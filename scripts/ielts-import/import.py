"""Build a local catalogue from prepared IELTS collections without executing source JavaScript.
Usage: python3 scripts/ielts-import/import.py --source-root /path/to/Tayanch
Requires ffmpeg. Originals remain unchanged. Outputs only local web assets.
"""
import argparse, concurrent.futures, hashlib, json, re, subprocess
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
OUT = REPO / 'public/ielts-mock'
# Source handoff explicitly flags these answer keys as ambiguous/inferred.
REVIEW = {'01-mock-12': ['listening'], '01-mock-13': ['listening'],
          '01-mock-18': ['reading'], '01-mock-19': ['reading'], '01-mock-20': ['reading']}
TYPES = {'gap', 'choice', 'multi', 'match', 'tfng', 'ynng'}
SOURCE_RESULT_LABELS = {
    'Answer Comparison',
    'Your answers are marked below. Correct answers are green, incorrect are red.',
}
# Known diagram images with an identifying watermark. Keep the original files outside the preview.
WITHHELD_MAPS = {'01-mock-14': 'xarita-15-20.png', '01-mock-15': 'xarita-16-20.png'}

def read_data(path):
    text = path.read_text()
    match = re.fullmatch(r'\s*(?:/\*.*?\*/\s*)?window\.IMTIHON\s*=\s*(\{.*\})\s*;?\s*', text, re.S)
    if not match: raise ValueError(f'Not declarative JSON: {path.name}')
    return json.loads(match[1])

def nums(group):
    if group['type'] == 'gap': return [int(n) for line in group['lines'] for n in re.findall(r'\[\[(\d+)\]\]', line)]
    if group['type'] == 'multi': return group['nums']
    return [q['n'] for q in group['items']]

def validate(data):
    result = []
    for sec in ['reading', 'listening', 'writing']:
        if sec not in data: continue
        d = data[sec]
        if sec == 'writing':
            assert len(d['tasks']) == 2
            result.append({'id': sec, 'questions': 2, 'parts': 2, 'minutes': d['minutes'], 'partial': False, 'review': False})
            continue
        parts = d['passages' if sec == 'reading' else 'parts']
        numbers = []
        for part in parts:
            assert part['groups'], 'Empty part'
            for group in part['groups']:
                assert group['type'] in TYPES
                ns = nums(group); assert ns, 'Empty group'; numbers += ns
                for n in ns:
                    key = d['answers'].get(str(n))
                    assert key is not None and key != '' and key != [], f'Missing key: {n}'
        assert len(numbers) == len(set(numbers)), 'Duplicate question number'
        if sec not in data.get('preservedNumbering', []):
            assert sorted(numbers) == list(range(1, len(numbers)+1)), 'Non-contiguous numbers'
        result.append({'id': sec, 'questions': len(numbers), 'parts': len(parts), 'minutes': d['minutes'],
                       'partial': bool(data.get('missing')) if data.get('passagePractice') else len(numbers) < 40 or len(parts) != (3 if sec == 'reading' else 4),
                       'review': sec in data.get('reviewSections', [])})
    return result

def convert(job):
    sources, dest = job
    if dest.exists(): return
    temp = dest.with_name(dest.stem + '.tmp' + dest.suffix)
    ffmpeg = ['ffmpeg', '-nostdin', '-hide_banner', '-loglevel', 'error', '-y']
    command = ffmpeg.copy()
    for source in sources:
        command += ['-i', str(source)]
    command += ['-map_metadata', '-1']
    if len(sources) > 1:
        streams = ''.join(
            f'[{i}:a]aresample=44100,aformat=channel_layouts=mono,asetpts=N/SR/TB[a{i}];'
            for i in range(len(sources))
        )
        streams += ''.join(f'[a{i}]' for i in range(len(sources)))
        streams += f'concat=n={len(sources)}:v=0:a=1,asetpts=N/SR/TB[joined]'
        intermediate = temp.with_suffix('.aac')
        # ADTS carries AAC frames without source timestamps. The MP4 muxer then
        # builds a continuous seek index from those frames.
        command += ['-filter_complex', streams, '-map', '[joined]', '-c:a', 'aac',
                    '-aac_coder', 'fast', '-b:a', '64k', '-bsf:a',
                    'setts=pts=N*1024:dts=N*1024:duration=1024', '-f', 'adts', str(intermediate)]
        try:
            subprocess.run(command, check=True)
            subprocess.run(ffmpeg + ['-i', str(intermediate), '-map_metadata', '-1',
                                     '-c:a', 'copy', '-movflags', '+faststart', str(temp)], check=True)
        finally:
            intermediate.unlink(missing_ok=True)
    else:
        if dest.suffix == '.m4a':
            command += ['-vn', '-ac', '1', '-c:a', 'aac', '-b:a', '64k', '-movflags', '+faststart']
        else:
            command += ['-frames:v', '1', '-threads', '1']
        subprocess.run(command + [str(temp)], check=True)
    temp.replace(dest)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--source-root', required=True)
    parser.add_argument('--prepared', type=Path, help='Prepared JSON for additional collections')
    parser.add_argument('--redact', action='append', default=[], help='Private name to remove from text (repeatable)')
    args = parser.parse_args()
    names = [re.escape(name.strip()) for name in args.redact if name.strip()]
    private = re.compile(r'(?:' + '|'.join(names) + r')(?:[’\']s)?', re.I) if names else None
    root=Path(args.source_root).resolve()
    for sub in ['tests','media']: (OUT/sub).mkdir(parents=True,exist_ok=True)
    jobs={}; entries=[]
    collections = [('01','01.ielts tests',30), ('02','02.ielts tests',45)]
    datasets = []
    for collection, folder, expected in collections:
        source = root / folder
        files = sorted(source.glob('*/imtihon-data.js'))
        assert len(files) == expected
        for path in files:
            number = int(re.search(r'Mock (\d+)', path.parent.name)[1])
            datasets.append((f'{collection}-mock-{number:02}', collection, number, path.parent, read_data(path)))
    if args.prepared:
        for path in sorted(args.prepared.glob('*.json')):
            match = re.fullmatch(r'(0[2-6])-(mock|passage)-(\d{2})', path.stem)
            if not match:
                continue
            collection, kind, raw_number = match.groups()
            if kind == 'mock' and collection == '02':
                continue
            folder = root / f'{collection}.ielts tests'
            source = next(folder.glob(f'*Mock {raw_number}')) if kind == 'mock' else folder
            datasets.append((path.stem, collection, int(raw_number), source, json.loads(path.read_text())))
        missing_audio = root/'05.ielts tests/Listening Mock 06/1-Listening'
        if missing_audio.is_dir() and not any(missing_audio.glob('Audio*')):
            entries.append({'slug':'05-mock-06','collection':'05','number':6,
                            'title':'Collection 5 · Mock 06','sections':[], 'unavailable':'Listening audio unavailable'})
    for slug, collection, number, source, data in datasets:
        kind = 'Reading passage' if data.get('passagePractice') else 'Mock'
        data['title'] = f'Collection {int(collection)} · {kind} {number:02}'
        data['subtitle'] = 'Free interactive practice. Your work is saved in this browser.'
        data['reviewSections'] = REVIEW.get(slug, data.get('reviewSections', []))
        withheld = WITHHELD_MAPS.get(slug)
        if withheld and 'listening' in data:
            listening = data['listening']
            removed = set()
            for part in listening['parts']:
                approved = []
                for group in part['groups']:
                    if Path(group.get('image', '')).name == withheld:
                        removed.update(str(n) for n in nums(group))
                    else:
                        approved.append(group)
                part['groups'] = approved
            if removed:
                listening['parts'] = [part for part in listening['parts'] if part['groups']]
                listening['answers'] = {n: key for n, key in listening['answers'].items() if n not in removed}
                data['preservedNumbering'] = ['listening']
                data.setdefault('missing', []).append('A diagram is unavailable.')
        data['missing'] = ['Some sections or questions are unavailable in this practice set.'] if any(
            any(word in message for word in ('not converted', 'omitted', 'missing', 'not included', 'unavailable'))
            for message in data.get('missing', [])
        ) else []

        def import_media(paths, ext):
            files = tuple((source / path).resolve() for path in paths)
            assert all(path.is_relative_to(source.resolve()) and path.is_file() for path in files), 'Missing or out-of-root media'
            hashed = hashlib.sha256(b'web-v2-split-reset-aac64' if len(files) > 1 else b'web-v1-aac64-mono')
            for path in files:
                if len(files) > 1:
                    hashed.update(path.stat().st_size.to_bytes(8, 'big'))
                hashed.update(path.read_bytes())
            dest = OUT / 'media' / (hashed.hexdigest()[:24]+ext)
            jobs[str(dest)] = (files, dest)
            return '/ielts-mock/media/' + dest.name

        def clean(value, key=''):
            if isinstance(value, dict): return {k: clean(v,k) for k,v in value.items()}
            if isinstance(value, list): return [clean(x,key) for x in value]
            if not isinstance(value, str): return value
            if key in ['audio', 'image']:
                return import_media([value], '.m4a' if key == 'audio' else '.png')
            return private.sub('', value) if private else value

        data = clean(data)
        for passage in data.get('reading', {}).get('passages', []):
            for group in passage['groups']:
                if group['type'] == 'gap':
                    group['lines'] = [line for line in group['lines'] if line.strip() not in SOURCE_RESULT_LABELS]
        if 'listening' in data and 'audioSources' in data['listening']:
            data['listening']['audio'] = import_media(data['listening'].pop('audioSources'), '.m4a')
        sections = validate(data)
        data['partialSections'] = [s['id'] for s in sections if s['partial']]
        (OUT/'tests'/f'{slug}.json').write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':'))+'\n')
        entries.append({'slug':slug,'id':data['id'],'collection':collection,'number':number,'title':data['title'],'sections':sections})
    entries.sort(key=lambda e:e['slug'])
    print(f'Validated {len(entries)} sets; converting {len(jobs)} unique media files.',flush=True)
    with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
        for i,_ in enumerate(pool.map(convert,jobs.values()),1): print(f'Media {i}/{len(jobs)}',flush=True)
    # Drop stale files generated by previous imports, including withheld media.
    test_paths = {f"{entry['slug']}.json" for entry in entries if entry['sections']}
    for media_path in (OUT/'media').iterdir():
        if re.fullmatch(r'[a-f0-9]{24}\.(?:m4a|png)', media_path.name) and str(media_path) not in jobs:
            media_path.unlink()
    for test_path in (OUT/'tests').iterdir():
        if re.fullmatch(r'0[1-6]-(?:mock|passage)-\d{2}\.json', test_path.name) and test_path.name not in test_paths:
            test_path.unlink()
    (OUT/'katalog.json').write_text(json.dumps(entries,ensure_ascii=False,indent=2)+'\n')
    print('Import complete; originals unchanged.', flush=True)

if __name__=='__main__': main()
