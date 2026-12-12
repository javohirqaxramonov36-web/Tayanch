-- SAT Pro checkout va kunlik ko'rsatkichlari. Mahalliy ma'lumotlar, oxirida rollback.
\set ON_ERROR_STOP on
\set QUIET on

begin;

insert into auth.users (id, email) values
  ('00000000-0000-4000-8000-000000002101', 'sat-pro-1@sinov.invalid'),
  ('00000000-0000-4000-8000-000000002102', 'sat-pro-2@sinov.invalid'),
  ('00000000-0000-4000-8000-000000002103', 'sat-pro-3@sinov.invalid'),
  ('00000000-0000-4000-8000-000000002104', 'sat-pro-4@sinov.invalid');

set local role anon;
do $$
begin
  if has_function_privilege('public.get_mock_pro_analysis(uuid)', 'execute')
     or has_function_privilege('public.track_event(text,jsonb)', 'execute') then
    raise exception 'FAIL DS01: mehmon uchun tahlil yoki taklif hodisasi ochiq';
  end if;
end
$$;
reset role;

set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-000000002101","role":"authenticated"}', true) \gset
do $$
begin
  if not public.track_event('sat_pro_offer_viewed') then
    raise exception 'FAIL DS02: birinchi taklif yozilmadi';
  end if;
  if public.track_event('sat_pro_offer_viewed') then
    raise exception 'FAIL DS02: bir kunda ikki taklif yozildi';
  end if;
  begin
    perform public.track_event('sat_pro_offer_viewed', '{"other": true}');
    raise exception 'FAIL DS02: taklifga ixtiyoriy maydon qo‘shildi';
  exception when invalid_parameter_value then null;
  end;
  begin
    perform public.track_event('sat_mock_completed', '{"finished_day": "2000-01-01"}');
    raise exception 'FAIL DS02: mijoz mock tugashini yozdi';
  exception when insufficient_privilege then null;
  end;
  begin
    perform * from private.sat_pro_daily(current_date, current_date);
    raise exception 'FAIL DS02: umumiy hisobot mijozga ochiq';
  exception when insufficient_privilege then null;
  end;
  raise notice 'OK DS02 taklif faqat hisobidan, kuniga bir marta, maxfiy hisobot yopiq';
end
$$;
reset role;

update public.profiles set usage_analytics = false where id = '00000000-0000-4000-8000-000000002103';

-- Taymer oxirida yopilish va 4-moduldagi to'xtatish bir xil tranzaksiyada farqlanadi.
do $$
declare
  t timestamptz := private.today_tashkent()::timestamp at time zone 'Asia/Tashkent';
  v record;
  f uuid;
  a uuid;
begin
  for v in select * from (values
    ('00000000-0000-4000-8000-000000002101'::uuid, 1, t - interval '1 second', false),
    ('00000000-0000-4000-8000-000000002101'::uuid, 2, t, false),
    ('00000000-0000-4000-8000-000000002101'::uuid, 3, t + interval '1 second', false),
    ('00000000-0000-4000-8000-000000002102'::uuid, 1, t, true),
    ('00000000-0000-4000-8000-000000002103'::uuid, 1, t, false)
  ) mock(user_id, form_no, finished_at, abandoned) loop
    insert into public.mock_forms (user_id, form_no) values (v.user_id, v.form_no) returning id into f;
    insert into public.mock_attempts (user_id, form_id, kind) values (v.user_id, f, 'first') returning id into a;
    update public.mock_attempts set status = 'finished', phase = 'done', finished_at = v.finished_at where id = a;
    if v.abandoned then
      update public.mock_attempts set status = 'abandoned' where id = a;
    end if;
  end loop;
end
$$;

-- Kechiktirilgan hodisani rollback sinovi ichida ham ishlatish.
set constraints public.events_sat_mock_completed immediate;

insert into public.plans (code, name, bolim, price_uzs, period_days, features, sort, is_active)
values ('sinov_ielts_pro', 'SINOV Pro', 'ielts', 59000, 30, '["analytics_extended"]', 1, true);

select set_config('satpro.today', private.today_tashkent()::text, true) \gset
set local role service_role;
do $$
declare
  v_paid_user constant uuid := '00000000-0000-4000-8000-000000002101';
  v_test_user constant uuid := '00000000-0000-4000-8000-000000002102';
  v_pending_user constant uuid := '00000000-0000-4000-8000-000000002104';
  v_yesterday timestamptz := (current_setting('satpro.today')::date::timestamp at time zone 'Asia/Tashkent') - interval '1 second';
  v_today timestamptz := current_setting('satpro.today')::date::timestamp at time zone 'Asia/Tashkent';
  v_payment jsonb;
  v_event jsonb;
  v_result jsonb;
  r record;
begin
  begin
    perform public.payment_create(v_paid_user, 'max');
    raise exception 'FAIL DS03: Max uchun to‘lov yaratildi';
  exception when invalid_parameter_value then
    if sqlerrm <> 'plan_not_available' then raise; end if;
  end;

  for r in select * from (values
    (v_paid_user, 'pro', 'sat', 'sat-d-live-1', true, v_yesterday, true),
    (v_paid_user, 'pro', 'sat', 'sat-d-live-2', true, v_yesterday, true),
    (v_test_user, 'pro', 'sat', 'sat-d-test', false, v_today, true),
    (v_pending_user, 'pro', 'sat', 'sat-d-pending', true, v_today, false),
    (v_pending_user, 'sinov_ielts_pro', 'ielts', 'sat-d-ielts', true, v_today, true)
  ) t(user_id, plan_code, bolim, order_id, livemode, inpay_created, confirm) loop
    v_payment := public.payment_create(r.user_id, r.plan_code);
    if v_payment ->> 'bolim' is distinct from r.bolim
       or (v_payment ->> 'amount_uzs')::bigint is distinct from 59000::bigint
       or (v_payment ->> 'period_days')::integer is distinct from 30 then
      raise exception 'FAIL DS03: narx, muddat yoki bo‘lim xato: %', v_payment;
    end if;
    perform public.payment_set_invoice((v_payment ->> 'payment_id')::uuid, r.order_id, jsonb_build_object(
      'id', r.order_id, 'livemode', r.livemode, 'checkout_url', 'https://sinov.invalid/', 'created', extract(epoch from r.inpay_created)::bigint));
    if r.confirm then
      v_event := jsonb_build_object('id', 'evt-' || r.order_id, 'type', 'payment.succeeded', 'livemode', r.livemode,
        'data', jsonb_build_object('object', jsonb_build_object('id', r.order_id, 'amount', 59000, 'currency', 'UZS',
          'metadata', jsonb_build_object('payment_id', v_payment ->> 'payment_id'))));
      v_result := public.payment_apply_event(v_event);
      if v_result ->> 'result' is distinct from 'paid'
         or public.payment_apply_event(v_event) ->> 'result' is distinct from 'duplicate' then
        raise exception 'FAIL DS03: to‘lov yoki takror webhook xato: %', v_result;
      end if;
    end if;
  end loop;

  -- Kassasi ochilmagan yozuv sanalmaydi.
  perform public.payment_create(v_test_user, 'pro');
end
$$;
reset role;

do $$
declare
  a constant uuid := '00000000-0000-4000-8000-000000002101';
  d constant uuid := '00000000-0000-4000-8000-000000002104';
  t date := private.today_tashkent();
  bugun record;
  kecha record;
  ertaga record;
begin
  if (private.current_plan(a, 'sat')).code <> 'pro'
     or (private.current_plan(a, 'ielts')).code <> 'free'
     or (private.current_plan(a, 'ai-academy')).code <> 'free'
     or (private.current_plan(d, 'sat')).code <> 'free'
     or (private.current_plan(d, 'ielts')).code <> 'sinov_ielts_pro'
     or (select count(*) from public.subscriptions where user_id = a and bolim = 'sat'
           and status = 'active' and ends_at - starts_at = interval '30 days') <> 2 then
    raise exception 'FAIL DS03: 30 kunlik bo‘limga xos Pro faollashmadi yoki obuna takrorlandi';
  end if;
  raise notice 'OK DS03 inPAY tasdig‘i, ikki bo‘lim mustaqil, 30 kun, webhook takrori va Max rad etildi';

  select * into strict bugun from private.sat_pro_daily(t, t);
  select * into strict kecha from private.sat_pro_daily(t - 1, t - 1);
  select * into strict ertaga from private.sat_pro_daily(t + 1, t + 1);
  if (bugun.mockni_tugatganlar, bugun.pro_taklifini_korganlar, bugun.inpayni_boshlaganlar, bugun.muvaffaqiyatli_tolovchilar) <> (1, 1, 1, 1)
     or (kecha.mockni_tugatganlar, kecha.pro_taklifini_korganlar, kecha.inpayni_boshlaganlar, kecha.muvaffaqiyatli_tolovchilar) <> (1, 0, 1, 0)
     or (ertaga.mockni_tugatganlar, ertaga.pro_taklifini_korganlar, ertaga.inpayni_boshlaganlar, ertaga.muvaffaqiyatli_tolovchilar) <> (0, 0, 0, 0) then
    raise exception 'FAIL DS04: Toshkent kuni yoki takror/sinov filtri xato. % % %', kecha, bugun, ertaga;
  end if;
  raise notice 'OK DS04 to‘rtta son: Toshkent kun chegarasi, takrorsiz hisob, sinov va boshqa bo‘lim chiqarildi';
end
$$;

-- Faol Pro va statistikadan chiqqan hisobdan taklif yozilmaydi.
set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-000000002102","role":"authenticated"}', true) \gset
do $$
begin
  if public.track_event('sat_pro_offer_viewed') then
    raise exception 'FAIL DS05: faol Pro hisobi uchun taklif yozildi';
  end if;
end
$$;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-000000002103","role":"authenticated"}', true) \gset
do $$
begin
  if public.track_event('sat_pro_offer_viewed') then
    raise exception 'FAIL DS05: statistikadan chiqqan hisob uchun taklif yozildi';
  end if;
  raise notice 'OK DS05 statistikadan chiqish sozlamasi amal qiladi';
end
$$;
reset role;

rollback;
