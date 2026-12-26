-- Keyingi bosqich uchun tayyorlangan migratsiya (jonli bazaga qo'llanmagan).
-- Qavat elektron kutubxonalarida saqlangan materiallarni hisob bilan sinxronlash uchun.

create table if not exists public.kutubxona_saqlanganlar (
  user_id uuid not null references auth.users (id) on delete cascade,
  qavat text not null check (qavat in ('top-admission', 'sat', 'ielts', 'eyuf', 'ai-academy')),
  element_id text not null,
  yaratilgan timestamptz not null default now(),
  primary key (user_id, qavat, element_id)
);

alter table public.kutubxona_saqlanganlar enable row level security;

create policy "foydalanuvchi o'z saqlanganlarini ko'radi"
  on public.kutubxona_saqlanganlar
  for select
  using (auth.uid() = user_id);

create policy "foydalanuvchi o'z saqlanganlarini qo'shadi"
  on public.kutubxona_saqlanganlar
  for insert
  with check (auth.uid() = user_id);

create policy "foydalanuvchi o'z saqlanganlarini o'chiradi"
  on public.kutubxona_saqlanganlar
  for delete
  using (auth.uid() = user_id);
