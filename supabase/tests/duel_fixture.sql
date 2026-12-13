-- Synthetic records for the disposable cluster only.
insert into auth.users(id,email)
select ('00000000-0000-4000-8000-00000000da0'||i)::uuid, 'duel'||i||'@sinov.invalid'
  from generate_series(1,3) i;
insert into public.questions(external_id,section,domain,skill,difficulty,format,stem,options,correct,tags,status,author,verified_by,verified_at)
select 'duel-test-'||i,'math','Algebra','Linear equations in one variable',2,'mcq','SINOV '||i,
       '[{"key":"A","text":"SINOV a"},{"key":"B","text":"SINOV b"}]','{"choice":"A"}',
       case when i=4 then array['duel','sat-kurs:sinov'] when i=5 then array[]::text[] else array['duel'] end,
       case when i=6 then 'draft' else 'verified' end,'sinov',
       case when i<>6 then 'sinov2' end,case when i<>6 then now() end
from generate_series(1,6)i;
