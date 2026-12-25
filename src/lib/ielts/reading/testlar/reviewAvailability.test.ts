import test from 'node:test';
import assert from 'node:assert/strict';
import { incompleteReview, reviewAvailabilityNotice, reviewListStatus, reviewSessionStatus, type ReviewAvailability } from '../reviewAvailability.ts';
const ready: ReviewAvailability = { loading: false, failed: 0, unavailable: 0 };
const empty = { due: 0, later: 0, mastered: 0 };
const status = (a: Partial<ReviewAvailability>) => ({ ...ready, ...a });
test('pending and unavailable sources cannot imply no mistakes or universal completion', () => {
  for (const a of [status({loading:true}), status({failed:1}), status({unavailable:1}), status({deferred:true})]) {
    assert.equal(incompleteReview(a), true);
    assert.match(reviewListStatus(empty,a), /No loaded mistakes/);
    assert.match(reviewListStatus({...empty,mastered:2},a), /loaded mistakes/);
    assert.doesNotMatch(reviewListStatus({...empty,mastered:2},a), /All mistakes mastered/);
    assert.match(reviewSessionStatus(2,2,0,a), /remaining questions/);
    assert.doesNotMatch(reviewSessionStatus(2,2,0,a), /Today's review is done/);
  }
});
test('known questions remain actionable and future date stays accurate despite partial sources', () => {
  const a=status({failed:1, unavailable:1});
  assert.equal(reviewListStatus({due:1,later:1,mastered:0},a,'1 February'), 'You have 1 loaded question to review today.');
  assert.equal(reviewListStatus({due:0,later:1,mastered:0},a,'1 February'), 'Nothing loaded to review today. Next loaded review: 1 February.');
  assert.match(reviewSessionStatus(1,2,3,a), /3 more loaded questions left today/);
});
test('temporary load failure and missing/incompatible files have distinct honest recovery notices', () => {
  assert.match(reviewAvailabilityNotice(status({loading:true})),/Loading/);
  const failure=reviewAvailabilityNotice(status({failed:2}));assert.match(failure,/2 Reading tests could not be loaded/);
  assert.match(failure,/reopen this page when your progress has been saved/);
  assert.match(failure,/If saving failed, keep this page open/);
  const missing=reviewAvailabilityNotice(status({unavailable:1}));assert.match(missing,/1 Reading test from saved attempts is not currently available or compatible/);
  assert.match(missing,/does not delete saved attempts/);assert.doesNotMatch(missing,/reopen/);
  assert.match(reviewAvailabilityNotice(status({failed:1,unavailable:2,deferred:true})), /Newly loaded questions/);
});
test('fully available review keeps accurate normal states without asserting academic mastery', () => {
  assert.equal(incompleteReview(ready),false);assert.equal(reviewAvailabilityNotice(ready),'');
  assert.match(reviewListStatus(empty,ready), /No mistakes found in the available/);
  assert.match(reviewListStatus({...empty,mastered:1},ready), /completed their review schedule/);
  assert.equal(reviewListStatus({...empty,due:2},ready), 'You have 2 questions to review today.');
  assert.equal(reviewSessionStatus(2,2,0,ready), "2 of 2 correct. Today's review is done.");
});

test('actual page loader and renderer keep a missing or failed source visible, without recording a false mistake', async () => {
  const { readFileSync } = await import('node:fs');
  const { runInNewContext } = await import('node:vm');
  const { default: ts } = await import('typescript');
  const raw = readFileSync(new URL('../../../../pages/uz/ielts/vosita/takrorlash/index.astro',import.meta.url),'utf8');
  const loader=raw.match(/  async function testlarniYukla\(\) \{[\s\S]*?\n  \}/)?.[0];
  const renderer=raw.match(/  function royxatniChiz\(\) \{[\s\S]*?\n  \}/)?.[0];
  assert.ok(loader && renderer);
  const script=ts.transpileModule(loader+'\n'+renderer,{compilerOptions:{target:ts.ScriptTarget.ES2022}}).outputText;
  const nodes:Record<string,{textContent:string;hidden:boolean;replaceChildren:()=>void}>={};
  const get=(id:string)=>nodes[id]??={textContent:'',hidden:true,replaceChildren(){}};
  get('sessiya').hidden=true;
  let resolveFailed:(s:'xato')=>void = ()=>{};
  const failed=new Promise<'xato'>(r=>{resolveFailed=r;});
  const availabilityState={loading:false,failed:0,unavailable:0,deferred:false};
  let synced=0;
  const emptyState={versiya:1,savollar:{}};
  const context={
    $:get, testHolat:availabilityState,
    availability:()=>availabilityState,
    urinishOmbori:()=>({urinishlar:()=>[{testId:'missing'},{testId:'failed'}]}),
    yuklaTest:(id:string)=>id==='missing'?Promise.resolve('yoq'):failed,
    testSavollari:()=>new Map(), testXatolari:()=>[],
    testJoy:new Map(),testXato:[],sinxKutilmoqda:false,
    korinadigan:()=>emptyState,guruhla:()=>({bugun:[],keyinroq:[],ozlashtirildi:[]}),
    bugun:()=> '2026-12-26', reviewAvailabilityNotice,reviewListStatus,
    sinxronla:(_bolim:string,_ids:Set<string>,mistakes:unknown[])=>{assert.equal(mistakes.length,0);synced++;return emptyState;},
    BOLIM:'ielts',mavjud:()=>new Set(),holat:emptyState,
  };
  const promise=runInNewContext(script+'\ntestlarniYukla();',context) as Promise<void>;
  assert.match(get('holat-matn').textContent,/No loaded mistakes/);
  assert.match(get('yuklash-holat').textContent,/Loading Reading/);
  assert.equal(get('yuklash-holat').hidden,false);
  resolveFailed('xato');await promise;
  assert.equal(availabilityState.loading,false);assert.equal(availabilityState.failed,1);assert.equal(availabilityState.unavailable,1);
  assert.match(get('holat-matn').textContent,/No loaded mistakes/);
  assert.match(get('yuklash-holat').textContent,/could not be loaded/);
  assert.match(get('yuklash-holat').textContent,/not currently available or compatible/);
  assert.equal(get('yuklash-holat').hidden,false);
  assert.equal(synced,1);assert.deepEqual(context.testXato,[]);
});
