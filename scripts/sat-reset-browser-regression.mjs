// Hosted SAT review reset status regression: fictional local history only.
import assert from 'node:assert/strict';
const WIDTHS=[390,1280], MODES=['success','remove-denied','read-denied'], TIMEOUT=8000,LIMIT=25000,CLOSE_LIMIT=3000;
export const SAT_RESET_ROUTE='/uz/sat/vosita/takrorlash/';
export const SAT_RESET_EXPECTED_CHECKS=WIDTHS.length;
const KEY='tayanch:sat-takrorlash', LOG='tayanch:sat-xato-daftari', META='tayanch:sat-sinxron-vaqt', ID='aylana-1';
const OLD={versiya:1,savollar:{[ID]:{quti:4,keyingi:'2025-01-10',xatoSana:'2025-01-01'}}};
const RESET={versiya:1,savollar:{[ID]:{quti:1,keyingi:'2025-01-02',xatoSana:'2025-01-01'}}};
const MISTAKES=[{id:ID,modul:'aylana',tanlangan:'Synthetic wrong answer',sana:'2025-01-01'}];
const SUCCESS='Review history deleted. The mistakes in the log start again from box 1.';
const WARNING='The saved review history could not be confirmed as deleted in this browser. Previous boxes and dates may remain.';
function origin(value){
 const u=new URL(value);
 assert(u.protocol==='http:'&&u.hostname==='127.0.0.1'&&u.port&&u.pathname==='/'&&!u.username&&!u.password&&!u.search&&!u.hash&&value===u.origin&&/^http:\/\/127\.0\.0\.1:[1-9][0-9]{0,4}$/.test(value));
 return u.origin;
}
function bounded(promise,ms){
 let timer;
 return Promise.race([promise,new Promise((_,reject)=>{timer=setTimeout(()=>{const e=Error('SAT review reset QA deadline');e.code='QA_DEADLINE';reject(e)},ms)})]).finally(()=>clearTimeout(timer));
}
async function visit(page,base,mode){
 page.setDefaultTimeout(TIMEOUT);page.setDefaultNavigationTimeout(TIMEOUT);
 const response=await page.goto(base+SAT_RESET_ROUTE,{waitUntil:'load'});
 assert.equal(response?.status(),200);assert.equal(page.url(),base+SAT_RESET_ROUTE);
 const band=page.locator('#bandlar .band .b-holat');
 await band.first().waitFor({state:'visible'});
 assert.equal(await band.count(),1);assert.equal(await band.innerText(),'Box 4 · due today');
 const status=page.locator('#saqlash-holat');
 assert.equal(await status.count(),1);assert.equal(await status.getAttribute('aria-live'),'polite');
 const reset=page.locator('#tozala'),yes=page.locator('#tasdiq-ha'),no=page.locator('#tasdiq-yoq');
 const snapshot=()=>page.evaluate(()=>globalThis.__satResetQA.snapshot());
 const before=await snapshot();
 assert(Number.isInteger(before.probePairs)&&before.probePairs>=0&&before.probePairs<=1,'bounded SDK storage probe');
 assert.deepEqual(before,{old:true,reset:false,log:true,meta:null,removes:0,writes:0,metadata:0,failRemoves:0,failReads:0,denied:0,mic:0,media:0,probePairs:before.probePairs,probePending:false});
 if(mode==='success'){
  const announcement=page.locator('#filtr-xabar'),rows=page.locator('#bandlar > .band'),empty=page.locator('#bosh-matn');
  const all=page.locator('#filtr [data-teg="all"]'),none=page.locator('#filtr [data-teg="none"]'),careless=page.locator('#filtr [data-teg="careless"]');
  const due=page.locator('#tab-due'),mastered=page.locator('#tab-mastered');
  assert.equal(await announcement.count(),1);assert.equal(await announcement.getAttribute('role'),'status');assert.equal(await announcement.getAttribute('aria-atomic'),'true');
  assert.equal(await announcement.textContent(),'');assert.equal(await rows.count(),1);
  const focused=locator=>locator.evaluate(el=>el===document.activeElement);
  const choose=async(button,key,selected,label,count)=>{
   await button.press(key);
   assert.equal(await focused(button),true);
   assert.equal(await selected.getAttribute('aria-pressed'),'true');
   assert.equal(await announcement.textContent(),label);
   assert.equal(await rows.count(),count);
  };
  await choose(all,'Enter',all,'',1);
  await choose(none,'Space',none,'Reason filter: No reason yet. 1 question shown.',1);
  await choose(careless,'Enter',careless,'Reason filter: Careless. No questions with this reason in this list.',0);
  assert.equal(await empty.isVisible(),true);assert.equal(await empty.innerText(),'No questions with this reason in this list.');
  await choose(careless,'Space',all,'Reason filter: All. 1 question shown.',1);
  assert.equal(await empty.isVisible(),false);
  await announcement.evaluate(el=>{
   let count=0;
   const observer=new MutationObserver(records=>{count+=records.length;});
   observer.observe(el,{childList:true,characterData:true,subtree:true});
   Object.defineProperty(globalThis,'__satFilterStatusQA',{configurable:true,value:()=>{count+=observer.takeRecords().length;observer.disconnect();return count;}});
  });
  await choose(all,'Enter',all,'Reason filter: All. 1 question shown.',1);
  assert.equal(await page.evaluate(()=>{const count=globalThis.__satFilterStatusQA();delete globalThis.__satFilterStatusQA;return count;}),0,'repeated All must not rewrite the live status');
  await choose(careless,'Enter',careless,'Reason filter: Careless. No questions with this reason in this list.',0);
  await due.press('End');
  assert.equal(await mastered.getAttribute('aria-selected'),'true');assert.equal(await focused(mastered),true);
  assert.equal(await announcement.textContent(),'');assert.equal(await rows.count(),0);assert.equal(await empty.isVisible(),true);
  await mastered.press('Home');
  assert.equal(await due.getAttribute('aria-selected'),'true');assert.equal(await focused(due),true);
  assert.equal(await all.getAttribute('aria-pressed'),'true');assert.equal(await announcement.textContent(),'');assert.equal(await rows.count(),1);assert.equal(await empty.isVisible(),false);
  assert.deepEqual(await snapshot(),before,'filter and tab changes preserve fictional review data and safety counters');
 }
 await reset.press('Enter');assert.equal(await yes.isVisible(),true);assert.equal(await no.evaluate(n=>n===document.activeElement),true);
 await no.press('Enter');assert.equal(await reset.evaluate(n=>n===document.activeElement),true);assert.equal(await yes.isVisible(),false);
 assert.deepEqual(await snapshot(),before,'cancel leaves fictional data and counters intact');
 await reset.press('Enter');await yes.press('Enter');
 assert.equal(await reset.evaluate(n=>n===document.activeElement),true);assert.equal(await yes.isVisible(),false);
 assert.equal(await status.isVisible(),true);assert.equal(await status.innerText(),mode==='success'?SUCCESS:WARNING);
 assert.equal(await band.count(),1);
 const unchanged=mode==='remove-denied';
 assert.equal(await band.innerText(),unchanged?'Box 4 · due today':'Box 1 · due today');
 const after=await snapshot();
 assert.deepEqual(after,{old:unchanged,reset:!unchanged,log:true,meta:unchanged?null:'live',removes:unchanged?0:1,writes:unchanged?0:1,metadata:unchanged?0:2,failRemoves:unchanged?1:0,failReads:mode==='read-denied'?1:0,denied:0,mic:0,media:0,probePairs:before.probePairs,probePending:false});
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 return after;
}
export async function satResetBrowserRegression(browser,base){
 base=origin(base);const reports=[];
 for(const width of WIDTHS){
  const report={width,route:SAT_RESET_ROUTE,passed:false,fatal:false,failed:null,blockedMutation:0,blockedExternal:0,blockedWebSockets:0,blockedMedia:0,errors:0,cases:0,removes:0,writes:0,metadata:0,failRemoves:0,failReads:0,denied:0,mic:0,media:0,probePairs:0};
  for(const mode of MODES){
   let context,aborted=false;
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
     await c.routeWebSocket('**/*',async ws=>{report.blockedWebSockets++;await ws.close({code:1008,reason:'SAT reset QA forbids WebSockets'});});
     await c.addInitScript(({base,route,key,log,meta,id,oldValue,newValue,mistakes,mode})=>{
      if(location.origin!==base||location.pathname!==route||location.search||location.hash)return;
      const q={removes:0,writes:0,metadata:0,failRemoves:0,failReads:0,denied:0,mic:0,media:0,probePairs:0};
      let probeKey=null;
      // Pinned auth-js 2.119.0 supportsLocalStorage writes and removes one lswt-${Math.random()}${Math.random()} sentinel.
      const probeAllowed=()=>q.probePairs===0&&q.removes===0&&q.writes===0&&q.metadata===0&&q.failReads===0&&q.failRemoves===0;
      const randomPart=v=>v!==''&&Number.isFinite(Number(v))&&Number(v)>=0&&Number(v)<1&&String(Number(v))===v;
      const probeName=name=>{
       if(!name.startsWith('lswt-')||name.length>85)return false;
       const raw=name.slice(5);
       for(let i=1;i<raw.length;i++)if(randomPart(raw.slice(0,i))&&randomPart(raw.slice(i)))return true;
       return false;
      };
      const proto=Storage.prototype,set=proto.setItem,remove=proto.removeItem,get=proto.getItem;
      const old=JSON.stringify(oldValue),reset=JSON.stringify(newValue),mistakeLog=JSON.stringify(mistakes);
      const deny=()=>{q.denied++;throw new DOMException('QA write blocked','SecurityError');};
      if(get.call(localStorage,key)!==null||get.call(localStorage,log)!==null||get.call(localStorage,meta)!==null)deny();
      set.call(localStorage,key,old);set.call(localStorage,log,mistakeLog);
      function metaKind(raw){
       if(raw===null)return null;
       try{
        const x=JSON.parse(raw),v=x[key];
        if(Object.keys(x).length!==1||Object.keys(v).sort().join(',')!=='o,t')return 'invalid';
        const t=Object.keys(v.t),o=Object.keys(v.o),valid=n=>Number.isSafeInteger(n)&&n>0;
        if(t.length===0&&o.length===1&&o[0]===id&&valid(v.o[id]))return 'tombstone';
        if(o.length===0&&t.length===1&&t[0]===id&&valid(v.t[id]))return 'live';
       }catch{}
       return 'invalid';
      }
      Object.defineProperty(globalThis,'__satResetQA',{value:{snapshot:()=>({
       old:get.call(localStorage,key)===old,reset:get.call(localStorage,key)===reset,log:get.call(localStorage,log)===mistakeLog,
       meta:metaKind(get.call(localStorage,meta)),probePending:probeKey!==null,...q
      })}});
      Object.defineProperty(proto,'getItem',{configurable:true,writable:true,value:function(k){
       if(this===localStorage&&String(k)===key&&mode==='read-denied'&&q.removes===1&&q.metadata===1&&q.failReads===0){q.failReads++;throw new DOMException('QA injected verification read denial','SecurityError');}
       return get.call(this,k);
      }});
      Object.defineProperty(proto,'removeItem',{configurable:true,writable:true,value:function(k){
       if(this===localStorage&&probeKey!==null&&String(k)===probeKey&&probeAllowed()&&get.call(this,probeKey)===probeKey){
        const r=remove.call(this,k);if(get.call(this,probeKey)!==null)return deny();probeKey=null;q.probePairs++;return r;
       }
       if(this!==localStorage||String(k)!==key||get.call(this,key)!==old||q.removes!==0||q.failRemoves!==0||q.metadata!==0)return deny();
       if(mode==='remove-denied'){q.failRemoves++;throw new DOMException('QA injected remove denial','SecurityError');}
       const r=remove.call(this,k);q.removes++;return r;
      }});
      Object.defineProperty(proto,'setItem',{configurable:true,writable:true,value:function(k,v){
       if(this!==localStorage)return deny();
       const name=String(k),value=String(v);
       if(probeAllowed()&&probeKey===null&&name===value&&probeName(name)&&get.call(this,name)===null){const r=set.call(this,k,v);probeKey=name;return r;}
       if(name===key&&q.removes===1&&q.metadata===1&&q.writes===0&&get.call(this,key)===null&&value===reset){const r=set.call(this,k,v);q.writes++;return r;}
       if(name===meta&&q.removes===1){
        if(q.metadata===0&&q.writes===0&&get.call(this,key)===null&&metaKind(value)==='tombstone'){const r=set.call(this,k,v);q.metadata++;return r;}
        if(q.metadata===1&&q.writes===1&&get.call(this,key)===reset&&metaKind(value)==='live'){const r=set.call(this,k,v);q.metadata++;return r;}
       }
       return deny();
      }});
      Object.defineProperty(proto,'clear',{configurable:true,writable:true,value:deny});
      const media=navigator.mediaDevices;
      if(typeof media?.getUserMedia==='function')Object.defineProperty(media,'getUserMedia',{configurable:true,value:async()=>{q.mic++;throw new DOMException('QA microphone blocked','NotAllowedError');}});
      Object.defineProperty(HTMLMediaElement.prototype,'play',{configurable:true,writable:true,value:function(){q.media++;return Promise.reject(new DOMException('QA playback blocked','NotAllowedError'));}});
     },{base,route:SAT_RESET_ROUTE,key:KEY,log:LOG,meta:META,id:ID,oldValue:OLD,newValue:RESET,mistakes:MISTAKES,mode});
     const p=await c.newPage();p.on('pageerror',()=>report.errors++);
     const result=await visit(p,base,mode);
     for(const key of ['removes','writes','metadata','failRemoves','failReads','denied','mic','media','probePairs'])report[key]+=result[key];
     assert.equal(report.blockedMutation+report.blockedExternal+report.blockedWebSockets+report.blockedMedia+report.errors,0,'unexpected runtime attempts');
     report.cases++;
    })(),LIMIT);
   }catch(e){report.failed=String(e?.code==='QA_DEADLINE'?'deadline':e?.message??e).slice(0,300);report.fatal=e?.code==='QA_DEADLINE';}
   finally{
    aborted=true;
    if(context)try{await bounded(context.close(),CLOSE_LIMIT);}catch{report.fatal=true;report.failed='Uncertain context cleanup';}
   }
   if(report.failed||report.fatal)break;
  }
  report.passed=!report.failed&&!report.fatal&&report.cases===3;
  reports.push(report);if(report.fatal)return {expected:SAT_RESET_EXPECTED_CHECKS,passed:reports.filter(r=>r.passed).length,reports};
 }
 return {expected:SAT_RESET_EXPECTED_CHECKS,passed:reports.filter(r=>r.passed).length,reports};
}
