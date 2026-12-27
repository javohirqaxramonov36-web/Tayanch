import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CSCA_EXAM_COURSE } from '../../../data/topAdmission/cscaMathPhysics.ts';
import { EXAM_PREP, examsForGrant } from '../../../data/topAdmission/imtihonlar.ts';

test('CSCA original practice has balanced coverage, unique choices and honest scope', () => {
  const e=CSCA_EXAM_COURSE;
  assert.equal(EXAM_PREP.filter(x=>x.id===e.id).length,1);
  assert.equal(examsForGrant('chinese-government-scholarship').filter(x=>x.id===e.id).length,1);
  assert.equal(e.groups.length,2);
  const units=e.groups.flatMap(g=>g.units);
  assert.equal(units.length,16);
  assert.equal(new Set(units.map(u=>u.id)).size,16);
  assert.equal(e.topicQuestions.length,32);
  assert.equal(e.mockQuestions.length,24);
  const qs=[...e.topicQuestions,...e.mockQuestions];
  assert.equal(new Set(qs.map(q=>q.id)).size,56);
  const ids=new Set(units.map(u=>u.id));
  for(const q of qs){
    assert(ids.has(q.topic));
    assert.equal(q.options.length,4);
    assert.equal(new Set(q.options).size,4);
    assert(Number.isInteger(q.correct)&&q.correct>=0&&q.correct<4);
    assert(q.explanation.length>8);
    assert(q.source?.scopeText?.includes('not an official'));
  }
  for(const u of units) assert.equal(e.topicQuestions.filter(q=>q.topic===u.id).length,2);
  for(const bank of [e.topicQuestions,e.mockQuestions]){
    for(const prefix of ['cm-','cp-']){
      const subset=bank.filter(q=>q.topic.startsWith(prefix));
      assert.equal(subset.length,bank.length/2);
      assert.deepEqual([0,1,2,3].map(k=>subset.filter(q=>q.correct===k).length),Array(4).fill(subset.length/4));
    }
  }
  assert.equal(e.sources.length,5);
  assert(e.sources.every(s=>new URL(s.url).protocol==='https:'));
  assert.match(e.officialNote,/48 objective multiple-choice questions in 60 minutes/);
  assert.match(e.officialNote,/RMB 450 for one subject and RMB 700 for two or more/);
  assert.match(e.officialNote,/24-question mixed practice is not a full official exam/);
  assert.match(e.officialNote,/Tayanch practice is free and does not register or pay/);
});

test('CSCA answer choices match independent algebra, mechanics and conceptual checks', () => {
  const e=CSCA_EXAM_COURSE;
  const answer=(id:string)=>{
    const q=[...e.topicQuestions,...e.mockQuestions].find(q=>q.id===id);
    assert(q,id);
    return q.options[q.correct];
  };
  const expected: Record<string,string>={
    'cm-s1':'{4,8}','cm-s2':'(−∞,2]∪[5,∞)','cm-g1':'[−3,2)∪(2,∞)','cm-g2':'x³−4x',
    'cm-p1':String(2**5/4+1),'cm-p2':'−'+Math.sqrt(17**2-8**2)+'/17',
    'cm-q1':String(6*(2*5+5*4)/2),'cm-q2':String(2*(3**4-1)/(3-1)),
    'cm-c1':String(3*(-2)**2-2),'cm-c2':'x='+8/2,
    'cm-geo1':'−3/2','cm-geo2':'x²/9−y²/4=1',
    'cm-v1':(3*2-2*(-1))+'+i','cm-v2':3*4*7+' cm³','cm-st1':'1/2','cm-st2':'1/2',
    'cp-mo1':0.5*1.5*4**2+' m upward','cp-mo2':(19-4)/5+' m/s² right',
    'cp-en1':(3*4)/(3+1)+' m/s','cp-en2':10*2.5+' J',
    'cp-wa1':'F/4','cp-wa2':Number((0.6/0.2).toFixed(10))+' m/s',
    'cp-el1':8/2+' N/C east','cp-el2':24/(4+8)+' A',
    'cp-ma1':'0','cp-ma2':20*.01/.5+' V',
    'cp-th1':120*(2/4)+' kPa','cp-th2':(-15+45)+' J',
    'cp-op1':90-25+'°','cp-op2':'Constructive interference',
    'cp-mod1':'No','cp-mod2':'Protons',
    csm01:String(new Set([1,3,5,7,3,6,7,9]).size),csm02:'(−∞,−4)∪(3,∞)',csm03:'(−∞,5]',csm04:'5/2',
    csm05:String(Math.round(Math.log(27)/Math.log(3)-Math.log(3)/Math.log(3))),
    csm06:String(11+7*(27-11)/4),csm07:String(6*1**2-5),csm08:String(Math.sqrt(49)),
    csm09:Math.sqrt(25)+', '+Math.sqrt(9),csm10:String(-1*3+5*2+2*4),csm11:'(9−7i)/5',
    csm12:String([2,4,6,8].reduce((n,v)=>n+(v-5)**2,0)/4),
    csp01:(30-10)/8+' m/s east',csp02:10*2.5+' m/s',csp03:10/2+' m/s east',csp04:3*10*2+' J',
    csp05:6**2/3+' m/s²',csp06:18/6+' m',csp07:8/(1/(1/4+1/4))+' A',csp08:'0 V',
    csp09:80*360/240+' kPa',csp10:Number((1.5*0.4/1).toFixed(10)).toString(),csp11:5-2+' eV',csp12:'12, 25'
  };
  assert.equal(Object.keys(expected).length,56);
  for(const [id,value] of Object.entries(expected)) assert.equal(answer(id),value,id);
});
