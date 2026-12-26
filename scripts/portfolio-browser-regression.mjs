// Standalone opt-in Chromium regression for the actual built portfolio route.
// No workflow integration, production calls, personal data, or external navigation.
import assert from 'node:assert/strict';

const KEY='tayanch:loyiha-portfeli:v1';
const PATH='/uz/loyiha-portfeli/';
const WIDTHS=[320,390,1280];
const CASES=['native-validity','field-errors','valid-save-reload','quota-failure','observed-storage-conflict'];
export const PORTFOLIO_EXPECTED_CHECKS=WIDTHS.length*CASES.length;
const initial={version:1,projects:[{
  id:'synthetic-portfolio-qa',title:'Synthetic study project',area:'SAT',
  goal:'Practice only',notes:'Fictional test note',link:'',
  tasks:[{text:'Plan',done:true},{text:'Review',done:false}]
}]};
const initialRaw=JSON.stringify(initial);
const editedTitle='Synthetic revised project';
const conflictTitle='Synthetic second-tab project';
const timeout=8000;
const SCENARIO_LIMIT=20000, CLOSE_LIMIT=3000;
// At most 15 × (20s scenario including setup + 3s teardown) = 345s.
// A deadline or uncertain teardown aborts the remaining cases, not another context.
function bounded(promise,ms,label){
 let timer;
 return Promise.race([promise,new Promise((_,reject)=>{
   timer=setTimeout(()=>{const e=new Error(label);e.code='QA_DEADLINE';reject(e);},ms);
 })]).finally(()=>clearTimeout(timer));
}
const f=(page,name)=>page.locator('#portfolio-'+name);
const form=page=>page.locator('[data-portfolio] form');
const save=page=>form(page).locator('[type=submit]');
const status=page=>page.locator('[data-portfolio-status]');
const row=page=>page.locator('[data-project-id="synthetic-portfolio-qa"]');
const exactStatus=(page,expected)=>page.waitForFunction(expected=>
  document.querySelector('[data-portfolio-status]')?.textContent===expected,
  expected,{timeout});
const raw=page=>page.evaluate(key=>localStorage.getItem(key),KEY);
const failedStatus='Saqlanmadi. Brauzer yozishni rad etdi yoki boshqa oynada maʼlumot o‘zgardi. Joriy yozuvlar ustiga yozilmadi. Matningizni nusxalab, sahifani qayta oching.';
const conflictStatus='Boshqa oynada portfolio o‘zgardi. Ustiga yozmaslik uchun tahrir to‘xtatildi. Matningizni nusxalab, sahifani qayta oching.';
const localSuccess='Loyiha shu brauzerda saqlandi.';

function loopbackOrigin(value){
 const u=new URL(value);
 assert.equal(u.protocol,'http:','synthetic HTTP loopback only');
 assert(['127.0.0.1','localhost','[::1]'].includes(u.hostname),'non-loopback origin refused');
 assert(u.port&&u.pathname==='/'&&!u.username&&!u.password&&!u.search&&!u.hash,'explicit loopback port required');
 return u.origin;
}
async function ready(page,base){
 page.setDefaultTimeout(timeout);page.setDefaultNavigationTimeout(timeout);
 const response=await page.goto(base+PATH,{waitUntil:'load'});
 assert.equal(response?.status(),200);
 assert.equal(new URL(page.url()).origin,base);
 assert.equal(new URL(page.url()).pathname,PATH);
 await page.locator('[data-portfolio-controls]').waitFor({state:'visible'});
 await row(page).waitFor({state:'visible'});
 assert.equal(await status(page).getAttribute('role'),'status');
 assert.equal(await status(page).getAttribute('aria-live'),'polite');
 assert.equal(await status(page).getAttribute('aria-atomic'),'true');
 assert.equal(await page.locator('a[href="/uz/loyiha-portfeli/balka/"]').count(),1,'beam link required; never follow');
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
}
async function edit(page){
 await row(page).getByRole('button',{name:/tahrirlash/}).click();
 await page.waitForFunction(()=>document.activeElement?.id==='portfolio-title',undefined,{timeout});
 assert.equal(await f(page,'title').inputValue(),initial.projects[0].title);
}
async function checkError(page,name,pattern){
 const field=f(page,name), error=f(page,name+'-error');
 await error.waitFor({state:'visible'});
 assert.match(await error.innerText(),pattern);
 assert.equal(await field.getAttribute('aria-invalid'),'true');
 assert((await field.getAttribute('aria-describedby'))?.split(/\s+/).includes('portfolio-'+name+'-error'));
}
async function cleared(page,name){
 await f(page,name+'-error').waitFor({state:'hidden'});
 assert.equal(await f(page,name).getAttribute('aria-invalid'),null);
}
async function dynamicAxe(page,axeSource,tags){
 if(!axeSource)return; // optional actual a11y integration; not counted independently.
 assert(Array.isArray(tags)&&tags.length>0);
 if(!await page.evaluate(()=>Boolean(window.axe)))await page.addScriptTag({content:axeSource});
 const violations=await page.evaluate(async tags=>(await window.axe.run(document.querySelector('[data-portfolio]'),{runOnly:{type:'tag',values:tags}})).violations.map(x=>({id:x.id,impact:x.impact})),tags);
 assert.deepEqual(violations,[],'portfolio dynamic axe violations');
}
async function contextFor(browser,base,width,quota,publish,isAborted){
 const context=await browser.newContext({viewport:{width,height:920},permissions:[],serviceWorkers:'block'});
 // Publish the handle immediately, before any other await. If context creation
 // completed only after a timeout, close it rather than launching a page.
 if(isAborted()){
   await context.close();
   throw new Error('late context discarded');
 }
 const audit={blockedExternal:0,blockedMutation:0,blockedWebSockets:0,microphoneCalls:0,errors:[]};
 publish(context,audit);
 await context.route('**/*',async route=>{
    const req=route.request();
    const mutation=!['GET','HEAD'].includes(req.method());
    if(mutation)audit.blockedMutation++;
    let u;
    try{u=new URL(req.url())}catch{audit.blockedExternal++;return route.abort();}
    if(u.origin!==base){audit.blockedExternal++;return route.abort();}
    if(mutation)return route.abort();
    return route.continue();
 });
 // Installed Playwright 1.63 supports this hook; no connection to the actual server.
 assert.equal(typeof context.routeWebSocket,'function','WebSocket routing unavailable');
 await context.routeWebSocket('**/*',async ws=>{
   audit.blockedWebSockets++;
   await ws.close({code:1008,reason:'synthetic QA forbids WebSocket'});
 });
 await context.exposeBinding('__tayanchPortfolioQAMic',()=>{audit.microphoneCalls++;});
 await context.addInitScript(({base,key,initialRaw,quota})=>{
   if(location.origin!==base)return;
   const media=navigator.mediaDevices;
   if(typeof media?.getUserMedia==='function')Object.defineProperty(media,'getUserMedia',{
     configurable:true,value:async()=>{await globalThis.__tayanchPortfolioQAMic();throw new DOMException('synthetic QA forbids microphone','NotAllowedError');}
   });
   const proto=Storage.prototype, original=proto.setItem;
   if(localStorage.getItem(key)===null)original.call(localStorage,key,initialRaw);
   if(quota)Object.defineProperty(proto,'setItem',{configurable:true,writable:true,value:function(k,v){
     if(this===localStorage&&String(k)===key)throw new DOMException('synthetic portfolio quota failure','QuotaExceededError');
     return original.call(this,k,v);
   }});
 },{base,key:KEY,initialRaw,quota});
 context.on('page',page=>page.on('pageerror',e=>audit.errors.push(e.name||'Error')));
 if(isAborted())throw new Error('scenario aborted during setup');
 return {context,audit};
}
async function oneVariant(browser,base,width,axeSource,tags){
 const passed=[],failures=[],auditTotals={blockedExternal:0,blockedMutation:0,blockedWebSockets:0,microphoneCalls:0};
 let fatal=false;
 async function scenario(name,fn,quota=false){
   if(fatal)return;
   let c,audit,aborted=false,successful=false;
   try{
     await bounded((async()=>{
       await contextFor(browser,base,width,quota,(context,record)=>{c=context;audit=record;},()=>aborted);
       if(aborted)throw new Error('scenario aborted before page creation');
       const page=await c.newPage();
       if(aborted)throw new Error('scenario aborted during page creation');
       await fn(page,c);
       assert.equal(audit.blockedMutation,0,'unexpected write request');
       assert.equal(audit.blockedWebSockets,0,'unexpected WebSocket attempt');
       assert.equal(audit.microphoneCalls,0,'unexpected microphone attempt');
       assert.deepEqual(audit.errors,[],'unexpected runtime error(s)');
     })(),SCENARIO_LIMIT,'bounded scenario timeout including setup');
     successful=true;
   }catch(e){
     aborted=true;
     if(e?.code==='QA_DEADLINE')fatal=true;
     failures.push({case:name,message:e instanceof Error?e.message:String(e)});
   }finally{
     aborted=true;
     if(c){
       try{await bounded(c.close(),CLOSE_LIMIT,'bounded context close timeout');}
       catch(e){fatal=true;successful=false;failures.push({case:name,message:e instanceof Error?e.message:String(e)});}
     }
     if(audit)for(const key of Object.keys(auditTotals))auditTotals[key]+=audit[key];
   }
   if(successful)passed.push(name);
 }
 await scenario('native-validity',async p=>{
   await ready(p,base);await edit(p);
   await f(p,'title').fill('');await save(p).click();
   assert.equal(await f(p,'title').evaluate(el=>el.validity.valueMissing),true);
   assert.equal(await f(p,'title').evaluate(el=>document.activeElement===el),true);
   assert.equal(await raw(p),initialRaw);
   await f(p,'title').fill(editedTitle);await f(p,'link').fill('not-a-url');await save(p).click();
   assert.equal(await f(p,'link').evaluate(el=>el.validity.typeMismatch),true);
   assert.equal(await f(p,'link').evaluate(el=>document.activeElement===el),true);
   assert.equal(await raw(p),initialRaw);assert.notEqual(await status(p).innerText(),localSuccess);
 });
 await scenario('field-errors',async p=>{
   await ready(p,base);await edit(p);
   const tooMany=Array.from({length:13},(_,i)=>'Synthetic step '+i).join('\n');
   await f(p,'title').fill('   ');await f(p,'tasks').fill(tooMany);
   await f(p,'link').fill('http://example.invalid/evidence');await save(p).click();
   await exactStatus(p,'Belgilangan maydonlardagi xatolarni tuzating.');
   await checkError(p,'title',/nomini/);await checkError(p,'tasks',/12 ta/);await checkError(p,'link',/https:/);
   assert.equal(await f(p,'title').evaluate(el=>document.activeElement===el),true);
   assert.equal(await raw(p),initialRaw);await dynamicAxe(p,axeSource,tags);
   await f(p,'title').fill(editedTitle);await cleared(p,'title');
   await checkError(p,'tasks',/12 ta/);await checkError(p,'link',/https:/);
   assert.equal(await f(p,'tasks').inputValue(),tooMany);
   assert.equal(await f(p,'link').inputValue(),'http://example.invalid/evidence');
   assert.equal(await f(p,'goal').inputValue(),initial.projects[0].goal);
   assert.equal(await f(p,'notes').inputValue(),initial.projects[0].notes);
   await f(p,'tasks').fill('x'.repeat(101));await checkError(p,'tasks',/100 belgi/);
   await f(p,'tasks').fill('Plan\nReview\nTest');await cleared(p,'tasks');
   await f(p,'link').fill('https://example.invalid/evidence');await cleared(p,'link');
   await exactStatus(p,'Xato tuzatildi. Saqlashni qayta bosing.');
   assert.equal(await raw(p),initialRaw);assert.equal(await f(p,'title').inputValue(),editedTitle);
 });
 await scenario('valid-save-reload',async p=>{
   await ready(p,base);await edit(p);
   await f(p,'title').fill(editedTitle);await f(p,'tasks').fill('Plan\nReview\nTest');
   await f(p,'link').fill('https://example.invalid/evidence');await save(p).click();
   await exactStatus(p,localSuccess);
   const value=JSON.parse(await raw(p));
   assert.deepEqual(value,{version:1,projects:[{...initial.projects[0],title:editedTitle,link:'https://example.invalid/evidence',tasks:[...initial.projects[0].tasks,{text:'Test',done:false}]}]});
   await row(p).getByRole('heading',{name:editedTitle}).waitFor();
   await p.reload({waitUntil:'load'});await row(p).getByRole('heading',{name:editedTitle}).waitFor();
   assert.deepEqual(JSON.parse(await raw(p)),value);
   assert.equal(await row(p).locator('input[type=checkbox]').count(),3);
   assert.equal(await row(p).locator('input[type=checkbox]').nth(0).isChecked(),true);
   assert.equal(await row(p).locator('input[type=checkbox]').nth(1).isChecked(),false);
   assert.equal(await row(p).locator('input[type=checkbox]').nth(2).isChecked(),false);
 });
 await scenario('quota-failure',async p=>{
   await ready(p,base);await edit(p);
   await f(p,'title').fill(editedTitle);await save(p).click();
   await exactStatus(p,failedStatus);
   assert.equal(await save(p).isDisabled(),true);assert.equal(await f(p,'title').inputValue(),editedTitle);
   assert.equal(await raw(p),initialRaw);assert.equal(await row(p).getByRole('heading',{name:initial.projects[0].title}).count(),1);
   await dynamicAxe(p,axeSource,tags);
 },true);
 await scenario('observed-storage-conflict',async(p,c)=>{
   await ready(p,base);await edit(p);await f(p,'title').fill(editedTitle);
   const other=await c.newPage();
   await ready(other,base);await edit(other);await f(other,'title').fill(conflictTitle);
   await save(other).click();await exactStatus(other,localSuccess);
   await exactStatus(p,conflictStatus);
   assert.equal(await save(p).isDisabled(),true);
   assert.equal(await f(p,'title').inputValue(),editedTitle);
   const expected={version:1,projects:[{...initial.projects[0],title:conflictTitle}]};
   assert.deepEqual(JSON.parse(await raw(other)),expected);assert.deepEqual(JSON.parse(await raw(p)),expected);
   assert.equal(await row(p).getByRole('heading',{name:initial.projects[0].title}).count(),1);
   await dynamicAxe(p,axeSource,tags);
   await other.close();
 });
 return {width,passed,failures,fatal,...auditTotals};
}

// Matches the isolated search module signature; caller must assert expected === passed
// and zero failures. No implicit import/execution from existing CI.
export async function portfolioBrowserRegression(browser,base,axeSource,tags){
 base=loopbackOrigin(base);
 const reports=[];
 for(const width of WIDTHS){const report=await oneVariant(browser,base,width,axeSource,tags);reports.push(report);if(report.fatal)break;}
 const passed=reports.reduce((n,x)=>n+x.passed.length,0);
 return {expected:PORTFOLIO_EXPECTED_CHECKS,passed,reports};
}
