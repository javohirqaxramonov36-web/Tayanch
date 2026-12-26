// Regression for keyboard focus when the Admission Tracker re-renders behind its detail dialog.
// npm run build && node scripts/admission-tracker-focus-sinov.mjs
// CHROMIUM_EXECUTABLE=/usr/bin/chromium can select a system Chromium in local environments.
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { chromium } from 'playwright';

const dist = resolve('dist');
const types = { '.html':'text/html; charset=utf-8', '.js':'text/javascript', '.mjs':'text/javascript',
  '.css':'text/css', '.svg':'image/svg+xml', '.woff2':'font/woff2', '.json':'application/json' };
const server = createServer(async (req,res)=>{
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const file = resolve(dist, '.' + (pathname.endsWith('/') ? pathname + 'index.html' : pathname));
    if (!file.startsWith(dist+sep) || !(await stat(file)).isFile()) throw new Error('Not found');
    res.writeHead(200, {'Content-Type':types[extname(file)] ?? 'application/octet-stream'});
    res.end(await readFile(file));
  } catch { res.writeHead(404); res.end(); }
});
await new Promise(done=>server.listen(0,'127.0.0.1',done));
const origin = 'http://127.0.0.1:' + server.address().port;
let browser;
try {
  browser = await chromium.launch(process.env.CHROMIUM_EXECUTABLE ?
    {executablePath:process.env.CHROMIUM_EXECUTABLE} : {});
  const context = await browser.newContext();
  await context.route(url=>!url.href.startsWith(origin), route=>route.abort());
  // Synthetic browser-only records. Block all external network; never read or modify real account data.
  const date = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tashkent',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  const record = {id:'focus-fixture',programId:'',name:'Focus fixture',country:'',deadline:date,manualDate:true,
    source:'',stage:'Researching',priority:'Normal',notes:'',tasks:[]};
  await context.addInitScript(record=>{
    localStorage.setItem('tayanch:admission-tracker:v1',JSON.stringify([record]));
  },record);
  const page = await context.newPage();
  await page.goto(origin+'/uz/top-admission/admission-tracker/');
  await page.locator('[data-toolbar]').waitFor();
  const cases = [
    ['dashboard card','dashboard','[data-app="focus-fixture"] .at-card-title'],
    ['dashboard due alert','dashboard','.at-alert'],
    ['board card','board','[data-app="focus-fixture"] .at-card-title'],
    ['calendar event','calendar','.at-event'],
    ['calendar deadline list','calendar','.at-list button'],
    ['compare row','compare','tbody .at-card-title'],
  ];
  const failures=[];
  for (const [name,view,selector] of cases) {
    await page.locator('[data-view="'+view+'"]').click();
    const opener = page.locator(selector).first();
    await opener.focus();
    await opener.press('Enter');
    await page.locator('[data-dialog][open]').waitFor();
    await page.getByLabel('Notes (optional, no sensitive document contents)').fill('Synthetic test '+name);
    const save = page.getByRole('button',{name:'Save details'});
    await save.focus();
    await save.press('Enter');
    await page.locator('[data-dialog][open]').waitFor({state:'detached'});
    // The close event is queued by the native dialog API. Wait for the browser's event/render cycle.
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
    const result = await opener.evaluate(el=>({focused:document.activeElement === el,actual:document.activeElement?.textContent?.trim().slice(0,80)}));
    console.log(name+': '+JSON.stringify(result));
    if(!result.focused)failures.push(name+' → '+result.actual);
  }
  // No save: close with Escape should still focus the exact opening control.
  await page.locator('[data-view="dashboard"]').click();
  const opener=page.locator('[data-app="focus-fixture"] .at-card-title');
  await opener.focus(); await opener.press('Enter'); await page.locator('[data-dialog][open]').waitFor();
  await page.keyboard.press('Escape'); await page.locator('[data-dialog][open]').waitFor({state:'detached'});
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  assert.equal(await opener.evaluate(el=>document.activeElement===el),true,'Escape restores opener');
  // Removal: original control no longer exists; focus should fall back to Add application.
  await opener.press('Enter'); await page.locator('[data-dialog][open]').waitFor();
  page.once('dialog',d=>d.accept()); await page.getByRole('button',{name:'Remove application',exact:true}).click();
  await page.locator('[data-dialog][open]').waitFor({state:'detached'});
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  assert.equal(await page.locator('[data-action="add"]').evaluate(el=>document.activeElement===el),true,'Removed application falls back to Add');
  assert.deepEqual(failures,[],'Save must return keyboard focus to the same logical opener');
  console.log('Admission Tracker focus regression passed.');
} finally {
  await browser?.close(); await new Promise(resolve=>server.close(resolve));
}
