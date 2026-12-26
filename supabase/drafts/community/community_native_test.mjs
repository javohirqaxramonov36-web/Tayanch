// LOCAL ONLY: fresh PostgreSQL cluster, private Unix socket or authenticated localhost only.
// No remote URLs, external listener, real credentials, personal data or production integrations.
import assert from 'node:assert/strict';
import {spawn,spawnSync} from 'node:child_process';
import {mkdtempSync,rmSync,readFileSync,writeFileSync,existsSync} from 'node:fs';
import {randomBytes,randomInt} from 'node:crypto';
import {join,resolve,dirname} from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';
const here=dirname(fileURLToPath(import.meta.url));
const pgbin=process.env.PGBIN;
if(!pgbin)throw Error('Set PGBIN to a trusted installed PostgreSQL 15+ bin directory.');
const path=x=>resolve(pgbin,x);
for(const b of ['initdb','pg_ctl','psql','postgres'])assert.ok(existsSync(path(b)),b+' not installed');
const draft=resolve(process.env.COMMUNITY_DRAFT_PATH||join(here,'community_v1.sql'));
const shim=resolve(process.env.COMMUNITY_LOCAL_SHIM||join(here,'../../tests/lokal-shim.sql'));
const tmp=mkdtempSync(join(tmpdir(),'tcdb-'));const data=join(tmp,'data');const log=join(tmp,'server.log');
const env={PATH:process.env.PATH||'/usr/bin:/bin',LD_LIBRARY_PATH:process.env.LD_LIBRARY_PATH||'',DYLD_LIBRARY_PATH:process.env.DYLD_LIBRARY_PATH||'',LC_ALL:'C',LANG:'C',HOME:tmp};
const db='postgres',port=String(randomInt(49152,65535));const tcp=process.argv.includes('--local-tcp');const host=tcp?'127.0.0.1':tmp;const passfile=join(tmp,'local-test-password');if(tcp){const password=randomBytes(32).toString('hex');writeFileSync(passfile,password,{mode:0o600});env.PGPASSWORD=password;}
const psqlArgs=['-X','-A','-t','-q','-h',host,'-p',port,'-U','postgres','-d',db,'-v','ON_ERROR_STOP=1'];
function sync(b,args,extra={}){const r=spawnSync(path(b),args,{encoding:'utf8',env,timeout:60000,...extra});if(r.status!==0||r.error)throw Error(b+': '+r.error+' '+(r.stderr||'')+' '+(r.stdout||''));return r.stdout?.trim()||''}
const q=s=>sync('psql',[...psqlArgs,'-c',s]);
const file=f=>sync('psql',[...psqlArgs,'-f',f]);
const last=s=>s.split('\n').filter(Boolean).at(-1);
const actor=(u,s)=>"set role authenticated; select set_config('request.jwt.claims','"+JSON.stringify({sub:u,role:'authenticated'})+"',false);"+s;
const id=n=>'00000000-0000-4000-8000-'+String(n).padStart(12,'0');
const [rate,revoker,suspend,author,reporter1,reporter2,staff1,staff2,staff3,globalUser,leaver,transition]=Array.from({length:12},(_,i)=>id(i+1001));
const teen=id(2001),adult=id(2002);
let checks=0;const issues=[];
const pass=l=>{checks++;console.log('PASS',l)};
function asyncSql(name,sql){return new Promise(resolveResult=>{
 const child=spawn(path('psql'),[...psqlArgs,'-c',sql],{env:{...env,PGAPPNAME:name}});
 let stdout='',stderr='';child.stdout.on('data',d=>stdout+=d);child.stderr.on('data',d=>stderr+=d);
 const timer=setTimeout(()=>child.kill('SIGKILL'),30000);
 child.on('error',e=>{clearTimeout(timer);resolveResult({status:-1,stdout,stderr:String(e)})});
 child.on('close',status=>{clearTimeout(timer);resolveResult({status,stdout,stderr})})
})}
async function waitEvent(name,type,event=null){
 for(let i=0;i<100;i++){
  let sql="select count(*) from pg_stat_activity where application_name='"+name+"' and wait_event_type='"+type+"'";
  if(event)sql+=" and wait_event='"+event+"'";
  if(last(q(sql))==='1')return true;
  await new Promise(r=>setTimeout(r,50));
 }
 return false;
}
const successful=r=>assert.equal(r.status,0,r.stderr);
const denied=(r,reason)=>{assert.notEqual(r.status,0,'expected deny');assert.match(r.stderr,new RegExp(reason))};
let started=false;
try{
 sync('initdb',['-D',data,'-U','postgres',...(tcp?['--auth-local=reject','--auth-host=scram-sha-256','--pwfile='+passfile]:['--auth-local=trust','--auth-host=reject']),'-E','UTF8','--locale=C','--no-sync']);
 sync('pg_ctl',['-D',data,'-l',log,'-w','-o',"-p "+port+(tcp?" -c listen_addresses=127.0.0.1 -c unix_socket_directories=''":" -k "+tmp+" -c listen_addresses=''")+" -c timezone=UTC -c statement_timeout=20000",'start']);started=true;
 assert.equal(last(q('show listen_addresses'))||'',tcp?'127.0.0.1':'');pass(tcp?'native cluster authenticated localhost only; no Unix or external listener':'native cluster TCP disabled; private fresh Unix socket');
 console.log('ENGINE',last(q('select version()')));
 file(shim);file(draft);file(draft);pass('draft SQL repeated on native engine');
 q("update community_private.settings set enabled=true,moderation_ready=true,teen_enabled=true");
 for(const u of [rate,revoker,suspend,author,reporter1,reporter2,staff1,staff2,staff3,globalUser,leaver,transition]){
  const c=[author,reporter1,reporter2].includes(u)?'teen':'adult';
  q("insert into auth.users(id,raw_user_meta_data) values('"+u+"','{}');insert into community_private.admission(user_id,cohort,state,age_verified_at,operator_approved_at,guardian_verified_at,consent_version,consent_at) values('"+u+"','"+c+"','approved',now(),now(),"+(c==='teen'?'now()':'null')+",'community-v1-draft',now())");
 }
 q("insert into community_private.rooms(id,cohort,title,active) values('"+teen+"','teen','Synthetic teen',true),('"+adult+"','adult','Synthetic adult',true)");
 for(const u of [rate,revoker,suspend,globalUser,transition])q(actor(u,"select public.community_join('"+adult+"',true)"));
 for(const u of [author,reporter1,reporter2])q(actor(u,"select public.community_join('"+teen+"',true)"));
 for(const u of [staff1,staff2,staff3])q("insert into community_private.moderators(user_id,cohort,active) values('"+u+"','teen',true)");
 const results=await Promise.all(Array.from({length:12},(_,i)=>asyncSql('tc-rate-'+i,actor(rate,"select public.community_post('"+adult+"','Synthetic burst "+i+"')"))));
 assert.equal(results.filter(r=>r.status===0).length,10);
 for(const r of results.filter(r=>r.status!==0))denied(r,'community_rate_limit');
 assert.equal(last(q("select count(*) from community_private.posts where author_id='"+rate+"'")),'10');
 pass('12 real concurrent sessions: exactly 10 posts, 2 rate denied');
 const lead1=asyncSql('tc-revoke-lead',"begin;"+actor(revoker,"select public.community_consent(null,false);select pg_sleep(4);commit;"));
 assert.ok(await waitEvent('tc-revoke-lead','Timeout','PgSleep'),'revocation leader not sleeping');
 const follow1=asyncSql('tc-revoke-follower',actor(revoker,"select public.community_post('"+adult+"','Must not escape revoke')"));
 assert.ok(await waitEvent('tc-revoke-follower','Lock'),'revocation follower did not wait on row lock');
 successful(await lead1);denied(await follow1,'community_denied');
 assert.equal(last(q("select count(*) from community_private.posts where author_id='"+revoker+"'")),'0');pass('queued post fails after simultaneous consent revoke');
 const lead2=asyncSql('tc-suspend-lead',"begin;update community_private.admission set state='suspended' where user_id='"+suspend+"';select pg_sleep(4);commit;");
 assert.ok(await waitEvent('tc-suspend-lead','Timeout','PgSleep'),'suspension leader not sleeping');
 const follow2=asyncSql('tc-suspend-follower',actor(suspend,"select public.community_post('"+adult+"','Must not escape suspend')"));
 assert.ok(await waitEvent('tc-suspend-follower','Lock'),'suspension follower not blocked');
 successful(await lead2);denied(await follow2,'community_denied');
 assert.equal(last(q("select count(*) from community_private.posts where author_id='"+suspend+"'")),'0');pass('queued post fails after simultaneous operator suspension');
 const p=last(q(actor(author,"select public.community_post('"+teen+"','Synthetic moderation post')")));
 const dups=await Promise.all([asyncSql('tc-report-a',actor(reporter1,"select public.community_report('"+p+"','other')")),asyncSql('tc-report-b',actor(reporter1,"select public.community_report('"+p+"','spam')"))]);
 dups.forEach(successful);const report=last(dups[0].stdout);assert.equal(report,last(dups[1].stdout));assert.equal(last(q("select count(*) from community_private.reports where post_id='"+p+"' and reporter_id='"+reporter1+"'")),'1');pass('concurrent duplicate report idempotent, one row');
 const report2=last(q(actor(reporter2,"select public.community_report('"+p+"','other')")));
 const hide=asyncSql('tc-hide-lead',"begin;"+actor(staff1,"select public.community_moderate('teen','"+report+"','hide');select pg_sleep(4);commit;"));
 assert.ok(await waitEvent('tc-hide-lead','Timeout','PgSleep'),'hide leader not sleeping');
 const restore=asyncSql('tc-restore-follower',actor(staff2,"select public.community_moderate('teen','"+report2+"','restore')"));
 assert.ok(await waitEvent('tc-restore-follower','Lock'),'restore not serialized on post');
 successful(await hide);successful(await restore);assert.equal(last(q("select hidden_at is null from community_private.posts where id='"+p+"'")),'t');assert.equal(last(q("select count(*) from community_private.moderation_audit where post_id='"+p+"'")),'2');pass('hide/restore serialize on post, both decisions audited');
 // Critical negative mutation/race: trusted operator revokes staff while pending staff action waits.
 const lead3=asyncSql('tc-staff-revoke-lead',"begin;select 1 from community_private.posts where id='"+p+"' for update;update community_private.moderators set active=false where user_id='"+staff3+"' and cohort='teen';select pg_sleep(4);commit;");
 assert.ok(await waitEvent('tc-staff-revoke-lead','Timeout','PgSleep'),'role revocation leader not sleeping');
 const action=asyncSql('tc-staff-revoke-follower',actor(staff3,"select public.community_moderate('teen','"+report+"','hide')"));
 assert.ok(await waitEvent('tc-staff-revoke-follower','Lock'),'staff action did not wait on post row');
 successful(await lead3);
 const outcome=await action;
 const hidden=last(q("select hidden_at is not null from community_private.posts where id='"+p+"'"));
 if(outcome.status!==0 && /community_denied/.test(outcome.stderr)&&hidden==='f')pass('queued moderation fails after role revoked');
 else{issues.push('staff authority TOCTOU: queued action success after role revoked, hidden='+hidden+' status='+outcome.status);console.error('BLOCKER',issues.at(-1))}
 // Even in the original draft a new request begun after revocation is denied.
 const after=await asyncSql('tc-after-revoke',actor(staff3,"select public.community_moderate('teen','"+report+"','restore')"));denied(after,'community_denied');pass('fresh request after staff role revoke denied');
 // Inverse ordering: action wins the authority lock first; operator revocation waits for commit.
 q("update community_private.moderators set active=true where user_id='"+staff3+"' and cohort='teen'");
 q(actor(staff1,"select public.community_moderate('teen','"+report+"','restore')"));
 const allowedAction=asyncSql('tc-action-before-revoke',"begin;"+actor(staff3,"select public.community_moderate('teen','"+report+"','hide');select pg_sleep(4);commit;"));
 assert.ok(await waitEvent('tc-action-before-revoke','Timeout','PgSleep'),'allowed action leader not sleeping');
 const revokeAfter=asyncSql('tc-revoke-after-action',"update community_private.moderators set active=false where user_id='"+staff3+"' and cohort='teen'");
 const revokeWaits=await waitEvent('tc-revoke-after-action','Lock');
 successful(await allowedAction);successful(await revokeAfter);
 if(revokeWaits)pass('inverse: role revoke waits for in-flight authorized moderation (no deadlock)');
 else{issues.push('role assignment not held during authorized action');console.error('BLOCKER',issues.at(-1))}
 denied(await asyncSql('tc-after-inverse',actor(staff3,"select * from public.community_moderation_queue('teen')")),'community_denied');pass('fresh queue after inverse revoke denied');
 q(actor(staff1,"select public.community_moderate('teen','"+report+"','restore')"));
 // Global moderation gate disabled while action waits on target post, must deny after unblock.
 const gateLead=asyncSql('tc-gate-lead',"begin;select 1 from community_private.posts where id='"+p+"' for update;update community_private.settings set moderation_ready=false;select pg_sleep(4);commit;");
 assert.ok(await waitEvent('tc-gate-lead','Timeout','PgSleep'),'gate leader not sleeping');
 const gateFollower=asyncSql('tc-gate-follower',actor(staff2,"select public.community_moderate('teen','"+report+"','hide')"));
 assert.ok(await waitEvent('tc-gate-follower','Lock'),'gate follower not queued');
 successful(await gateLead);const gateOutcome=await gateFollower;
 if(gateOutcome.status!==0&&/community_denied/.test(gateOutcome.stderr)&&last(q("select hidden_at is null from community_private.posts where id='"+p+"'"))==='t')pass('queued action denied after global moderation gate disabled');
 else{issues.push('global moderation authority stale after post wait');console.error('BLOCKER',issues.at(-1))}
 q("update community_private.settings set moderation_ready=true");
 // Duplicate join and leave vs queued post: same admission row serialization.
 const joins=await Promise.all(['tc-join-a','tc-join-b'].map(name=>asyncSql(name,actor(leaver,"select public.community_join('"+adult+"',true)"))));joins.forEach(successful);
 assert.equal(last(q("select count(*) from community_private.membership where user_id='"+leaver+"' and room_id='"+adult+"'")),'1');pass('concurrent duplicate joins one membership');
 const leave=asyncSql('tc-leave-lead',"begin;"+actor(leaver,"select public.community_join('"+adult+"',false);select pg_sleep(4);commit;"));
 assert.ok(await waitEvent('tc-leave-lead','Timeout','PgSleep'),'leave leader not sleeping');
 const leavePost=asyncSql('tc-leave-follower',actor(leaver,"select public.community_post('"+adult+"','Late after leave')"));
 assert.ok(await waitEvent('tc-leave-follower','Lock'),'queued post did not wait on membership owner');
 successful(await leave);denied(await leavePost,'community_denied');pass('queued post after room leave denied');
 // Change cohort while a post waits: reset makes prior approval and membership invalid.
 const transitionOld=last(q(actor(transition,"select public.community_post('"+adult+"','Before cohort transition')")));
 const shift=asyncSql('tc-transition-lead',"begin;update community_private.admission set cohort='teen' where user_id='"+transition+"';select pg_sleep(4);commit;");
 assert.ok(await waitEvent('tc-transition-lead','Timeout','PgSleep'),'transition leader not sleeping');
 const lateShift=asyncSql('tc-transition-follower',actor(transition,"select public.community_post('"+adult+"','Late after cohort transition')"));
 assert.ok(await waitEvent('tc-transition-follower','Lock'),'queued cohort post did not wait');
 successful(await shift);denied(await lateShift,'community_denied');
 assert.equal(last(q("select (state='pending' and consent_at is null and age_verified_at is null and operator_approved_at is null) from community_private.admission where user_id='"+transition+"'")),'t');
 assert.equal(last(q("select withdrawn_at is not null from community_private.posts where id='"+transitionOld+"'")),'t');pass('cohort shift resets trusted approvals and queued post denied');
 // Force both actors to hold their own row lock via profile update before cross-blocking.
 const bp1=last(q(actor(reporter1,"select public.community_post('"+teen+"','Synthetic peer one')")));
 const bp2=last(q(actor(reporter2,"select public.community_post('"+teen+"','Synthetic peer two')")));
 const k1=last(q("select member_key from community_private.admission where user_id='"+reporter1+"'"));
 const k2=last(q("select member_key from community_private.admission where user_id='"+reporter2+"'"));
 const blockTx=(u,k)=>"begin;"+actor(u,"select public.community_profile(true,'STEM','B1','Muhandislik');select pg_sleep(3);select public.community_block('"+k+"',true);commit;");
 const mutual1=asyncSql('tc-mutual-block-a',blockTx(reporter1,k2));const mutual2=asyncSql('tc-mutual-block-b',blockTx(reporter2,k1));
 assert.ok(await waitEvent('tc-mutual-block-a','Timeout','PgSleep'),'mutual actor A not locked');
 assert.ok(await waitEvent('tc-mutual-block-b','Timeout','PgSleep'),'mutual actor B not locked');
 const mutual=await Promise.all([mutual1,mutual2]);
 if(mutual.every(r=>r.status===0)){
  assert.equal(last(q("select count(*) from community_private.blocks where owner_id in ('"+reporter1+"','"+reporter2+"')")),'2');
  for(const [u,target] of [[reporter1,bp2],[reporter2,bp1]]){
   assert.equal(last(q(actor(u,"select exists(select 1 from public.community_posts('"+teen+"') where post_id='"+target+"')"))),'f');
   assert.equal(last(q(actor(u,"select count(*) from public.community_suggestions()"))),'0');
  }
  pass('opposite blocks commit without deadlock; peer posts and matches hidden both ways');
 }else{issues.push('mutual block lock conflict: '+mutual.map(r=>r.stderr.trim()).join(' | '));console.error('BLOCKER',issues.at(-1))}

 console.log('SUMMARY',checks,'native checks passed;',issues.length,'blocking findings. No real Supabase/PostgREST.');
 if(issues.length)process.exitCode=1;
} catch(err) {if(existsSync(log))console.error('LOCAL POSTGRES LOG:',readFileSync(log,'utf8').slice(-5000));throw err;} finally {if(started||existsSync(join(data,'postmaster.pid'))){try{sync('pg_ctl',['-D',data,'-m','fast','-w','stop'])}catch(e){console.error('cleanup:',e.message);process.exitCode=1}}if(!existsSync(join(data,'postmaster.pid')))rmSync(tmp,{recursive:true,force:true});else console.error('Local cluster cleanup needs manual attention; path retained.');}
