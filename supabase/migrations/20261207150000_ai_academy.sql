-- AI Academy (6-qavat) darslari: ADR 007, 3-bosqich (docs/ai-academy-reja.md 4-bo'lim).
-- Pullik dars matni faqat shu jadvalda (repoda va statik build'da yo'q). Brauzer jadvalni to'g'ridan-to'g'ri
-- o'qiy olmaydi: faqat public.ai_dars_ol orqali, kirgan foydalanuvchiga, pullik darsni faqat amaldagi
-- ai-academy obunasi bilan. Yozish faqat service_role / migratsiya / import SQL (scripts/ai-dars-import.mjs).
begin;

create table if not exists public.ai_darslar (
  kurs        text not null check (kurs ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  slug        text not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  tartib      smallint not null check (tartib > 0),
  bepul       boolean not null default false,
  -- To'liq dars (src/lib/ai-academy/darsSxema.ts, 'toliq' rejim); kurs va slug ustunlar bilan bir xil
  mazmun      jsonb not null check (
                jsonb_typeof(mazmun) = 'object' and mazmun ->> 'kurs' = kurs and mazmun ->> 'slug' = slug
                and jsonb_typeof(mazmun -> 'qadamlar') = 'array' and jsonb_typeof(mazmun -> 'xulosa') = 'array'),
  versiya     integer not null default 1 check (versiya > 0),
  -- Muallif tasdig'i (savollardagi verified_by kabi): tasdiqlanmagan dars import qilinmaydi
  tasdiqlagan text not null check (length(tasdiqlagan) > 0),
  yangilangan timestamptz not null default now(),
  primary key (kurs, slug),
  unique (kurs, tartib)
);

alter table public.ai_darslar enable row level security;
-- Siyosat yo'q va huquq yo'q: anon/authenticated jadvalni o'qiy olmaydi
revoke all on public.ai_darslar from anon, authenticated;

create or replace function public.ai_dars_ol(p_kurs text, p_slug text)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_dars public.ai_darslar;
  v_tarif public.plans;
begin
  if v_uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  select * into v_dars from public.ai_darslar d where d.kurs = p_kurs and d.slug = p_slug;
  if not found then
    raise exception 'lesson_not_found' using errcode = 'P0002';
  end if;
  if not v_dars.bepul then
    v_tarif := private.current_plan(v_uid, 'ai-academy');
    if v_tarif.code is null or v_tarif.code = 'free' or v_tarif.bolim <> 'ai-academy' then
      raise exception 'plan_required' using errcode = 'P0001';
    end if;
  end if;
  return v_dars.mazmun;
end
$$;

revoke all on function public.ai_dars_ol(text, text) from public, anon;
grant execute on function public.ai_dars_ol(text, text) to authenticated, service_role;

commit;
