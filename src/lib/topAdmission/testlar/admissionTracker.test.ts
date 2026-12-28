import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { makeApplication, cleanRecords, blankProfile, deadlineText, effectiveDeadline, deadlineAlertGroups, taskQueue, type TaskFilter, evaluateRules, progress, priorityFor, trackerCSV, validDate, safeUrl, csvCell, type Program } from '../admissionTracker.ts';
import { STARTER_PROGRAMS } from '../admissionTrackerPrograms.ts';
const kf = STARTER_PROGRAMS.find(p=>p.id==='kfupm-sat')!;
test('starter catalog is unique and unknown dates stay blank',()=>{
  assert.equal(STARTER_PROGRAMS.length,14);
  assert.equal(new Set(STARTER_PROGRAMS.map(p=>p.id)).size,STARTER_PROGRAMS.length);
  for (const id of ['turkiye-burslari','chinese-government-scholarship','qatar-university','kmutt-kisp','heydar-aliyev-international-education-grant']) assert.equal(STARTER_PROGRAMS.find(p=>p.id===id)!.deadline,'');
  for(const p of STARTER_PROGRAMS) if(p.deadline) {assert.equal(validDate(p.deadline),p.deadline);assert.ok(safeUrl(p.deadlineSource));}
});
test('Brunei current call matches the grant record and preserves personal dates',()=>{
  const p=STARTER_PROGRAMS.find(p=>p.id==='brunei-bdgs')!;
  const grant=JSON.parse(readFileSync(new URL('../../../data/topAdmission/grantlar/brunei-bdgs.json',import.meta.url),'utf8'));
  assert.equal(p.deadline,'2027-02-15');
  assert.equal(p.deadline,grant.deadline.qiymat);
  assert.equal(p.deadlineSource,grant.deadline.source_url);
  assert.equal(p.source,'https://www.mfa.gov.bn/scholarships/applications');
  assert.match(p.deadlineNote!,/institution application as well/);
  assert.match(p.funding,/verify|check/i);
  const old=makeApplication({...p,deadline:''},'','','','');
  assert.equal(effectiveDeadline(old,p),'2027-02-15');
  assert.equal(effectiveDeadline({...old,manualDate:true,deadline:'2027-02-10'},p),'2027-02-10');
  assert.equal(old.deadline,'');
});
test('deadline calculations and explicit personal override',()=>{
  const a=makeApplication(kf,'','','2027-02-11','');
  assert.equal(deadlineText(a.deadline,'2027-02-10'),'1 day left');
  assert.equal(deadlineText(a.deadline,'2027-02-11'),'Due today');
  assert.equal(deadlineText(a.deadline,'2027-02-12'),'1 day overdue');
  assert.equal(deadlineText('','2027-02-12'),'Deadline unconfirmed');
  assert.equal(priorityFor(a,a.deadline,'2027-02-05'),'High');
  assert.equal(priorityFor({...a,stage:'Submitted'},a.deadline,'2027-02-05'),'Normal');
  const revised:Program={...kf,deadline:'2027-02-15'};
  assert.equal(effectiveDeadline(a,revised),'2027-02-15');
  assert.equal(effectiveDeadline({...a,manualDate:true},revised),a.deadline);
  assert.equal(validDate('2027-02-30'),'');
});
test('eligibility never treats absent values as matched',()=>{
  const p=blankProfile();
  assert.equal(evaluateRules(kf,p)[0].result,'Not assessed');
  assert.equal(evaluateRules(kf,{...p,sat:'1420'})[0].result,'Meets this criterion');
  assert.equal(evaluateRules(kf,{...p,sat:'1200'})[0].result,'Check mismatch');
  assert.equal(evaluateRules(kf,{...p,sat:'5000'})[0].result,'Not assessed');
  assert.deepEqual(evaluateRules(undefined,p),[]);
});
test('storage normalization and CSV injection prevention',()=>{
  const a=makeApplication(null,'=TEST','France','','javascript:alert(1)');
  assert.equal(a.source,'');assert.equal(progress(a),0);a.tasks[0].done=true;assert.ok(progress(a)>0);
  const cleaned=cleanRecords([a,{...a,id:'new',deadline:'2027-02-30',stage:'unknown',source:'javascript:bad'},null,a]);
  assert.equal(cleaned.length,2);assert.equal((cleaned[1] as typeof a).deadline,'');assert.equal((cleaned[1] as typeof a).stage,'Researching');
  assert.equal(csvCell('=1+2'),'"\'=1+2"');
  assert.match(trackerCSV([a],new Map()),/"'=TEST"/);
});

test('Saudi external routes remain distinct, conditional and date-safe',()=>{
  const ids=['king-saud-external-scholarship','madinah-external-scholarship','jouf-external-scholarship','taibah-external-scholarship'];
  for(const id of ids) {
    const route=STARTER_PROGRAMS.find(p=>p.id===id)!;
    assert.ok(route);
    assert.equal(route.country,'Saudi Arabia');
    assert.equal(route.deadline,'');
    assert.match(route.deadlineNote!,/unconfirmed/i);
    assert.ok(safeUrl(route.source));
    assert.ok(safeUrl(route.deadlineSource));
    assert.equal(makeApplication(route,'','','','').deadline,'');
    assert.ok(route.tasks!.some(t=>/Civil Engineering/.test(t)));
    assert.ok(!route.rules!.some(r=>r.field==='ielts'));
    const grant=JSON.parse(readFileSync(new URL(`../../../data/topAdmission/grantlar/${id}.json`,import.meta.url),'utf8'));
    assert.equal(grant.slug,id);
    assert.ok(grant.universitet);
    assert.equal(grant.deadline.holat,'tasdiqlangan');
    assert.match(grant.deadline.qiymat,/2027\/28/);
  }
  const ksu=STARTER_PROGRAMS.find(p=>p.id===ids[0])!;
  assert.equal(evaluateRules(ksu,{...blankProfile(),sat:'1010'})[0].result,'Meets this criterion');
  assert.equal(evaluateRules(ksu,{...blankProfile(),sat:'1000'})[0].result,'Check mismatch');
  const madinah=STARTER_PROGRAMS.find(p=>p.id===ids[1])!;
  assert.ok(!madinah.rules!.some(r=>r.field==='sat'));
  const jouf=STARTER_PROGRAMS.find(p=>p.id===ids[2])!;
  assert.ok(!jouf.rules!.some(r=>r.field==='sat'));
  assert.match(jouf.deadlineNote!,/placement/);
  assert.match(jouf.deadlineNote!,/4 vs 5/);
  const taibah=STARTER_PROGRAMS.find(p=>p.id===ids[3])!;
  assert.ok(!taibah.rules!.some(r=>r.field==='sat'));
  assert.equal(evaluateRules(taibah,{...blankProfile(),age:'25'})[1].result,'Check mismatch');
});

test('new international leads preserve uncertain fees and distinct dates',()=>{
  const umy=STARTER_PROGRAMS.find(p=>p.id==='umy-international-scholarship')!;
  assert.equal(umy.deadline,'2026-12-31');
  assert.match(umy.deadlineNote!,/May 31 2027/);
  assert.ok(!umy.rules?.some(r=>r.field==='ielts'));
  const az=STARTER_PROGRAMS.find(p=>p.id==='heydar-aliyev-international-education-grant')!;
  const kmutt=STARTER_PROGRAMS.find(p=>p.id==='kmutt-kisp')!;
  assert.equal(az.deadline,''); assert.equal(kmutt.deadline,'');
  assert.match(az.deadlineNote!,/nomination/); assert.match(kmutt.deadlineNote!,/NOT a scholarship deadline/);
  assert.match(kmutt.funding,/all or some/);
  for(const p of [umy,az,kmutt]) {
    const grant=JSON.parse(readFileSync(new URL(`../../../data/topAdmission/grantlar/${p.id}.json`,import.meta.url),'utf8'));
    assert.equal(grant.slug,p.id); assert.ok(grant.qollanma); assert.ok(safeUrl(grant.rasmiy_havola));
  }
});

test('Princeton uses one existing need-based grant ID, separate admissions and aid deadlines',()=>{
  const p=STARTER_PROGRAMS.find(p=>p.id==='princeton-moliyaviy-yordam')!;
  assert.equal(p.deadline,'2027-01-01');assert.match(p.deadlineNote!,/Feb 1, 2027/);
  assert.match(p.funding,/family contribution varies/);
  const g=JSON.parse(readFileSync(new URL('../../../data/topAdmission/grantlar/princeton-moliyaviy-yordam.json',import.meta.url),'utf8'));
  assert.equal(g.deadline.qiymat,'2027-02-01');assert.equal(g.toliq_ehtiyoj,true);assert.ok(!g.toliq_qoplaydi?.qiymat);
  assert.ok(g.qollanma.rasmiy_havolalar.some((x:{url:string})=>x.url.includes('finaidapp.princeton.edu')));
});


test('upcoming deadline alerts cannot be hidden behind overdue records',()=>{
  const today='2026-12-25';
  const make=(name:string,date:string)=>makeApplication(null,name,'',date,'');
  const old=Array.from({length:7},(_,i)=>make('Old '+i,'2026-12-0'+(i+1)));
  const dueToday=make('Today',today), tomorrow=make('Tomorrow','2026-12-26'), edge=make('Within 14','2027-01-08');
  const later=make('Outside window','2027-01-09'), unknown=make('Unknown',''), submitted={...make('Submitted',today),stage:'Submitted' as const};
  const result=deadlineAlertGroups([...old,later,unknown,edge,tomorrow,dueToday,submitted],new Map(),today);
  assert.deepEqual(result.upcoming.map(a=>a.name),['Today','Tomorrow','Within 14']);
  assert.deepEqual(result.overdue.map(a=>a.name),old.map(a=>a.name).reverse());
  assert.deepEqual(result.unknown.map(a=>a.name),['Unknown']);
});
test('deadline alerts respect catalog changes, personal dates and inactive stages',()=>{
  const today='2026-12-25', program={...kf,deadline:'2026-12-30'};
  const selected=makeApplication(program,'','','2026-12-30','');
  const revised={...program,deadline:''};
  const personal={...selected,id:'personal',manualDate:true,deadline:'2026-12-26'};
  const decision={...selected,id:'decision',stage:'Decision' as const};
  const groups=deadlineAlertGroups([selected,personal,decision],new Map([[program.id,revised]]),today);
  assert.deepEqual(groups.upcoming.map(a=>a.id),['personal']);
  assert.deepEqual(groups.unknown.map(a=>a.id),[selected.id]);
  assert.equal(groups.overdue.length,0);
});

test('task queue filters checklist status without changing applications',()=>{
  const a=makeApplication(null,'Alpha fixture','Canada','','');
  const b=makeApplication(null,'Beta fixture','Japan','','');
  a.tasks=a.tasks.slice(0,2); a.tasks[0]={...a.tasks[0],done:true,completed:'2026-12-20'};
  b.tasks=b.tasks.slice(0,1); b.tasks[0]={...b.tasks[0],done:true,completed:''};
  const empty={...makeApplication(null,'Empty fixture','','',''),tasks:[]};
  const input=[b,empty,a],before=JSON.stringify(input);
  const summary=(filter:TaskFilter)=>taskQueue(input,filter).map(({application,tasks,done,total})=>[application.name,tasks.map(t=>t.done),done,total]);
  assert.deepEqual(summary('Open tasks'),[['Alpha fixture',[false],1,2]]);
  assert.deepEqual(summary('Completed tasks'),[['Beta fixture',[true],1,1],['Alpha fixture',[true],1,2]]);
  assert.deepEqual(summary('All tasks'),[['Beta fixture',[true],1,1],['Alpha fixture',[true,false],1,2]]);
  assert.deepEqual(taskQueue([], 'Open tasks'),[]);
  assert.equal(JSON.stringify(input),before);
});
