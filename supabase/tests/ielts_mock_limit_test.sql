-- Bir martalik lokal PostgreSQL klasteri. Tayanch ma'lumotlari va barcha urinishlar rollback qilinadi.
begin;

insert into auth.users (id, email, created_at) values
  ('00000000-0000-4000-8000-000000003201', 'ielts-free@example.invalid', now()),
  ('00000000-0000-4000-8000-000000003202', 'ielts-pro@example.invalid', now());
insert into public.subscriptions (user_id, bolim, plan_code, status, starts_at, ends_at, source) values
  ('00000000-0000-4000-8000-000000003201', 'sat', 'pro', 'active', now() - interval '1 day', now() + interval '29 days', 'admin'),
  ('00000000-0000-4000-8000-000000003202', 'ielts', 'ielts_pro', 'active', now() - interval '1 day', now() + interval '29 days', 'admin');

set local role anon;
do $$
begin
  if public.ielts_mock_start('reading', 'mock:namuna-1') ->> 'status' <> 'open' then
    raise exception 'IM01 rollout yoqilmaganda eski kirish ishlashi kerak';
  end if;
end
$$;
reset role;

update private.ielts_mock_rollout set enabled = true where id;
set local role anon;
do $$
begin
  if public.ielts_mock_start('reading', 'mock:namuna-1') ->> 'status' <> 'signed_out' then
    raise exception 'IM01 mehmondan kirish so‘ralishi kerak';
  end if;
  if has_function_privilege(current_user, 'public.ielts_mock_finish(uuid)', 'execute') then
    raise exception 'IM01 mehmon yakunlash funksiyasini chaqira olmasligi kerak';
  end if;
  raise notice 'PASS IM01 oldingi tartib, rollout va mehmon';
end
$$;
reset role;

set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-000000003201","role":"authenticated"}', true) \gset
do $$
declare
  a jsonb := public.ielts_mock_start('reading', 'mock:namuna-1');
  r jsonb := public.ielts_mock_start('reading', 'reading:namuna-2');
  l jsonb := public.ielts_mock_start('listening', 'listening:namuna-1');
  id uuid := (a ->> 'id')::uuid;
begin
  if a ->> 'status' is distinct from 'authorized' or l ->> 'status' is distinct from 'authorized'
     or r ->> 'status' is distinct from 'limit' or (r ->> 'max')::integer is distinct from 1
     or (r ->> 'pro')::boolean is distinct from false
     or (r ->> 'resets_at')::timestamptz is distinct from
       ((date_trunc('month', now() at time zone 'Asia/Tashkent') + interval '1 month') at time zone 'Asia/Tashkent') then
    raise exception 'IM02 SAT Pro IELTS Free limitini o‘zgartirdi yoki ikki bo‘lim limiti aralashdi';
  end if;
  if public.ielts_mock_start('reading', 'mock:namuna-1', id) is distinct from a
     or public.ielts_mock_start('reading', 'mock:namuna-1') is distinct from a then
    raise exception 'IM02 qayta chaqirish va davom ettirish ayni urinishni qaytarishi kerak';
  end if;
  if public.ielts_mock_start('reading', 'mock:namuna-1', null, id) ->> 'status' is distinct from 'limit'
     or public.ielts_mock_start('reading', 'mock:namuna-1', id) is distinct from a then
    raise exception 'IM02 limit tugaganda eski urinish saqlanishi kerak';
  end if;
  if public.ielts_mock_start('listening', 'mock:namuna-1', id) ->> 'status' is distinct from 'unavailable' then
    raise exception 'IM02 Reading urinishidan Listening ochildi';
  end if;
  if not public.ielts_mock_finish(id) or not public.ielts_mock_finish(id) then
    raise exception 'IM02 urinishni idempotent yakunlash ishlamadi';
  end if;
  if public.ielts_mock_start('reading', 'mock:namuna-1') ->> 'status' is distinct from 'limit' then
    raise exception 'IM02 topshirilgan urinish oylik limitga kiradi';
  end if;
  perform set_config('tayanch.ielts_test_attempt', l ->> 'id', true);
  raise notice 'PASS IM02 IELTS Free 1+1, SAT alohida, davom etish va saqlangan urinish';
end
$$;
reset role;

set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-000000003202","role":"authenticated"}', true) \gset
do $$
declare
  a jsonb;
  b jsonb;
  r jsonb;
  sec text;
  n integer;
  other_id uuid := current_setting('tayanch.ielts_test_attempt')::uuid;
begin
  if public.ielts_mock_start('listening', 'listening:namuna-1', other_id) ->> 'status' is distinct from 'unavailable'
     or public.ielts_mock_finish(other_id) then
    raise exception 'IM03 boshqa foydalanuvchi urinishi o‘zgartirildi';
  end if;
  foreach sec in array array['reading', 'listening'] loop
    a := public.ielts_mock_start(sec, 'mock:namuna-1');
    b := public.ielts_mock_start(sec, 'mock:namuna-1', null, (a ->> 'id')::uuid);
    if a ->> 'id' is null or b ->> 'id' is null or a ->> 'id' = b ->> 'id'
       or public.ielts_mock_start(sec, 'mock:namuna-1', null, (a ->> 'id')::uuid) is distinct from b
       or public.ielts_mock_start(sec, 'mock:namuna-1', (a ->> 'id')::uuid) ->> 'status' is distinct from 'unavailable' then
      raise exception 'IM03 yangi urinish va so‘rov takrori noto‘g‘ri';
    end if;
    for n in 2..3 loop
      if public.ielts_mock_start(sec, 'mock:namuna-' || n) ->> 'status' is distinct from 'authorized' then
        raise exception 'IM03 Pro to‘rtta to‘liq urinish ochishi kerak';
      end if;
    end loop;
    r := public.ielts_mock_start(sec, 'mock:namuna-4');
    if r ->> 'status' is distinct from 'limit' or (r ->> 'max')::integer is distinct from 4
       or (r ->> 'pro')::boolean is distinct from true then
      raise exception 'IM03 Pro limiti to‘rttada to‘xtashi kerak';
    end if;
    if sec = 'reading' then perform set_config('tayanch.ielts_pro_attempt', b ->> 'id', true); end if;
  end loop;
  raise notice 'PASS IM03 IELTS Pro 4+4, urinishlar egasi va idempotent almashtirish';
end
$$;
reset role;

update public.subscriptions set starts_at = now() - interval '31 days', ends_at = now() - interval '1 day'
where plan_code = 'ielts_pro' and user_id = '00000000-0000-4000-8000-000000003202';

set local role authenticated;
do $$
declare
  id uuid := current_setting('tayanch.ielts_pro_attempt')::uuid;
  r jsonb := public.ielts_mock_start('reading', 'mock:namuna-4');
begin
  if r ->> 'status' is distinct from 'limit' or (r ->> 'max')::integer is distinct from 1
     or public.ielts_mock_start('reading', 'mock:namuna-1', id) ->> 'status' is distinct from 'authorized'
     or not public.ielts_mock_finish(id) then
    raise exception 'IM04 Pro tugagach yangi kvota kamayishi va oldingi urinish davom etishi kerak';
  end if;
end
$$;
reset role;

do $$
begin
  if has_schema_privilege('authenticated', 'private', 'USAGE')
     or has_table_privilege('authenticated', 'private.ielts_mock_attempts', 'SELECT')
     or has_table_privilege('authenticated', 'private.ielts_mock_attempts', 'INSERT')
     or has_table_privilege('authenticated', 'private.ielts_mock_rollout', 'UPDATE') then
    raise exception 'IM04 urinish yoki rollout jadvali mijozga ochiq';
  end if;
  if (select count(*) from public.usage_counters
       where key in ('ielts_reading', 'ielts_listening') and period_start = private.period_start('month')
         and (user_id = '00000000-0000-4000-8000-000000003201' and count = 1
           or user_id = '00000000-0000-4000-8000-000000003202' and count = 4)) <> 4 then
    raise exception 'IM04 kvota Toshkent oyi yoki hisob va bo‘lim bo‘yicha ajralmagan';
  end if;
  raise notice 'PASS IM04 Pro tugashi, davom etish va Toshkent oylik hisoblagichlari';
end
$$;

rollback;
