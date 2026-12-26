// Hosted IELTS planner finalized storage regression: fictional local plans only.
import assert from 'node:assert/strict';
const WIDTHS=[390,1280],TIMEOUT=8000,LIMIT=25000,CLOSE_LIMIT=3000;
export const PLANNER_STORAGE_ROUTE='/uz/ielts/vosita/reja/';
export const PLANNER_STORAGE_EXPECTED_CHECKS=WIDTHS.length;
const KEY='tayanch:ielts-reja';
const OLD={javob:{hafta:'5–8 weeks',soat:'2–3 hours',qiyin:'Listening'},bajarilgan:{3:true}};
const NEW={javob:{hafta:'3–4 weeks',soat:'1–2 hours',qiyin:'Reading'},bajarilgan:{}};
const DAY_FAIL={...NEW,bajarilgan:{1:true}};
const FINAL={...NEW,bajarilgan:{1:true,2:true}};
const SAVE_WARNING='This plan or its latest changes could not be confirmed as saved in this browser. They may disappear after reloading.';
const REMOVE_WARNING='A previous saved plan could not be confirmed as removed. If one exists, it may return after reloading.';
function origin(value){
 const u=new URL(value);
 assert(u.protocol==='http:'&&u.hostname==='127.0.0.1'&&u.port&&u.pathname==='/'&&!u.username&&!u.password&&!u.search&&!u.hash&&value===u.origin&&/^http:\/\/127\.0\.0\.1:[1-9][0-9]{0,4}$/.test(value));
 return u.origin;
}
function bounded(promise,ms){
 let timer;
 return Promise.race([promise,new Promise((_,reject)=>{timer=setTimeout(()=>{const e=Error('Planner status QA deadline');e.code='QA_DEADLINE';reject(e)},ms)})]).finally(()=>clearTimeout(timer));
}
async function status(page,message){
 const el=page.locator('#reja-saqlash-xabari');
 assert.equal(await el.count(),1);assert.equal(await el.getAttribute('role'),'status');assert.equal(await el.getAttribute('aria-live'),'polite');assert.equal(await el.getAttribute('aria-atomic'),'true');
 assert.equal(await el.textContent(),message);
 if(message)assert.equal(await el.isVisible(),true,'visible storage warning');
}
async function store(page,expected,phase,writes,removes,failWrites,failRemoves){
 const q=await page.evaluate(({key,expected})=>{
  const g=globalThis.__plannerStorageQA;
  return {exact:localStorage.getItem(key)===expected,phase:g?.phase,writes:g?.writes,removes:g?.removes,failWrites:g?.failWrites,failRemoves:g?.failRemoves,denied:g?.denied,mic:g?.mic,media:g?.media};
 },{key:KEY,expected:expected===null?null:JSON.stringify(expected)});
 assert(q.exact,'exact fictional saved plan');
 assert.equal(q.phase,phase);assert.equal(q.writes,writes);assert.equal(q.removes,removes);assert.equal(q.failWrites,failWrites);assert.equal(q.failRemoves,failRemoves);
 assert.equal(q.denied+q.mic+q.media,0);return q;
}
async function results(page,fixture){
 const result=page.locator('#ekran-natija');assert.equal(await result.isVisible(),true);
 assert.equal(await page.locator('#p-hafta').innerText(),fixture.javob.hafta);
 assert.equal(await page.locator('#p-soat').innerText(),fixture.javob.soat+' a day');
 assert.equal(await page.locator('#p-qiyin').innerText(),'Hardest: '+fixture.javob.qiyin+' · 12 days');
 const days=page.locator('#haftalar .kun input[type="checkbox"]');
 assert.equal(await days.count(),30);
 assert.deepEqual(await days.evaluateAll(nodes=>nodes.map(n=>n.checked)),Array.from({length:30},(_,i)=>Boolean(fixture.bajarilgan[i+1])));
 assert.equal(await page.locator('#b-halqa').getAttribute('aria-valuenow'),String(Object.values(fixture.bajarilgan).filter(Boolean).length));
}
async function rebuild(page){
 const rebuild=page.locator('#qayta');assert.equal(await rebuild.count(),1);await rebuild.press('Enter');
 const wizard=page.locator('#ekran-savol');assert.equal(await wizard.isVisible(),true);
 assert.equal(await page.locator('#savol-h').evaluate(n=>n===document.activeElement),true);
}
async function create(page){
 for(const name of ['3–4 weeks','1–2 hours','Reading']){
  const option=page.locator('#variantlar').getByRole('radio',{name,exact:true});
  assert.equal(await option.count(),1);await option.click();
  assert.equal(await option.getAttribute('aria-checked'),'true');
  await page.locator('#keyingi').press('Enter');
 }
 assert.equal(await page.locator('#natija-h').evaluate(n=>n===document.activeElement),true);
}
async function visit(page,base,report){
 page.setDefaultTimeout(TIMEOUT);page.setDefaultNavigationTimeout(TIMEOUT);
 const response=await page.goto(base+PLANNER_STORAGE_ROUTE,{waitUntil:'load'});assert.equal(response?.status(),200);assert.equal(page.url(),base+PLANNER_STORAGE_ROUTE);
 await page.locator('#haftalar .kun').first().waitFor({state:'visible'});
 await results(page,OLD);await status(page,'');await store(page,OLD,'first',0,0,0,0);
 await rebuild(page);await status(page,REMOVE_WARNING);await store(page,OLD,'first',0,0,0,1);
 await create(page);await results(page,NEW);await status(page,SAVE_WARNING);
 const failed=await store(page,OLD,'first',0,0,1,1);
 const reload=await page.reload({waitUntil:'load'});assert.equal(reload?.status(),200);assert.equal(page.url(),base+PLANNER_STORAGE_ROUTE);
 await page.locator('#haftalar .kun').first().waitFor({state:'visible'});
 await results(page,OLD);await status(page,'');await store(page,OLD,'second',0,0,0,0);
 await rebuild(page);await status(page,'');await store(page,null,'second',0,1,0,0);
 await create(page);await results(page,NEW);await status(page,'');await store(page,NEW,'second',1,1,0,0);
 const days=page.locator('#haftalar .kun input[type="checkbox"]');
 await days.nth(0).press('Space');await results(page,DAY_FAIL);await status(page,SAVE_WARNING);await store(page,NEW,'second',1,1,1,0);
 await days.nth(1).press('Space');await results(page,FINAL);await status(page,'');const restored=await store(page,FINAL,'second',2,1,1,0);
 const reload2=await page.reload({waitUntil:'load'});assert.equal(reload2?.status(),200);assert.equal(page.url(),base+PLANNER_STORAGE_ROUTE);
 await page.locator('#haftalar .kun').first().waitFor({state:'visible'});
 await results(page,FINAL);await status(page,'');const final=await store(page,FINAL,'restored',0,0,0,0);
 Object.assign(report,{writes:failed.writes+restored.writes,removes:failed.removes+restored.removes,failWrites:failed.failWrites+restored.failWrites,failRemoves:failed.failRemoves+restored.failRemoves,reloadWrites:final.writes+final.removes,denied:failed.denied+restored.denied+final.denied,mic:failed.mic+restored.mic+final.mic,media:failed.media+restored.media+final.media});
}
export async function plannerStorageBrowserRegression(browser,base){
 base=origin(base);const reports=[];
 for(const width of WIDTHS){
  let context,aborted=false;
  const report={width,route:PLANNER_STORAGE_ROUTE,passed:false,fatal:false,failed:null,blockedMutation:0,blockedExternal:0,blockedWebSockets:0,blockedMedia:0,errors:0,writes:null,removes:null,failWrites:null,failRemoves:null,reloadWrites:null,denied:null,mic:null,media:null};
  try{
   await bounded((async()=>{
    const c=await browser.newContext({viewport:{width,height:900},permissions:[],serviceWorkers:'block'});
    if(aborted){await c.close();throw Error('Late context discarded');}context=c;
    await c.route('**/*',async r=>{
     const req=r.request();if(!['GET','HEAD'].includes(req.method())){report.blockedMutation++;return r.abort();}
     if(req.resourceType()==='media'){report.blockedMedia++;return r.abort();}
     if(new URL(req.url()).origin!==base){report.blockedExternal++;return r.abort();}
     return r.continue();
    });
    assert.equal(typeof c.routeWebSocket,'function');
    await c.routeWebSocket('**/*',async ws=>{report.blockedWebSockets++;await ws.close({code:1008,reason:'Planner status QA forbids WebSockets'});});
    await c.addInitScript(({base,route,key,oldPlan,newPlan,dayFail,finalPlan})=>{
     if(location.origin!==base||location.pathname!==route||location.search||location.hash)return;
     const q={phase:null,writes:0,removes:0,failWrites:0,failRemoves:0,denied:0,mic:0,media:0};
     Object.defineProperty(globalThis,'__plannerStorageQA',{value:q});
     const proto=Storage.prototype,set=proto.setItem,remove=proto.removeItem,get=proto.getItem;
     const old=JSON.stringify(oldPlan),next=JSON.stringify(newPlan),day=JSON.stringify(dayFail),final=JSON.stringify(finalPlan);
     const start=get.call(localStorage,key);
     const deny=()=>{q.denied++;throw new DOMException('QA write blocked','SecurityError');};
     if(start===null){set.call(localStorage,key,old);q.phase='first';}
     else if(start===old)q.phase='second';
     else if(start===final)q.phase='restored';
     else deny();
     Object.defineProperty(proto,'setItem',{configurable:true,writable:true,value:function(k,v){
      if(this!==localStorage||String(k)!==key)return deny();
      const current=get.call(this,key),value=String(v);
      if(q.phase==='first'&&current===old&&value===next&&q.failRemoves===1&&q.failWrites===0&&q.writes===0){q.failWrites++;throw new DOMException('QA injected save failure','QuotaExceededError');}
      if(q.phase==='second'){
       if(current===null&&value===next&&q.removes===1&&q.writes===0){const r=set.call(this,k,v);q.writes++;return r;}
       if(current===next&&value===day&&q.writes===1&&q.failWrites===0){q.failWrites++;throw new DOMException('QA injected day save failure','QuotaExceededError');}
       if(current===next&&value===final&&q.writes===1&&q.failWrites===1){const r=set.call(this,k,v);q.writes++;return r;}
      }
      return deny();
     }});
     Object.defineProperty(proto,'removeItem',{configurable:true,writable:true,value:function(k){
      if(this!==localStorage||String(k)!==key||get.call(this,key)!==old||q.writes!==0||q.removes!==0)return deny();
      if(q.phase==='first'&&q.failRemoves===0&&q.failWrites===0){q.failRemoves++;throw new DOMException('QA injected remove denial','SecurityError');}
      if(q.phase==='second'&&q.failRemoves===0&&q.failWrites===0){const r=remove.call(this,k);q.removes++;return r;}
      return deny();
     }});
     Object.defineProperty(proto,'clear',{configurable:true,writable:true,value:deny});
     const media=navigator.mediaDevices;
     if(typeof media?.getUserMedia==='function')Object.defineProperty(media,'getUserMedia',{configurable:true,value:async()=>{q.mic++;throw new DOMException('QA microphone blocked','NotAllowedError');}});
     Object.defineProperty(HTMLMediaElement.prototype,'play',{configurable:true,writable:true,value:function(){q.media++;return Promise.reject(new DOMException('QA playback blocked','NotAllowedError'));}});
    },{base,route:PLANNER_STORAGE_ROUTE,key:KEY,oldPlan:OLD,newPlan:NEW,dayFail:DAY_FAIL,finalPlan:FINAL});
    const p=await c.newPage();p.on('pageerror',()=>report.errors++);
    await visit(p,base,report);
    assert.equal(report.blockedMutation+report.blockedExternal+report.blockedWebSockets+report.blockedMedia+report.errors,0,'unexpected runtime attempts');
   })(),LIMIT);
   report.passed=true;
  }catch(e){report.failed=String(e?.code==='QA_DEADLINE'?'deadline':e?.message??e).slice(0,300);report.fatal=e?.code==='QA_DEADLINE';}
  finally{
   aborted=true;
   if(context)try{await bounded(context.close(),CLOSE_LIMIT);}catch{report.fatal=true;report.passed=false;report.failed='Uncertain context cleanup';}
  }
  reports.push(report);if(report.fatal)return {expected:PLANNER_STORAGE_EXPECTED_CHECKS,passed:reports.filter(r=>r.passed).length,reports};
 }
 return {expected:PLANNER_STORAGE_EXPECTED_CHECKS,passed:reports.filter(r=>r.passed).length,reports};
}
