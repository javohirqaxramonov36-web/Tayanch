-- IELTS Pro alohida tarif. Lokal va staging sinovlarida qo'lda grant qilish mumkin.
-- Sotuvga chiqarish is_active orqali boshqariladi. Migratsiya birinchi o‘tishda uni ochmaydi.
insert into public.plans (code, name, bolim, price_uzs, period_days, sort, is_active, features)
values ('ielts_pro', 'Pro', 'ielts', 59000, 30, 1, false, '["ielts_analytics_extended"]')
on conflict (code) do update
set price_uzs = excluded.price_uzs, period_days = excluded.period_days,
    features = case when plans.features ? 'ielts_analytics_extended' then plans.features
                    else plans.features || excluded.features end
where plans.bolim = excluded.bolim;

-- Qavatga bog'liq amaldagi huquq. Klientga faqat holat va ko'rsatiladigan muddat chiqadi.
create or replace function public.ielts_pro_status()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_user uuid := private.require_user();
  v_pro boolean := private.has_feature(v_user, 'ielts_analytics_extended', 'ielts');
  v_until timestamptz;
begin
  if v_pro then
    select case when count(*) filter (where s.ends_at is null and s.starts_at <= now()) = 0
                then max(s.ends_at) end
      into v_until
      from public.subscriptions s
     where s.user_id = v_user and s.bolim = 'ielts' and s.plan_code = 'ielts_pro'
       and s.status = 'active' and (s.ends_at is null or s.ends_at > now());
  end if;
  return jsonb_build_object('pro', v_pro, 'ends_at', v_until);
end
$$;

revoke all on function public.ielts_pro_status() from public, anon;
grant execute on function public.ielts_pro_status() to authenticated;
