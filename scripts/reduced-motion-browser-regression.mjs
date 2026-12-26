// PRIVATE standalone hosted Chromium regression; actual local-dist signed-out
// SAT results route, public built-in sample and one synthetic exact storage key.
// No real learner data, live endpoint, device permission or remote socket.
import assert from 'node:assert/strict';
export const REDUCED_MOTION_ROUTE='/uz/sat/vosita/natijalar/';
const WIDTHS=[320,390,1280];
const CASES=['reduced-initial-and-updated','normal-motion-and-filter','pending-observer-preference-switch'];
export const REDUCED_MOTION_EXPECTED_CHECKS=WIDTHS.length*CASES.length;
const TIMEOUT=8000;
const KEY='tayanch:sat-javoblar';
const digit=p=>p.locator('#xato-soni');
const filter=(p,id)=>p.locator('button[data-filtr="'+id+'"]');
function loopback(base){
  const url=new URL(base);
  assert.ok(['127.0.0.1','localhost','[::1]'].includes(url.hostname)&&url.protocol==='http:'&&!url.username&&!url.password&&url.pathname==='/'&&!url.search&&!url.hash,
    'reduced-motion regression requires isolated local HTTP origin');
  return url.origin;
}
async function waitNamed(page,name,predicate,arg){
  try{await page.waitForFunction(predicate,arg,{timeout:TIMEOUT});}
  catch(error){
    const observed=await page.evaluate(()=>{
      const e=document.querySelector('#xato-soni');
      return {number:e?.dataset.raqam,decorative:e?.querySelectorAll('*').length,
        rows:document.querySelectorAll('#qatorlar li').length,
        selected:document.querySelector('button[data-filtr][aria-pressed="true"]')?.dataset.filtr};
    }).catch(()=>({unavailable:true}));
    throw Error(name+'; synthetic state='+JSON.stringify(observed)+'; '+String(error));
  }
}
async function rows(page,count){
  await waitNamed(page,'expected history rows '+count,n=>document.querySelectorAll('#qatorlar li').length===n,count);
}
// Playwright may serialize a paragraph's single numeric text directly or
// beneath one generic node. Reject every other node/value and all extra lines.
export function numericSnapshotMatches(snapshot,value){
  if(!/^\d+$/.test(value))return false;
  const normalized=snapshot.trim().replace(/\r\n/g,'\n');
  const scalar=[value,'"'+value+'"'];
  return scalar.some(v=>[
    'paragraph: '+v,
    '- paragraph: '+v,
    '- paragraph:\n  - generic: '+v,
  ].includes(normalized));
}
async function exactValue(page,value,reduce){
  await waitNamed(page,'expected numeric state '+value+' reduced='+reduce,({value,reduce})=>{
    const e=document.querySelector('#xato-soni');
    return e?.dataset.raqam===value&&(reduce?e.childElementCount===0&&e.textContent===value:
      e.querySelector('.ekranda-yoq')?.textContent===value&&e.querySelector('.raqam-korinish')?.getAttribute('aria-hidden')==='true');
  },{value,reduce});
  assert.equal(await digit(page).locator('*').count(),reduce?0:14);
  const aria=await digit(page).ariaSnapshot();
  assert.ok(numericSnapshotMatches(aria,value),'numeric accessibility tree must contain only the current value');
  const attrs=await digit(page).evaluate(e=>({id:e.id,tag:e.tagName,role:e.getAttribute('role'),live:e.getAttribute('aria-live')}));
  assert.deepEqual(attrs,{id:'xato-soni',tag:'P',role:null,live:null});
  assert.equal(await page.locator('section[aria-label="Practice test summary"]').count(),1);
  assert.equal(await page.locator('#an-holat').getAttribute('role'),'status');
  assert.equal(await page.locator('#an-holat').getAttribute('aria-live'),'polite');
}
async function makeContext(browser,origin,width,reduce,{height=900,observe=false}={}){
  const context=await browser.newContext({viewport:{width,height},colorScheme:'light',
    reducedMotion:reduce?'reduce':'no-preference',serviceWorkers:'block',permissions:[],
    storageState:{cookies:[],origins:[]}});
  const meter={socketAttempts:0};
  try{
    await context.route('**/*',async route=>{
      const req=route.request(),url=new URL(req.url());
      if(url.origin!==origin||!['GET','HEAD'].includes(req.method())){await route.abort();return;}
      await route.continue();
    });
    await context.routeWebSocket('**/*',async ws=>{meter.socketAttempts++;await ws.close({code:1000,reason:'synthetic offline fixture'});});
    if(observe){
      // Observe the real browser IO API for this exact public element only.
      // Native methods/callbacks and geometry are not altered or simulated.
      await context.addInitScript(({origin})=>{
        if(location.origin!==origin||window!==window.top)return;
        const proto=IntersectionObserver.prototype;
        const nativeObserve=proto.observe,nativeUnobserve=proto.unobserve;
        const qa={observed:0,unobserved:0,active:false};
        globalThis.__tayanchNumericObserverQA=qa;
        proto.observe=function(el){
          if(el.id==='xato-soni'){qa.observed++;qa.active=true;}
          return nativeObserve.call(this,el);
        };
        proto.unobserve=function(el){
          if(el.id==='xato-soni'){qa.unobserved++;qa.active=false;}
          return nativeUnobserve.call(this,el);
        };
      },{origin});
    }
    return {context,meter};
  }catch(e){await context.close();throw e;}
}
async function open(c,origin,reduce){
  const p=await c.newPage();p.setDefaultTimeout(TIMEOUT);
  const response=await p.goto(origin+REDUCED_MOTION_ROUTE,{waitUntil:'load',timeout:TIMEOUT});
  assert.equal(response?.status(),200);assert.equal(p.url(),origin+REDUCED_MOTION_ROUTE);
  assert.equal(await p.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches),reduce);
  const fixture=await p.locator('#namuna-data').evaluate(e=>JSON.parse(e.textContent));
  assert.deepEqual(fixture.map(x=>x.id),['n1','n2','n3','n4','n5']);
  assert.equal(fixture.filter(x=>!x.togri).length,3);
  assert.equal(await p.evaluate(key=>localStorage.getItem(key),KEY),null);
  await rows(p,5);
  assert.equal(await p.locator('#namuna-pill').isVisible(),true);
  return p;
}
async function selected(p,id,count){
  await rows(p,count);
  assert.equal(await filter(p,id).getAttribute('aria-pressed'),'true');
  assert.equal(await p.locator('button[data-filtr][aria-pressed="true"]').count(),1);
}
async function oneWidth(browser,origin,width){
  const contexts=[];const passed=[];
  let stage=CASES[0];
  const make=async(reduce,options)=>{
    const qa=await makeContext(browser,origin,width,reduce,options);
    contexts.push(qa.context);
    return {...qa,p:await open(qa.context,origin,reduce)};
  };
  try{
    const reduced=await make(true);
    await exactValue(reduced.p,'3',true);
    await filter(reduced.p,'xato').press('Enter');await selected(reduced.p,'xato',3);await exactValue(reduced.p,'3',true);
    await filter(reduced.p,'togri').press('Space');await selected(reduced.p,'togri',2);await exactValue(reduced.p,'3',true);
    // Update from public built-in demo rows only. Fresh isolated context; never
    // copy, read or alter any real learner's answers or other storage key.
    await reduced.p.evaluate(key=>{
      const sample=JSON.parse(document.querySelector('#namuna-data').textContent);
      localStorage.setItem(key, JSON.stringify([sample[0],sample[1]]));
    },KEY);
    await filter(reduced.p,'hammasi').press('Enter');await selected(reduced.p,'hammasi',2);
    assert.equal(await reduced.p.locator('#namuna-pill').isVisible(),false);
    await exactValue(reduced.p,'1',true);
    await filter(reduced.p,'xato').press('Space');await selected(reduced.p,'xato',1);await exactValue(reduced.p,'1',true);
    assert.equal(reduced.meter.socketAttempts,0);
    await reduced.context.close();passed.push(stage);

    stage=CASES[1];
    const normal=await make(false);
    await exactValue(normal.p,'3',false);
    await digit(normal.p).scrollIntoViewIfNeeded();
    await waitNamed(normal.p,'normal digit moved to value 3',()=>document.querySelector('#xato-soni .raqam-lenta')?.style.transform==='translateY(-30%)');
    await filter(normal.p,'xato').press('Enter');await selected(normal.p,'xato',3);await exactValue(normal.p,'3',false);
    await filter(normal.p,'togri').press('Space');await selected(normal.p,'togri',2);await exactValue(normal.p,'3',false);
    assert.equal(normal.meter.socketAttempts,0);
    await normal.context.close();passed.push(stage);

    stage=CASES[2];
    // Short real viewport guarantees the below-fold local history counter can
    // be observed before any scrolling. An explicit assertion fails closed
    // if future layout changes make it visible rather than pretending pending.
    const pending=await make(false,{height:200,observe:true});
    await exactValue(pending.p,'3',false);
    const before=await pending.p.evaluate(()=>{
      const e=document.querySelector('#xato-soni'),qa=globalThis.__tayanchNumericObserverQA;
      return {...qa,offscreen:e.getBoundingClientRect().top>=innerHeight,
        initial:e.querySelector('.raqam-lenta').style.transform};
    });
    assert.ok(before.active&&before.observed>0&&before.offscreen,'expected native pending offscreen numeric observation');
    assert.match(before.initial,/^translateY\(-?0%\)$/);
    await pending.p.emulateMedia({reducedMotion:'reduce'});
    assert.equal(await pending.p.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches),true);
    // Programmatic click specifically for cancellation without scrolling into
    // view; native keyboard filter interaction was exercised above.
    await pending.p.evaluate(()=>document.querySelector('button[data-filtr="xato"]').click());
    await selected(pending.p,'xato',3);await exactValue(pending.p,'3',true);
    const after=await pending.p.evaluate(()=>({...globalThis.__tayanchNumericObserverQA}));
    assert.equal(after.active,false);assert.ok(after.unobserved>before.unobserved);
    assert.equal(after.observed,before.observed);
    await digit(pending.p).scrollIntoViewIfNeeded();
    await pending.p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
    await exactValue(pending.p,'3',true);
    // Restore normal preference and re-render through a real native key event.
    await pending.p.emulateMedia({reducedMotion:'no-preference'});
    await filter(pending.p,'togri').press('Enter');await selected(pending.p,'togri',2);
    await exactValue(pending.p,'3',false);
    assert.equal(pending.meter.socketAttempts,0);
    await pending.context.close();passed.push(stage);
    return {width,passed};
  }catch(error){
    return {width,passed,failed:stage,message:error instanceof Error?error.message:String(error)};
  }finally{
    for(const context of contexts)await context.close().catch(()=>{});
  }
}
export async function reducedMotionBrowserRegression(browser,base){
  const origin=loopback(base),reports=[];
  for(const width of WIDTHS)reports.push(await oneWidth(browser,origin,width));
  return {expected:REDUCED_MOTION_EXPECTED_CHECKS,passed:reports.reduce((n,r)=>n+r.passed.length,0),reports};
}
// Existing CI integration, if approved, must separately count 9 expected,
// append missing route/stage failures to existing JSON and fail nonzero.
// This measures DOM/state semantics, not timing, FPS, LCP or screen-reader audio.
