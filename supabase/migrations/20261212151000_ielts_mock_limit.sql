-- To'liq Reading va Listening urinishlari. Tahlil va inPAY oqimi sinalgach bayroq yoqiladi.
insert into public.plans (code, name, bolim, sort, is_active, limits)
values ('ielts_free', 'Free', 'ielts', 0, false,
  '{"ielts_reading":{"max":1,"per":"month"},"ielts_listening":{"max":1,"per":"month"}}')
on conflict (code) do nothing;

update public.plans
   set limits = '{"ielts_reading":{"max":4,"per":"month"},"ielts_listening":{"max":4,"per":"month"}}'::jsonb || limits
 where code = 'ielts_pro' and bolim = 'ielts';

create table if not exists private.ielts_mock_rollout (
  id boolean primary key check (id),
  enabled boolean not null default false
);
insert into private.ielts_mock_rollout (id) values (true) on conflict (id) do nothing;
revoke all on private.ielts_mock_rollout from public, anon, authenticated;

create table if not exists private.ielts_mock_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  section text not null check (section in ('reading', 'listening')),
  test_key text not null check (test_key ~ '^(mock|reading|listening):[a-zA-Z0-9][a-zA-Z0-9_.:-]{0,159}$'),
  started_at timestamptz not null default now(),
  status text not null default 'active' check (status in ('active', 'finished', 'replaced')),
  closed_at timestamptz,
  check ((status = 'active') = (closed_at is null))
);
create unique index if not exists ielts_mock_attempts_active
  on private.ielts_mock_attempts (user_id, section, test_key) where status = 'active';
create index if not exists ielts_mock_attempts_user on private.ielts_mock_attempts (user_id);
revoke all on private.ielts_mock_attempts from public, anon, authenticated;

create or replace function public.ielts_mock_start(
  p_section text, p_test_key text, p_resume_id uuid default null, p_replace_id uuid default null
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_attempt private.ielts_mock_attempts;
  v_pro boolean;
  v_max integer;
  v_key text;
begin
  if p_section is null or p_section not in ('reading', 'listening') or p_test_key is null
     or p_test_key !~ '^(mock|reading|listening):[a-zA-Z0-9][a-zA-Z0-9_.:-]{0,159}$'
     or split_part(p_test_key, ':', 1) not in ('mock', p_section)
     or (p_resume_id is not null and p_replace_id is not null) then
    raise exception 'invalid_ielts_mock' using errcode = '22023';
  end if;

  if p_resume_id is null and not exists (select 1 from private.ielts_mock_rollout where enabled) then
    return jsonb_build_object('status', 'open');
  end if;
  if v_user is null then
    return jsonb_build_object('status', 'signed_out');
  end if;

  -- Shu hisob va bo'limda parallel boshlashlar, qayta urinish va kvota bitta tranzaksiyada.
  v_key := 'ielts_' || p_section;
  perform pg_advisory_xact_lock(hashtextextended(v_key || ':' || v_user::text, 0));
  select a.* into v_attempt
    from private.ielts_mock_attempts a
   where a.user_id = v_user and a.section = p_section and a.test_key = p_test_key and a.status = 'active'
   for update;

  if p_resume_id is not null and v_attempt.id is distinct from p_resume_id then
    return jsonb_build_object('status', 'unavailable');
  end if;
  if v_attempt.id is not null and v_attempt.id is distinct from p_replace_id then
    return jsonb_build_object('status', 'authorized', 'id', v_attempt.id, 'started_at', v_attempt.started_at);
  end if;

  v_pro := private.has_feature(v_user, 'ielts_analytics_extended', 'ielts');
  select (p.limits -> v_key ->> 'max')::integer into v_max
    from public.plans p
   where p.bolim = 'ielts' and p.code = case when v_pro then 'ielts_pro' else 'ielts_free' end;
  if v_max is null or v_max < 1 then
    raise exception 'ielts_limit_not_configured' using errcode = '55000';
  end if;
  insert into public.usage_counters as u (user_id, key, period_start, count)
  values (v_user, v_key, private.period_start('month'), 1)
  on conflict (user_id, key, period_start) do update
    set count = u.count + 1, updated_at = now()
    where u.count < v_max;
  if not found then
    return jsonb_build_object('status', 'limit', 'pro', v_pro, 'max', v_max, 'resets_at', private.period_end('month'));
  end if;

  if v_attempt.id is not null then
    update private.ielts_mock_attempts set status = 'replaced', closed_at = now() where id = v_attempt.id;
  end if;
  insert into private.ielts_mock_attempts (user_id, section, test_key)
    values (v_user, p_section, p_test_key) returning * into v_attempt;
  return jsonb_build_object('status', 'authorized', 'id', v_attempt.id, 'started_at', v_attempt.started_at);
end
$$;

create or replace function public.ielts_mock_finish(p_attempt uuid)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user uuid := private.require_user();
begin
  update private.ielts_mock_attempts set status = 'finished', closed_at = now()
    where id = p_attempt and user_id = v_user and status = 'active';
  return found or exists (
    select 1 from private.ielts_mock_attempts where id = p_attempt and user_id = v_user and status = 'finished'
  );
end
$$;

revoke all on function public.ielts_mock_start(text, text, uuid, uuid) from public;
grant execute on function public.ielts_mock_start(text, text, uuid, uuid) to anon, authenticated;
revoke all on function public.ielts_mock_finish(uuid) from public, anon;
grant execute on function public.ielts_mock_finish(uuid) to authenticated;
