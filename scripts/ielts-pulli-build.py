"""Build alohida ochiq sayt va yopiq IELTS kontentini tayyorlaydi."""
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def build_astro(root, out, env):
    subprocess.run(
        ['node', str(root / 'node_modules/astro/bin/astro.mjs'), 'build', '--outDir', str(out)],
        cwd=root, env=env, check=True,
    )


def main():
    if len(sys.argv) != 2:
        raise SystemExit('python3 scripts/ielts-pulli-build.py <yangi-chiqish-katalogi>')
    target = Path(sys.argv[1]).resolve()
    if target.exists():
        raise SystemExit('Chiqish katalogi avval mavjud bo‘lmasligi kerak.')
    if target.is_relative_to(ROOT):
        raise SystemExit('Paketni repo katalogidan tashqariga chiqaring.')

    if os.getenv('BASE_PATH', '/').strip('/'):
        raise SystemExit('IELTS darvozasi sayt ildizidagi nashrni talab qiladi.')

    env = dict(os.environ, ASTRO_TELEMETRY_DISABLED='1')
    env.pop('TAYANCH_IELTS_XUSUSIY_ASSETLAR', None)
    env['PUBLIC_IELTS_PULLI'] = '1'
    with tempfile.TemporaryDirectory(prefix='tayanch-ielts-build-') as tmp:
        temp = Path(tmp)
        full = temp / 'toliq'
        build_astro(ROOT, full, dict(env, TAYANCH_IELTS_XUSUSIY_ASSETLAR='1'))

        public_source = temp / 'ochiq'
        public_source.mkdir()
        skip = shutil.ignore_patterns('.env', '.env.*', '*.pem', '*.key')

        xususiy = {ROOT / 'src/pages/uz': 'ielts', ROOT / 'public': 'ielts-mock'}

        def skip_ielts(source, names):
            istisno = set(skip(source, names))
            if Path(source) in xususiy:
                istisno.add(xususiy[Path(source)])
            return istisno

        for name in ('data', 'docs', 'scripts', 'src', 'public'):
            shutil.copytree(ROOT / name, public_source / name, ignore=skip_ielts)

        for name in ('astro.config.mjs', 'package.json', 'tsconfig.json'):
            shutil.copyfile(ROOT / name, public_source / name)
        (public_source / 'node_modules').symlink_to((ROOT / 'node_modules').resolve(), target_is_directory=True)
        gate = public_source / 'src/pages/uz/ielts'
        gate.mkdir()
        (gate / 'index.astro').write_text(
            "---\nimport IeltsProDarvoza from '../../../components/ielts/IeltsProDarvoza.astro';"
            "\n---\n<IeltsProDarvoza />\n",
            encoding='utf-8',
        )
        worker = public_source / 'public/uz/ielts/worker.js'
        worker.parent.mkdir(parents=True)
        shutil.copyfile(ROOT / 'src/ielts-pulli/worker.js', worker)

        open_out = target / 'ochiq'
        private_out = target / 'xususiy'
        public_dist = public_source / 'dist'
        build_astro(public_source, public_dist, env)
        # Index only the public build before creating the access-gate copies.
        subprocess.run(
            [sys.executable, str(public_source / 'scripts/pagefind-build.py')],
            cwd=public_source, env=env, check=True,
        )
        target.mkdir()
        shutil.move(public_dist, open_out)
        subprocess.run([
            'node', str(ROOT / 'scripts/ielts-pulli-paket.mjs'),
            str(full), str(open_out), str(private_out),
        ], check=True)


if __name__ == '__main__':
    main()
