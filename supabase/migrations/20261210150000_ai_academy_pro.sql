-- Muallif tasdiqlagan AI Academy Pro tarifi. To‘lov oqimi jonli sinovidan keyin sotuv alohida yoqiladi.
begin;

insert into public.plans (code, name, bolim, price_uzs, period_days, is_active, sort)
values ('ai_academy_pro', 'Pro', 'ai-academy', 39000, 30, false, 1)
on conflict (code) do nothing;

commit;
