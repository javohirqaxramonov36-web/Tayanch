-- AI Academy darslari (20261207150000_ai_academy): ai_dars_ol huquqlari va obuna tekshiruvi.
-- Bitta tranzaksiya, oxirida ROLLBACK. Darslar va tarif faqat sinov uchun (jonli bazada ai-academy tarifi hali yo'q).
\set ON_ERROR_STOP on
\set QUIET on

begin;

insert into auth.users (id, email, raw_user_meta_data) values
  ('00000000-0000-4000-8000-0000000000c1', 'ai1@sinov.invalid', '{}'),
  ('00000000-0000-4000-8000-0000000000c2', 'ai2@sinov.invalid', '{}'),
  ('00000000-0000-4000-8000-0000000000c3', 'ai3@sinov.invalid', '{}');

insert into public.plans (code, name, bolim, price_uzs, period_days, is_active, sort)
values ('ai_pro_sinov', 'AI Pro (sinov)', 'ai-academy', 1000, 30, false, 50);

insert into public.ai_darslar (kurs, slug, tartib, bepul, mazmun, tasdiqlagan) values
  ('sinov-kurs', 'bepul-dars', 1, true,  '{"kurs":"sinov-kurs","slug":"bepul-dars","qadamlar":[],"xulosa":[]}', 'sinov'),
  ('sinov-kurs', 'pullik-dars', 2, false, '{"kurs":"sinov-kurs","slug":"pullik-dars","qadamlar":[],"xulosa":["x"]}', 'sinov');

-- c2: amaldagi ai-academy obunasi; c3: faqat SAT Pro (boshqa qavat) va muddati o'tgan ai-academy obunasi
insert into public.subscriptions (user_id, bolim, plan_code, status, starts_at, ends_at, source) values
  ('00000000-0000-4000-8000-0000000000c2', 'ai-academy', 'ai_pro_sinov', 'active', now() - interval '1 day', now() + interval '29 days', 'admin'),
  ('00000000-0000-4000-8000-0000000000c3', 'sat', 'pro', 'active', now() - interval '1 day', now() + interval '29 days', 'admin'),
  ('00000000-0000-4000-8000-0000000000c3', 'ai-academy', 'ai_pro_sinov', 'active', now() - interval '31 days', now() - interval '1 day', 'admin');

-- AA01: mazmun cheklovi (kurs/slug mos emas) rad etiladi
do $$
begin
  begin
    insert into public.ai_darslar (kurs, slug, tartib, mazmun, tasdiqlagan)
    values ('sinov-kurs', 'boshqa', 3, '{"kurs":"sinov-kurs","slug":"xato","qadamlar":[],"xulosa":[]}', 'sinov');
    raise exception 'FAIL AA01: mos kelmagan mazmun qabul qilindi';
  exception when check_violation then null;
  end;
  raise notice 'OK AA01 mazmun kurs/slug ustunlar bilan tekshiriladi';
end
$$;

-- AA02: anon funksiyani chaqira olmaydi va jadvalni o'qiy olmaydi
set local role anon;
select set_config('request.jwt.claims', '{"role": "anon"}', true) \gset
do $$
begin
  begin
    perform public.ai_dars_ol('sinov-kurs', 'bepul-dars');
    raise exception 'FAIL AA02: anon ai_dars_ol ni chaqirdi';
  exception when insufficient_privilege then null;
  end;
  begin
    perform 1 from public.ai_darslar;
    raise exception 'FAIL AA02: anon ai_darslar ni o''qidi';
  exception when insufficient_privilege then null;
  end;
  raise notice 'OK AA02 anon: funksiya va jadval yopiq';
end
$$;
reset role;

-- AA03: Free foydalanuvchi: bepul dars ochiladi, pullik dars plan_required, yo'q dars lesson_not_found, jadval yopiq
set local role authenticated;
select set_config('request.jwt.claims', '{"sub": "00000000-0000-4000-8000-0000000000c1", "role": "authenticated"}', true) \gset
do $$
begin
  if public.ai_dars_ol('sinov-kurs', 'bepul-dars') ->> 'slug' <> 'bepul-dars' then
    raise exception 'FAIL AA03: bepul dars qaytmadi';
  end if;
  begin
    perform public.ai_dars_ol('sinov-kurs', 'pullik-dars');
    raise exception 'FAIL AA03: obunasiz pullik dars ochildi';
  exception when others then
    if sqlerrm <> 'plan_required' then raise exception 'FAIL AA03: kutilgan plan_required, keldi %', sqlerrm; end if;
  end;
  begin
    perform public.ai_dars_ol('sinov-kurs', 'yoq-dars');
    raise exception 'FAIL AA03: yo''q dars xatosiz qaytdi';
  exception when others then
    if sqlerrm <> 'lesson_not_found' then raise exception 'FAIL AA03: kutilgan lesson_not_found, keldi %', sqlerrm; end if;
  end;
  begin
    perform 1 from public.ai_darslar;
    raise exception 'FAIL AA03: authenticated ai_darslar ni to''g''ridan-to''g''ri o''qidi';
  exception when insufficient_privilege then null;
  end;
  raise notice 'OK AA03 Free: bepul ochiq, pullik plan_required, yo''q lesson_not_found, jadval yopiq';
end
$$;

-- AA04: amaldagi ai-academy obunasi: pullik dars ochiladi
select set_config('request.jwt.claims', '{"sub": "00000000-0000-4000-8000-0000000000c2", "role": "authenticated"}', true) \gset
do $$
begin
  if public.ai_dars_ol('sinov-kurs', 'pullik-dars') -> 'xulosa' ->> 0 <> 'x' then
    raise exception 'FAIL AA04: obunachiga pullik dars qaytmadi';
  end if;
  raise notice 'OK AA04 ai-academy obunasi: pullik dars ochiq';
end
$$;

-- AA05: boshqa qavat obunasi (SAT Pro) va muddati o'tgan ai-academy obunasi pullik darsni ochmaydi
select set_config('request.jwt.claims', '{"sub": "00000000-0000-4000-8000-0000000000c3", "role": "authenticated"}', true) \gset
do $$
begin
  begin
    perform public.ai_dars_ol('sinov-kurs', 'pullik-dars');
    raise exception 'FAIL AA05: SAT Pro yoki eskirgan obuna pullik darsni ochdi';
  exception when others then
    if sqlerrm <> 'plan_required' then raise exception 'FAIL AA05: kutilgan plan_required, keldi %', sqlerrm; end if;
  end;
  raise notice 'OK AA05 SAT Pro va muddati o''tgan obuna: plan_required';
end
$$;
reset role;

rollback;
