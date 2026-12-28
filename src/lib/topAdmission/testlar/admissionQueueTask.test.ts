import assert from 'node:assert/strict';
import {test} from 'node:test';
import {blankProfile, prepareQueueTaskChange, queueFocusKey, type Application, type Task} from '../admissionTracker.ts';
import {toshkentBugun} from '../../muddat.ts';
const first: Task = {id:'q-a',group:'Research',title:'Review requirements',done:false,completed:''};
const second: Task = {id:'q-b',group:'Documents',title:'Collect certificate',done:true,completed:'2026-12-20'};
const app: Application = {id:'qa-app',programId:'',name:'Synthetic app',country:'Uzbekistan',deadline:'2027-01-31',manualDate:true,source:'',stage:'Researching',priority:'Normal',notes:'',tasks:[first,second]};
const sibling: Application = {...app,id:'qa-other',name:'Other synthetic app',tasks:[{...first}]};
const now=toshkentBugun(new Date('2026-12-27T19:01:00Z'));
test('inline completion updates only the identified task in the freshest records',()=>{
  assert.equal(now,'2026-12-28');
  const newer={...app,notes:'Keep this fresh note',stage:'Preparing' as const,tasks:[first,{...second,title:'Fresh title'}]};
  const raw=[blankProfile(),sibling,newer];
  const copy=structuredClone(raw);
  const r=prepareQueueTaskChange(raw,app,first,true,now);
  assert.equal(r.reason,'change');
  assert.deepEqual(r.next,[raw[0],sibling,{...newer,tasks:[{...first,done:true,completed:now},newer.tasks[1]]}]);
  assert.deepEqual(raw,copy,'input not mutated');
  assert.deepEqual(r.records,raw);
  const undone=prepareQueueTaskChange(r.next,app,{...first,done:true,completed:now},false,now);
  assert.equal(undone.reason,'change');
  assert.deepEqual(undone.next,raw);
});
test('missing, stale, duplicated or invalid identity never generates a write candidate',()=>{
  const scenarios:[unknown,boolean,string][]=[
    [[],true,now],[[{...app,tasks:[second]}],true,now],
    [[{...app,tasks:[{...first,title:'New title'},second]}],true,now],
    [[{...app,tasks:[{...first,group:'Documents'},second]}],true,now],
    [[{...app,tasks:[{...first,done:true,completed:now},second]}],true,now],
    [[{...app,name:'Renamed app'}],true,now],
    [[app,app],true,now],[[{...app,tasks:[first,first,second]}],true,now],
    [[app],true,'2026-02-30'],[[app],true,''],
  ];
  for(const [raw,checked,day] of scenarios){
    const r=prepareQueueTaskChange(raw,app,first,checked,day);
    assert.equal(r.reason,'stale');assert.equal(r.next,null);
  }
  const duplicate100='x'.repeat(100);
  const longTask={...first,id:duplicate100};
  assert.equal(prepareQueueTaskChange([{...app,tasks:[longTask,{...longTask,id:duplicate100+'y'}]}],app,longTask,true,now).reason,'stale');
  const longApp={...app,id:duplicate100};
  assert.equal(prepareQueueTaskChange([longApp,{...longApp,id:duplicate100+'y'}],longApp,first,true,now).reason,'stale');
  assert.equal(prepareQueueTaskChange([{...app,tasks:[first,{...second,completed:'2026-12-22'}]}],app,second,false,now).reason,'stale');
  const unchanged=prepareQueueTaskChange([app],app,first,false,now);
  assert.equal(unchanged.reason,'unchanged');assert.equal(unchanged.next,null);
});
test('noncanonical unrelated records cannot be silently normalized by inline completion',()=>{
  const scenarios: unknown[] = [
    [app,{...sibling,stage:'Unknown'}],
    [app,{...sibling,notes:'n'.repeat(701)}],
    [app,{...sibling,extra:'keep me'}],
    [app,{...sibling,tasks:[{...first,title:'T'.repeat(181)}]}],
    [app,{...sibling,tasks:[{...first,completed:'2026-12-01'}]}],
    [app,{...sibling,tasks:[{...first,unknown:true}]}],
    [app,{...sibling,tasks:[first,first]}],
    [app,{...blankProfile(),weeklyGoal:99}],
    [app,{...sibling,name:'   '}],
    [app,{}], [app,null],
  ];
  for (const raw of scenarios) {
    const original=structuredClone(raw);
    const r=prepareQueueTaskChange(raw,app,first,true,now);
    assert.equal(r.reason,'stale');assert.equal(r.next,null);
    assert.deepEqual(raw,original);
  }
  // Equivalent serialized object-key order is not itself a stale condition.
  const reverse=(o:Record<string, unknown>)=>Object.fromEntries(Object.entries(o).reverse());
  const reordered=[reverse({...app,tasks:[reverse(first),reverse(second)]}),reverse(sibling)];
  assert.equal(prepareQueueTaskChange(reordered,app,first,true,now).reason,'change');
});
test('inline task focus prefers same task, nearest surviving next then previous, otherwise filter',()=>{
  assert.equal(queueFocusKey(['a','b','c'],['a','b','c'],'b'),'b');
  assert.equal(queueFocusKey(['a','b','c'],['a','c'],'b'),'c');
  assert.equal(queueFocusKey(['a','b','c'],['a'],'b'),'a');
  assert.equal(queueFocusKey(['a','b','c','d'],['a','d'],'b'),'a');
  assert.equal(queueFocusKey(['a','b'],['x'],'a'),null);
  assert.equal(queueFocusKey(['a','b'],[],'a'),null);
  assert.equal(queueFocusKey(['a','b'],['b','b'],'a'),null);
});
