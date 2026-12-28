// Hosted checklist focus regression: synthetic local-only application, no account or real records.
import assert from 'node:assert/strict';
const WIDTHS=[390,1280],TIMEOUT=8000,LIMIT=20000,CLOSE_LIMIT=3000;
export const ADMISSION_FOCUS_ROUTE='/uz/top-admission/admission-tracker/';
export const ADMISSION_FOCUS_EXPECTED_CHECKS=WIDTHS.length;
const KEY='tayanch:admission-tracker:v1',META='tayanch:sat-sinxron-vaqt',ID='qa-focus-only';
const RECORD={id:ID,programId:'kfupm-sat',name:'QA checklist example',country:'Saudi Arabia',deadline:'2099-01-01',manualDate:true,source:'',stage:'Researching',priority:'Normal',notes:'',tasks:[
 {id:'qa-a',group:'Research',title:'QA first',done:false,completed:''},
 {id:'qa-b',group:'Research',title:'QA middle',done:true,completed:'2025-01-01'},
 {id:'qa-c',group:'Documents',title:'QA next group',done:false,completed:''},
 {id:'qa-d',group:'Application',title:'QA last',done:false,completed:''},
]};
const REMOVALS=['qa-b','qa-a','qa-d','qa-c'];
const secondDate=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tashkent',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const SECOND={id:'qa-dashboard-second',programId:'stipendium-hungaricum',name:'QA second example',country:'Hungary',deadline:'2025-01-01',manualDate:false,source:'',stage:'Submitted',priority:'Normal',notes:'',tasks:[{id:'qa-second-task',group:'Research',title:'QA second completed',done:true,completed:secondDate}]};
const STATES=[[RECORD,SECOND]];
for(const id of REMOVALS){const r=STATES.at(-1)[0];STATES.push([{...r,tasks:r.tasks.filter(t=>t.id!==id)},SECOND]);}
function origin(value){
 const u=new URL(value);
 assert(u.protocol==='http:'&&u.hostname==='127.0.0.1'&&u.port&&u.pathname==='/'&&!u.username&&!u.password&&!u.search&&!u.hash&&value===u.origin&&/^http:\/\/127\.0\.0\.1:[1-9][0-9]{0,4}$/.test(value));
 return u.origin;
}
function bounded(promise,ms){
 let timer;
 return Promise.race([promise,new Promise((_,reject)=>{timer=setTimeout(()=>{const e=Error('Admission focus QA deadline');e.code='QA_DEADLINE';reject(e)},ms)})]).finally(()=>clearTimeout(timer));
}
async function verifyStore(page,index,failures,seeded){
 const result=await page.evaluate(({key,meta,expected,id,index})=>{
  const q=globalThis.__admissionFocusQA;
  const raw=localStorage.getItem(meta);let stamp=false;
  if(index===0)stamp=raw===null;
  else try{const v=JSON.parse(raw);const k=v[key];stamp=Object.keys(v).length===1&&Object.keys(k).length===2&&Object.keys(k.t).length===1&&Number.isSafeInteger(k.t[id])&&k.t[id]>0&&Object.keys(k.o).length===0;}catch{}
  return {exact:localStorage.getItem(key)===expected,stamp,seeded:q?.seeded,writes:q?.writes,metadata:q?.metadata,failures:q?.failures,denied:q?.denied,mic:q?.mic,media:q?.media};
 },{key:KEY,meta:META,expected:JSON.stringify(STATES[index]),id:ID,index});
 assert(result.exact&&result.stamp,'synthetic checklist or metadata mismatch');
 assert.equal(result.seeded,seeded);
 assert.equal(result.writes,seeded?index:0);assert.equal(result.metadata,seeded?index:0);
 assert.equal(result.failures,failures);assert.equal(result.denied+result.mic+result.media,0);
 return result;
}
async function open(page){
 const card=page.locator('[data-app="qa-focus-only"] .at-card-title');
 await card.waitFor({state:'visible'});assert.equal(await card.count(),1);await card.press('Enter');
 const modal=page.locator('[data-dialog][open]');await modal.waitFor({state:'visible'});
 return modal;
}
async function verifyTasks(modal,index){
 const rows=modal.locator('.at-checklist .at-row'),tasks=STATES[index][0].tasks;
 assert.equal(await rows.count(),tasks.length);
 assert.deepEqual(await rows.locator('label span').allTextContents(),tasks.map(t=>t.title));
 assert.deepEqual(await rows.locator('input[type="checkbox"]').evaluateAll(nodes=>nodes.map(n=>n.checked)),tasks.map(t=>t.done));
 assert.equal(await modal.locator('.at-progress progress').evaluate(n=>n.value),tasks.length?Math.round(100*tasks.filter(t=>t.done).length/tasks.length):0);
}
async function verifyDashboard(page,report){
 const metrics=page.locator('.at-metrics .at-metric');
 assert.equal(await metrics.count(),4);
 assert.deepEqual(await metrics.locator('.at-number').allTextContents(),['2','1','40%','0']);
 assert.equal(await page.locator('.at-metrics').evaluate(n=>getComputedStyle(n).gridTemplateColumns.split(' ').length),report.width===390?2:4);
 assert.equal(await page.locator('.at-dashboard-focus').evaluate(n=>getComputedStyle(n).gridTemplateColumns.split(' ').length),report.width===390?1:2);
 if(report.width===1280){
  await page.setViewportSize({width:770,height:900});
  assert.equal(await page.locator('.at-metrics').evaluate(n=>getComputedStyle(n).gridTemplateColumns.split(' ').length),2);
  assert.equal(await page.locator('.at-dashboard-focus').evaluate(n=>getComputedStyle(n).gridTemplateColumns.split(' ').length),2);
  await page.setViewportSize({width:report.width,height:900});
 }
 const index=page.locator('[data-app-index]'),indexSummary=index.locator('summary'),indexSearch=page.getByLabel('Find application'),indexButtons=index.locator('[data-detail-origin="workspace-index"]');
 assert.deepEqual(await page.locator('[data-toolbar]').evaluate(n=>Array.from(n.children).map(c=>c.tagName)),['NAV','DETAILS','DIV']);
 assert.equal(await page.locator('[data-index-count]').innerText(),'2');
 assert.equal(await page.locator('[data-main]').evaluate(n=>n.firstElementChild.classList.contains('at-dashboard-focus')),true);
 if(report.width===390){
  for(const width of [320,390,800,1363]){
   await page.setViewportSize({width,height:900});
   const layout=await page.locator('[data-admission-tracker]').evaluate(n=>{const root=n.getBoundingClientRect(), toolbar=n.querySelector('[data-toolbar]').getBoundingClientRect(), index=n.querySelector('[data-app-index]').getBoundingClientRect();return {within:toolbar.right<=root.right+2&&index.right<=root.right+2&&index.left>=root.left-2,overflow:n.scrollWidth>n.clientWidth+2,targets:Array.from(n.querySelectorAll('[data-view], .at-workspace-utilities button,[data-app-index] summary')).every(e=>e.getBoundingClientRect().height>=44)};});
   assert(layout.within&&!layout.overflow&&layout.targets,'tracker responsive hierarchy at '+width+'px');
  }
  await page.setViewportSize({width:report.width,height:900});
 }
 assert.equal(await page.locator('[data-view]').count(),5);assert.equal(await page.locator('[data-action="profile"]').count(),1);assert.equal(await page.locator('[data-action="csv"]').count(),1);assert.equal(await page.locator('[data-action="print"]').count(),1);
 await page.setViewportSize({width:1800,height:900});
 await page.waitForFunction(()=>document.querySelector('[data-app-index]')?.open===true);
 assert.equal(await page.locator('.at-workspace').evaluate(n=>getComputedStyle(n).gridTemplateColumns.split(' ').length),2);
 assert.deepEqual(await indexButtons.allTextContents(),['QA checklist example','QA second example']);
 await indexSearch.fill(' HUNGARY ');assert.deepEqual(await indexButtons.allTextContents(),['QA second example']);
 assert.equal(await page.locator('.at-cards [data-app]').count(),2,'index search does not filter dashboard');
 await page.evaluate(()=>window.dispatchEvent(new CustomEvent('tayanch:holat-yangilandi',{detail:{kalitlar:['tayanch:admission-tracker:v1']}})));
 assert.equal(await indexSearch.inputValue(),' HUNGARY ');assert.equal(await indexSearch.evaluate(n=>n===document.activeElement),true);
 await indexButtons.first().press('Enter');const indexModal=page.locator('[data-dialog][open]');await indexModal.waitFor({state:'visible'});
 await page.keyboard.press('Escape');await indexModal.waitFor({state:'detached'});
 await page.waitForFunction(()=>document.activeElement?.dataset.detailOrigin==='workspace-index');
 await indexSearch.focus();await page.setViewportSize({width:390,height:900});
 await page.waitForFunction(()=>document.querySelector('[data-app-index]')?.open===false);
 assert.equal(await indexSummary.evaluate(n=>n===document.activeElement),true,'collapse restores summary focus');
 assert.equal(await page.locator('.at-workspace').evaluate(n=>getComputedStyle(n).gridTemplateColumns.split(' ').length),1);
 await indexSummary.press('Enter');assert.equal(await index.evaluate(n=>n.open),true);assert.equal(await indexSearch.inputValue(),' HUNGARY ');
 await indexSearch.fill('');assert.deepEqual(await indexButtons.allTextContents(),['QA checklist example','QA second example']);
 await page.setViewportSize({width:report.width,height:900});
 const weekly=page.getByRole('progressbar',{name:'Weekly task goal'});
 assert.equal(await weekly.count(),1);assert.equal(await weekly.evaluate(n=>n.value),1);assert.equal(await weekly.evaluate(n=>n.max),5);
 const next=page.locator('[data-detail-origin="next-deadline"]');
 assert.equal(await next.count(),1);assert.equal(await next.getAttribute('data-detail-app'),ID);await next.press('Enter');
 const modal=page.locator('[data-dialog][open]');await modal.waitFor({state:'visible'});
 await page.keyboard.press('Escape');await modal.waitFor({state:'detached'});
 await next.waitFor({state:'visible'});
 await page.waitForFunction(()=>document.activeElement?.dataset.detailOrigin==='next-deadline');
 const search=page.getByLabel('Search applications'),cards=page.locator('.at-cards [data-app]');
 await next.press('Enter');
 await modal.waitFor({state:'visible'});
 await modal.evaluate(dialog=>new Promise(resolve=>{
  dialog.addEventListener('close',()=>resolve(),{once:true});
  dialog.querySelector('.at-dialog-head button').click();
  document.querySelector('[data-dashboard-search]').focus();
 }));
 assert.equal(await search.evaluate(n=>n===document.activeElement),true,'dialog close preserves subsequent search focus');
 const check=async(q,ids)=>{
  await search.fill(q);
  assert.deepEqual(await cards.evaluateAll(nodes=>nodes.map(n=>n.dataset.app)),ids);
  assert.equal(await search.evaluate(n=>n===document.activeElement),true,'search keeps focus');
  assert.deepEqual(await metrics.locator('.at-number').allTextContents(),['2','1','40%','0']);
 };
 await check(' HUNGARY ',['qa-dashboard-second']);
 await check('Researching',[ID]);
 await check('QA checklist',[ID]);
 await check('unmatched',[]);
 assert.equal(await page.getByText('No applications match your search.',{exact:true}).isVisible(),true);
 await check('Saudi Arabia',[ID]);
 await page.evaluate(()=>window.dispatchEvent(new CustomEvent('tayanch:holat-yangilandi',{detail:{kalitlar:['tayanch:admission-tracker:v1']}})));
 assert.equal(await search.inputValue(),'Saudi Arabia');assert.equal(await search.evaluate(n=>n===document.activeElement),true,'sync render keeps search focus');
 await page.locator('[data-view="board"]').press('Enter');
 assert.equal(await page.locator('.at-board [data-app]').count(),2);
 await page.locator('[data-view="dashboard"]').press('Enter');
 assert.equal(await search.inputValue(),'Saudi Arabia');
 assert.deepEqual(await cards.evaluateAll(nodes=>nodes.map(n=>n.dataset.app)),[ID]);
 await page.evaluate(()=>{window.print=()=>{document.documentElement.dataset.qaPrintedCount=String(document.querySelectorAll('.at-cards [data-app]').length);};});
 await page.locator('[data-action="print"]').press('Enter');
 assert.equal(await page.locator('html').getAttribute('data-qa-printed-count'),'2');
 assert.equal(await search.inputValue(),'');
 assert.equal(await cards.count(),2);
 await page.locator('[data-view="tasks"]').press('Enter');
 assert.equal(await page.locator('[data-view="tasks"]').getAttribute('aria-pressed'),'true');
 const taskFilter=page.getByLabel('Task status'),taskCards=page.locator('[data-main] .at-card[data-app]');
 const titles=()=>taskCards.locator('.at-task-preview li > label > strong').allTextContents();
 const currentApps=()=>taskCards.evaluateAll(nodes=>nodes.map(n=>n.dataset.app));
 assert.equal(await taskFilter.inputValue(),'Open tasks');
 assert.deepEqual(await currentApps(),[ID]);
 assert.deepEqual(await titles(),['QA first','QA next group','QA last']);
 const queueChecks=taskCards.locator('input[data-queue-task]');
 assert.equal(await queueChecks.count(),3);
 assert.deepEqual(await queueChecks.evaluateAll(nodes=>nodes.map(n=>n.getAttribute('aria-label'))),['QA first — QA checklist example','QA next group — QA checklist example','QA last — QA checklist example']);
 assert.deepEqual(await queueChecks.evaluateAll(nodes=>nodes.map(n=>n.checked)),[false,false,false]);
 assert(await queueChecks.evaluateAll(nodes=>nodes.every(n=>n.closest('label')?.getBoundingClientRect().height>=44)),'task label touch target');
 assert.equal(await queueChecks.first().getAttribute('type'),'checkbox');
 assert.equal(await page.getByText('3 open · 2 completed · 5 total tasks',{exact:true}).isVisible(),true);
 await taskFilter.selectOption('Completed tasks');
 assert.equal(await taskFilter.evaluate(n=>n===document.activeElement),true);
 assert.deepEqual(await currentApps(),[ID,'qa-dashboard-second']);
 assert.deepEqual(await titles(),['QA middle','QA second completed']);
 assert.deepEqual(await queueChecks.evaluateAll(nodes=>nodes.map(n=>n.checked)),[true,true]);
 await page.evaluate(()=>window.dispatchEvent(new CustomEvent('tayanch:holat-yangilandi',{detail:{kalitlar:['tayanch:admission-tracker:v1']}})));
 assert.equal(await taskFilter.inputValue(),'Completed tasks');
 assert.equal(await taskFilter.evaluate(n=>n===document.activeElement),true,'task filter survives sync render');
 await page.locator('[data-view="board"]').press('Enter');
 await page.locator('[data-view="tasks"]').press('Enter');
 assert.equal(await taskFilter.inputValue(),'Completed tasks');
 await taskFilter.selectOption('All tasks');
 assert.deepEqual(await titles(),['QA first','QA middle','QA next group','QA last','QA second completed']);
 const taskOpen=taskCards.locator('[data-detail-origin="task-queue"]').first();
 await taskOpen.press('Enter');
 const taskModal=page.locator('[data-dialog][open]');await taskModal.waitFor({state:'visible'});
 await page.keyboard.press('Escape');await taskModal.waitFor({state:'detached'});
 await page.waitForFunction(()=>document.activeElement?.dataset.detailOrigin==='task-queue');
  // The comparison exposes real criterion labels, deadline provenance and one local keyboard scroll region.
  await page.locator('[data-view="compare"]').press('Enter');
  const compare=page.getByRole('region',{name:'Scrollable application comparison',exact:true});
  assert.equal(await compare.count(),1);
  const table=compare.getByRole('table',{name:'Application comparison',exact:true});
  assert.equal(await table.count(),1);
  assert.deepEqual(await table.locator('thead th').allTextContents(),['Application','Country','Funding','Deadline','Eligibility checks','Progress']);
  const primary=table.locator('tbody tr').filter({has:page.locator('[data-detail-app="'+ID+'"]')});
  const secondary=table.locator('tbody tr').filter({has:page.locator('[data-detail-app="qa-dashboard-second"]')});
  assert.equal(await primary.count(),1);assert.equal(await secondary.count(),1);
  assert.equal(await primary.locator('td').nth(2).locator('strong').innerText(),'Jan 1, 2099');
  assert.equal(await primary.locator('td').nth(2).locator('span').innerText(),'Personal');
  assert.equal(await secondary.locator('td').nth(2).locator('strong').innerText(),'Jan 15, 2027');
  assert.equal(await secondary.locator('td').nth(2).locator('span').innerText(),'Catalog — verify official date');
  assert.deepEqual(await primary.locator('.at-compare-rules strong').allTextContents(),['SAT minimum score stated for this track','2027 intake: current or previous two high school graduation years','2027 intake: high school graduation no later than 2027']);
  assert.deepEqual(await primary.locator('.at-compare-rules span').allTextContents(),['Not assessed','Not assessed','Not assessed']);
  assert.equal(await secondary.getByText('Review official criteria',{exact:true}).count(),1);
  const scroll=await compare.evaluate(n=>{const main=n.closest('[data-main]'),root=n.closest('[data-admission-tracker]');return {local:n.scrollWidth>n.clientWidth+1,main:main.scrollWidth<=main.clientWidth+2,root:root.scrollWidth<=root.clientWidth+2};});
  assert(scroll.main&&scroll.root,'comparison must scroll locally without widening the workspace');
  if(report.width===390)assert(scroll.local,'mobile comparison must use local horizontal scrolling');
  await compare.focus();
  assert.equal(await compare.evaluate(n=>n===document.activeElement&&n.tabIndex===0),true);
  if(scroll.local){await compare.press('ArrowRight');await page.waitForFunction(()=>document.querySelector('[aria-label="Scrollable application comparison"]').scrollLeft>0);}
  const rowButton=primary.locator('[data-detail-origin="compare-row"]');
  await rowButton.press('Enter');
  await taskModal.waitFor({state:'visible'});await page.keyboard.press('Escape');await taskModal.waitFor({state:'detached'});
  await page.waitForFunction(id=>document.activeElement?.dataset.detailOrigin==='compare-row'&&document.activeElement?.dataset.detailApp===id,ID);
  await verifyStore(page,0,0,true);
 await page.locator('[data-view="dashboard"]').press('Enter');
 assert.equal(await page.getByLabel('Search applications').inputValue(),'');
 await verifyStore(page,0,0,true);
}
async function visit(page,base,report){
 page.setDefaultTimeout(TIMEOUT);page.setDefaultNavigationTimeout(TIMEOUT);
 const response=await page.goto(base+ADMISSION_FOCUS_ROUTE,{waitUntil:'load'});
 assert.equal(response?.status(),200);assert.equal(page.url(),base+ADMISSION_FOCUS_ROUTE);
 await verifyDashboard(page,report);
 const modal=await open(page);
 await verifyStore(page,0,0,true);await verifyTasks(modal,0);
 const bad=modal.getByRole('button',{name:'Remove task: QA middle',exact:true});
 await bad.focus();
 const before=await modal.locator('.at-checklist input[type="checkbox"]').elementHandles();
 await bad.press('Enter');await verifyStore(page,0,1,true);await verifyTasks(modal,0);
 assert.equal(await bad.evaluate(n=>n===document.activeElement),true,'failure leaves focus');
 assert.equal(await modal.locator('[data-dialog-status]').innerText(),'Could not save in this browser. Your last saved state is unchanged.');
 assert.equal(await page.evaluate(nodes=>nodes.every(n=>n.isConnected),before),true,'failed save retains nodes');
 for(const b of before)await b.dispose();
 for(const [i,removed,target] of [[1,'QA middle','QA next group'],[2,'QA first','QA next group'],[3,'QA last','QA next group'],[4,'QA next group',null]]){
  const old=await modal.locator('.at-checklist input[type="checkbox"]').elementHandles();
  const trigger=modal.getByRole('button',{name:'Remove task: '+removed,exact:true});
  assert.equal(await trigger.count(),1);await trigger.press('Enter');
  await verifyStore(page,i,1,true);await verifyTasks(modal,i);
  assert.equal(await trigger.count(),0);
  assert.equal(await page.evaluate(nodes=>nodes.every(n=>!n.isConnected),old),true,'old checklist nodes detached');
  for(const b of old)await b.dispose();
  const focused=target===null?modal.getByLabel('New checklist task',{exact:true}):modal.getByRole('checkbox',{name:target,exact:true});
  assert.equal(await focused.count(),1);assert.equal(await focused.evaluate(n=>n===document.activeElement),true,'logical non-destructive focus');
  assert.equal(await modal.locator('[data-dialog-status]').innerText(),'Task removed.');
  if(i===3){
   await page.keyboard.press('Escape');await modal.waitFor({state:'detached'});
   await page.locator('[data-view="tasks"]').press('Enter');
   const filter=page.getByLabel('Task status');await filter.selectOption('Open tasks');
   const opener=page.locator('[data-detail-origin="task-queue"][data-detail-app="'+ID+'"]');
   assert.equal(await opener.count(),1);await opener.press('Enter');await modal.waitFor({state:'visible'});
  }
 }
 await page.keyboard.press('Escape');await modal.waitFor({state:'detached'});
 const fallback=page.getByLabel('Task status');
 await page.waitForFunction(()=>document.activeElement?.hasAttribute('data-task-filter'));
 assert.equal(await fallback.evaluate(n=>n===document.activeElement),true,'empty task queue restores task filter');
 assert.equal(await page.locator('[data-detail-origin="task-queue"][data-detail-app="'+ID+'"]').count(),0);
 const result=await verifyStore(page,4,1,true);
 Object.assign(report,{writes:result.writes,metadata:result.metadata,injectedFailures:result.failures,denied:result.denied,mic:result.mic,media:result.media});
 const reload=await page.reload({waitUntil:'load'});assert.equal(reload?.status(),200);assert.equal(page.url(),base+ADMISSION_FOCUS_ROUTE);
 const reopened=await open(page);await verifyTasks(reopened,4);
 const restored=await verifyStore(page,4,0,false);report.reloadWrites=restored.writes+restored.metadata;report.denied+=restored.denied;report.mic+=restored.mic;report.media+=restored.media;
}
export async function admissionFocusBrowserRegression(browser,base){
 base=origin(base);const reports=[];
 for(const width of WIDTHS){
  let context,aborted=false;
  const report={width,route:ADMISSION_FOCUS_ROUTE,passed:false,fatal:false,failed:null,blockedMutation:0,blockedExternal:0,blockedWebSockets:0,blockedMedia:0,errors:0,writes:null,metadata:null,injectedFailures:null,denied:null,mic:null,media:null,reloadWrites:null};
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
    await c.routeWebSocket('**/*',async ws=>{report.blockedWebSockets++;await ws.close({code:1008,reason:'Admission focus QA forbids WebSockets'});});
    await c.addInitScript(({base,route,key,meta,id,states})=>{
     if(location.origin!==base||location.pathname!==route)return;
     const q={seeded:false,writes:0,metadata:0,failures:0,denied:0,mic:0,media:0};
     Object.defineProperty(globalThis,'__admissionFocusQA',{value:q});
     const proto=Storage.prototype,set=proto.setItem,get=proto.getItem;
     const allowed=states.map(s=>JSON.stringify(s));
     const initial=get.call(localStorage,key);
     const deny=()=>{q.denied++;throw new DOMException('QA write blocked','SecurityError');};
     if(initial===null){
      if(get.call(localStorage,meta)!==null)deny();
      set.call(localStorage,key,allowed[0]);q.seeded=true;
     }else if(initial!==allowed.at(-1))deny();
     Object.defineProperty(proto,'setItem',{configurable:true,writable:true,value:function(k,v){
      if(this!==localStorage||!q.seeded)return deny();
      if(String(k)===key){
       const current=get.call(this,key),i=allowed.indexOf(current);
       if(i<0||i>=allowed.length-1||String(v)!==allowed[i+1]||q.writes!==i||q.metadata!==i)return deny();
       if(i===0&&q.failures===0){q.failures++;throw new DOMException('QA injected save failure','QuotaExceededError');}
       const result=set.call(this,k,v);q.writes++;return result;
      }
      if(String(k)===meta){
       if(q.writes!==q.metadata+1||get.call(this,key)!==allowed[q.writes])return deny();
       let stamp;try{const j=JSON.parse(String(v)),r=j[key];stamp=Object.keys(j).length===1&&Object.keys(r).length===2&&Object.keys(r.t).length===1&&Number.isSafeInteger(r.t[id])&&r.t[id]>0&&Object.keys(r.o).length===0;}catch{}
       if(!stamp)return deny();
       const result=set.call(this,k,v);q.metadata++;return result;
      }
      return deny();
     }});
     Object.defineProperty(proto,'removeItem',{configurable:true,writable:true,value:deny});
     Object.defineProperty(proto,'clear',{configurable:true,writable:true,value:deny});
     const media=navigator.mediaDevices;
     if(typeof media?.getUserMedia==='function')Object.defineProperty(media,'getUserMedia',{configurable:true,value:async()=>{q.mic++;throw new DOMException('QA microphone blocked','NotAllowedError');}});
     Object.defineProperty(HTMLMediaElement.prototype,'play',{configurable:true,writable:true,value:function(){q.media++;return Promise.reject(new DOMException('QA playback blocked','NotAllowedError'));}});
    },{base,route:ADMISSION_FOCUS_ROUTE,key:KEY,meta:META,id:ID,states:STATES});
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
  reports.push(report);if(report.fatal)return {expected:ADMISSION_FOCUS_EXPECTED_CHECKS,passed:reports.filter(r=>r.passed).length,reports};
 }
 return {expected:ADMISSION_FOCUS_EXPECTED_CHECKS,passed:reports.filter(r=>r.passed).length,reports};
}
