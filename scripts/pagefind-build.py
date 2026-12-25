"""Build a static index from public sitemap HTML only, with a fail-closed fragment audit."""
from html import escape
from html.parser import HTMLParser
import gzip, json, os, re, shutil, subprocess, tempfile
from pathlib import Path
from urllib.parse import urlsplit, unquote
from xml.etree import ElementTree as ET

PRIVATE_SEGMENTS = {'hisob', 'kabinet', 'account', 'community', 'admission-tracker', 'loyiha-portfeli', 'community-preview', 'dizayn-lab', 'qidiruv'}
MAIN = re.compile(r'(<main\b[^>]*\bid="asosiy"[^>]*)(>)', re.I)
OFFLINE_MAIN = re.compile(r'(<main\b[^>]*\bid="main"[^>]*)(>)', re.I)
ROOT = Path(__file__).resolve().parent.parent

class Meta(HTMLParser):
    def __init__(self):
        super().__init__(); self.excluded = False
    def handle_starttag(self, tag, attrs):
        if tag != 'meta': return
        attrs = dict(attrs)
        if (attrs.get('name', '').lower() in {'robots','googlebot'} and 'noindex' in attrs.get('content', '').lower()) or attrs.get('http-equiv','').lower() == 'refresh':
            self.excluded = True

def stage(dist, dst, site_url, base):
    site = urlsplit(site_url)
    prefix = '/' + base.strip('/') + '/' if base.strip('/') else '/'
    paths = set(); excluded = []; seen=set()
    for item in ET.parse(dist/'sitemap.xml').findall('.//{*}loc'):
        u=urlsplit(item.text)
        if (u.scheme,u.netloc)!=(site.scheme,site.netloc) or u.query or u.fragment or not u.path.startswith(prefix):
            raise ValueError('Unexpected sitemap URL')
        path='/' + unquote(u.path[len(prefix):])
        if not path.endswith('/') or not path.startswith('/uz/') or any(x in {'.','..'} for x in path.split('/')) or '\\' in path or path in seen:
            raise ValueError('Unexpected or duplicate sitemap path')
        seen.add(path)
        if PRIVATE_SEGMENTS.intersection(part.casefold() for part in path.split('/')):
            excluded.append(path); continue
        source=dist / path.strip('/') / 'index.html'
        if not source.is_file() or source.is_symlink() or not source.resolve().is_relative_to(dist.resolve()):
            raise ValueError('Missing or unsafe sitemap page: '+path)
        html=source.read_text(encoding='utf-8')
        meta=Meta(); meta.feed(html)
        if meta.excluded:
            excluded.append(path); continue
        alias=escape(path.rstrip('/').split('/')[-1].replace('-',' '))
        main_pattern = OFFLINE_MAIN if path == '/uz/sat/vosita/offline/' else MAIN
        html,n=main_pattern.subn(lambda m:m.group(1)+' data-pagefind-body'+m.group(2)+f'<span data-pagefind-meta="search_alias" data-pagefind-weight="6">{alias}</span>',html,count=1)
        if n!=1: raise ValueError('Missing public main: '+path)
        target=dst/path.strip('/')/'index.html'
        target.parent.mkdir(parents=True,exist_ok=True); target.write_text(html,encoding='utf-8')
        paths.add(path)
    if not paths: raise ValueError('Empty index')
    return paths, excluded

def audit(bundle, paths):
    found=[]
    for p in (bundle/'fragment').glob('*.pf_fragment'):
        payload=gzip.decompress(p.read_bytes())
        if not payload.startswith(b'pagefind_dcd'): raise ValueError('Unknown fragment format')
        item=json.loads(payload[len(b'pagefind_dcd'):]); found.append(item['url'])
    if len(found)!=len(paths) or set(found)!=paths:
        raise ValueError('Pagefind output does not match the public allowlist')
    return len(found)

def main():
    dist=ROOT/'dist'
    with tempfile.TemporaryDirectory(prefix='tayanch-public-search-') as tmp:
        dst=Path(tmp); paths, excluded=stage(dist,dst,os.getenv('SITE_URL','').strip() or 'https://tayanchedu.uz',os.getenv('BASE_PATH','').strip() or '/')
        cli=ROOT/'node_modules/pagefind/lib/runner/bin.cjs'
        subprocess.run(['node',str(cli),'--site',str(dst),'--force-language','uz','--exclude-selectors','nav,.qavat-yoli-orami,[data-grant-vaqt],[hidden]'],check=True)
        bundle=dst/'pagefind'; count=audit(bundle,paths)
        output=dist/'pagefind'
        if output.exists(): raise ValueError('Refusing to overwrite an existing search bundle; run a fresh Astro build')
        shutil.copytree(bundle,output)
        # Retain the MIT copyright and license with distributed runtime assets.
        shutil.copytree(ROOT / "node_modules/pagefind/LICENSE", output / "LICENSE")
        print(f'Public search: {count} pages, {len(excluded)} sitemap exclusions, {sum(p.stat().st_size for p in output.rglob("*") if p.is_file())} bytes')
if __name__=='__main__': main()
