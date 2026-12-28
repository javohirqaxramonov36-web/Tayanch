import test from 'node:test';
import assert from 'node:assert/strict';
import { MEXT_EXAM_COURSE } from '../../../data/topAdmission/mextAcademic.ts';
import type { ExamPrep } from '../../../data/topAdmission/imtihonlar.ts';
const c: ExamPrep = MEXT_EXAM_COURSE;

test('MEXT original historical-sample study: structure and independently solved answer keys', () => {
  const units=c.groups.flatMap(g=>g.units), qs=[...c.topicQuestions,...c.mockQuestions];
  assert.equal(c.id,'mext-natural-a');assert.equal(c.grantSlug,'mext');
  assert.equal(c.groups.length,3);assert.equal(units.length,15);assert.equal(c.topicQuestions.length,30);assert.equal(c.mockQuestions.length,24);
  assert.equal(new Set(qs.map(x=>x.id)).size,54);
  assert.equal(new Set(qs.map(x=>x.question)).size,54);
  const prompts=[...qs.map(x=>x.question),...units.flatMap(u=>[u.worked.prompt,u.practice.prompt])];
  assert.equal(new Set(prompts).size,84);
  assert(units.every(u=>c.topicQuestions.filter(q=>q.topic===u.id).length===2));
  assert(qs.every(q=>units.some(u=>u.id===q.topic)&&q.options.length===4&&new Set(q.options).size===4&&q.correct>=0&&q.correct<4&&q.explanation&&q.source?.pages&&q.source.scope==='supplementary-extension'));
  assert(c.groups.every(g=>c.mockQuestions.filter(q=>g.units.some(u=>u.id===q.topic)).length===8));
  assert(c.sources.length===7&&c.sources.every(s=>s.url.startsWith('https://')&&s.checked==='2026-12-28'));
  const expected=[
  String((3**2-1)/2),String(2-1),String(4*3**4),String(18+15-6),
  '−'+Math.sqrt(13**2-5**2)+'/13','√3/2','(−4,'+(2+8/4)+')','(3,5)',
  String(3*2**2-4),String(2**3),'−'+Math.abs((6-14)/2)+' m/s²',Math.sqrt(2*54/3)+' m/s',
  (18-6)/2+' m/s² east',String(1/.5),2*50+' μN','0',
  4*500/200+' L',450*2/3+' J','1/3','Constructive',
  String(13-3),'Tetrahedral','+'+(-2+4*2),String(8/8+1),
  Math.min(4,9/3)*2+' mol',(.6*18).toFixed(1)+' g',String(-Math.log10(.001)),(.15*2).toFixed(2)+' mol',
  'C₆H₁₂','CH₃OCH₂CH₃',
  String(Math.round(Math.log(1/9)/Math.log(3))).replace('-','−'),Math.sqrt(2*20/10)+' s','Na⁺ (Z=11) and Ne (Z=10)',
  String(6*(-2+(-2+5*(6-1)))/2),String(3**2),'Copper ions are reduced','−3/4',
  (.4*2*.5).toFixed(2)+' N',(2.5*2).toFixed(1)+' mol',
  '('+(-2+12/4)+',1)',60*3/2+' kPa',(.030*.20/.50*1000)+' mL','y=6x−16',
  600/1.5+' nm','Addition polymerization',String(Math.log2(64)-1),'√'+(8**2+(15-10)**2)+' m/s',
  String(8/8),String(Math.floor(40/12)),'It halves',String(15-2-8),
  String((3**2+3)-(1**2+1)),'Increases by '+((350-250)/250*100)+'%',(11.2/56).toFixed(2)+' mol'
  ];
  assert.equal(expected.length,54);
  for(let i=0;i<qs.length;i++)assert.equal(qs[i].options[qs[i].correct],expected[i],qs[i].id);

});
