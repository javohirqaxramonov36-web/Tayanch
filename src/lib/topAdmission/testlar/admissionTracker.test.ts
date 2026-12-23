import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { makeApplication, cleanRecords, blankProfile, deadlineText, effectiveDeadline, evaluateRules, progress, priorityFor, trackerCSV, validDate, safeUrl, csvCell, type Program } from '../admissionTracker.ts';
import { STARTER_PROGRAMS } from '../admissionTrackerPrograms.ts';
const kf = STARTER_PROGRAMS.find(p=>p.id==='kfupm-sat')!;
test('starter catalog is unique and unknown dates stay blank',()=>{
  assert.equal(STARTER_PROGRAMS.length,10);
  assert.equal(new Set(STARTER_PROGRAMS.map(p=>p.id)).size,STARTER_PROGRAMS.length);
  assert.equal(STARTER_PROGRAMS.find(p=>p.id==='brunei-bdgs')!.deadline,'');
  for(const p of STARTER_PROGRAMS) if(p.deadline) {assert.equal(validDate(p.deadline),p.deadline);assert.ok(safeUrl(p.deadlineSource));}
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
