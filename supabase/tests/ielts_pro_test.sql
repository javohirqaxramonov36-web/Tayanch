-- Lokal IELTS checkout, SAT'dan alohida huquq va muddat. Oxirida rollback.
\set ON_ERROR_STOP on
\set QUIET on
begin;

insert into auth.users (id, email) values
  ('00000000-0000-4000-8000-000000003101', 'ielts-pro-1@sinov.invalid'),
  ('00000000-0000-4000-8000-000000003102', 'ielts-pro-2@sinov.invalid');

insert into public.subscriptions (user_id, bolim, plan_code, status, starts_at, ends_at, source)
values ('00000000-0000-4000-8000-000000003102', 'sat', 'pro', 'active', now(), now() + interval '30 days', 'admin');

do $$
begin
  if not exists (select 1 from public.plans where code = 'ielts_pro' and bolim = 'ielts'
                   and price_uzs = 59000 and period_days = 30 and not is_active) then
    raise exception 'FAIL IP01: IELTS Pro narxi, muddati yoki tayyorgarlik holati';
  end if;
  begin
    perform public.payment_create('00000000-0000-4000-8000-000000003101', 'ielts_pro');
    raise exception 'FAIL IP01: yopiq tarifga to‘lov yaratildi';
  exception when invalid_parameter_value then
    if sqlerrm <> 'plan_not_available' then raise; end if;
  end;
  raise notice 'OK IP01 IELTS Pro 59 000 so‘m 30 kun, sotuv faqat yoqilgach';
end
$$;

update public.plans set is_active = true where code = 'ielts_pro';
set local role service_role;
do $$
declare
  u uuid := '00000000-0000-4000-8000-000000003101';
  p jsonb := public.payment_create(u, 'ielts_pro');
  id uuid := (p ->> 'payment_id')::uuid;
  e jsonb;
begin
  perform public.payment_set_invoice(id, 'ielts_pro_sinov', '{"livemode": false}');
  e := jsonb_build_object('id', 'evt_ielts_pro_sinov', 'type', 'payment.succeeded', 'livemode', false,
    'data', jsonb_build_object('object', jsonb_build_object('id', 'ielts_pro_sinov', 'amount', 59000, 'currency', 'UZS')));
  if p ->> 'bolim' is distinct from 'ielts' or public.payment_apply_event(e) ->> 'result' is distinct from 'paid'
     or public.payment_apply_event(e) ->> 'result' is distinct from 'duplicate' then
    raise exception 'FAIL IP02: checkout, tasdiq yoki takror webhook';
  end if;
end
$$;
reset role;

do $$
declare
  u uuid := '00000000-0000-4000-8000-000000003101';
begin
  if not exists (select 1 from public.subscriptions where user_id = u and bolim = 'ielts' and plan_code = 'ielts_pro'
                   and starts_at = now() and ends_at - starts_at = interval '30 days')
     or (private.current_plan(u, 'sat')).code <> 'free' then
    raise exception 'FAIL IP02: faqat IELTS 30 kun faollashishi kerak';
  end if;
  raise notice 'OK IP02 webhook IELTS Pro’ni darhol 30 kunga ochdi, SAT bepul';
end
$$;

set local role anon;
do $$
begin
  begin
    perform public.ielts_pro_status();
    raise exception 'FAIL IP03: mehmon akkaunt holatini oldi';
  exception when insufficient_privilege then null;
  end;
end
$$;
reset role;

set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-000000003102","role":"authenticated"}', true) \gset
do $$
begin
  if public.ielts_pro_status() ->> 'pro' is distinct from 'false' then
    raise exception 'FAIL IP03: SAT Pro IELTS huquqini berdi';
  end if;
end
$$;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-000000003101","role":"authenticated"}', true) \gset
do $$
begin
  if public.ielts_pro_status() ->> 'pro' is distinct from 'true' then
    raise exception 'FAIL IP03: IELTS Pro huquqi topilmadi';
  end if;
end
$$;
reset role;

update public.subscriptions set starts_at = now() - interval '31 days', ends_at = now() - interval '1 day' where plan_code = 'ielts_pro';
set local role authenticated;
do $$
begin
  if public.ielts_pro_status() is distinct from '{"pro": false, "ends_at": null}'::jsonb then
    raise exception 'FAIL IP03: muddati tugagan IELTS Pro huquqi qaytmoqda';
  end if;
  raise notice 'OK IP03 SAT Pro IELTS’ni ochmadi, IELTS muddati tugagach Free';
end
$$;
reset role;
rollback;
