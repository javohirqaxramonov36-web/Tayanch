// Local-only embedded PostgreSQL test: no remote database, credentials, user data, or automatic install.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
const here=dirname(fileURLToPath(import.meta.url));
if(!process.env.COMMUNITY_PGLITE_MODULE)throw Error('Set COMMUNITY_PGLITE_MODULE to the local PGlite dist/index.js');
const {PGlite}=await import(pathToFileURL(resolve(process.env.COMMUNITY_PGLITE_MODULE)).href);
const db=new PGlite();
const sql=await readFile(resolve(here,'community_v1.sql'),'utf8');
const shim=await readFile(process.env.COMMUNITY_LOCAL_SHIM||resolve(here,'../../tests/lokal-shim.sql'),'utf8');
let checks=0;
const pass=l=>{console.log('PASS',l);checks++};
const q=async(s,p=[]) => (await db.query(s,p)).rows;
const val=async(s,p=[])=>Object.values((await q(s,p))[0])[0];
const x=s=>db.exec(s);
const ids=Array.from({length:11},(_,i)=>'00000000-0000-4000-8000-'+String(i+1).padStart(12,'0'));
const [A,B,C,D,E,F,G,H,I,J,K]=ids, room=n=>'00000000-0000-4000-8000-'+String(n).padStart(12,'0'),teen=room(101),adult=room(102),inactive=room(103);
async function deny(l,s,p=[]){let err;try{await q(s,p)}catch(e){err=e}assert.ok(err,l);assert.ok(['P0001','42501'].includes(err.code),l+': '+err.code+' '+err.message);pass(l)}
async function eq(l,s,p,e){assert.deepEqual(await val(s,p),e,l);pass(l)}
async function as(u,extra={}){await x('reset role');await x('set role '+(u?'authenticated':'anon'));await q("select set_config('request.jwt.claims',$1,false)",[JSON.stringify({role:u?'authenticated':'anon',...(u?{sub:u}:{}),...extra})])}
async function owner(){await x('reset role');await q("select set_config('request.jwt.claims','{}',false)")}
const consent=()=>q("select public.community_consent('community-v1-draft',true)");
const join=r=>q('select public.community_join($1,true)',[r]);
const profile=()=>q("select public.community_profile(true,'STEM','B1','Muhandislik')");
const post=(r,b)=>val('select public.community_post($1,$2)',[r,b]);
const countPosts='select count(*)::int from public.community_posts($1)';
try {
 await x(shim);await x(sql);await x(sql);pass('draft SQL twice, fresh embedded engine');
 for(const u of ids)await q('insert into auth.users(id,raw_user_meta_data) values($1,$2)',[u,JSON.stringify({age_group:'adult',role:'moderator'})]);
 for(const [u,c,s,g] of [[A,'teen','approved',true],[B,'teen','approved',true],[C,'adult','approved',false],[D,'teen','approved',false],[E,'teen','suspended',true],[F,'adult','approved',false],[G,'teen','approved',true],[I,'adult','approved',false],[J,'teen','approved',true],[K,'adult','approved',false]])await q("insert into community_private.admission(user_id,cohort,state,age_verified_at,operator_approved_at,guardian_verified_at) values($1,$2,$3,now(),now(),case when $4 then now() else null end)",[u,c,s,g]);
 await q("insert into community_private.rooms(id,cohort,title,active) values($1,'teen','Teen synthetic',true),($2,'adult','Adult synthetic',true),($3,'teen','Inactive synthetic',false)",[teen,adult,inactive]);
 await q("insert into community_private.moderators(user_id,cohort,active) values($1,'teen',true),($2,'adult',true),($3,'teen',true)",[F,I,J]);
 const keyA=await val('select member_key from community_private.admission where user_id=$1',[A]),keyC=await val('select member_key from community_private.admission where user_id=$1',[C]);
 await eq('all private tables RLS enabled',"select count(*)::int from pg_class c join pg_namespace n on c.relnamespace=n.oid where n.nspname='community_private' and c.relkind='r' and not c.relrowsecurity",[],0);
 await eq('all definer functions fixed search path',"select count(*)::int from pg_proc p join pg_namespace n on n.oid=p.pronamespace where ((n.nspname='public' and p.proname like 'community_%') or n.nspname='community_private') and p.prosecdef and not exists(select 1 from unnest(coalesce(p.proconfig,'{}')) x where x like 'search_path=%')",[],0);
 await eq('no contact or exact-age schema fields',"select count(*)::int from information_schema.columns where table_schema='community_private' and column_name ~* '(email|birth|dob|phone|school|address|guardian_name|exact_age)'",[],0);
 await as(null);await deny('anonymous RPC denied','select * from public.community_rooms()');await deny('anonymous direct table denied','select * from community_private.posts');
 await as(A);await deny('default feature off','select * from public.community_rooms()');await deny('consent blocked while disabled',"select public.community_consent('community-v1-draft',true)");
 await owner();await x("update community_private.settings set enabled=true,moderation_ready=false");await as(C);await deny('moderation gate off',"select public.community_consent('community-v1-draft',true)");
 await owner();await x('update community_private.settings set moderation_ready=true');await as(A);await deny('teen feature off independently',"select public.community_consent('community-v1-draft',true)");
 await as(C);await deny('consent revision must match',"select public.community_consent('old',true)");await consent();pass('trusted adult opts in');
 await owner();await x('update community_private.settings set teen_enabled=true');for(const u of [A,B,G,J,F,I]){await as(u);await consent()}pass('approved users explicitly opt in');
 await as(D,{user_metadata:{age_group:'adult',role:'moderator'}});await deny('forged age metadata cannot override guardian gate',"select public.community_consent('community-v1-draft',true)");
 await as(E);await deny('suspended cannot consent',"select public.community_consent('community-v1-draft',true)");
 await as(H,{user_metadata:{age_group:'adult'}});await deny('unverified account denied','select * from public.community_rooms()');
 await as(K);await deny('approved without consent denied','select * from public.community_rooms()');
 await as(A);await eq('only active own-cohort room','select count(*)::int from public.community_rooms()',[],1);await eq('room ID correct','select room_id from public.community_rooms()',[],teen);
 await deny('direct eligibility update forbidden',"update community_private.admission set cohort='adult' where user_id=$1",[A]);await deny('direct profiles read forbidden','select * from community_private.profiles');await deny('direct posts insert forbidden',"insert into community_private.posts(room_id,author_id,body) values($1,$2,'spoof')",[teen,B]);
 await deny('cross-cohort join denied','select public.community_join($1,true)',[adult]);await deny('inactive room denied','select public.community_join($1,true)',[inactive]);await deny('outside member cannot post','select public.community_post($1,$2)',[teen,'No membership']);
 await join(teen);const pA=await post(teen,'Bridge models are useful.');pass('A joins teen room and posts');
 for(const bad of ['hello@example.invalid','https://example.invalid','www.example.invalid','example.com','+998 90 123 45 67','@handle','<script>','line\nbreak','','   ','x'.repeat(501)])await deny('unsafe/invalid '+JSON.stringify(bad.slice(0,24)),'select public.community_post($1,$2)',[teen,bad]);
 const own=(await q('select * from public.community_posts($1)',[teen]))[0];assert.equal(own.member_key,keyA);assert.ok(own.mine&&!('author_id' in own)&&!('user_id' in own));pass('post response only opaque key');
 await as(B);await join(teen);await eq('same cohort + joined sees post','select body from public.community_posts($1)',[teen],'Bridge models are useful.');const pB=await post(teen,'I can work on the bridge model.');
 await as(G);await deny('outside member cannot read','select * from public.community_posts($1)',[teen]);await deny('outside member cannot report','select public.community_report($1,$2)',[pA,'other']);
 await as(C);await join(adult);await eq('adult room separate',countPosts,[adult],0);await deny('adult cannot read teen posts','select * from public.community_posts($1)',[teen]);
 await as(A);await profile();await eq('no opted-in peer yet','select count(*)::int from public.community_suggestions()',[],0);
 await as(B);await profile();await eq('same-cohort opted peer','select member_key from public.community_suggestions()',[],keyA);await eq('three match signals','select (match_goal and match_level and match_interest) from public.community_suggestions()',[],true);
 await deny('arbitrary profile fields denied',"select public.community_profile(true,'random','B1','Muhandislik')");await as(C);await profile();await eq('no cross-cohort suggestions','select count(*)::int from public.community_suggestions()',[],0);
 await as(B);await deny('cross-cohort block denied','select public.community_block($1,true)',[keyC]);await deny('raw auth ID not a member key','select public.community_block($1,true)',[A]);await eq('block explicit','select public.community_block($1,true)',[keyA],true);await eq('blocked suggestion hidden','select count(*)::int from public.community_suggestions()',[],0);await eq('blocked posts hidden',countPosts,[teen],1);
 await as(A);await eq('reverse block hides peer posts',countPosts,[teen],1);await eq('reverse block hides peer suggestion','select count(*)::int from public.community_suggestions()',[],0);
 await as(B);await eq('unblock owner only','select public.community_block($1,false)',[keyA],false);await eq('posts visible again',countPosts,[teen],2);
 await deny('self report denied','select public.community_report($1,$2)',[pB,'other']);await deny('invalid report reason denied','select public.community_report($1,$2)',[pA,'free text']);const rep=await val('select public.community_report($1,$2)',[pA,'other']);pass('valid report');
 await eq('duplicate report not duplicated','select public.community_report($1,$2)',[pA,'spam'],rep);await eq('reporter sees pending','select status from public.community_my_reports()',[],'pending');
 await as(A);await eq('non-reporter no private report','select count(*)::int from public.community_my_reports()',[],0);await deny('regular cannot moderate','select * from public.community_moderation_queue($1)',['teen']);
 await as(J);await deny('teen cannot act as assigned adult staff','select * from public.community_moderation_queue($1)',['teen']);await as(I);await deny('wrong-cohort moderator queue denied','select * from public.community_moderation_queue($1)',['teen']);await deny('wrong-cohort moderator hide denied','select public.community_moderate($1,$2,$3)',['teen',rep,'hide']);
 await as(F);await deny('adult staff cannot join teen peer room','select public.community_join($1,true)',[teen]);await deny('adult staff cannot peer-read teen posts','select * from public.community_posts($1)',[teen]);await deny('staff unassigned adult queue denied','select * from public.community_moderation_queue($1)',['adult']);
 await eq('authorized teen safeguarding review','select body from public.community_moderation_queue($1)',['teen'],'Bridge models are useful.');await deny('moderate invalid action denied','select public.community_moderate($1,$2,$3)',['teen',rep,'delete']);await eq('staff hide','select public.community_moderate($1,$2,$3)',['teen',rep,'hide'],true);
 await as(B);await eq('hidden content absent',countPosts,[teen],1);await eq('report hide feedback','select status from public.community_my_reports()',[],'hidden');
 await as(F);await eq('staff restore','select public.community_moderate($1,$2,$3)',['teen',rep,'restore'],true);await as(B);await eq('restored content visible',countPosts,[teen],2);await eq('restore feedback','select status from public.community_my_reports()',[],'restored');
 await as(F);await eq('staff dismissal','select public.community_moderate($1,$2,$3)',['teen',rep,'dismiss'],true);await as(B);await eq('dismissal feedback','select status from public.community_my_reports()',[],'dismissed');await deny('client cannot read audit','select * from community_private.moderation_audit');await owner();await eq('moderation audit appended','select count(*)::int from community_private.moderation_audit',[],3);
 await x('update community_private.settings set enabled=false');await as(B);await eq('revocation even disabled','select public.community_consent(null,false)',[],false);await deny('revoked user denied','select * from public.community_rooms()');await owner();await eq('revocation removes membership','select count(*)::int from community_private.membership where user_id=$1',[B],0);await eq('revocation removes profile','select count(*)::int from community_private.profiles where user_id=$1',[B],0);await eq('revoked post withdrawn','select withdrawn_at is not null from community_private.posts where id=$1',[pB],true);
 await x('update community_private.settings set enabled=true');await as(A);await eq('revoked peer content gone',countPosts,[teen],1);await as(B);await consent();await join(teen);await eq('old withdrawn content stays hidden',countPosts,[teen],1);
 await owner();await q("update community_private.admission set cohort='adult' where user_id=$1",[A]);await eq('cohort change resets old approvals',"select (state='pending' and operator_approved_at is null and consent_at is null and guardian_verified_at is null) from community_private.admission where user_id=$1",[A],true);await eq('cohort change clears membership','select count(*)::int from community_private.membership where user_id=$1',[A],0);await as(A);await deny('changed cohort needs re-verification',"select public.community_consent('community-v1-draft',true)");await as(B);await eq('old cohort content gone',countPosts,[teen],0);
 await as(C);for(let n=1;n<=10;n++)await post(adult,'Synthetic rate message '+n);pass('10 valid posts accepted');await deny('11th post rate limited','select public.community_post($1,$2)',[adult,'Another rate message']);await owner();await eq('only 10 valid posts persisted','select count(*)::int from community_private.posts where author_id=$1',[C],10);
 console.log('SUMMARY',checks,'checks passed. Embedded PostgreSQL only; real Supabase and concurrent connections untested.');
}finally{await db.close()}
