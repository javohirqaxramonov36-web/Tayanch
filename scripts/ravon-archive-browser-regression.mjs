// Hosted Ravon archive focus regression: isolated fictional records, no microphone or audio playback.
import assert from 'node:assert/strict';
const WIDTHS=[390,1280],MODES=['delete-sequence','read-error','outside-focus'],TIMEOUT=8000,LIMIT=25000,CLOSE_LIMIT=3000;
export const RAVON_ARCHIVE_ROUTE='/uz/ravon-nutq/';
export const RAVON_ARCHIVE_EXPECTED_CHECKS=WIDTHS.length;
const APP_DB='tayanch:ravon-nutq-recordings',QA_DB='qa-ravon-archive-focus-only',STORE='recordings';
const IDS=['qa-a','qa-b','qa-c'];
function origin(value){
 const u=new URL(value);
 assert(u.protocol==='http:'&&u.hostname==='127.0.0.1'&&u.port&&u.pathname==='/'&&!u.username&&!u.password&&!u.search&&!u.hash&&value===u.origin&&/^http:\/\/127\.0\.0\.1:[1-9][0-9]{0,4}$/.test(value));
 return u.origin;
}
function bounded(promise,ms){
 let timer;
 return Promise.race([promise,new Promise((_,reject)=>{timer=setTimeout(()=>{const e=Error('Ravon archive QA deadline');e.code='QA_DEADLINE';reject(e)},ms)})]).finally(()=>clearTimeout(timer));
}
async function verify(page,ids){
 const list=page.locator('[data-recordings]');
 if(ids.length){
  assert.equal(await list.locator(':scope > li').count(),ids.length);
  assert.deepEqual(await list.locator(':scope > li > a').evaluateAll(links=>links.map(a=>a.download)),ids.map(id=>id+'.webm'));
 }else{
  assert.equal(await list.locator(':scope > li').count(),1);assert.equal(await list.innerText(),'Hali ovozli yozuv yoʻq.');
 }
 const result=await page.evaluate(()=>globalThis.__ravonArchiveQA.snapshot());
 assert.deepEqual(result.ids,ids.slice().sort());
 assert.equal(result.denied+result.storageWrites+result.mic+result.record+result.play+result.speak,0);
 return result;
}
async function visit(page,base,mode){
 page.setDefaultTimeout(TIMEOUT);page.setDefaultNavigationTimeout(TIMEOUT);
 const response=await page.goto(base+RAVON_ARCHIVE_ROUTE,{waitUntil:'load'});
 assert.equal(response?.status(),200);assert.equal(page.url(),base+RAVON_ARCHIVE_ROUTE);
 const list=page.locator('[data-recordings]'),buttons=list.locator(':scope > li > button'),links=list.locator(':scope > li > a');
 await buttons.first().waitFor({state:'visible'});
 // Only interactions after initial global page startup are protected by the generic Storage guard.
 await page.evaluate(()=>globalThis.__ravonArchiveQA.lockStorage());
 const initial=await verify(page,IDS);
 assert.equal(initial.deletes,0);assert.equal(initial.opens,1);
 async function remove(index,id,accept){
  const button=buttons.nth(index);
  await button.focus();
  assert.equal(await button.evaluate(b=>b===document.activeElement),true);
  if(accept)await page.evaluate(id=>globalThis.__ravonArchiveQA.arm(id),id);
  let dialogCount=0,dialogError;
  const dialog=async d=>{
   dialogCount++;
   try{
    assert.equal(d.type(),'confirm');assert.equal(d.message(),'Bu ovozli yozuvni oʻchirasizmi?');
    await (accept?d.accept():d.dismiss());
   }catch(error){dialogError=error;await d.dismiss().catch(()=>undefined);}
  };
  page.once('dialog',dialog);
  try{await button.press('Enter');}finally{page.off('dialog',dialog);}
  if(dialogError)throw dialogError;
  assert.equal(dialogCount,1);
 }
 if(mode==='delete-sequence'){
  await remove(1,'qa-b',false);
  assert.equal(await buttons.nth(1).evaluate(b=>b===document.activeElement),true);
  const canceled=await verify(page,IDS);assert.equal(canceled.deletes,0);assert.equal(canceled.opens,1);
  await remove(1,'qa-b',true);
  await page.waitForFunction(()=>document.activeElement?.getAttribute('download')==='qa-c.webm');
  await verify(page,['qa-a','qa-c']);
  await remove(1,'qa-c',true);
  await page.waitForFunction(()=>document.activeElement?.getAttribute('download')==='qa-a.webm');
  await verify(page,['qa-a']);
  await remove(0,'qa-a',true);
  await page.waitForFunction(()=>document.activeElement===document.querySelector('[data-recordings]'));
  const result=await verify(page,[]);assert.equal(await list.getAttribute('tabindex'),'-1');
  assert.equal(result.deletes,3);assert.equal(result.opens,7);
  return result;
 }
 if(mode==='read-error'){
  await remove(1,'qa-b',true);
  await page.waitForFunction(()=>document.activeElement===document.querySelector('[data-recordings]'));
  assert.equal(await list.innerText(),'Ovozli yozuvlar xotirasi mavjud emas.');
  assert.equal(await list.getAttribute('tabindex'),'-1');
  assert.equal(await links.count(),0);assert.equal(await buttons.count(),0);
  const result=await page.evaluate(()=>globalThis.__ravonArchiveQA.snapshot());
  assert.deepEqual(result.ids,['qa-a','qa-c']);assert.equal(result.deletes,1);assert.equal(result.opens,3);assert.equal(result.injectedReadErrors,1);
  assert.equal(result.denied+result.storageWrites+result.mic+result.record+result.play+result.speak,0);
  return result;
 }
 assert.equal(mode,'outside-focus');
 await remove(1,'qa-b',true);
 await page.waitForFunction(()=>globalThis.__ravonArchiveQA.held());
 const outside=page.locator('#nutq-topic');
 await outside.focus();assert.equal(await outside.evaluate(el=>el===document.activeElement),true);
 await page.evaluate(()=>globalThis.__ravonArchiveQA.release());
 await page.waitForFunction(()=>document.querySelectorAll('[data-recordings] > li > a').length===2);
 assert.equal(await outside.evaluate(el=>el===document.activeElement),true);
 const result=await verify(page,['qa-a','qa-c']);assert.equal(result.deletes,1);assert.equal(result.opens,3);assert.equal(result.releases,1);
 return result;
}
export async function ravonArchiveBrowserRegression(browser,base){
 base=origin(base);const reports=[];
 for(const width of WIDTHS){
  const report={width,route:RAVON_ARCHIVE_ROUTE,passed:false,fatal:false,failed:null,blockedMutation:0,blockedExternal:0,blockedWebSockets:0,blockedMedia:0,errors:0,cases:0,deletes:0,opens:0,injectedReadErrors:0,releases:0,denied:0,storageWrites:0,mic:0,record:0,play:0,speak:0};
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
     await c.routeWebSocket('**/*',async ws=>{report.blockedWebSockets++;await ws.close({code:1008,reason:'Ravon archive QA forbids WebSockets'});});
     await c.addInitScript(({base,route,appDb,qaDb,storeName,ids,mode})=>{
      if(location.origin!==base||location.pathname!==route||location.search||location.hash)return;
      const q={deletes:0,opens:0,injectedReadErrors:0,releases:0,denied:0,storageWrites:0,mic:0,record:0,play:0,speak:0};
      const factory=IDBFactory.prototype,dbp=IDBDatabase.prototype,sp=IDBObjectStore.prototype;
      const open=factory.open,transaction=dbp.transaction,put=sp.put,getAll=sp.getAll,getAllKeys=sp.getAllKeys,del=sp.delete;
      const deny=()=>{q.denied++;throw new DOMException('QA archive operation blocked','SecurityError');};
      const seed=new Promise((resolve,reject)=>{
       const req=open.call(indexedDB,qaDb,1);
       let created=false;
       req.onupgradeneeded=()=>{
        created=true;const store=req.result.createObjectStore(storeName,{keyPath:'id'});
        ids.forEach((id,i)=>put.call(store,{id,date:'2025-01-'+(20-i)+'T00:00:00.000Z',title:'Fictional archive '+id,blob:new Blob([],{type:'application/octet-stream'})}));
       };
       req.onsuccess=()=>{req.result.close();if(created)resolve();else reject(Error('Synthetic database was not fresh'));};
       req.onerror=()=>reject(req.error);req.onblocked=()=>reject(Error('Synthetic database blocked'));
      });
      let armed=null,pending=null;
      const allowedDelete=mode==='delete-sequence'?['qa-b','qa-c','qa-a']:['qa-b'];
      const validStore=store=>store.name===storeName&&store.transaction.db.name===qaDb;
      Object.defineProperty(globalThis,'__ravonArchiveQA',{value:{
       arm:id=>{if(armed!==null||id!==allowedDelete[q.deletes])deny();armed=id;},
       held:()=>pending!==null,
       release:()=>{if(!pending)deny();const release=pending;pending=null;q.releases++;release();},
       lockStorage:()=>{
        for(const method of ['setItem','removeItem','clear'])Object.defineProperty(Storage.prototype,method,{configurable:true,writable:true,value:function(){q.storageWrites++;throw new DOMException('QA storage write blocked','NotAllowedError');}});
       },
       snapshot:async()=>{
        await seed;
        const ids=await new Promise((resolve,reject)=>{
         const req=open.call(indexedDB,qaDb,1);
         req.onsuccess=()=>{
          const d=req.result,tx=transaction.call(d,storeName,'readonly'),r=getAllKeys.call(tx.objectStore(storeName));
          r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);tx.oncomplete=()=>d.close();tx.onabort=()=>d.close();
         };
         req.onerror=()=>reject(req.error);
        });
        return {ids,...q};
       }
      }});
      Object.defineProperty(factory,'open',{configurable:true,writable:true,value:function(name,version){
       if(this!==indexedDB||name!==appDb||version!==1)return deny();
       const count=++q.opens;
       const req={result:null,error:null,onsuccess:null,onerror:null,onupgradeneeded:null};
       const fail=error=>{req.error=error;req.onerror?.();};
       const run=()=>seed.then(()=>{
        if(mode==='read-error'&&count===3){q.injectedReadErrors++;fail(new DOMException('QA archive read failure','InvalidStateError'));return;}
        const actual=open.call(indexedDB,qaDb,1);
        actual.onupgradeneeded=()=>{actual.transaction.abort();fail(Error('Unexpected QA database upgrade'));};
        actual.onsuccess=()=>{req.result=actual.result;req.onsuccess?.();};
        actual.onerror=()=>fail(actual.error);
       }).catch(fail);
       if(mode==='outside-focus'&&count===3){if(pending)return deny();pending=run;}else void run();
       return req;
      }});
      Object.defineProperty(factory,'deleteDatabase',{configurable:true,writable:true,value:deny});
      Object.defineProperty(dbp,'transaction',{configurable:true,writable:true,value:function(names,mode){
       if(this.name!==qaDb||names!==storeName||!['readonly','readwrite'].includes(mode)||(mode==='readwrite'&&armed===null))return deny();
       return transaction.call(this,names,mode);
      }});
      Object.defineProperty(sp,'getAll',{configurable:true,writable:true,value:function(...args){
       if(!validStore(this)||this.transaction.mode!=='readonly'||args.length)return deny();return getAll.call(this);
      }});
      Object.defineProperty(sp,'delete',{configurable:true,writable:true,value:function(id){
       if(!validStore(this)||this.transaction.mode!=='readwrite'||id!==armed||id!==allowedDelete[q.deletes])return deny();
       armed=null;q.deletes++;return del.call(this,id);
      }});
      for(const method of ['put','add','clear','get','getKey','getAllKeys','openCursor','openKeyCursor','index'])Object.defineProperty(sp,method,{configurable:true,writable:true,value:deny});
      const media=navigator.mediaDevices;
      if(typeof media?.getUserMedia==='function')Object.defineProperty(media,'getUserMedia',{configurable:true,value:async()=>{q.mic++;throw new DOMException('QA microphone blocked','NotAllowedError');}});
      if(typeof MediaRecorder==='function')Object.defineProperty(globalThis,'MediaRecorder',{configurable:true,writable:true,value:new Proxy(MediaRecorder,{construct(){q.record++;throw new DOMException('QA recording blocked','NotAllowedError');}})});
      if(typeof globalThis.speechSynthesis?.speak==='function')Object.defineProperty(globalThis.speechSynthesis,'speak',{configurable:true,value:()=>{q.speak++;throw new DOMException('QA speech blocked','NotAllowedError');}});
      Object.defineProperty(HTMLMediaElement.prototype,'play',{configurable:true,writable:true,value:function(){q.play++;return Promise.reject(new DOMException('QA media playback blocked','NotAllowedError'));}});
     },{base,route:RAVON_ARCHIVE_ROUTE,appDb:APP_DB,qaDb:QA_DB,storeName:STORE,ids:IDS,mode});
     const page=await c.newPage();page.on('pageerror',()=>report.errors++);
     const result=await visit(page,base,mode);
     for(const key of ['deletes','opens','injectedReadErrors','releases','denied','storageWrites','mic','record','play','speak'])report[key]+=result[key];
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
  reports.push(report);if(report.fatal)return {expected:RAVON_ARCHIVE_EXPECTED_CHECKS,passed:reports.filter(r=>r.passed).length,reports};
 }
 return {expected:RAVON_ARCHIVE_EXPECTED_CHECKS,passed:reports.filter(r=>r.passed).length,reports};
}
