import test from 'node:test';
import assert from 'node:assert/strict';
import { nutqOmbori } from '../ravon-nutq/ombor.ts';
const ids=['ruhiyat','grantlar','ilm'];
const kun='2026-12-26', avval='2026-12-25';
const original={interests:ids,lang:'uz',days:{[avval]:[true,false,true,false,false]}};
function synthetic(raw: string | null=JSON.stringify(original)) {
  let failRead=false, failWrite=false, writes=0;
  const adapter={read:()=>{if(failRead)throw Error('denied');return raw;},write:(value:string)=>{if(failWrite)throw Error('quota');raw=value;writes++;}};
  return {adapter, raw:()=>raw,writes:()=>writes,failRead:()=>failRead=true,failWrite:()=>failWrite=true,clear:()=>{raw=null;}};
}

test('two stale tabs preserve the other explicit mark and unrelated dates/preferences',()=>{
  const io=synthetic(), a=nutqOmbori(ids,io.adapter), b=nutqOmbori(ids,io.adapter);
  assert.equal(io.writes(),0);
  a.tahrir({turi:'mashq',kun,index:0,checked:true});
  assert.equal(b.holat().state.days[kun],undefined);
  b.tahrir({turi:'mashq',kun,index:1,checked:true});
  assert.deepEqual(b.holat().state.days[kun],[true,true,false,false,false]);
  a.tahrir({turi:'til',til:'en'});
  assert.deepEqual(a.holat().state.days[kun],[true,true,false,false,false]);
  assert.deepEqual(a.holat().state.days[avval],original.days[avval]);
  assert.deepEqual(a.holat().state.interests,ids);
  b.tahrir({turi:'mashq',kun,index:0,checked:false});
  assert.equal(b.holat().state.lang,'en');
  assert.deepEqual(b.holat().state.days[kun],[false,true,false,false,false]);
  const before=io.writes();a.yangila();assert.equal(io.writes(),before);
  assert.deepEqual(a.holat().state,b.holat().state);
});

test('stale preference toggles merge one interest at a time and cannot remove the last one',()=>{
  const io=synthetic(), a=nutqOmbori(ids,io.adapter), b=nutqOmbori(ids,io.adapter);
  a.tahrir({turi:'qiziqish',id:'ruhiyat',checked:false});
  b.tahrir({turi:'qiziqish',id:'grantlar',checked:false});
  assert.deepEqual(b.holat().state.interests,['ilm']);
  const before=io.writes();
  const bad=a.tahrir({turi:'qiziqish',id:'ilm',checked:false});
  assert.equal(bad.accepted,false);assert.equal(io.writes(),before);
  assert.deepEqual(a.holat().state.interests,['ilm']);
  assert.deepEqual(a.holat().state.days[avval],original.days[avval]);
  assert.equal(a.holat().state.lang,'uz');
});

test('failed write keeps successive local edits in this session without replacing old persisted bytes',()=>{
  const io=synthetic(), a=nutqOmbori(ids,io.adapter);const raw=io.raw();io.failWrite();
  assert.equal(a.tahrir({turi:'mashq',kun,index:0,checked:true}).doimiy,false);
  a.tahrir({turi:'mashq',kun,index:1,checked:true});
  a.tahrir({turi:'til',til:'en'});a.yangila();
  assert.deepEqual(a.holat().state.days[kun],[true,true,false,false,false]);
  assert.equal(a.holat().state.lang,'en');assert.equal(io.raw(),raw);
  assert.deepEqual(a.holat().state.days[avval],original.days[avval]);
});

test('read denial, invalid JSON and explicit storage clear do not silently overwrite unreadable bytes',()=>{
  for(const io of [synthetic('malformed'),synthetic()]){
    const raw=io.raw(),a=nutqOmbori(ids,io.adapter);io.failRead();
    assert.equal(a.tahrir({turi:'mashq',kun,index:2,checked:true}).doimiy,false);
    a.tahrir({turi:'til',til:'en'});assert.equal(io.raw(),raw);assert.equal(io.writes(),0);
    assert.equal(a.holat().state.days[kun][2],true);
  }
  const io=synthetic(),a=nutqOmbori(ids,io.adapter);io.clear();a.yangila();
  assert.deepEqual(a.holat().state.days,{});assert.equal(io.writes(),0);
});
