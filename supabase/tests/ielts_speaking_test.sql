-- Isolated transactional test. No provider request.
\set ON_ERROR_STOP on
begin;
insert into auth.users(id,email) values ('00000000-0000-4000-8000-00000000db01','speaking@sinov.invalid');
do $$ begin
  assert not has_function_privilege('authenticated','public.speaking_begin(uuid,integer)','execute');
  assert not has_function_privilege('anon','public.speaking_finish(uuid,bigint,integer,integer,boolean)','execute');
  assert public.speaking_begin('00000000-0000-4000-8000-00000000db01',100)->>'error'='ai_paused';
end $$;
update private.ai_settings set enabled=true,monthly_budget_usd=0,speaking_daily=1,min_interval_seconds=0;
set local role service_role;
do $$ begin
  assert public.speaking_begin('00000000-0000-4000-8000-00000000db01',100)->>'error'='ai_paused';
end $$;
reset role;
update private.ai_settings set monthly_budget_usd=1;
set local role service_role;
do $$
declare
  u uuid:='00000000-0000-4000-8000-00000000db01';
  usage bigint;
begin
  usage:=(public.speaking_begin(u,100)->>'id')::bigint;
  assert usage is not null;
  assert public.speaking_begin(u,100)->>'error'='quota_exceeded';
  assert not public.speaking_finish(gen_random_uuid(),usage,80,10,true);
  assert public.speaking_finish(u,usage,80,10,true);
  assert not public.speaking_finish(u,usage,80,10,true);
  assert public.speaking_begin(u,100)->>'error'='quota_exceeded';
  raise notice 'OK Speaking: budget, ownership, daily limit, single settlement';
end $$;
rollback;
