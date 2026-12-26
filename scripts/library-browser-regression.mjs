// PRIVATE standalone synthetic browser regression for the reviewed library patch.
// Import from the existing local-dist CI harness only after approval. No live accounts,
// production storage or external resources. Each test owns an isolated BrowserContext.
import assert from 'node:assert/strict';
const ROUTES=[
  {section:'sat',a:'cb-bluebook',b:'cb-khan-academy',other:'top-admission',otherId:'ta-common-app'},
  {section:'top-admission',a:'ta-common-app',b:'ta-ucas',other:'sat',otherId:'cb-bluebook'},
];
const WIDTHS=[320,390,1280];
const CASES=['persisted-seed','keyboard-saved-filter','reload-and-cross-tab','quota-fallback','blocked-read'];
export const LIBRARY_CHECKS_PER_ROUTE=WIDTHS.length*CASES.length;
export const LIBRARY_EXPECTED_CHECKS=ROUTES.length*LIBRARY_CHECKS_PER_ROUTE;
export const LIBRARY_REGRESSION_ROUTES=ROUTES.map(r=>'/uz/'+r.section+'/kutubxona/');
const TIMEOUT=8000;
const STALE='synthetic-future-library-id-✓';
const WARNING='Brauzerga yozib bo‘lmadi. Saqlanganlar faqat shu tabda qoladi.';
const pathFor=s=>'/uz/'+s+'/kutubxona/';
const keyFor=s=>'tayanch:'+s+'-kutubxona';
const row=(p,id)=>p.locator('[data-kt-id="'+id+'"]');
const button=(p,id)=>p.locator('[data-kt-saqla="'+id+'"]');
const savedFilter=p=>p.locator('[data-kt-saqlangan-filtr]');
const query=p=>p.locator('input[data-kt-qidiruv]');
const status=p=>p.locator('[data-kt-saqlash-holat]');

// Every polling failure identifies the exact assertion and only public synthetic
// fixture state; no learner storage, account, or private text is logged.
async function waitNamed(p,name,predicate,arg){
  try{
    await p.waitForFunction(predicate,arg,{timeout:TIMEOUT});
  }catch(error){
    const observed=await p.evaluate(()=>{
      const active=document.activeElement;
      return {
        savedCount:document.querySelector('[data-kt-saqlangan-son]')?.textContent,
        visibleIds:Array.from(document.querySelectorAll('.kt-karta:not([hidden])'),e=>e.dataset.ktId),
        pressedSections:Array.from(document.querySelectorAll('button[data-kt-bolim][aria-pressed="true"]'),e=>e.dataset.ktBolim),
        pressedIds:Array.from(document.querySelectorAll('[data-kt-saqla][aria-pressed="true"]'),e=>e.dataset.ktSaqla),
        savedFilter:document.querySelector('[data-kt-saqlangan-filtr]')?.getAttribute('aria-pressed'),
        focusedControl:active?.getAttribute('data-kt-saqla')??active?.id??active?.tagName,
      };
    }).catch(()=>({unavailable:true}));
    throw Error(name+'; observed='+JSON.stringify(observed)+'; '+String(error));
  }
}
async function sectionOnlyButtons(p,selected='hammasi'){
  assert.deepEqual(await p.locator('button[data-kt-bolim][aria-pressed="true"]').evaluateAll(nodes=>nodes.map(e=>e.dataset.ktBolim)),[selected],'category filter selection changed unexpectedly');
  assert.equal(await p.locator('.kt-karta[aria-pressed], .kt-karta.faol').count(),0,'category handler polluted card semantics');
}
async function count(p,expected){
  await waitNamed(p,'saved count expected '+expected,n=>document.querySelector('[data-kt-saqlangan-son]')?.textContent===String(n),expected);
}
async function expectRows(p,ids){
  await waitNamed(p,'visible material IDs expected '+JSON.stringify(ids),ids=>JSON.stringify(Array.from(document.querySelectorAll('.kt-karta:not([hidden])'),x=>x.dataset.ktId))===JSON.stringify(ids),ids);
  assert.equal(await p.locator('[data-kt-bosh]').isVisible(),ids.length===0);
  assert.equal(await p.locator('[data-kt-holat]').textContent(),'Ko‘rsatilmoqda: '+ids.length+' ta material');
}
async function pressed(p,id,yes){
  await waitNamed(p,'bookmark pressed '+id+' expected '+yes,({id,value})=>document.querySelector('[data-kt-saqla="'+id+'"]')?.getAttribute('aria-pressed')===value,{id,value:String(yes)});
  await checkName(p,id);
}
async function checkName(p,id){
  const b=button(p,id);
  const visible=(await b.innerText()).trim();
  const heading=(await row(p,id).locator('h2').innerText()).trim();
  const expected=visible+': '+heading;
  assert.equal(await b.getAttribute('aria-label'),expected);
  if(await b.isVisible()){
    assert.equal(await row(p,id).getByRole('button',{name:expected,exact:true}).count(),1);
  }
}
async function focus(p,locator){
  assert.ok(await locator.evaluate(e=>e===document.activeElement),'expected native focus restoration');
}
async function actualRaw(p,key){
  // Only our exact synthetic key; original storage method is captured before
  // artificial failure injection, so verification itself does not use the stub.
  return p.evaluate(k=>globalThis.__ktQAVerify(k),key);
}
async function stats(p){return p.evaluate(()=>({reads:globalThis.__ktQA.reads,writes:globalThis.__ktQA.writes,events:[...globalThis.__ktQA.events]}));}
function checkedBase(base){
  const u=new URL(base);
  assert.ok(['127.0.0.1','localhost','[::1]'].includes(u.hostname)&&u.protocol==='http:'&&!u.username&&!u.password&&u.pathname==='/'&&!u.search&&!u.hash,
    'library regression requires an ordinary isolated local HTTP fixture');
  return u.origin;
}
async function makeContext(browser,origin,route,width,mode,initial){
  const key=keyFor(route.section),other=keyFor(route.other);
  const otherRaw=JSON.stringify([route.otherId,'synthetic-other-future']);
  const context=await browser.newContext({
    viewport:{width,height:900},colorScheme:'light',reducedMotion:'reduce',serviceWorkers:'block',
    storageState:{cookies:[],origins:[{origin,localStorage:[
      {name:key,value:initial},{name:other,value:otherRaw},{name:'tayanch:mavzu',value:'yorug'},
    ]}]},
  });
  try {
    await context.route('**/*',async r=>{
      const req=r.request(),u=new URL(req.url());
      if(u.origin!==origin||!['GET','HEAD'].includes(req.method())){await r.abort();return;}
      await r.continue();
    });
    await context.addInitScript(({origin,key,other,mode})=>{
      if(location.origin!==origin||window!==window.top)return;
      const get=Storage.prototype.getItem,set=Storage.prototype.setItem;
      const storage=window.localStorage;
      const qa={reads:0,writes:0,events:[]};
      globalThis.__ktQA=qa;
      globalThis.__ktQAVerify=k=>{
        if(k!==key&&k!==other)throw new Error('unexpected synthetic key');
        return get.call(storage,k);
      };
      Storage.prototype.getItem=function(k){
        if(this===storage&&k===key){
          qa.reads++;
          if(mode==='read-denied')throw new DOMException('synthetic read denied','SecurityError');
        }
        return get.call(this,k);
      };
      Storage.prototype.setItem=function(k,v){
        if(this===storage&&k===key){
          qa.writes++;
          if(mode==='quota')throw new DOMException('synthetic quota exceeded','QuotaExceededError');
          if(mode==='read-denied')throw new Error('unexpected write after blocked read');
        }
        return set.call(this,k,v);
      };
      window.addEventListener('storage',e=>{if(e.key===key)qa.events.push(e.newValue);});
    },{origin,key,other,mode});
    return {context,key,other,otherRaw};
  }catch(e){await context.close();throw e;}
}
async function open(ctx,origin,route){
  const page=await ctx.newPage();
  page.setDefaultTimeout(TIMEOUT);
  const response=await page.goto(origin+pathFor(route.section),{waitUntil:'load',timeout:TIMEOUT});
  assert.equal(response?.status(),200);
  assert.equal(page.url(),origin+pathFor(route.section));
  assert.equal(await page.locator('[data-kt-qavat]').getAttribute('data-kt-kalit'),keyFor(route.section));
  assert.equal(await row(page,route.a).count(),1);
  assert.equal(await row(page,route.b).count(),1);
  assert.equal(await row(page,STALE).count(),0);
  assert.equal(await status(page).getAttribute('role'),'status');
  assert.ok(await query(page).isVisible());
  for(const id of [route.a,route.b])await checkName(page,id);
  // Public fixture card DOM order is fixed for the next-focus assertion.
  const order=await page.locator('.kt-karta').evaluateAll(nodes=>nodes.map(n=>n.dataset.ktId));
  assert.ok(order.indexOf(route.a)<order.indexOf(route.b));
  return page;
}
async function axe(p,axeSource,tags){
  await p.addScriptTag({content:axeSource});
  const violations=await p.evaluate(async tags=>(await window.axe.run(document,{runOnly:{type:'tag',values:tags},resultTypes:['violations']})).violations.map(x=>x.id),tags);
  assert.deepEqual(violations,[],'dynamic library accessibility violations');
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'horizontal overflow');
}
async function oneVariant(browser,origin,route,width,axeSource,tags){
  const contexts=[];
  const passed=[];
  let stage='persisted-seed';
  const start=JSON.stringify([route.a,STALE]);
  const newCase=async(mode,initial=start)=>{
    const qa=await makeContext(browser,origin,route,width,mode,initial);
    contexts.push(qa.context);
    const p=await open(qa.context,origin,route);
    return {...qa,p};
  };
  try{
    const normal=await newCase('normal');
    const {p,key,other,otherRaw}=normal;
    await count(p,1);await pressed(p,route.a,true);await pressed(p,route.b,false);
    await sectionOnlyButtons(p);
    assert.equal(await actualRaw(p,key),start);
    assert.equal(await actualRaw(p,other),otherRaw);
    assert.equal(await status(p).textContent(),'');
    passed.push(stage);

    stage='keyboard-saved-filter';
    await button(p,route.b).press('Space');
    await count(p,2);await pressed(p,route.b,true);
    await sectionOnlyButtons(p);
    assert.deepEqual(JSON.parse(await actualRaw(p,key)),[route.a,STALE,route.b]);
    await savedFilter(p).press('Enter');
    assert.equal(await savedFilter(p).getAttribute('aria-pressed'),'true');
    await expectRows(p,[route.a,route.b]);
    await sectionOnlyButtons(p);
    await button(p,route.a).press('Space');
    await expectRows(p,[route.b]);await focus(p,button(p,route.b));await count(p,1);
    await sectionOnlyButtons(p);
    await button(p,route.b).press('Enter');
    await expectRows(p,[]);await focus(p,savedFilter(p));await count(p,0);
    await sectionOnlyButtons(p);
    assert.deepEqual(JSON.parse(await actualRaw(p,key)),[STALE]);
    await axe(p,axeSource,tags);
    await p.locator('[data-kt-tozala]').press('Enter');
    await focus(p,query(p));assert.equal(await savedFilter(p).getAttribute('aria-pressed'),'false');
    assert.equal(await p.locator('[data-kt-bosh]').isVisible(),false);
    // Genuine category buttons must still filter; bookmark activation must not.
    const section=await row(p,route.a).getAttribute('data-kt-bolim');
    const sectionButton=p.locator('button[data-kt-bolim]').filter({hasText:section});
    assert.equal(await sectionButton.count(),1);
    const sectionIds=await p.locator('.kt-karta').evaluateAll((nodes,section)=>nodes.filter(n=>n.dataset.ktBolim===section).map(n=>n.dataset.ktId),section);
    await sectionButton.press('Enter');
    await expectRows(p,sectionIds);await sectionOnlyButtons(p,section);
    await p.locator('button[data-kt-bolim="hammasi"]').press('Enter');
    await sectionOnlyButtons(p);
    passed.push(stage);

    stage='reload-and-cross-tab';
    const q=await open(normal.context,origin,route);
    await count(q,0);
    await p.reload({waitUntil:'load',timeout:TIMEOUT});
    await count(p,0);
    assert.deepEqual(JSON.parse(await actualRaw(p,key)),[STALE]);
    await button(q,route.a).press('Enter');
    await count(p,1);await pressed(p,route.a,true);
    assert.ok((await stats(p)).events.includes(JSON.stringify([STALE,route.a])),'native storage event missing');
    await button(p,route.b).press('Enter');
    await count(q,2);await pressed(q,route.b,true);
    assert.deepEqual(JSON.parse(await actualRaw(q,key)),[STALE,route.a,route.b]);
    assert.equal(await actualRaw(q,other),otherRaw);
    await q.close();
    await normal.context.close();
    passed.push(stage);

    stage='quota-fallback';
    const quota=await newCase('quota');
    await count(quota.p,1);
    await button(quota.p,route.b).press('Space');
    await count(quota.p,2);await pressed(quota.p,route.b,true);
    assert.equal(await button(quota.p,route.a).textContent(),'Saqlangan (shu tabda)');
    await checkName(quota.p,route.a);
    assert.equal(await button(quota.p,route.b).textContent(),'Saqlangan (shu tabda)');
    assert.match(await status(quota.p).textContent(),new RegExp(WARNING));
    assert.equal(await actualRaw(quota.p,quota.key),start);
    assert.equal((await stats(quota.p)).writes,1);
    // Trigger normal browser pageshow listener without changing persisted data;
    // no storage event fabricated, native event exercised in previous case.
    await quota.p.evaluate(()=>window.dispatchEvent(new PageTransitionEvent('pageshow')));
    await count(quota.p,2);
    await button(quota.p,route.a).press('Enter');
    await count(quota.p,1);await pressed(quota.p,route.a,false);
    assert.equal((await stats(quota.p)).writes,1);
    assert.equal(await actualRaw(quota.p,quota.key),start);
    assert.equal(await actualRaw(quota.p,quota.other),quota.otherRaw);
    await quota.p.reload({waitUntil:'load',timeout:TIMEOUT});
    await count(quota.p,1);await pressed(quota.p,route.a,true);await pressed(quota.p,route.b,false);
    await quota.context.close();
    passed.push(stage);

    stage='blocked-read';
    const blocked=await newCase('read-denied');
    await waitNamed(blocked.p,'blocked read warning expected',w=>document.querySelector('[data-kt-saqlash-holat]')?.textContent?.includes(w),WARNING);
    await count(blocked.p,0);
    await button(blocked.p,route.a).press('Space');
    await count(blocked.p,1);
    assert.equal(await button(blocked.p,route.a).textContent(),'Saqlangan (shu tabda)');
    await checkName(blocked.p,route.a);
    await savedFilter(blocked.p).press('Enter');await expectRows(blocked.p,[route.a]);
    await button(blocked.p,route.a).press('Enter');await count(blocked.p,0);
    await expectRows(blocked.p,[]);await focus(blocked.p,savedFilter(blocked.p));
    assert.match(await status(blocked.p).textContent(),new RegExp(WARNING));
    assert.equal((await stats(blocked.p)).writes,0);
    assert.equal(await actualRaw(blocked.p,blocked.key),start);
    assert.equal(await actualRaw(blocked.p,blocked.other),blocked.otherRaw);
    await blocked.context.close();
    passed.push(stage);
    return {route:route.section,width,passed};
  }catch(error){
    return {route:route.section,width,passed,failed:stage,message:error instanceof Error?error.message:String(error)};
  }finally{
    for(const context of contexts)await context.close().catch(()=>{});
  }
}
export async function libraryBrowserRegression(browser,base,axeSource,tags,selectedPaths=LIBRARY_REGRESSION_ROUTES){
  const origin=checkedBase(base);
  assert.ok(Array.isArray(selectedPaths)&&selectedPaths.length>0&&new Set(selectedPaths).size===selectedPaths.length);
  const selected=ROUTES.filter(route=>selectedPaths.includes(pathFor(route.section)));
  assert.equal(selected.length,selectedPaths.length,'unexpected synthetic library route');
  const reports=[];
  for(const route of selected)for(const width of WIDTHS)reports.push(await oneVariant(browser,origin,route,width,axeSource,tags));
  return {expected:selected.length*LIBRARY_CHECKS_PER_ROUTE,passed:reports.reduce((n,r)=>n+r.passed.length,0),reports};
}
// Caller must append per-variant failures to existing JSON and exit nonzero when
// passed!==expected (30). Existing static/other dynamic counts are independent.
