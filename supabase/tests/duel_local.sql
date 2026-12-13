-- Run after the project migrations on the local shim. No question text or approval is persisted.
\set ON_ERROR_STOP on
begin;
\ir duel_fixture.sql

do $$ begin
  assert not has_function_privilege('anon','public.sat_duel(text,text,integer,text)','execute');
  assert not has_table_privilege('authenticated','private.sat_duels','select');
end $$;
set local role authenticated;
do $$
declare
  user1 text:='{"sub":"00000000-0000-4000-8000-00000000da01","role":"authenticated"}';
  user2 text:='{"sub":"00000000-0000-4000-8000-00000000da02","role":"authenticated"}';
  user3 text:='{"sub":"00000000-0000-4000-8000-00000000da03","role":"authenticated"}';
  c text;
  a jsonb;
  b jsonb;
begin
  perform set_config('request.jwt.claims',user1,true);
  c:=public.sat_duel('create')->>'code';
  assert public.sat_duel('create')->>'code'=c;
  perform set_config('request.jwt.claims',user2,true);
  perform public.sat_duel('join',c);
  assert public.sat_duel('ready',c)->>'phase'='waiting';
  perform set_config('request.jwt.claims',user3,true);
  begin perform public.sat_duel('join',c); raise exception 'third player accepted';
  exception when others then if sqlerrm<>'room' then raise; end if; end;
  perform set_config('request.jwt.claims',user1,true);
  a:=public.sat_duel('ready',c);
  assert a->>'phase'='playing' and not (a->'question' ?| array['answer','correct','explanation']);
  perform set_config('request.jwt.claims',user2,true);
  b:=public.sat_duel();
  assert a->'question'=b->'question';
  for i in 0..2 loop
    assert b->'question'->>'stem' in ('SINOV 1','SINOV 2','SINOV 3');
    b:=public.sat_duel('answer',c,i,'B');
  end loop;
  assert b->>'points' is null;
  perform set_config('request.jwt.claims',user1,true);
  a:=public.sat_duel('answer',c,0,'A');
  begin perform public.sat_duel('answer',c,0,'B'); raise exception 'duplicate';
  exception when others then if sqlerrm<>'stale' then raise; end if; end;
  assert public.sat_duel()->>'count'='1';
  perform public.sat_duel('answer',c,1,'B');
  a:=public.sat_duel('answer',c,2,'A');
  assert a->>'phase'='done' and a->>'points'='2' and a->>'other'='0';
  assert public.sat_duel()->>'points'='2';
  assert public.sat_duel('leave',c)->>'phase'='home';
  assert public.sat_duel()->>'phase'='home';
  perform set_config('request.jwt.claims',user2,true);
  b:=public.sat_duel();
  assert b->>'phase'='done' and b->>'code'=c;
  b:=public.sat_duel('state',c);
  assert b->>'points'='0' and b->>'other'='2';
  perform set_config('test.duel',c,true);
  raise notice 'OK duel: room, verified pool, same deck, resume, score, RLS';
end $$;
reset role;
update private.sat_duels set deadline=clock_timestamp()-interval '1 second',a='{}',b='{}'
where code=current_setting('test.duel');
set local role authenticated;
do $$
declare result jsonb;
begin
  result:=public.sat_duel('answer',current_setting('test.duel'),0,'A');
  assert result->>'phase'='done' and result->>'points'='0';
  raise notice 'OK duel: late answer ignored';
end $$;
reset role;
update private.sat_duels set deadline=clock_timestamp()-interval '11 minutes'
where code=current_setting('test.duel');
set local role authenticated;
do $$ begin
  assert public.sat_duel()->>'phase'='home';
  raise notice 'OK duel: final score recovery, independent dismissal and expiry';
end $$;
rollback;
