import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mayEnterCommunity, canRequestMatch, advanceMatch, matchReasons, contactLike } from './domain.ts';
test('server gates fail closed independently',()=>{
 const g={featureEnabled:true,authenticated:true,ageVerified:true,consentVerified:true,cohort:'teen' as const,moderationReady:true};
 assert.equal(mayEnterCommunity(g),true);
 for(const k of ['featureEnabled','authenticated','ageVerified','consentVerified','moderationReady'] as const) assert.equal(mayEnterCommunity({...g,[k]:false}),false);
 assert.equal(mayEnterCommunity({...g,cohort:undefined}),false);
});
test('matching is same-cohort, mutual opt-in and not blocked',()=>{
 const a={cohort:'teen' as const,optIn:true};
 assert.equal(canRequestMatch(a,a,false),true);
 assert.equal(canRequestMatch(a,{cohort:'adult',optIn:true},false),false);
 assert.equal(canRequestMatch(a,{...a,optIn:false},false),false);
 assert.equal(canRequestMatch({...a,optIn:false},a,false),false);
 assert.equal(canRequestMatch(a,a,true),false);
});
test('explicit separate acceptance and withdrawal',()=>{
 assert.equal(advanceMatch('none','accept'),'none');
 assert.equal(advanceMatch('none','request'),'pending');
 assert.equal(advanceMatch('pending','request'),'pending');
 assert.equal(advanceMatch('pending','accept'),'accepted');
 assert.equal(advanceMatch('accepted','cancel'),'none');
 assert.equal(advanceMatch('pending','cancel'),'none');
});
test('explain only exact matching choices',()=>{
 const a={goal:'STEM',level:'B1',interest:'Muhandislik'} as const;
 assert.deepEqual(matchReasons(a,a),['Maqsad: STEM','Daraja: B1','Qiziqish: Muhandislik']);
 assert.deepEqual(matchReasons(a,{goal:'English',level:'A2',interest:'Ingliz tili'}),[]);
});
test('demo contact heuristic refuses common URL, email and phone patterns',()=>{
 for(const s of ['hello@example.com','https://example.com','www.example.com','+998 90 123 45 67'])assert.equal(contactLike(s),true);
 assert.equal(contactLike('I like bridge models.'),false);
});
