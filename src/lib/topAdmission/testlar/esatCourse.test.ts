import assert from 'node:assert/strict';
import test from 'node:test';
import { ESAT_EXAM_COURSE as e } from '../../../data/topAdmission/esatMathPhysics.ts';

test('ESAT original study course has distinct units, questions and checked answer keys', () => {
  const t=e.topicQuestions,m=e.mockQuestions,all=[...t,...m],units=e.groups.flatMap(g=>g.units);
  assert.equal(e.groups.length,3);assert(e.groups.every(g=>g.units.length===4));assert.equal(t.length,24);assert.equal(m.length,12);
  assert.equal(new Set(all.map(q=>q.id)).size,36);assert.equal(new Set(all.map(q=>q.question)).size,36);
  for(const u of units){assert.equal(t.filter(q=>q.topic===u.id).length,2);assert.equal(m.filter(q=>q.topic===u.id).length,1);assert(u.lesson&&u.worked.prompt&&u.worked.solution&&u.practice.prompt&&u.practice.solution)}
  for(const q of all){assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert(Number.isInteger(q.correct)&&q.correct>=0&&q.correct<=3);assert(units.some(u=>u.id===q.topic));assert(q.explanation&&q.source?.pages&&q.source.scope==='syllabus-overlap')}
  for (const list of [t,m]) for (let k=0;k<4;k++) assert.equal(list.filter(q=>q.correct===k).length,list.length/4);
  for (const u of units) assert.equal(new Set(t.filter(q=>q.topic===u.id).map(q=>q.correct)).size,2);
  assert(m.some((q,i)=>i>0&&q.correct===m[i-1].correct),'mixed answer positions must not follow a repeated ABCD pattern');
  const near=(x:number,y:number)=>Math.abs(x-y)<1e-10;const evalQuad=(x:number)=>x*x-x-6;
  const expected=[
  String(1.8*1000/(15*60)),
  '7.35 ≤ m < 7.45',
  String(30*20**2),
  'Unchanged',
  'x<'+((10-4)/-3),
  '('+((7+5)/3)+','+(2*((7+5)/3)-5)+')',
  Math.sqrt(13**2-5**2)+' m',
  '5/33',
  String(10**2/4),
  String(2*2**3-2**2+5),
  String(Array.from({length:5},(_,i)=>3*2**i).reduce((a,b)=>a+b,0)),
  String(4*2**3),
  String(Math.hypot(3,4)),
  String(7**2+8**2-7*8),
  String(9*2**2-10*2),
  String((2*3**2+3)-(2*1**2+1)),
  Math.sqrt(3**2+2*2*10)+' m/s',
  (3*4/(3+1))+' m/s',
  12000/(5*400)+' °C',
  150*8/3+' kPa',
  9*9/3+' W',
  16*500/200+' V',
  'Halves',
  String(6400/2**3),
  '2.4×10⁻⁴',
  '[−2,3]',
  12/.04+' N/m',
  70/(1-.125)+' cm',
  String(Array.from({length:4}).reduce<number>(n=>2*n+1,1)),
  20*5*10/4+' W',
  String(5-(((-3-5)/(5-1))*1)),
  '2π cm',
  6/6+6/3+' A',
  String([4,4,6,8,10,16].reduce((a,b)=>a+b)/6),
  String(2**2-4*2+9),
  330*.4/2+' m'];
  assert(near(7.4-.05,7.35)&&near(7.4+.05,7.45));assert(near(1.25*.8,1));assert(near((5/12)*(4/11),5/33));assert(near(.06*.004,2.4e-4));assert(evalQuad(-2)===0&&evalQuad(3)===0&&evalQuad(0)<0&&evalQuad(4)>0&&evalQuad(-3)>0);assert(near(6*Math.PI/3,2*Math.PI));assert(near((.5/1),.5));
  for(let i=0;i<all.length;i++)assert.equal(all[i].options[all[i].correct].replaceAll('−','-'),expected[i].replaceAll('−','-'),all[i].id);
});
