// Synthetic browser regression for the real built public search UI.
// Runs only inside the existing isolated local-dist CI browser. No real learner data,
// external network, production service or Pagefind index contents are used here.
import assert from 'node:assert/strict';

const SEARCH='/uz/qidiruv/';
const BUNDLE='/pagefind/pagefind.js';
const WIDTHS=[320,390,1280];
const CASES=['partial','zero','filtered','all-failed','retry','stale','search-failure-retry'];
export const PUBLIC_SEARCH_EXPECTED_CHECKS=WIDTHS.length*CASES.length;
const fixture=`
const qa={reads: {}, options: 0, searches: [], oldReady: 0, releaseOld: null};
globalThis.__tayanchPublicSearchQA=qa;
export async function options(value){
  if(value.language!=='uz')throw Error('unexpected fixture language');
  qa.options++;
}
function hit(term,produce){
  return {data(){qa.reads[term]=(qa.reads[term]||0)+1;return produce();}};
}
const doc=(url,title)=>({url,meta:{title}});
const ok=(term,url,title)=>hit(term,async()=>doc(url,title));
const bad=term=>hit(term,async()=>{throw Error('synthetic rejected fragment');});
const thrown=term=>hit(term,()=>{throw Error('synthetic synchronous fragment failure');});
let resolveOld,rejectOld;
export async function search(term){
  qa.searches.push(term);
  if(term==='partial')return {results:[
    ok(term,'/uz/sat/','Synthetic SAT'),bad(term),ok(term,'/uz/hisob/','BLOCKED-SYNTHETIC'),
    thrown(term),hit(term,async()=>null),ok(term,'/uz/ielts/',{invalid:true}),
    hit(term,async()=>({url:123})),ok(term,'https://example.invalid/uz/sat/','BLOCKED-SYNTHETIC'),
    ok(term,'/uz/eyuf/','Synthetic EYUF'),ok(term,'/uz/qidiruv/','BLOCKED-SYNTHETIC'),
    ok(term,'/uz/ai-academy/','UNREAD-SYNTHETIC')
  ]};
  if(term==='zero')return {results:[]};
  if(term==='filtered')return {results:[ok(term,'/uz/%68isob/','BLOCKED-SYNTHETIC')]};
  if(term==='allerror')return {results:[bad(term),thrown(term),hit(term,async()=>({meta:{title:'no url'}}))]};
  if(term==='slowold'){
    qa.oldReady=0;
    return {results:[
      hit(term,()=>new Promise(resolve=>{resolveOld=resolve;qa.oldReady++;})),
      hit(term,()=>new Promise((_resolve,reject)=>{rejectOld=reject;qa.oldReady++;}))
    ]};
  }
  if(term==='searchfail')throw Error('synthetic search level failure');
  return {results:[ok(term,'/uz/ielts/','Synthetic '+term)]};
}
qa.releaseOld=()=>{resolveOld(doc('/uz/sat/','STALE-SYNTHETIC'));rejectOld(Error('stale failure'));};
`;

async function exactStatus(page, expected){
  await page.waitForFunction(({expected})=>document.querySelector('[data-search-status]')?.textContent===expected,
    {expected},{timeout:8000});
}
async function checkRows(page,expected){
  const rows=await page.locator('[data-search-results] li').evaluateAll(items=>
    items.map(li=>({url:li.querySelector('a')?.getAttribute('href'),title:li.querySelector('a')?.textContent})));
  assert.deepEqual(rows,expected);
  const text=await page.locator('[data-search-results]').innerText();
  assert.doesNotMatch(text,/BLOCKED-SYNTHETIC|UNREAD-SYNTHETIC|STALE-SYNTHETIC/);
}
async function dynamicAxe(page,axeSource,tags){
  if(!await page.evaluate(()=>Boolean(window.axe)))await page.addScriptTag({content:axeSource});
  const violations=await page.evaluate(async tags=>{
    const report=await window.axe.run(document,{runOnly:{type:'tag',values:tags},resultTypes:['violations']});
    return report.violations.map(v=>v.id);
  },tags);
  assert.deepEqual(violations,[],'dynamic search accessibility violations');
}
async function oneVariant(browser,base,width,axeSource,tags){
  let context;
  const origin=new URL(base).origin;
  const passed=[];
  let requests=0,stage='setup';
  try {
    context=await browser.newContext({viewport:{width,height:900},colorScheme:'light',reducedMotion:'reduce',serviceWorkers:'block'});
    await context.addInitScript(()=>{try{localStorage.setItem('tayanch:mavzu','yorug');}catch{}});
    // Strict local origin; reject external requests, unexpected Pagefind assets,
    // and any attempt to bypass the sole synthetic JS module.
    await context.route('**/*',async route=>{
      const req=route.request(),url=new URL(req.url());
      if(url.origin!==origin){await route.abort();return;}
      if(url.pathname===BUNDLE&&req.method()==='GET'&&!url.search){
        requests++;
        await route.fulfill({status:200,contentType:'text/javascript',body:fixture});return;
      }
      if(url.pathname.startsWith('/pagefind/')){await route.abort();return;}
      await route.continue();
    });
    const page=await context.newPage();
    page.setDefaultTimeout(8000);
    const loaded=await page.goto(base+SEARCH,{waitUntil:'load'});
    assert.equal(loaded?.status(),200);
    assert.equal(new URL(page.url()).pathname,SEARCH);
    await page.evaluate(()=>document.fonts.ready);
    const form=page.locator('[data-search-form]');
    const input=page.getByRole('searchbox',{name:'Mavzu, universitet yoki grant'});
    const status=page.locator('[data-search-status]');
    const list=page.getByRole('list',{name:'Qidiruv natijalari'});
    await input.waitFor({state:'visible'});await status.waitFor({state:'visible'});
    assert.equal(new URL(await form.getAttribute('data-bundle'),base).href,base+BUNDLE);
    assert.equal(await status.getAttribute('role'),'status');
    assert.equal(await status.getAttribute('aria-live'),'polite');
    assert.equal(await status.getAttribute('aria-atomic'),'true');
    assert.equal(await list.count(),1);
    const search=async(term,expected)=>{
      await input.fill(term);await input.press('Enter');await exactStatus(page,expected);
    };
    stage='partial';
    const [bundleResponse]=await Promise.all([
      page.waitForResponse(r=>r.url()===base+BUNDLE&&r.request().method()==='GET',{timeout:8000}),
      search('partial','3 ta ochiq sahifa ko‘rsatildi. Ayrim natijalar yuklanmadi. Qayta urinib ko‘ring.'),
    ]);
    assert.equal(bundleResponse.status(),200);assert.equal(requests,1);
    await checkRows(page,[{url:'/uz/sat/',title:'Synthetic SAT'},{url:'/uz/ielts/',title:'/uz/ielts/'},{url:'/uz/eyuf/',title:'Synthetic EYUF'}]);
    assert.equal(await page.evaluate(()=>globalThis.__tayanchPublicSearchQA.reads.partial),10);
    assert.equal(await input.evaluate(el=>document.activeElement===el),true);
    assert.match(await status.ariaSnapshot(),/Ayrim natijalar yuklanmadi/);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
    await dynamicAxe(page,axeSource,tags);passed.push(stage);

    stage='zero';
    await search('zero','Mos sahifa topilmadi.');await checkRows(page,[]);passed.push(stage);
    stage='filtered';
    await search('filtered','Tekshirilgan natijalar orasida ochiq sahifa topilmadi.');await checkRows(page,[]);passed.push(stage);
    stage='all-failed';
    await search('allerror','Ochiq natijalarni to‘liq yuklab bo‘lmadi. Qayta urinib ko‘ring.');
    await checkRows(page,[]);assert.match(await status.ariaSnapshot(),/to‘liq yuklab bo‘lmadi/);
    await dynamicAxe(page,axeSource,tags);passed.push(stage);
    stage='retry';
    await search('retry','1 ta ochiq sahifa ko‘rsatildi.');
    await checkRows(page,[{url:'/uz/ielts/',title:'Synthetic retry'}]);passed.push(stage);

    stage='stale';
    await input.fill('slowold');await input.press('Enter');
    await page.waitForFunction(()=>globalThis.__tayanchPublicSearchQA.oldReady===2,undefined,{timeout:8000});
    await search('fresh','1 ta ochiq sahifa ko‘rsatildi.');
    await checkRows(page,[{url:'/uz/ielts/',title:'Synthetic fresh'}]);
    const before=await page.evaluate(()=>globalThis.__tayanchPublicSearchQA.options);
    // Both deferred fragment promises now settle. The next frame occurs after
    // the promise continuations, rather than relying on an arbitrary sleep.
    await page.evaluate(async()=>{
      globalThis.__tayanchPublicSearchQA.releaseOld();
      await new Promise(requestAnimationFrame);
    });
    await exactStatus(page,'1 ta ochiq sahifa ko‘rsatildi.');
    await checkRows(page,[{url:'/uz/ielts/',title:'Synthetic fresh'}]);
    await search('afterold','1 ta ochiq sahifa ko‘rsatildi.');
    assert.equal(await page.evaluate(()=>globalThis.__tayanchPublicSearchQA.options),before);
    await checkRows(page,[{url:'/uz/ielts/',title:'Synthetic afterold'}]);passed.push(stage);

    stage='search-failure-retry';
    await search('searchfail','Qidiruv hozir ishlamadi. Quyidagi bo‘limlardan foydalaning yoki qayta urinib ko‘ring.');
    await checkRows(page,[]);
    await search('finalretry','1 ta ochiq sahifa ko‘rsatildi.');
    await checkRows(page,[{url:'/uz/ielts/',title:'Synthetic finalretry'}]);passed.push(stage);
    assert.equal(passed.length,CASES.length);
    return {width,passed};
  } catch(error) {
    return {width,passed,failed:stage,message:error instanceof Error?error.message:String(error)};
  } finally {
    await context?.close();
  }
}

export async function publicSearchBrowserRegression(browser,base,axeSource,tags){
  const reports=[];
  for(const width of WIDTHS)reports.push(await oneVariant(browser,base,width,axeSource,tags));
  return {expected:PUBLIC_SEARCH_EXPECTED_CHECKS,passed:reports.reduce((n,r)=>n+r.passed.length,0),reports};
}
