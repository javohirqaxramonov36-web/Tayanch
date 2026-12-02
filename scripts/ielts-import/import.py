"""Import only the approved 01/02 collections; never execute source JavaScript.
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
        assert sorted(numbers) == list(range(1, len(numbers)+1)), 'Non-contiguous numbers'
        result.append({'id': sec, 'questions': len(numbers), 'parts': len(parts), 'minutes': d['minutes'],
                       'partial': len(numbers) < 40 or len(parts) != (3 if sec == 'reading' else 4),
                       'review': sec in data.get('reviewSections', [])})
    return result

def convert(job):
    src, dest = job
    if dest.exists(): return
    temp = dest.with_name(dest.stem + '.tmp' + dest.suffix)
    command = ['ffmpeg','-nostdin','-hide_banner','-loglevel','error','-y','-i',str(src),'-map_metadata','-1']
    if dest.suffix == '.m4a': command += ['-vn','-ac','1','-c:a','aac','-b:a','64k','-movflags','+faststart']
    else: command += ['-frames:v','1','-threads','1']
    subprocess.run(command+[str(temp)], check=True)
    temp.replace(dest)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--source-root', required=True)
    parser.add_argument('--redact', action='append', default=[], help='Private name to remove from text (repeatable)')
    args = parser.parse_args()
    names = [re.escape(name.strip()) for name in args.redact if name.strip()]
    private = re.compile('|'.join(names), re.I) if names else None
    root=Path(args.source_root).resolve()
    for sub in ['tests','media']: (OUT/sub).mkdir(parents=True,exist_ok=True)
    jobs={}; entries=[]
    for collection, folder, expected in [('01','01.ielts tests',30), ('02','02.ielts tests',45)]:
        source=root/folder
        files=sorted(source.glob('*/imtihon-data.js')); assert len(files)==expected
        for f in files:
            d=read_data(f); original_id=d['id']; number=int(re.search(r'Mock (\d+)', f.parent.name)[1])
            slug=f'{collection}-mock-{number:02}'
            d['title']=f'Collection {int(collection)} · Mock {number:02}'
            d['subtitle']='Free interactive practice. Your work is saved in this browser.'
            d['reviewSections']=REVIEW.get(slug,[])
            d['missing'] = ['Some source sections or questions are unavailable in this practice set.'] if any('not converted' in x or 'omitted' in x or 'missing' in x or 'not included' in x for x in d.get('missing',[])) else []
            def clean(v, key=''):
                if isinstance(v,dict): return {k:clean(x,k) for k,x in v.items()}
                if isinstance(v,list): return [clean(x,key) for x in v]
                if not isinstance(v,str): return v
                if key in ['audio','image']:
                    src=(f.parent/v).resolve()
                    assert src.is_relative_to(source.resolve()) and src.is_file(), 'Missing or out-of-root media'
                    ext='.m4a' if key=='audio' else '.png'
                    # Versioned hash so conversion settings cannot silently reuse old output.
                    digest=hashlib.sha256(b'web-v1-aac64-mono'+src.read_bytes()).hexdigest()[:24]
                    dest=OUT/'media'/(digest+ext); jobs[str(dest)]=(src,dest)
                    return '/ielts-mock/media/'+dest.name
                return private.sub('', v) if private else v
            d=clean(d)
            sections=validate(d)
            d['partialSections']=[s['id'] for s in sections if s['partial']]
            (OUT/'tests'/f'{slug}.json').write_text(json.dumps(d,ensure_ascii=False,separators=(',',':'))+'\n')
            entries.append({'slug':slug,'id':original_id,'collection':collection,'number':number,'title':d['title'],'sections':sections})
    entries.sort(key=lambda e:e['slug'])
    print(f'Validated {len(entries)} sets; converting {len(jobs)} unique media files.',flush=True)
    with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:
        for i,_ in enumerate(pool.map(convert,jobs.values()),1): print(f'Media {i}/{len(jobs)}',flush=True)
    (OUT/'katalog.json').write_text(json.dumps(entries,ensure_ascii=False,indent=2)+'\n')
    print('Import complete; originals unchanged.', flush=True)

if __name__=='__main__': main()
