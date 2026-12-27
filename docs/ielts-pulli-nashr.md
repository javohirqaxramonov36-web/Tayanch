# IELTS Pro bilan to‘liq kirish

IELTS Pro tasdiqlangan to‘lovdan keyin 30 kunga darslar, mashqlar, mocklar va vositalarni ochadi. Asosiy domenda ochiq sahifalar tarifi, kirish va to‘lov oqimini ko‘rsatadi. Urinishlar, natijalar va mavjud brauzer saqlash kalitlari avvalgi yo‘llarda ishlaydi.

## Sinov paketi

1. Amaldagi nashr bilan bir xil tasdiqlangan IELTS materiallarini qurilish muhitiga tayyorlang. Nashrdagi mocklar kerak bo‘lsa, odatdagi bog‘langan katalog va media paketi `public/ielts-mock` da turadi.
2. Alohida sinov loyihasining ochiq Supabase sozlamalari bilan `python3 scripts/ielts-pulli-build.py /tmp/ielts-pro-sinov` ni bajaring. Chiqish manzili yangi bo‘lishi kerak.
3. `xususiy/` tarkibini `ielts-xususiy-kontent` yopiq Storage bucketiga **aynan shu obyekt yo‘llari bilan** yuklang. `ielts-kontent` Edge Function’ini joylang. Funksiya JWT bilan `ielts_pro_status` ni faqat joriy foydalanuvchi nomidan tekshiradi. Uzoq yashovchi imzolangan havola berilmaydi. Xususiy paketni Pages yoki GitHub Release’ga yuklamang.
4. Shu builddagi `ochiq/` ni sinov saytiga joylang. Mehmon, obunasiz hisob, muddati tugagan obuna va faol Pro bilan tekshiring. Alohida HTML, JSON va audio havolalarini ham tekshiring. Audio davomida oraliq so‘rovlar javobi `206` bo‘lishi kerak. Shuningdek kirish, to‘lovga o‘tish va qaytish, sessiya muddati, klaviatura, telefon va ikkala mavzuni tekshiring.

## Mahalliy tekshiruv

```sh
PUBLIC_SUPABASE_URL=http://127.0.0.1:47835 PUBLIC_SUPABASE_ANON_KEY=local-test-only \
  python3 scripts/ielts-pulli-build.py /tmp/ielts-pro-brauzer
node scripts/ielts-pulli-brauzer-test.mjs /tmp/ielts-pro-brauzer
deno test --no-lock --node-modules-dir=none supabase/functions/tests/ielts_kontent_test.ts
```

Brauzer sinovi mahalliy serverda mehmon, obunasiz, muddati tugagan va faol Pro holatlarini tekshiradi. Unda jonli hisob ishlatilmaydi. Oddiy Pages buildida yopiq paket avtomatik yoqilmaydi.

## Jonli nashrdan oldin

- IELTS checkout uchun inPAY kassasi tasdiqlagan `INPAY_IELTS_MXIK`, `INPAY_IELTS_PACKAGE_CODE` va `INPAY_IELTS_VAT_PERCENT` (`0` yoki `12`) qiymatlarini server sozlamasida kiriting. Qiymatlarni to‘lov provayderi yoki buxgalter tasdiqlaydi. `tolov-yaratish` funksiyasini yangilang va inPAY sinovida fiskal chek hamda obunani tekshiring. [inPAY API v2](https://inpay.uz/api/v2/)

- Oferta va qaytarish sahifalarini tasdiqlash, inPAY sinovida to‘lovdan obuna faollashuvigacha bo‘lgan oqimni o‘tkazish kerak.
- Amaldagi Pages workflow va Mac A1 nashri odatiy ochiq buildni chiqaradi. Ikkala nashr yo‘lini yangi ochiq paketga o‘tkazish, barcha aks va avvalgi ochiq media yo‘llarini tekshirish kerak. Xususiy paket mos versiyada yuklanmasidan ochiq darvozani saytda nashr qilmang.
- Avval ommaviy nashr qilingan IELTS GitHub Release arxivlari va ochiq repo tarixini alohida ko‘rib chiqing. Saytdagi darvoza bu tashqi nusxalarni avtomatik yopmaydi.
- Jonli tekshiruvlar muvaffaqiyatli bo‘lgach, IELTS Pro sotuv bayrog‘ini yoqing. Xususiy fayl javoblari, to‘lov holati va faol obuna aynan IELTS uchun ekanini tekshiring.
