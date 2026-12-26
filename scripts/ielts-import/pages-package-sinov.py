"""pages-package.py: resumable download, cache reuse, bad cache, prune (local fake server, no internet).

Run: python3 scripts/ielts-import/pages-package-sinov.py
"""
import hashlib, http.server, importlib.util, io, json, os, sys, tempfile, threading, zipfile
from pathlib import Path

SCRIPT = Path(__file__).with_name('pages-package.py')
spec = importlib.util.spec_from_file_location('pp', SCRIPT)
pp = importlib.util.module_from_spec(spec)
spec.loader.exec_module(pp)
pp.time.sleep = lambda s: None
pp.ATTEMPTS = 6

buf = io.BytesIO()
with zipfile.ZipFile(buf, 'w') as z:
    z.writestr('katalog.json', '[]')
    z.writestr('tests/01-mock-01.json', json.dumps({
        'image': '/ielts-mock/media/' + 'a' * 24 + '.png',
        'x': 'y' * 300000,
    }))
    z.writestr('media/' + 'a' * 24 + '.png', os.urandom(400000))
    z.writestr('media/' + 'b' * 24 + '.m4a', b'unreferenced')
DATA = buf.getvalue()
SHA = hashlib.sha256(DATA).hexdigest()
state = {'requests': 0, 'drop_first': True, 'ranges': []}


class H(http.server.BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def do_GET(self):
        state['requests'] += 1
        rng = self.headers.get('Range')
        state['ranges'].append(rng)
        start = int(rng.split('=')[1].split('-')[0]) if rng else 0
        body = DATA[start:]
        self.send_response(206 if rng else 200)
        if rng:
            self.send_header('Content-Range', f'bytes {start}-{len(DATA) - 1}/{len(DATA)}')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        if state['drop_first']:
            state['drop_first'] = False
            self.wfile.write(body[: len(body) // 3])
            self.wfile.flush()
            self.connection.shutdown(2)  # dropped connection mid-download
            return
        self.wfile.write(body)


srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H)
threading.Thread(target=srv.serve_forever, daemon=True).start()
pp.BASE_URL = f'http://127.0.0.1:{srv.server_address[1]}'

root = Path(tempfile.mkdtemp())
pin = root / 'pin.json'
pin.write_text(json.dumps({'tag': 'ielts-mock-v9', 'sha256': SHA, 'supplements': []}))
pp.PIN = pin
cache = root / 'kesh'
ok = lambda c, m: print(('PASS ' if c else 'FAIL ') + m) or (c or sys.exit(1))

# 1. No cache, connection dropped once: resumes with Range, output staged.
pp.load(None, root / 'out1')
ok((root / 'out1/katalog.json').exists(), 'no cache: staged after dropped connection')
ok((root / 'out1/media' / ('a' * 24 + '.png')).exists(), 'referenced media stays in the package')
ok(not (root / 'out1/media' / ('b' * 24 + '.m4a')).exists(), 'unreferenced media is excluded')
ok(state['requests'] == 2 and state['ranges'][1] is not None, f'resumed with Range ({state["ranges"]})')

# 2. Cache: first run downloads (with a drop), stale tag files pruned.
(cache).mkdir()
(cache / 'ielts-mock-v1-ielts-mock.zip').write_bytes(b'old')
(cache / 'ielts-mock-v2-ielts-mock.zip.part').write_bytes(b'old')
(cache / 'boshqa.txt').write_text('keep')
state.update(requests=0, drop_first=True, ranges=[])
pp.load(None, root / 'out2', cache=cache)
names = sorted(p.name for p in cache.iterdir())
ok(names == ['.lock', 'boshqa.txt', 'ielts-mock-v9-ielts-mock.zip'], f'cache filled and pruned: {names}')

# 3. Cache hit: server stopped, no request made.
srv.shutdown(); srv.server_close()
state.update(requests=0)
pp.load(None, root / 'out3', cache=cache)
ok(state['requests'] == 0 and (root / 'out3/katalog.json').exists(), 'cache hit without network')

# 4. Corrupt cache: removed and re-downloaded (server back up).
(cache / 'ielts-mock-v9-ielts-mock.zip').write_bytes(b'corrupt')
srv2 = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H)
threading.Thread(target=srv2.serve_forever, daemon=True).start()
pp.BASE_URL = f'http://127.0.0.1:{srv2.server_address[1]}'
state.update(requests=0, drop_first=False, ranges=[])
pp.load(None, root / 'out4', cache=cache)
ok(state['requests'] == 1 and pp.sha256(cache / 'ielts-mock-v9-ielts-mock.zip') == SHA, 'corrupt cache replaced')

# 5. Unreachable server and no cache: clear error after the attempts.
srv2.shutdown(); srv2.server_close()
try:
    pp.load(None, root / 'out5')
    ok(False, 'unreachable should fail')
except OSError as e:
    ok('after 6 attempts' in str(e), f'unreachable: {e}')
print('ALL OK')
