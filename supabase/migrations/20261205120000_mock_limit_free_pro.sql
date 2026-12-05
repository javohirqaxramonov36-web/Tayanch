-- SAT mock imtihon limitlari Free va Pro uchun (muallif qarori, 2026-12-05).
-- Ilgari limitlar Max sotuvga chiqqanda qo'yilishi kerak edi (20261124120000_tarif_max_narx.sql,
-- docs/tarif-qoidalari.md "Max sotuvga chiqishi"). Endi ular oldinroq qo'yiladi, shunda Pro'ning
-- Free'dan aniq farqi bo'ladi (narx tahlili: ~/Tayanch/03-tadqiqot/narx-strategiyasi-2026-12-05.md).
--   Free: oyiga 1 ta yangi mock + 1 ta retake.
--   Pro:  oyiga 2 ta yangi mock + 2 ta retake.
--   Max:  kalit yo'q = cheklovsiz (o'zgarmaydi, hali sotuvda emas).
-- Boshqa kalitlar saqlanadi (jsonb ||). Kod o'zgarmaydi: start_mock private.consume_quota orqali
-- limitni o'zi tekshiradi, sahifalar usage_status() dan o'qiydi.
-- Oylik davr Toshkent sanasi bo'yicha oyning 1-kunidan (private.period_end).

update public.plans
   set limits = limits || '{"mock_first": {"max": 1, "per": "month"}, "mock_retake": {"max": 1, "per": "month"}}'::jsonb
 where code = 'free'
   and bolim = 'sat';

update public.plans
   set limits = limits || '{"mock_first": {"max": 2, "per": "month"}, "mock_retake": {"max": 2, "per": "month"}}'::jsonb
 where code = 'pro'
   and bolim = 'sat';

do $$
begin
  if not exists (select 1 from public.plans
                  where code = 'free' and bolim = 'sat'
                    and limits -> 'mock_first' = '{"max": 1, "per": "month"}'::jsonb
                    and limits -> 'mock_retake' = '{"max": 1, "per": "month"}'::jsonb) then
    raise exception 'plans: free mock limitlari yozilmadi';
  end if;
  if not exists (select 1 from public.plans
                  where code = 'pro' and bolim = 'sat'
                    and limits -> 'mock_first' = '{"max": 2, "per": "month"}'::jsonb
                    and limits -> 'mock_retake' = '{"max": 2, "per": "month"}'::jsonb) then
    raise exception 'plans: pro mock limitlari yozilmadi';
  end if;
  if exists (select 1 from public.plans where code = 'max' and (limits ? 'mock_first' or limits ? 'mock_retake')) then
    raise exception 'plans: max mock cheklovsiz qolishi kerak';
  end if;
end $$;
