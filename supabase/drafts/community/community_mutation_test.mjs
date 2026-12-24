// LOCAL ONLY: prove the existing tests reject intentionally broken authorization predicates.
// Mutants exist only in a fresh temporary directory; they are never migrations or outputs.
import assert from 'node:assert/strict';
import {mkdtempSync,readFileSync,writeFileSync,copyFileSync,rmSync} from 'node:fs';
import {resolve,dirname,join} from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
const here=dirname(fileURLToPath(import.meta.url));
const shim=resolve(process.env.COMMUNITY_LOCAL_SHIM||join(here,'../../tests/lokal-shim.sql'));
if(!process.env.COMMUNITY_PGLITE_MODULE)throw Error('Set COMMUNITY_PGLITE_MODULE to local pinned PGlite dist/index.js');
const sql=readFileSync(join(here,'community_v1.sql'),'utf8');
const cases=[
 ['guardian', "and (a.cohort='adult' or (s.teen_enabled and a.guardian_verified_at is not null and a.guardian_verified_at<=now()))", "and (a.cohort='adult' or s.teen_enabled)", 'forged age metadata cannot override guardian gate'],
 ['membership',"and (not p_joined or exists(select 1 from community_private.membership m where m.room_id=r.id and m.user_id=p_user))","and true",'outside member cannot post'],
];
let checks=0;
for(const [name,original,unsafe,expected] of cases){
 assert.equal(sql.split(original).length,2,'mutation must target exactly one predicate: '+name);
 const tmp=mkdtempSync(join(tmpdir(),'community-mutation-'));
 try{
  copyFileSync(join(here,'community_draft_test.mjs'),join(tmp,'community_draft_test.mjs'));
  writeFileSync(join(tmp,'community_v1.sql'),sql.replace(original,unsafe));
  const r=spawnSync(process.execPath,[join(tmp,'community_draft_test.mjs')],{env:{PATH:process.env.PATH||'/usr/bin:/bin',LC_ALL:'C',LANG:'C',COMMUNITY_PGLITE_MODULE:resolve(process.env.COMMUNITY_PGLITE_MODULE),COMMUNITY_LOCAL_SHIM:shim},encoding:'utf8',timeout:90000});
  assert.ok(!r.error, String(r.error));
  assert.notEqual(r.status,0,'mutation escaped: '+name);
  assert.ok((r.stdout+r.stderr).includes(expected),'mutation failed for wrong reason: '+name);
  console.log('PASS unsafe '+name+' mutation caught at intended check');checks++;
 } finally {rmSync(tmp,{recursive:true,force:true})}
}
console.log('SUMMARY',checks,'mutations caught. Temporary SQL deleted.');
