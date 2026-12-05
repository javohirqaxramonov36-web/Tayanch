"""Load the pinned IELTS content for Pages and for the Mac A1 rebuild."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import shutil
import tempfile
from urllib.request import urlopen
from zipfile import BadZipFile, ZipFile

ROOT = Path(__file__).resolve().parents[2]
PIN = ROOT / 'scripts/ielts-import/pages-package.json'
ASSET_NAME = 'ielts-mock.zip'
BASE_URL = 'https://github.com/javohirqaxramonov36-web/Tayanch/releases/download'
ALLOWED_PATH = re.compile(r'katalog\.json|tests/0[1-6]-(?:mock|passage)-\d{2}\.json|media/[a-f0-9]{24}\.(?:m4a|png)')


def unpack(pin, archive, temporary, stage, *, supplement=False):
    tag, sha = pin['tag'], pin['sha256']
    if not re.fullmatch(r'ielts-mock-v[0-9]+', tag) or not re.fullmatch(r'[a-f0-9]{64}', sha):
        raise ValueError('Invalid IELTS content pin')
    if archive is None:
        archive = temporary / f'{tag}-{ASSET_NAME}'
        with urlopen(f'{BASE_URL}/{tag}/{ASSET_NAME}', timeout=60) as response, archive.open('wb') as file:
            shutil.copyfileobj(response, file)
    with archive.open('rb') as file:
        if hashlib.file_digest(file, 'sha256').hexdigest() != sha:
            raise ValueError(f'IELTS content checksum mismatch: {tag}')
    with ZipFile(archive) as bundle:
        names = bundle.namelist()
        if 'katalog.json' not in names or len(names) != len(set(names)) or any(not ALLOWED_PATH.fullmatch(n) for n in names):
            raise ValueError(f'Unexpected files in IELTS content archive: {tag}')
        catalogue_path = stage / 'katalog.json'
        replaced_paths = set()
        if supplement:
            base = json.loads(catalogue_path.read_text(encoding='utf-8'))
            additions = json.loads(bundle.read('katalog.json'))
            if not isinstance(additions, list) or not additions:
                raise ValueError('Invalid IELTS supplement catalogue')
            if {f'tests/{row["slug"]}.json' for row in additions} != {n for n in names if n.startswith('tests/')}:
                raise ValueError('IELTS supplement catalogue and test files differ')
            base_by_slug = {row['slug']: row for row in base}
            proposed = {row['slug']: row for row in additions}
            if len(base_by_slug) != len(base) or len(proposed) != len(additions):
                raise ValueError('Duplicate IELTS catalogue slug')
            replacements = set(pin.get('replaces', []))
            if replacements != base_by_slug.keys() & proposed.keys():
                raise ValueError('IELTS catalogue replacements do not match the pin')
            replaced_paths = {f'tests/{slug}.json' for slug in replacements}
            base_by_slug.update(proposed)
            combined = list(base_by_slug.values())
            if len({row['id'] for row in combined}) != len(combined):
                raise ValueError('Duplicate IELTS catalogue id')
            catalogue_path.write_text(json.dumps(combined, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
            names.remove('katalog.json')
        for name in names:
            target = stage / name
            target.parent.mkdir(parents=True, exist_ok=True)
            mode = 'wb' if name in replaced_paths else 'xb'
            with bundle.open(name) as source, target.open(mode) as file:
                shutil.copyfileobj(source, file)
    return f'{tag}: {len(names)} files verified'


def load(archive, out, supplement_archives=()):
    if out.exists():
        raise ValueError('A local mock export already exists. Use a clean checkout for Pages.')
    pinned = json.loads(PIN.read_text(encoding='utf-8'))
    supplements = pinned.get('supplements', [])
    if len(supplement_archives) > len(supplements):
        raise ValueError('More local IELTS supplement archives than pins')
    with tempfile.TemporaryDirectory(prefix='.ielts-pages-', dir=out.parent) as temporary:
        dest = Path(temporary)
        stage = dest / 'ielts-mock'
        stage.mkdir()
        verified = [unpack(pinned, archive, dest, stage)]
        for index, supplement in enumerate(supplements):
            local = supplement_archives[index] if index < len(supplement_archives) else None
            verified.append(unpack(supplement, local, dest, stage, supplement=True))
        if out.exists():
            raise ValueError('A local mock export appeared during staging')
        stage.rename(out)
    print(f'IELTS Pages content ({"; ".join(verified)}).')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--archive', type=Path, help='Local copy of the pinned archive for staging checks')
    parser.add_argument('--supplement-archive', type=Path, action='append', default=[],
                        help='Local copy of a pinned supplement, in pin order (repeatable)')
    parser.add_argument('--output', type=Path, default=ROOT / 'public/ielts-mock', help='Clean checkout public export directory')
    args = parser.parse_args()
    if PIN.exists():
        try:
            load(args.archive, args.output, args.supplement_archive)
        except (BadZipFile, OSError, ValueError, KeyError, TypeError) as error:
            parser.exit(1, f'IELTS Pages content could not be loaded: {error}\n')


if __name__ == '__main__':
    main()
