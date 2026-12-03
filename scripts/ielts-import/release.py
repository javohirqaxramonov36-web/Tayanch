"""Stage explicitly selected sections from the local IELTS preview export."""

import argparse
import json
from pathlib import Path
import re
import shutil
import tempfile

SKILLS = ('reading', 'listening', 'writing')
SLUG = re.compile(r'0[1-6]-(?:mock|passage)-\d{2}')
MEDIA = re.compile(r'/ielts-mock/media/([a-f0-9]{24}\.(?:m4a|png))')


def asset_names(value):
    if isinstance(value, list):
        for item in value:
            yield from asset_names(item)
    elif isinstance(value, dict):
        for key, item in value.items():
            if key in {'audio', 'image'}:
                match = MEDIA.fullmatch(item) if isinstance(item, str) else None
                extension = '.m4a' if key == 'audio' else '.png'
                if not match or not match[1].endswith(extension):
                    raise ValueError(f'Unexpected {key} path')
                yield match[1]
            else:
                yield from asset_names(item)


def write_json(file, value):
    file.write_text(json.dumps(value, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')


def stage(source, selected, output, private_names, *, include_provisional=False):
    if not isinstance(selected, dict) or not selected:
        raise ValueError('Select at least one test and section')
    if output.exists() or output.is_relative_to(source) or source.is_relative_to(output):
        raise ValueError('Output must be a new folder separate from the preview export')
    source_catalogue = json.loads((source / 'katalog.json').read_text(encoding='utf-8'))
    index = {entry['slug']: entry for entry in source_catalogue}
    tests, assets, catalogue = {}, set(), []
    def check_names(slug, value):
        searchable = json.dumps(value, ensure_ascii=False).casefold()
        if any(name.casefold() in searchable for name in private_names):
            raise ValueError(f'{slug}: private text is still present')

    for slug, sections in sorted(selected.items()):
        if not SLUG.fullmatch(slug) or slug not in index:
            raise ValueError(f'Unknown test ID: {slug}')
        if (not isinstance(sections, list) or any(section not in SKILLS for section in sections)
                or len(sections) != len(set(sections))):
            raise ValueError(f'{slug}: select one or more distinct section IDs')
        entry = index[slug]
        catalogue_fields = {key: entry[key] for key in ('slug', 'collection', 'number', 'title')}
        catalogue_fields['id'] = entry.get('id', slug)
        if not sections:
            if entry['sections'] or not entry.get('unavailable'):
                raise ValueError(f'{slug}: select at least one available section')
            row = {**catalogue_fields, 'sections': [], 'unavailable': entry['unavailable']}
            check_names(slug, row)
            catalogue.append(row)
            continue

        metadata = {section['id']: section for section in entry['sections']}
        if set(sections) - metadata.keys():
            raise ValueError(f'{slug}: selected section unavailable')
        original = json.loads((source / 'tests' / f'{slug}.json').read_text(encoding='utf-8'))
        provisional = [s for s in sections if metadata[s]['review'] or s in original.get('reviewSections', [])]
        if provisional and not include_provisional:
            raise ValueError(f'{slug}: selected answer key is still under review')
        test = {key: original[key] for key in ('id', 'title', 'subtitle')}
        if original.get('passagePractice'):
            test['passagePractice'] = True
        if original.get('preservedNumbering'):
            test['preservedNumbering'] = [s for s in original['preservedNumbering'] if s in sections]
        test['reviewSections'] = provisional
        test['partialSections'] = [s for s in sections if metadata[s]['partial']]
        test['missing'] = ['Some questions are unavailable in this practice set.'] if test['partialSections'] else []
        test.update({s: original[s] for s in SKILLS if s in sections})
        if (catalogue_fields['id'], entry['title']) != (test['id'], test['title']):
            raise ValueError(f'{slug}: preview data and catalogue differ')
        check_names(slug, test)
        tests[slug] = test
        assets.update(asset_names(test))
        catalogue.append({
            **catalogue_fields,
            'sections': [{**metadata[s], 'review': s in provisional} for s in sections],
        })

    media_dir = (source / 'media').resolve()
    if not media_dir.is_relative_to(source):
        raise ValueError('Media directory points outside the preview export')
    for name in assets:
        path = (media_dir / name).resolve()
        if not path.is_relative_to(media_dir) or not path.is_file():
            raise ValueError(f'Missing or invalid media: {name}')
    with tempfile.TemporaryDirectory(prefix='.ielts-release-', dir=output.parent) as temporary:
        staged = Path(temporary) / 'ielts-mock'
        (staged / 'tests').mkdir(parents=True)
        (staged / 'media').mkdir()
        for slug, test in tests.items():
            write_json(staged / 'tests' / f'{slug}.json', test)
        for name in sorted(assets):
            shutil.copyfile(media_dir / name, staged / 'media' / name)
        write_json(staged / 'katalog.json', catalogue)
        if output.exists():
            raise ValueError('Output folder appeared during staging')
        staged.rename(output)
    return len(tests), sum(len(entry['sections']) for entry in catalogue), len(assets)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source', type=Path, required=True, help='Existing local ielts-mock export')
    parser.add_argument('--selection', type=Path, required=True, help='JSON mapping approved test slugs to section IDs')
    parser.add_argument('--output', type=Path, required=True, help='New staging directory')
    parser.add_argument('--include-provisional', action='store_true', help='Keep provisional answer-key labels in the release')
    parser.add_argument('--private-name', action='append', default=[], help='Reject output containing this name (repeatable)')
    args = parser.parse_args()
    try:
        counts = stage(args.source.resolve(), json.loads(args.selection.read_text(encoding='utf-8')),
                       args.output.resolve(), [name.strip() for name in args.private_name if name.strip()],
                       include_provisional=args.include_provisional)
    except (ValueError, OSError, KeyError, TypeError) as error:
        parser.exit(1, f'Cannot stage IELTS package: {error}\n')
    print(f'Local package: {counts[0]} tests, {counts[1]} sections, {counts[2]} media files.')


if __name__ == '__main__':
    main()
