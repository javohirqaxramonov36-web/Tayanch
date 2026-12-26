// Haqiqiy IPEDS snapshot bilan qidiruv, sahifalash, telefon/qorong'i mavzu va kontrast.
import { chromium } from 'playwright';
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import assert from 'node:assert/strict';

const dist = resolve('dist');
const require = createRequire(import.meta.url);
const axe = await readFile(require.resolve('axe-core/axe.min.js'), 'utf8');
const contrast = await readFile('scripts/kontrast-brauzer.js', 'utf8');
const snapshot = JSON.parse(await readFile('dist/data/ipeds-directory.json','utf8'));
const mime = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.json':'application/json','.svg':'image/svg+xml','.woff2':'font/woff2','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg'};
const server = createServer(async (req,res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    const path = resolve(dist, '.' + pathname + (pathname.endsWith('/') ? 'index.html' : ''));
    if (!path.startsWith(dist+sep) || !(await stat(path)).isFile()) throw Error('not found');
    res.writeHead(200,{'Content-Type':mime[extname(path)]||'application/octet-stream'});
    res.end(await readFile(path));
  } catch { res.writeHead(404); res.end(); }
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const origin = 'http://127.0.0.1:'+server.address().port;
const browser = await chromium.launch();
try {
  for (const theme of ['yorug','qorongi']) for (const width of [390,1280]) {
    const ctx=await browser.newContext({viewport:{width,height:900},colorScheme:theme==='qorongi'?'dark':'light',reducedMotion:'reduce'});
    await ctx.addInitScript(t=>localStorage.setItem('tayanch:mavzu',t),theme);
    await ctx.route('**/*',r=>r.request().url().startsWith(origin)?r.continue():r.abort());
    const page=await ctx.newPage();
    await page.goto(origin+'/uz/top-admission/universitetlar/');
    await page.locator('[data-ipeds-details] summary').click();
    await page.locator('[data-ipeds-filter]').waitFor({state:'visible'});
    assert.equal(await page.locator('[data-ipeds-list] li').count(),20);
    assert.match(await page.locator('[data-ipeds-status]').textContent(),new RegExp(String(snapshot.universitetlar.length)));
    const first=await page.locator('[data-ipeds-list] li strong').first().textContent();
    await page.locator('[data-ipeds-next]').click();
    assert.notEqual(await page.locator('[data-ipeds-list] li strong').first().textContent(),first);
    await page.locator('[data-ipeds-prev]').click();
    assert.equal(await page.locator('[data-ipeds-list] li strong').first().textContent(),first);
    const q=page.locator('[data-ipeds-query]');
    await q.fill(first);
    assert.ok(await page.locator('[data-ipeds-list] li strong').count()>0);
    await q.fill('zzzzzzzzzzzzzzzzzzzzzz');
    assert.match(await page.locator('[data-ipeds-list]').textContent(),/topilmadi/);
    await q.fill('');
    await page.evaluate(()=>document.fonts.ready);
    await page.addScriptTag({content:axe});
    const violations=await page.evaluate(async()=> (await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})).violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)})));
    assert.deepEqual(violations,[]);
    await page.addScriptTag({content:contrast});
    const c=await page.evaluate(()=>window.sahifaKontrasti(document));
    assert.deepEqual(c.xatolar,[]);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    console.log('IPEDS:',theme,width,'qidiruv, sahifalash, axe va kontrast — OK');
    await ctx.close();
  }
} finally { await browser.close(); server.close(); }
