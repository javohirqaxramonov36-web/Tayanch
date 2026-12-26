"""Load the pinned IELTS content for Pages and for the Mac A1 rebuild.

Downloads resume where they stopped (HTTP Range) and are retried, so a slow or
flaky connection does not restart a several-hundred-MB archive from zero.
With --cache (the Mac sync passes one) verified archives are kept between runs
and reused only while their SHA-256 still matches the pin.
"""
import argparse
from contextlib import nullcontext
import fcntl
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import tempfile
import time
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen
from zipfile import BadZipFile, ZipFile

from release import asset_names

ROOT = Path(__file__).resolve().parents[2]
PIN = ROOT / 'scripts/ielts-import/pages-package.json'
ASSET_NAME = 'ielts-mock.zip'
BASE_URL = 'https://github.com/javohirqaxramonov36-web/Tayanch/releases/download'
ALLOWED_PATH = re.compile(r'katalog\.json|tests/0[1-6]-(?:mock|passage)-\d{2}\.json|media/[a-f0-9]{24}\.(?:m4a|png)')
CACHE_FILE = re.compile(rf'ielts-mock-v[0-9]+-{re.escape(ASSET_NAME)}(?:\.part)?')
ATTEMPTS = 6


def sha256(path):
    with path.open('rb') as file:
        return hashlib.file_digest(file, 'sha256').hexdigest()


def download(url, target, *, attempts=ATTEMPTS, pause=5, timeout=60):
    """Download url to target, resuming target + '.part' after a dropped connection."""
    part = target.with_name(target.name + '.part')
    last = None
    for attempt in range(1, attempts + 1):
        have = part.stat().st_size if part.exists() else 0
        request = Request(url, headers={'Range': f'bytes={have}-'} if have else {})
        try:
            with urlopen(request, timeout=timeout) as response:
                # 206: the server continues from `have`; 200: it ignored Range, start again.
                mode = 'ab' if have and response.status == 206 else 'wb'
                if mode == 'ab' and not (response.headers.get('Content-Range') or '').startswith(f'bytes {have}-'):
                    part.unlink()
                    raise OSError('unexpected Content-Range, starting over')
                expected = response.headers.get('Content-Length')
                written = 0
                with part.open(mode) as file:
                    while chunk := response.read(1024 * 1024):
                        file.write(chunk)
                        written += len(chunk)
                # http.client does not raise when the server closes early: compare with Content-Length.
                if expected is not None and written < int(expected):
                    raise OSError(f'connection dropped after {written} of {expected} bytes')
            part.replace(target)
            return
        except HTTPError as error:
            if error.code == 416 and have:
                part.replace(target)  # already complete; the checksum decides
                return
            last = error
        except (URLError, OSError) as error:
            last = error
        if attempt < attempts:
            time.sleep(pause * attempt)
    raise OSError(f'download failed after {attempts} attempts: {last}')


def fetch(tag, sha, temporary, cache):
    """Path of a verified archive: from the cache when it still matches, else downloaded."""
    folder = cache or temporary
    archive = folder / f'{tag}-{ASSET_NAME}'
    if cache and archive.exists():
        if sha256(archive) == sha:
            return archive
        archive.unlink()
    download(f'{BASE_URL}/{tag}/{ASSET_NAME}', archive)
    if sha256(archive) != sha:
        archive.unlink()
        raise ValueError(f'IELTS content checksum mismatch: {tag}')
    return archive


def cache_lock(cache):
    """One loader at a time per cache folder (two runs must not append to the same .part file)."""
    cache.mkdir(parents=True, exist_ok=True)
    handle = (cache / '.lock').open('w')
    fcntl.flock(handle, fcntl.LOCK_EX)
    return handle


def prune_cache(cache, keep):
    """Remove cached archives (and partial downloads) of tags that are no longer pinned."""
    for path in cache.iterdir():
        if CACHE_FILE.fullmatch(path.name) and path.name.removesuffix('.part') not in keep:
            path.unlink()


def unpack(pin, archive, temporary, stage, *, supplement=False, cache=None):
    tag, sha = pin['tag'], pin['sha256']
    if not re.fullmatch(r'ielts-mock-v[0-9]+', tag) or not re.fullmatch(r'[a-f0-9]{64}', sha):
        raise ValueError('Invalid IELTS content pin')
    if archive is None:
        archive = fetch(tag, sha, temporary, cache)
    elif sha256(archive) != sha:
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


def prune_unused_media(stage):
    """Keep only media referenced by the final catalogue and tests."""
    documents = [stage / 'katalog.json', *sorted((stage / 'tests').glob('*.json'))]
    referenced = set()
    for document in documents:
        referenced.update(asset_names(json.loads(document.read_text(encoding='utf-8'))))
    media = stage / 'media'
    available = {file.name: file for file in media.glob('*') if file.is_file()}
    missing = referenced - available.keys()
    if missing:
        raise ValueError(f'Missing IELTS media referenced by the release: {", ".join(sorted(missing))}')
    unused = available.keys() - referenced
    removed_bytes = sum(available[name].stat().st_size for name in unused)
    for name in unused:
        available[name].unlink()
    return len(unused), removed_bytes


def load(archive, out, supplement_archives=(), cache=None):
    if out.exists():
        raise ValueError('A local mock export already exists. Use a clean checkout for Pages.')
    pinned = json.loads(PIN.read_text(encoding='utf-8'))
    supplements = pinned.get('supplements', [])
    if len(supplement_archives) > len(supplements):
        raise ValueError('More local IELTS supplement archives than pins')
    with cache_lock(cache) if cache else nullcontext(), \
            tempfile.TemporaryDirectory(prefix='.ielts-pages-', dir=out.parent) as temporary:
        dest = Path(temporary)
        stage = dest / 'ielts-mock'
        stage.mkdir()
        verified = [unpack(pinned, archive, dest, stage, cache=cache)]
        for index, supplement in enumerate(supplements):
            local = supplement_archives[index] if index < len(supplement_archives) else None
            verified.append(unpack(supplement, local, dest, stage, supplement=True, cache=cache))
        removed_count, removed_bytes = prune_unused_media(stage)
        if out.exists():
            raise ValueError('A local mock export appeared during staging')
        stage.rename(out)
        if cache:
            prune_cache(cache, {f'{p["tag"]}-{ASSET_NAME}' for p in [pinned, *supplements]})
    print(f'IELTS Pages content ({"; ".join(verified)}).')
    print(f'IELTS Pages: excluded {removed_count} unreferenced media files ({removed_bytes} bytes).')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--archive', type=Path, help='Local copy of the pinned archive for staging checks')
    parser.add_argument('--supplement-archive', type=Path, action='append', default=[],
                        help='Local copy of a pinned supplement, in pin order (repeatable)')
    parser.add_argument('--output', type=Path, default=ROOT / 'public/ielts-mock', help='Clean checkout public export directory')
    parser.add_argument('--cache', type=Path, default=os.environ.get('TAYANCH_IELTS_KESH') or None,
                        help='Keep verified archives here between runs (Mac sync); default: no cache')
    args = parser.parse_args()
    if PIN.exists():
        try:
            load(args.archive, args.output, args.supplement_archive, Path(args.cache) if args.cache else None)
        except (BadZipFile, OSError, ValueError, KeyError, TypeError) as error:
            parser.exit(1, f'IELTS Pages content could not be loaded: {error}\n')


if __name__ == '__main__':
    main()
