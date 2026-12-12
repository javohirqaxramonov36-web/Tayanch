-- IELTS Pro artefakti yopiq. Brauzer Storage'dan to'g'ridan-to'g'ri o'qimaydi.
-- ielts-kontent har so'rovda obunani tekshirib, obyektni serverda oladi.
insert into storage.buckets (id, name, public)
values ('ielts-xususiy-kontent', 'ielts-xususiy-kontent', false)
on conflict (id) do update set public = false;

-- Keyin kengroq Storage siyosati qo'shilsa ham mijozga ushbu bucket ochilmaydi.
drop policy if exists ielts_xususiy_kontent_mijozga_yopiq on storage.objects;
create policy ielts_xususiy_kontent_mijozga_yopiq
on storage.objects as restrictive for all to anon, authenticated
using (bucket_id <> 'ielts-xususiy-kontent')
with check (bucket_id <> 'ielts-xususiy-kontent');
