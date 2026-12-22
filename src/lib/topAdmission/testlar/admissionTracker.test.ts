import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeApplication, cleanRecords, blankProfile, deadlineText, effectiveDeadline, evaluateRules, progress, priorityFor, trackerCSV, validDate, safeUrl, csvCell, type Program } from '../admissionTracker.ts';
import { STARTER_PROGRAMS } from '../admissionTrackerPrograms.ts';
const kf = STARTER_PROGRAMS.find(p=>p.id==='kfupm-sat')!;
test('starter catalog is unique and unknown dates stay blank',()=>{
  assert.equal(STARTER_PROGRAMS.length,6);
  assert.equal(new Set(STARTER_PROGRAMS.map(p=>p.id)).size,6);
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
