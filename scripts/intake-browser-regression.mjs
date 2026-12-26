// Hosted local-build regression for independently sourced catalog admission windows.
import assert from 'node:assert/strict';
const WIDTHS=[320,390,1280];
const PREFIX='/uz/top-admission/grantlar/';
const FIXTURES={
  "mbzuai-graduate-msc-scholarship": [
    {
      "label": "Grant qabuli",
      "rows": [
        [
          "Fall 2027 Computational Biology MSc",
          "Ochiq",
          "2026-09-30",
          "2027-01-22",
          "https://mbzuai.ac.ae/admissions/graduate-masters-admissions/",
          [
            "2026-12-24",
            "2026-12-24",
            "2026-12-24",
            "2026-12-24"
          ]
        ],
        [
          "Fall 2027 MSc Human-Computer Interaction",
          "Ochiq",
          "2026-11-23",
          "2027-02-28",
          "https://mbzuai.ac.ae/admissions/graduate-masters-admissions/",
          [
            "2026-12-24",
            "2026-12-24",
            "2026-12-24",
            "2026-12-24"
          ]
        ]
      ]
    }
  ],
  "nthu-international-student-scholarship": [
    {
      "label": "Grant qabuli",
      "rows": [
        [
          "Fall 2027 xalqaro bakalavr scholarship",
          "Ochiq",
          "2026-11-12",
          "2027-01-25",
          "https://oga.site.nthu.edu.tw/var/file/524/1524/img/4527/ApplicationGuidelinesforFall2027%28UG%29.pdf#page=42",
          [
            "2026-12-26",
            "2026-12-26",
            "2026-12-26",
            "2026-12-26"
          ]
        ],
        [
          null,
          "Tekshirilmoqda",
          null,
          null,
          null,
          [
            null,
            null,
            null,
            null
          ]
        ]
      ]
    },
    {
      "label": "Universitet qabuli",
      "rows": [
        [
          "Fall 2027 xalqaro bakalavr admission",
          "Ochiq",
          "2026-11-12",
          "2027-01-25",
          "https://oga.site.nthu.edu.tw/p/406-1524-316887%2Cr8948.php?Lang=en",
          [
            "2026-12-24",
            "2026-12-24",
            "2026-12-24",
            "2026-12-24"
          ]
        ],
        [
          "Fall 2027 magistratura admission (Taiwan vaqti 15:00 gacha; scholarship sanasi emas)",
          "Ochiq",
          "2026-12-15",
          "2027-02-25",
          "https://oga.site.nthu.edu.tw/p/406-1524-318969%2Cr8947.php?Lang=en",
          [
            "2026-12-26",
            "2026-12-26",
            "2026-12-26",
            "2026-12-26"
          ]
        ]
      ]
    }
  ],
  "tampere-tuition-fee-scholarships": [
    {
      "label": "Universitet qabuli",
      "rows": [
        [
          "Fall 2027 inglizcha magistratura (bakalavr oynasi 7–21 yanvar)",
          "Ochiq",
          "2026-12-14",
          "2027-01-07",
          "https://www.tuni.fi/en/tau/masters-programmes/applying",
          [
            "2026-12-24",
            "2026-12-24",
            "2026-12-24",
            "2026-12-24"
          ]
        ],
        [
          "Fall 2027 inglizcha bakalavr",
          "Ochilishi kutilmoqda",
          "2027-01-07",
          "2027-01-21",
          "https://www.tuni.fi/en/tau/bachelors-programmes/applying",
          [
            "2026-12-24",
            "2026-12-24",
            "2026-12-24",
            "2026-12-24"
          ]
        ]
      ]
    }
  ],
  "tu-graz-high-potentials": [
    {
      "label": "Grant qabuli",
      "rows": [
        [
          "2027 MSc",
          "Ochiq",
          null,
          "2027-02-15",
          "https://www.tugraz.at/en/studying-and-teaching/studying-at-tu-graz/prospective-students/financial-matters/scholarships-for-students/scholarships-tu-graz-high-potentials",
          [
            "2026-12-24",
            "2026-12-24",
            null,
            "2026-12-24"
          ]
        ],
        [
          "2027/28 BSc",
          "Ochilishi kutilmoqda",
          "2027-05-05",
          "2027-07-07",
          "https://www.tugraz.at/en/studying-and-teaching/studying-at-tu-graz/prospective-students/financial-matters/scholarships-for-students/application-bachelors-scholarships",
          [
            "2026-12-24",
            "2026-12-24",
            "2026-12-24",
            "2026-12-24"
          ]
        ]
      ]
    }
  ],
  "umy-international-scholarship": [
    {
      "label": "Grant qabuli",
      "rows": [
        [
          "2027/28 (Batch 2 va keyingi oynalar)",
          "Ochiq",
          "2026-10-05",
          "2026-12-31",
          "https://internationaladmissions.umy.ac.id/",
          [
            "2026-12-24",
            "2026-12-24",
            "2026-12-24",
            "2026-12-24"
          ]
        ],
        [
          "Batch 3",
          "Ochilishi kutilmoqda",
          "2027-01-01",
          "2027-03-31",
          "https://internationaladmissions.umy.ac.id/",
          [
            "2026-12-24",
            "2026-12-24",
            "2026-12-24",
            "2026-12-24"
          ]
        ],
        [
          "Batch 4",
          "Ochilishi kutilmoqda",
          "2027-04-01",
          "2027-05-31",
          "https://internationaladmissions.umy.ac.id/",
          [
            "2026-12-24",
            "2026-12-24",
            "2026-12-24",
            "2026-12-24"
          ]
        ]
      ]
    }
  ],
  "turkiye-burslari": []
};
export const INTAKE_REGRESSION_ROUTES=Object.freeze(Object.keys(FIXTURES).map(slug=>PREFIX+slug+'/'));
export const INTAKE_EXPECTED_CHECKS=18;
const DATE='2026-12-26', TIMEOUT=8000, LIMIT=20000, CLOSE_LIMIT=3000;
function bounded(promise,ms){
 let timer;
 return Promise.race([promise,new Promise((_,reject)=>{timer=setTimeout(()=>{const e=Error('Intake QA deadline');e.code='QA_DEADLINE';reject(e)},ms)})]).finally(()=>clearTimeout(timer));
}
function origin(value){
 const u=new URL(value);
 assert(u.protocol==='http:'&&u.hostname==='127.0.0.1'&&u.port&&u.pathname==='/'&&!u.username&&!u.password&&!u.search&&!u.hash);
 return u.origin;
}
const dateText=v=>v.split('-').reverse().join('.');
const fixedDate=day=>new Date(day+'T12:00:00Z');
async function readGroup(page){
 return page.locator('#qabul-oynalari .gq-oyna-guruh').evaluateAll(groups=>groups.map(g=>({
  label:g.querySelector(':scope > h3')?.textContent.trim(),
  rows:[...g.querySelectorAll(':scope > ol > li')].map(li=>[...li.querySelectorAll(':scope > dl > div')].map(div=>{
    const dd=div.querySelector('dd');
    return {label:div.querySelector('dt')?.textContent.trim(),value:dd.querySelector('.fakt-qiymat')?.textContent.trim()??null,
      missing:dd.querySelector('.fakt-yoq')?.textContent.trim()??null,
      status:dd.querySelector('[data-grant-vaqt]')?.textContent.trim()??null,
      source:dd.querySelector('.fakt-meta a')?.getAttribute('href')??null,
      checked:dd.querySelector('.fakt-meta time')?.getAttribute('datetime')??null};
  }))
 })));
}
function verifyGroups(actual,expected){
 assert.equal(actual.length,expected.length,'group count');
 for(let g=0;g<expected.length;g++){
  const {label,rows}=expected[g], got=actual[g];
  assert.equal(got.label,label,'group label');assert.equal(got.rows.length,rows.length,'window count');
  for(let i=0;i<rows.length;i++){
   const [name,status,start,end,source,checkedDates]=rows[i], fields=got.rows[i];
   assert.deepEqual(fields.map(x=>x.label),[String(i+1)+'-oyna','Joriy holat',...(start||end?['Ochilishi','Yakuni']:['Muddat'])],'row labels');
   assert.equal(fields[0].value,name,'official window identity');
   assert.equal(fields[1].status,status,'individual status');
   if(name===null){
    assert.equal(fields[0].missing,'Maʼlumot tekshirilmoqda');assert.equal(fields[0].source,null);
    assert.equal(fields[1].value,null);assert.equal(fields[1].source,null);
   }else for(const [index,field] of fields.slice(0,2).entries()){
    assert.equal(field.source,source,'official source identity');
    assert.equal(field.checked,checkedDates[index],'exact source verification date');
   }
   const assertDate=(field,date,checkedDate)=>{
    assert.equal(field.value,date?dateText(date):null,'exact displayed date');
    if(date){assert.equal(field.source,source);assert.equal(field.checked,checkedDate,'exact date verification date');}
    else{assert.equal(field.missing,'Maʼlumot tekshirilmoqda');assert.equal(field.source,null);}
   };
   assertDate(fields[2],start,checkedDates[2]);
   if(start||end)assertDate(fields[3],end,checkedDates[3]);
  }
 }
}
async function time(page,day){
 await page.clock.setFixedTime(fixedDate(day));
 await page.evaluate(()=>window.dispatchEvent(new Event('focus')));
 await page.waitForFunction(day=>document.querySelector('[data-grant-vaqt-sana]')?.dateTime===day,day,{timeout:TIMEOUT});
}
async function overflowSnapshot(page){
 return page.evaluate(()=>{
  const viewport=innerWidth,root=document.documentElement,body=document.body,sx=scrollX,documentWidth=root.scrollWidth;
  const round=n=>Math.round(n*10)/10;
  const sizing=['main','.ichki','#qabul-oynalari'].flatMap(selector=>{
   const el=document.querySelector(selector);if(!el)return [];
   const r=el.getBoundingClientRect();
   return [{selector,left:round(r.left+sx),right:round(r.right+sx),client:el.clientWidth,scroll:el.scrollWidth}];
  });
  const metrics={viewport,documentWidth,rootClient:root.clientWidth,bodyClient:body.clientWidth,bodyScroll:body.scrollWidth,scrollX:sx,bodyLeft:round(body.getBoundingClientRect().left+sx),bodyRight:round(body.getBoundingClientRect().right+sx),sizing};
  if(documentWidth<=viewport+1)return {...metrics,contributors:[]};
  const cls=el=>typeof el.className==='string'?el.className.slice(0,100):'';
  const rows=[...document.querySelectorAll('*')].flatMap(el=>{
   if(el===root||el===body)return [];
   const r=el.getBoundingClientRect(),client=el.clientWidth,scroll=el.scrollWidth,style=getComputedStyle(el);
   if(r.width<=0||r.height<=0||style.visibility==='hidden'||style.position==='fixed')return [];
   let left=r.left+sx,right=r.right+sx;
   const rawRight=style.overflowX==='visible'?Math.max(right,left+el.clientLeft+scroll):right;
   if(rawRight<=viewport+1)return [];
   let effectiveRight=rawRight,effectiveLeft=left,clipped=false;
   for(let a=el.parentElement;a&&a!==body&&a!==root;a=a.parentElement){
    const as=getComputedStyle(a);
    if(as.position==='fixed'||as.visibility==='hidden')return [];
    if(['hidden','clip','auto','scroll'].includes(as.overflowX)){
     const ar=a.getBoundingClientRect(),al=ar.left+sx+a.clientLeft,ap=Math.max(0,a.clientWidth);
     effectiveLeft=Math.max(effectiveLeft,al);effectiveRight=Math.min(effectiveRight,al+ap);clipped=true;
    }
   }
   if(effectiveRight<=viewport+1||effectiveRight<=effectiveLeft)return [];
   return [{tag:el.tagName.toLowerCase(),className:cls(el),parentClass:el.parentElement?cls(el.parentElement):'',left:round(left),right:round(right),rawRight:round(rawRight),effectiveRight:round(effectiveRight),width:round(r.width),client,scroll,clipped}];
  });
  return {...metrics,contributors:rows.sort((a,b)=>b.effectiveRight-a.effectiveRight||(b.scroll-b.client)-(a.scroll-a.client)).slice(0,12)};
 });
}
async function visit(page,base,route,axeSource,tags){
 page.setDefaultTimeout(TIMEOUT);page.setDefaultNavigationTimeout(TIMEOUT);
 await page.clock.setFixedTime(fixedDate(DATE));
 const response=await page.goto(base+route,{waitUntil:'load'});
 assert.equal(response?.status(),200);assert.equal(page.url(),base+route);
 await time(page,DATE);
 const slug=route.slice(PREFIX.length,-1), fixtures=FIXTURES[slug];
 const section=page.locator('#qabul-oynalari'), jump=page.locator('#ariza-qadam a[href="#qabul-oynalari"]');
 let preJump=null,postJump=null;
 assert.equal(await page.locator('[data-grant-guide]').count(),1);
 if(fixtures.length===0){assert.equal(await section.count(),0);assert.equal(await jump.count(),0);}
 else{
  assert.equal(await section.count(),1);assert.equal(await section.getAttribute('aria-labelledby'),'qabul-oynalari-h');
  assert.equal(await section.locator('h2').innerText(),'Alohida qabul oynalari');
  assert.match(await section.innerText(),/Tartib ustuvorlik yoki moslikni anglatmaydi/);
  verifyGroups(await readGroup(page),fixtures);
  for(const g of fixtures){
   const summary=page.locator('dl.gq-maydon > div').filter({has:page.getByText(g.label+' (umumiy holat)',{exact:true})});
   assert.equal(await summary.count(),1);
   assert.equal(await summary.locator('[data-grant-vaqt]').innerText(),'Ochiq');
   assert.equal(await summary.locator('.fakt-qiymat').count(),0);
  }
  if(slug==='nthu-international-student-scholarship'){
   const unknown=section.locator('.gq-oyna-guruh').nth(0).locator('ol > li').nth(1);
   assert(!((await unknown.innerText()).includes('Fall 2027 magistratura scholarship oynasi tasdiqlanmagan')));
   assert.equal(await unknown.locator('.fakt-qiymat').count(),0);
   assert.equal(await unknown.locator('a,time').count(),0);
   assert.equal(await unknown.locator('dt').count(),3);
   const note=page.locator('dl.gq-maydon > div').filter({has:page.getByText('Muddat izohi',{exact:true})});
   assert.match(await note.innerText(),/Magistratura scholarship sanasi alohida tasdiqlanmagan\./);
   await time(page,'2027-01-26');
   const changed=structuredClone(fixtures);changed[0].rows[0][1]='Yopilgan';changed[1].rows[0][1]='Yopilgan';
   verifyGroups(await readGroup(page),changed);
   assert.equal(await page.locator('dl.gq-maydon > div').filter({has:page.getByText('Grant qabuli (umumiy holat)',{exact:true})}).locator('[data-grant-vaqt]').innerText(),'Tekshirilmoqda');
   assert.equal(await page.locator('dl.gq-maydon > div').filter({has:page.getByText('Universitet qabuli (umumiy holat)',{exact:true})}).locator('[data-grant-vaqt]').innerText(),'Ochiq');
   await time(page,DATE);
  }
  if(slug==='umy-international-scholarship'){
   await time(page,'2027-01-01');
   const changed=structuredClone(fixtures);changed[0].rows[0][1]='Yopilgan';changed[0].rows[1][1]='Ochiq';
   verifyGroups(await readGroup(page),changed);
   await time(page,DATE);
  }
  preJump=await overflowSnapshot(page);
  assert.equal(await jump.count(),1);await jump.focus();await jump.press('Enter');
  assert.equal(page.url(),base+route+'#qabul-oynalari');assert.equal(await section.isVisible(),true);
  postJump=await overflowSnapshot(page);
  await page.addScriptTag({content:axeSource});
  const rules=await page.evaluate(async tags=>(await axe.run(document.querySelector('#qabul-oynalari'),{runOnly:{type:'tag',values:tags}})).violations.map(v=>v.id),tags);
  assert.deepEqual(rules,[],'scoped axe rules');
 }
 const final=await overflowSnapshot(page);
 if([preJump,postJump,final].some(s=>s&&s.documentWidth>s.viewport+1)){const e=Error('horizontal overflow');e.overflow={preJump,postJump,final};throw e;}
}
export async function intakeBrowserRegression(browser,base,axeSource,tags,selected=INTAKE_REGRESSION_ROUTES){
 base=origin(base);assert(typeof axeSource==='string'&&axeSource.length&&Array.isArray(tags)&&tags.length);
 assert(Array.isArray(selected)&&selected.length&&new Set(selected).size===selected.length&&selected.every(x=>INTAKE_REGRESSION_ROUTES.includes(x)));
 const reports=[],expected=selected.length*WIDTHS.length;
 for(const width of WIDTHS)for(const route of selected){
  let context,aborted=false;const report={width,route,passed:false,fatal:false,failed:null,blockedMutation:0,blockedWebSockets:0,errors:0};
  try{
   await bounded((async()=>{
    const c=await browser.newContext({viewport:{width,height:900},permissions:[],serviceWorkers:'block'});
    if(aborted){await c.close();throw Error('Late context discarded');}context=c;
    await c.route('**/*',async r=>{
     const req=r.request();if(!['GET','HEAD'].includes(req.method())){report.blockedMutation++;return r.abort();}
     if(new URL(req.url()).origin!==base||req.resourceType()==='media')return r.abort();
     return r.continue();
    });
    assert.equal(typeof c.routeWebSocket,'function');
    await c.routeWebSocket('**/*',async ws=>{report.blockedWebSockets++;await ws.close({code:1008,reason:'Intake QA forbids WebSockets'});});
    const p=await c.newPage();p.on('pageerror',()=>report.errors++);
    await visit(p,base,route,axeSource,tags);
    assert.equal(report.blockedMutation+report.blockedWebSockets+report.errors,0,'unexpected runtime attempts');
   })(),LIMIT);
   report.passed=true;
  }catch(e){report.failed=String(e?.code==='QA_DEADLINE'?'deadline':e?.message??e).slice(0,300);report.fatal=e?.code==='QA_DEADLINE';if(e?.overflow)report.overflow=e.overflow;}
  finally{
   aborted=true;
   if(context)try{await bounded(context.close(),CLOSE_LIMIT);}catch{report.fatal=true;report.passed=false;report.failed='Uncertain context cleanup';}
  }
  reports.push(report);if(report.fatal)return {expected,passed:reports.filter(r=>r.passed).length,reports};
 }
 return {expected,passed:reports.filter(r=>r.passed).length,reports};
}
