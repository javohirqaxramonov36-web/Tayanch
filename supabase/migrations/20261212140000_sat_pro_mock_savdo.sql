-- SAT Pro, D varianti: tugagan mock uchun kengaytirilgan tahlil va kunlik savdo ko'rsatkichlari.
-- Asosiy mock natijasi va to'lov RPC'lari o'z yo'lida ishlashda davom etadi.

create or replace function public.get_mock_pro_analysis(p_attempt uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_user uuid := private.require_user();
  v_status text;
begin
  select a.status into v_status
    from public.mock_attempts a
   where a.id = p_attempt and a.user_id = v_user;
  if not found then
    raise exception 'mock_not_found' using errcode = 'P0002';
  end if;
  if v_status <> 'finished' then
    raise exception 'mock_not_finished' using errcode = '55000';
  end if;
  if not private.has_feature(v_user, 'analytics_extended', 'sat') then
    return null;
  end if;

  return (
    with savollar as (
      select q.section,
             case when q.difficulty <= 2 then 1 when q.difficulty = 3 then 2 else 3 end as band,
             at.is_correct, at.time_ms
        from private.mock_questions(p_attempt) x
        join public.questions q on q.id = x.q_question_id
        left join public.mock_modules mm on mm.attempt_id = p_attempt and mm.module = x.q_module
        left join public.attempts at on at.session_id = mm.session_id and at.question_id = x.q_question_id
    ), bolaklar as (
      select s.section, s.band, count(*) as total,
             count(*) filter (where s.is_correct) as correct,
             round(avg(s.time_ms) filter (where s.time_ms > 0))::integer as avg_ms,
             count(*) filter (where s.time_ms > 0) as timed
        from savollar s
       group by s.section, s.band
    )
    select coalesce(jsonb_agg(to_jsonb(b) order by b.section, b.band), '[]'::jsonb)
      from bolaklar b
  );
end
$$;

revoke all on function public.get_mock_pro_analysis(uuid) from public, anon;
grant execute on function public.get_mock_pro_analysis(uuid) to authenticated;

-- P25 yozuvchisining mavjud maxfiylik va tezlik qoidalari ushbu hodisalarga ham amal qiladi.
create or replace function private.event_props_allowed(p_name text)
returns text[]
language sql
immutable
set search_path = ''
as $$
  select case p_name
    when 'signup' then '{}'::text[]
    when 'first_session' then array['mode', 'question_count']
    when 'session_completed' then array['mode', 'question_count']
    when 'daily_question_answered' then array['section', 'is_correct']
    when 'plan_viewed' then '{}'::text[]
    when 'sat_mock_completed' then array['finished_day']
    when 'sat_pro_offer_viewed' then '{}'::text[]
    when 'payment_started' then array['plan_code', 'amount_uzs']
    when 'payment_success' then array['plan_code', 'amount_uzs', 'livemode']
    else null
  end
$$;

create or replace function public.track_event(p_name text, p_props jsonb default '{}'::jsonb)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user uuid := private.require_user();
begin
  if p_name is null or p_name not in ('plan_viewed', 'sat_pro_offer_viewed') then
    raise exception 'event_not_allowed' using errcode = '42501';
  end if;
  if p_name = 'sat_pro_offer_viewed' then
    if coalesce(p_props, '{}'::jsonb) <> '{}'::jsonb then
      raise exception 'invalid_props' using errcode = '22023';
    end if;
    if (private.current_plan(v_user, 'sat')).code <> 'free' then
      return false;
    end if;
    perform pg_advisory_xact_lock(hashtextextended('sat_pro_offer_viewed:' || v_user::text, 0));
    if exists (
      select 1 from public.events e
       where e.user_id = v_user and e.name = p_name
         and e.created_at >= (private.today_tashkent()::timestamp at time zone 'Asia/Tashkent')
    ) then
      return false;
    end if;
  end if;
  return private.track(v_user, p_name, p_props);
end
$$;

revoke all on function public.track_event(text, jsonb) from public, anon;
grant execute on function public.track_event(text, jsonb) to authenticated, service_role;

create or replace function private.events_on_sat_mock_finish()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  -- mock_abandon 4-modulni vaqtincha finished qiladi. Faqat tranzaksiyaning yakuniy holati sanaladi.
  if not exists (select 1 from public.mock_attempts a where a.id = new.id and a.status = 'finished') then
    return null;
  end if;
  -- Avtomatik yopilgan modul natijasi yakuniy muddat kuniga yoziladi.
  perform private.track_safe(new.user_id, 'sat_mock_completed',
    jsonb_build_object('finished_day', to_char(new.finished_at at time zone 'Asia/Tashkent', 'YYYY-MM-DD')));
  return null;
end
$$;

revoke all on function private.events_on_sat_mock_finish() from public, anon, authenticated;
drop trigger if exists events_sat_mock_completed on public.mock_attempts;
create constraint trigger events_sat_mock_completed after update of status on public.mock_attempts
  deferrable initially deferred
  for each row
  when (new.status = 'finished' and old.status is distinct from 'finished' and new.finished_at is not null)
  execute function private.events_on_sat_mock_finish();

-- Supabase SQL muharriri uchun, ikkala chegara kuni ham kiradi (docs/metrikalar.sql).
create or replace function private.sat_pro_daily(p_from date, p_to date)
returns table (
  kun date,
  mockni_tugatganlar bigint,
  pro_taklifini_korganlar bigint,
  inpayni_boshlaganlar bigint,
  muvaffaqiyatli_tolovchilar bigint
)
language sql
stable
set search_path = ''
as $$
  with chegaralar as (
    select p_from::timestamp at time zone 'Asia/Tashkent' as boshi,
           (p_to + 1)::timestamp at time zone 'Asia/Tashkent' as oxiri
  ), jonli_tolovlar as (
    select p.user_id, p.paid_at, p.status,
           case when p.raw #>> '{inpay,checkout_url}' like 'https://%' then
             case when p.raw #>> '{inpay,created}' ~ '^[0-9]{10}$'
                  then to_timestamp((p.raw #>> '{inpay,created}')::double precision)
                  else p.created_at end
           end as boshlangan_at
      from public.payments p
     where p.provider = 'inpay' and p.bolim = 'sat' and p.plan_code = 'pro'
       and p.raw #> '{inpay,livemode}' = 'true'::jsonb
  ), qadamlar as (
    select (e.props ->> 'finished_day')::date as kun, e.user_id, 1 as qadam
      from public.events e
     where e.name = 'sat_mock_completed'
       and (e.props ->> 'finished_day') between to_char(p_from, 'YYYY-MM-DD') and to_char(p_to, 'YYYY-MM-DD')
    union all
    select (e.created_at at time zone 'Asia/Tashkent')::date, e.user_id, 2
      from public.events e cross join chegaralar c
     where e.name = 'sat_pro_offer_viewed' and e.created_at >= c.boshi and e.created_at < c.oxiri
    union all
    select (p.boshlangan_at at time zone 'Asia/Tashkent')::date, p.user_id, 3
      from jonli_tolovlar p cross join chegaralar c
     where p.boshlangan_at >= c.boshi and p.boshlangan_at < c.oxiri
    union all
    select (p.paid_at at time zone 'Asia/Tashkent')::date, p.user_id, 4
      from jonli_tolovlar p cross join chegaralar c
     where p.status in ('paid', 'refunded') and p.paid_at >= c.boshi and p.paid_at < c.oxiri
  )
  select p_from + d.kun_no,
         count(distinct q.user_id) filter (where q.qadam = 1),
         count(distinct q.user_id) filter (where q.qadam = 2),
         count(distinct q.user_id) filter (where q.qadam = 3),
         count(distinct q.user_id) filter (where q.qadam = 4)
    from generate_series(0, p_to - p_from) as d(kun_no)
    left join qadamlar q on q.kun = p_from + d.kun_no
   group by d.kun_no
   order by d.kun_no
$$;

revoke all on function private.sat_pro_daily(date, date) from public, anon, authenticated;
