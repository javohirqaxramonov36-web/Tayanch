// Private standalone hosted Chromium synthetic QA: actual built EYUF controls only.
// No question text read or printed, no answering/scoring, no auth/profile/audio.
import assert from 'node:assert/strict';

const WIDTHS=[390,1280];
export const EYUF_REGRESSION_ROUTES=Object.freeze(['/uz/eyuf/suhbat/','/uz/eyuf/iq/','/uz/eyuf/trenajyor/']);
const ROUTES=EYUF_REGRESSION_ROUTES;
const IQ_KEY='tayanch:eyuf-iq:v1';
const INTERVIEW_KEY='tayanch:eyuf-suhbat-progress:v1';
const TRAINER_KEY='tayanch:eyuf-iq-progress:v1';
const IQ_SEED={versiya:1,kontent:'prep-1-2026-11-20',daqiqa:30,sessiya:null,mukofotlar:[]};
const LIMIT=20000,CLOSE_LIMIT=3000,TIMEOUT=8000;
export const EYUF_EXPECTED_CHECKS=WIDTHS.length*ROUTES.length;
// Max 6 × (20s including setup + 3s close) =138s. Stop on uncertain cleanup/deadline.
function bounded(promise,ms){
 let timer;
 return Promise.race([promise,new Promise((_,reject)=>{
   timer=setTimeout(()=>{const e=new Error('QA deadline');e.code='QA_DEADLINE';reject(e)},ms);
 })]).finally(()=>clearTimeout(timer));
}
function loopbackOrigin(value){
 const u=new URL(value);
 assert.equal(u.protocol,'http:');
 assert(['127.0.0.1','localhost','[::1]'].includes(u.hostname));
 assert(u.port&&u.pathname==='/'&&!u.username&&!u.password&&!u.search&&!u.hash);
 return u.origin;
}
async function prepare(browser,base,width,route,publish,aborted){
 const context=await browser.newContext({viewport:{width,height:920},permissions:[],serviceWorkers:'block'});
 if(aborted()){await context.close();throw Error('late context discarded');}
 const audit={blockedExternal:0,blockedMutation:0,blockedWebSockets:0,blockedMedia:0,errors:0};
 publish(context,audit);
 await context.route('**/*',async r=>{
   const req=r.request(),mutation=!['GET','HEAD'].includes(req.method());
   if(mutation)audit.blockedMutation++;
   let u;try{u=new URL(req.url())}catch{audit.blockedExternal++;return r.abort();}
   if(u.origin!==base){audit.blockedExternal++;return r.abort();}
   if(mutation)return r.abort();
   if(req.resourceType()==='media'){audit.blockedMedia++;return r.abort();}
   return r.continue();
 });
 assert.equal(typeof context.routeWebSocket,'function');
 await context.routeWebSocket('**/*',async ws=>{audit.blockedWebSockets++;await ws.close({code:1008,reason:'synthetic QA forbids WebSocket'});});
 await context.addInitScript(({base,route,iqKey,seed})=>{
   if(location.origin!==base||location.pathname!==route)return;
   const q={microphoneCalls:0,mediaPlayCalls:0,permittedWrites:0,deniedStorage:0};
   Object.defineProperty(globalThis,'__eyufSyntheticQA',{value:q});
   // Deterministic shuffle for controls, not a question-content comparison.
   Math.random=()=>0.3125;
   const media=navigator.mediaDevices;
   if(typeof media?.getUserMedia==='function')Object.defineProperty(media,'getUserMedia',{
     configurable:true,value:async()=>{q.microphoneCalls++;throw new DOMException('QA microphone blocked','NotAllowedError');}
   });
   Object.defineProperty(HTMLMediaElement.prototype,'play',{configurable:true,writable:true,value:function(){
     q.mediaPlayCalls++;return Promise.reject(new DOMException('QA media playback blocked','NotAllowedError'));
   }});
   const proto=Storage.prototype,original=proto.setItem;
   const iq=route==='/uz/eyuf/iq/';
   // Only a blank, exact synthetic IQ key in an otherwise new context.
   if(iq&&localStorage.getItem(iqKey)===null)original.call(localStorage,iqKey,JSON.stringify(seed));
   const deny=()=>{q.deniedStorage++;throw new DOMException('QA storage write blocked','SecurityError');};
   Object.defineProperty(proto,'setItem',{configurable:true,writable:true,value:function(k,v){
     if(!iq||this!==localStorage||String(k)!==iqKey)return deny();
     let data;try{data=JSON.parse(String(v));}catch{return deny();}
     const session=data?.sessiya;
     if(data?.versiya!==1||data.kontent!==seed.kontent||!Array.isArray(data.mukofotlar)||data.mukofotlar.length!==0)return deny();
     if(session!==null&&(!session||session.yakunlangan!==null||session.vaqtTugadi!==false||session.olinganXp!==0||!session.javoblar||Object.keys(session.javoblar).length!==0))return deny();
     q.permittedWrites++;return original.call(this,k,v);
   }});
   Object.defineProperty(proto,'removeItem',{configurable:true,writable:true,value:deny});
   Object.defineProperty(proto,'clear',{configurable:true,writable:true,value:deny});
 },{base,route,iqKey:IQ_KEY,seed:IQ_SEED});
 context.on('page',p=>p.on('pageerror',()=>audit.errors++));
 if(aborted())throw Error('setup aborted');
 return context;
}
async function ready(page,base,route){
 page.setDefaultTimeout(TIMEOUT);page.setDefaultNavigationTimeout(TIMEOUT);
 const response=await page.goto(base+route,{waitUntil:'load'});
 assert.equal(response?.status(),200);assert.equal(new URL(page.url()).origin,base);
 assert.equal(new URL(page.url()).pathname,route);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
 assert.equal(await page.evaluate(()=>Boolean(globalThis.__eyufSyntheticQA)),true);
}
async function dynamicAxe(page,root,axeSource,tags){
 assert(typeof axeSource==='string'&&axeSource.length&&Array.isArray(tags)&&tags.length);
 if(!await page.evaluate(()=>Boolean(globalThis.axe)))await page.addScriptTag({content:axeSource});
 // Return only rule identifiers, never raw question text or axe node snippets.
 const violations=await page.evaluate(async({root,tags})=>(await globalThis.axe.run(document.querySelector(root),{runOnly:{type:'tag',values:tags}})).violations.map(v=>v.id),{root,tags});
 assert.equal(violations.length,0);
}
async function interview(page,axeSource,tags){
 const root=page.locator('#eyuf-suhbat'), card=root.locator('[data-card]'), question=root.locator('[data-question]');
 const queue=async expected=>page.waitForFunction(expected=>document.querySelector('#eyuf-suhbat [data-queue]')?.textContent?.includes(expected),expected,{timeout:TIMEOUT});
 const focus=async()=>assert.equal(await question.evaluate(el=>document.activeElement===el),true);
 await root.locator('[data-random]').focus();await page.keyboard.press('Enter');
 await queue('Tasodifiy savol mashqi.');await card.waitFor({state:'visible'});await focus();
 await root.locator('[data-answer]').fill('Synthetic placeholder only');
 await root.locator('[data-next]').click();await queue('2 /');await focus();
 await root.locator('[data-mock]').click();await queue('jami 8');await focus();
 await dynamicAxe(page,'#eyuf-suhbat',axeSource,tags);
 for(let i=2;i<=8;i++){await root.locator('[data-next]').click();await queue(i+' / 8 savol');await focus();}
 await root.locator('[data-next]').click();await queue('Mashq tugadi.');await card.waitFor({state:'hidden'});
 assert.equal(await page.evaluate(()=>document.activeElement?.id==='rubrika-h'),true);
 // No rubric score or submission. No actual IQ bank loaded by the interview route.
 assert.equal(await page.evaluate(()=>performance.getEntriesByType('resource').some(e=>/questions-iq\./.test(e.name))),false);
 assert.equal(await page.evaluate(key=>localStorage.getItem(key)===null,INTERVIEW_KEY),true);
}
async function iq(page,axeSource,tags){
 const root=page.locator('#eyuf-iq'), time=root.locator('#iq-daqiqa'), button=root.locator('[data-test="1"]');
 const screen=root.locator('[data-test-ekran]');
 await button.waitFor({state:'visible'});await time.fill('0');await button.click();
 await root.locator('#iq-vaqt-xato').waitFor({state:'visible'});
 assert.equal(await time.getAttribute('aria-invalid'),'true');
 assert.equal(await time.evaluate(el=>document.activeElement===el),true);
 assert.equal(await screen.isVisible(),false);
 assert.equal(await page.evaluate(key=>JSON.parse(localStorage.getItem(key)).sessiya===null,IQ_KEY),true);
 assert.equal(await page.evaluate(()=>globalThis.__eyufSyntheticQA.permittedWrites),0);
 await time.fill('30');await button.click();
 await screen.waitFor({state:'visible'});
 assert.equal(await time.getAttribute('aria-invalid'),null);
 assert.equal(await root.locator('[data-nav] button').count(),20);
 assert((await root.locator('[data-variantlar] button').count())>=2);
 assert.equal(await page.evaluate(()=>document.activeElement?.id==='iq-savol-h'),true);
 assert.equal(await root.locator('[data-jami-xp]').textContent(),'0');
 await page.waitForFunction(key=>{
   const s=JSON.parse(localStorage.getItem(key));
   return s?.sessiya!==null&&s?.sessiya?.yakunlangan===null&&s.sessiya.vaqtTugadi===false&&s.sessiya.olinganXp===0&&Object.keys(s.sessiya.javoblar).length===0&&s.mukofotlar.length===0;
 },IQ_KEY,{timeout:TIMEOUT});
 assert((await page.evaluate(()=>globalThis.__eyufSyntheticQA.permittedWrites))>=1);
 // No answer, finish, score, reward or XP action; close the fresh context.
 await dynamicAxe(page,'#eyuf-iq',axeSource,tags);
}
async function trainer(page,axeSource,tags){
 const root=page.locator('#eyuf-trenajyor');
 // Current exact source settings.json confirms book_content_enabled=true.
 // If disabled by a later approved release, report it explicitly, never enable it.
 if(await root.count()===0){
   const unavailable=await page.getByText('Kitob kontenti ushbu qoralama paketda oʻchirilgan.',{exact:false}).isVisible();
   return {unavailable,pass:false};
 }
 await root.locator('[data-begin]').waitFor({state:'visible'});
 await root.locator('[data-mode]').selectOption('practice');
 await root.locator('[data-type]').selectOption('soz-mantiqi');
 await root.locator('[data-begin]').click();
 await root.locator('[data-question]').waitFor({state:'visible'});
 assert((await root.locator('[data-options] button').count())>=2);
 assert.equal(await root.locator('[data-heading]').evaluate(el=>document.activeElement===el),true);
 assert.equal(await root.locator('[data-next]').isVisible(),false);
 // Never choose, advance, finish, record or request reward.
 assert.equal(await page.evaluate(({iq,trainer})=>localStorage.getItem(iq)===null&&localStorage.getItem(trainer)===null,{iq:IQ_KEY,trainer:TRAINER_KEY}),true);
 await dynamicAxe(page,'#eyuf-trenajyor',axeSource,tags);
 return {unavailable:false,pass:true};
}
async function one(browser,base,width,route,axeSource,tags){
 let context,audit,aborted=false,fatal=false,passed=false,failed=null,trainerUnavailable=false,counters=null;
 try{
   await bounded((async()=>{
     await prepare(browser,base,width,route,(c,a)=>{context=c;audit=a},()=>aborted);
     if(aborted)throw Error('setup aborted');
     const p=await context.newPage();if(aborted)throw Error('new page aborted');
     await ready(p,base,route);
     if(route===ROUTES[0])await interview(p,axeSource,tags);
     else if(route===ROUTES[1])await iq(p,axeSource,tags);
     else{const t=await trainer(p,axeSource,tags);trainerUnavailable=t.unavailable;assert(t.pass);}
     counters=await p.evaluate(()=>({...globalThis.__eyufSyntheticQA}));
     assert.equal(counters.microphoneCalls,0);assert.equal(counters.mediaPlayCalls,0);assert.equal(counters.deniedStorage,0);
     if(route!==ROUTES[1])assert.equal(counters.permittedWrites,0);
     assert.equal(audit.blockedMutation,0);assert.equal(audit.blockedWebSockets,0);assert.equal(audit.blockedMedia,0);assert.equal(audit.errors,0);
   })(),LIMIT);
   passed=true;
 }catch(e){
   aborted=true;fatal=e?.code==='QA_DEADLINE';
   // Intentionally only error type, never Playwright call-log text or page contents.
   failed=fatal?'deadline':trainerUnavailable?'trainer-explicitly-unavailable':'synthetic-assertion-or-browser-error';
 }finally{
   aborted=true;
   if(context)try{await bounded(context.close(),CLOSE_LIMIT)}catch{fatal=true;passed=false;failed='uncertain-context-cleanup'}
 }
 return {width,route,passed,fatal,failed,trainerUnavailable,...(audit||{}),...(counters||{})};
}
export async function eyufBrowserRegression(browser,base,axeSource,tags,selectedRoutes=ROUTES){
 base=loopbackOrigin(base);
 assert(Array.isArray(selectedRoutes)&&selectedRoutes.length>0);
 assert.deepEqual(selectedRoutes,ROUTES.filter(route=>selectedRoutes.includes(route)),'Unexpected EYUF route selection');
 const expected=WIDTHS.length*selectedRoutes.length,reports=[];
 for(const width of WIDTHS){
   for(const route of selectedRoutes){
     const result=await one(browser,base,width,route,axeSource,tags);reports.push(result);
     if(result.fatal)return {expected,passed:reports.filter(x=>x.passed).length,reports};
   }
 }
 return {expected,passed:reports.filter(x=>x.passed).length,reports};
}
