// Hosted local-build regression for metadata-only official SAT tracker counts.
// No official question content, answers, real learner data, or account import.
import assert from 'node:assert/strict';
const WIDTHS=[390,1280],TIMEOUT=8000,LIMIT=20000,CLOSE_LIMIT=3000;
export const OFFICIAL_TEST_ROUTE='/uz/sat/vosita/rasmiy-testlar/';
export const OFFICIAL_TEST_EXPECTED_CHECKS=WIDTHS.length;
const KEY='tayanch:sat-rasmiy-testlar';
const SEED={
  "versiya": 1,
  "testlar": [
    {
      "id": "qa-test-0",
      "t": 1735689600000,
      "turi": "practice",
      "nomi": "QA metadata zero",
      "sana": "2025-01-01",
      "rw": 500,
      "math": 500,
      "daqiqa": null,
      "izoh": ""
    },
    {
      "id": "qa-test-1",
      "t": 1735689600001,
      "turi": "practice",
      "nomi": "QA metadata one",
      "sana": "2025-01-02",
      "rw": 510,
      "math": 510,
      "daqiqa": null,
      "izoh": ""
    },
    {
      "id": "qa-test-2",
      "t": 1735689600002,
      "turi": "practice",
      "nomi": "QA metadata two",
      "sana": "2025-01-03",
      "rw": 520,
      "math": 520,
      "daqiqa": null,
      "izoh": ""
    }
  ],
  "xatolar": [
    {
      "id": "qa-mistake-one",
      "t": 1735689600100,
      "testId": "qa-test-1",
      "bolim": "rw",
      "modul": 1,
      "savol": 1,
      "domen": "",
      "konikma": "",
      "sabab": "other",
      "izoh": "",
      "hal": false
    },
    {
      "id": "qa-mistake-resolved",
      "t": 1735689600101,
      "testId": "qa-test-2",
      "bolim": "math",
      "modul": 1,
      "savol": 2,
      "domen": "",
      "konikma": "",
      "sabab": "other",
      "izoh": "",
      "hal": true
    },
    {
      "id": "qa-mistake-open",
      "t": 1735689600102,
      "testId": "qa-test-2",
      "bolim": "math",
      "modul": 2,
      "savol": 3,
      "domen": "",
      "konikma": "",
      "sabab": "other",
      "izoh": "",
      "hal": false
    }
  ]
};
const AFTER_MISTAKE={...SEED,xatolar:SEED.xatolar.filter(x=>x.id!=='qa-mistake-resolved')};
const FINAL={...AFTER_MISTAKE,testlar:AFTER_MISTAKE.testlar.filter(t=>t.id!=='qa-test-2'),xatolar:AFTER_MISTAKE.xatolar.filter(x=>x.testId!=='qa-test-2')};
function origin(value){
 const u=new URL(value);
 assert(u.protocol==='http:'&&u.hostname==='127.0.0.1'&&u.port&&u.pathname==='/'&&!u.username&&!u.password&&!u.search&&!u.hash&&value===u.origin&&/^http:\/\/127\.0\.0\.1:[1-9][0-9]{0,4}$/.test(value));
 return u.origin;
}
function bounded(promise,ms){
 let timer;
 return Promise.race([promise,new Promise((_,reject)=>{timer=setTimeout(()=>{const e=Error('Official tracker QA deadline');e.code='QA_DEADLINE';reject(e)},ms)})]).finally(()=>clearTimeout(timer));
}
function testRow(page,id){
 const test=SEED.testlar.find(t=>t.id===id);
 assert(test);
 return page.locator('#testlar > li.qator').filter({has:page.getByText(test.nomi,{exact:true})});
}
async function counts(page,fixture){
 assert.equal(await page.locator('#testlar > li.qator').count(),fixture.testlar.length,'synthetic test row count');
 assert.equal(await page.locator('#xatolar > li.qator').count(),fixture.xatolar.length,'synthetic mistake row count');
 for(const t of fixture.testlar){
  const row=testRow(page,t.id);assert.equal(await row.count(),1,'test row identity');
  const n=fixture.xatolar.filter(x=>x.testId===t.id).length;
  const summary=await row.locator('.q-ich > p.kichik.ikkinchi').innerText();
  assert(summary.endsWith(n+' '+(n===1?'mistake':'mistakes')+' logged'),'exact per-test count wording');
 }
 for(const x of fixture.xatolar){
  assert.equal(await page.locator('#xatolar [data-xochir="'+x.id+'"]').count(),1,'mistake row identity');
  assert.equal(await page.locator('#xatolar [data-hal="'+x.id+'"]').getAttribute('aria-pressed'),String(x.hal),'resolved state');
 }
 const unresolved=fixture.xatolar.filter(x=>!x.hal).length;
 for(const [filter,n] of [['hammasi',fixture.xatolar.length],['ochiq',unresolved],['hal',fixture.xatolar.length-unresolved]])
  assert.equal(await page.locator('#x-filtr button[data-f="'+filter+'"] > span').innerText(),String(n),'resolved/unresolved counts');
}
async function readFixture(page,fixture,writes,seeded){
 const result=await page.evaluate(({key,expected})=>{
  const q=globalThis.__officialTrackerQA;
  return {exact:localStorage.getItem(key)===expected,guard:!!q,seeded:q?.seeded,permittedWrites:q?.permittedWrites,deniedWrites:q?.deniedWrites,microphoneCalls:q?.microphoneCalls,mediaPlayCalls:q?.mediaPlayCalls};
 },{key:KEY,expected:JSON.stringify(fixture)});
 assert(result.guard&&result.exact,'only the exact synthetic store is allowed');
 assert.equal(result.seeded,seeded);assert.equal(result.permittedWrites,writes);assert.equal(result.deniedWrites,0);
 assert.equal(result.microphoneCalls+result.mediaPlayCalls,0);
 return result;
}
async function confirmText(box,expected){
 assert.equal(await box.count(),1,'one inline confirmation');
 assert.equal(await box.evaluate(el=>el.firstChild?.textContent.trim()),expected,'exact confirmation wording');
}
async function ready(page,base){
 page.setDefaultTimeout(TIMEOUT);page.setDefaultNavigationTimeout(TIMEOUT);
 await page.waitForFunction(()=>document.querySelector('#testlar [data-ochir="qa-test-0"]'),null,{timeout:TIMEOUT});
 assert.equal(page.url(),base+OFFICIAL_TEST_ROUTE);
}
async function visit(page,base,report){
 page.setDefaultTimeout(TIMEOUT);page.setDefaultNavigationTimeout(TIMEOUT);
 const response=await page.goto(base+OFFICIAL_TEST_ROUTE,{waitUntil:'load'});
 assert.equal(response?.status(),200);await ready(page,base);
 await readFixture(page,SEED,0,true);await counts(page,SEED);
 for(const [testId,message] of [['qa-test-0','Delete this test?'],['qa-test-1','Delete this test and its 1 mistake?'],['qa-test-2','Delete this test and its 2 mistakes?']]){
  const row=testRow(page,testId),trigger=row.locator('[data-ochir="'+testId+'"]');
  await trigger.click();
  const box=row.locator('.tasdiq');await confirmText(box,message);
  const cancel=box.locator('[data-bekor]');assert(await cancel.evaluate(el=>el===document.activeElement),'cancel focused');
  await cancel.click();
  assert(await trigger.evaluate(el=>el===document.activeElement),'cancel restores trigger focus');
  assert.equal(await page.locator('#testlar .tasdiq').count(),0);
  await readFixture(page,SEED,0,true);await counts(page,SEED);
 }
 await page.locator('#xatolar [data-xochir="qa-mistake-resolved"]').click();
 const mistake=page.locator('#xatolar .tasdiq');await confirmText(mistake,'Delete this mistake?');
 await mistake.getByRole('button',{name:'Yes, delete',exact:true}).click();
 await readFixture(page,AFTER_MISTAKE,1,true);await counts(page,AFTER_MISTAKE);
 assert.equal(await page.locator('#xatolar [data-xochir="qa-mistake-resolved"]').count(),0);
 const row=testRow(page,'qa-test-2');await row.locator('[data-ochir="qa-test-2"]').click();
 const test=row.locator('.tasdiq');await confirmText(test,'Delete this test and its 1 mistake?');
 await test.getByRole('button',{name:'Yes, delete',exact:true}).click();
 const final=await readFixture(page,FINAL,2,true);await counts(page,FINAL);
 assert.equal(await testRow(page,'qa-test-2').count(),0);
 assert.equal(await page.locator('#xatolar [data-xochir="qa-mistake-open"]').count(),0);
 report.permittedWrites=final.permittedWrites;
 report.deniedWrites=final.deniedWrites;
 const reload=await page.reload({waitUntil:'load'});
 assert.equal(reload?.status(),200);await ready(page,base);
 const restored=await readFixture(page,FINAL,0,false);await counts(page,FINAL);
 report.reloadWrites=restored.permittedWrites;
 report.deniedWrites+=restored.deniedWrites;
 report.microphoneCalls=final.microphoneCalls+restored.microphoneCalls;
 report.mediaPlayCalls=final.mediaPlayCalls+restored.mediaPlayCalls;
}
export async function officialTestBrowserRegression(browser,base){
 base=origin(base);const reports=[];
 for(const width of WIDTHS){
  let context,aborted=false;
  const report={width,route:OFFICIAL_TEST_ROUTE,passed:false,fatal:false,failed:null,blockedMutation:0,blockedWebSockets:0,blockedMedia:0,errors:0,permittedWrites:null,reloadWrites:null,deniedWrites:null,microphoneCalls:null,mediaPlayCalls:null};
  try{
   await bounded((async()=>{
    const c=await browser.newContext({viewport:{width,height:900},permissions:[],serviceWorkers:'block'});
    if(aborted){await c.close();throw Error('Late context discarded');}context=c;
    await c.route('**/*',async r=>{
     const req=r.request();if(!['GET','HEAD'].includes(req.method())){report.blockedMutation++;return r.abort();}
     if(req.resourceType()==='media'){report.blockedMedia++;return r.abort();}
     if(new URL(req.url()).origin!==base)return r.abort();
     return r.continue();
    });
    assert.equal(typeof c.routeWebSocket,'function');
    await c.routeWebSocket('**/*',async ws=>{report.blockedWebSockets++;await ws.close({code:1008,reason:'Official tracker QA forbids WebSockets'});});
    await c.addInitScript(({base,route,key,states})=>{
     if(location.origin!==base||location.pathname!==route)return;
     const q={seeded:false,permittedWrites:0,deniedWrites:0,microphoneCalls:0,mediaPlayCalls:0};
     Object.defineProperty(globalThis,'__officialTrackerQA',{value:q});
     const proto=Storage.prototype,set=proto.setItem,remove=proto.removeItem,get=proto.getItem;
     const allowed=states.map(s=>JSON.stringify(s));
     const initial=get.call(localStorage,key);
     const deny=()=>{q.deniedWrites++;throw new DOMException('QA fixture write blocked','SecurityError');};
     if(initial===null){set.call(localStorage,key,allowed[0]);q.seeded=true;}
     else if(!allowed.includes(initial))deny();
     Object.defineProperty(proto,'setItem',{configurable:true,writable:true,value:function(k,v){
      if(String(k)!==key)return set.call(this,k,v);
      if(this!==localStorage)return deny();
      const current=get.call(this,key),i=allowed.indexOf(current);
      if(i<0||i>=allowed.length-1||String(v)!==allowed[i+1])return deny();
      const result=set.call(this,k,v);q.permittedWrites++;return result;
     }});
     Object.defineProperty(proto,'removeItem',{configurable:true,writable:true,value:function(k){if(String(k)===key)return deny();return remove.call(this,k);}});
     Object.defineProperty(proto,'clear',{configurable:true,writable:true,value:deny});
     const media=navigator.mediaDevices;
     if(typeof media?.getUserMedia==='function')Object.defineProperty(media,'getUserMedia',{configurable:true,value:async()=>{q.microphoneCalls++;throw new DOMException('QA microphone blocked','NotAllowedError');}});
     Object.defineProperty(HTMLMediaElement.prototype,'play',{configurable:true,writable:true,value:function(){q.mediaPlayCalls++;return Promise.reject(new DOMException('QA media playback blocked','NotAllowedError'));}});
    },{base,route:OFFICIAL_TEST_ROUTE,key:KEY,states:[SEED,AFTER_MISTAKE,FINAL]});
    const p=await c.newPage();p.on('pageerror',()=>report.errors++);
    await visit(p,base,report);
    assert.equal(report.blockedMutation+report.blockedWebSockets+report.blockedMedia+report.errors,0,'unexpected runtime attempts');
   })(),LIMIT);
   report.passed=true;
  }catch(e){report.failed=String(e?.code==='QA_DEADLINE'?'deadline':e?.message??e).slice(0,300);report.fatal=e?.code==='QA_DEADLINE';}
  finally{
   aborted=true;
   if(context)try{await bounded(context.close(),CLOSE_LIMIT);}catch{report.fatal=true;report.passed=false;report.failed='Uncertain context cleanup';}
  }
  reports.push(report);if(report.fatal)return {expected:OFFICIAL_TEST_EXPECTED_CHECKS,passed:reports.filter(r=>r.passed).length,reports};
 }
 return {expected:OFFICIAL_TEST_EXPECTED_CHECKS,passed:reports.filter(r=>r.passed).length,reports};
}
