# SAT duel va moslashuvchan mashq

## Duel
Mahalliy namuna uchun npm run dev dan so‘ng /uz/sat/vosita/duel/?sinov=namuna ni bitta brauzerning ikki varag‘ida oching. Faqat dev rejimida SharedWorker orqali ishlaydi. Varag‘ini qayta yuklash namunani uzadi. npm run db:tekshir barcha migratsiyalardan keyin duel va Speaking sinovlarini vaqtinchalik mahalliy PostgreSQL bazasida bajaradi. Parallel ulanishlar sinovi vaqtinchalik bazaga sun’iy yozuvlar qo‘shadi. Tekshiruv tugashi bilan shu klaster o‘chiriladi.

Ikki alohida Tayanch hisobida /uz/sat/vosita/duel/ ni oching. Birida Create room, ikkinchisida taklif kodini kiritib Join room ni tanlang. Ikkala o‘quvchi tayyorligini bildirgach, server uch daqiqalik muddat belgilaydi. Teng hisobda durang. Xonadagi o‘zgarishlarni sahifa 1,1 soniya oralig‘ida so‘raydi. Ismlar va javob kalitlari uzatilmaydi.

20261213010000_sat_duel.sql migratsiyasi va muallif tasdiqlagan kamida uchta rasmsiz mcq kerak. Savollar private.filtered_questions orqali olinadi va tags ichida duel bo‘lishi lozim. Shu belgi yangi savolni tasdiqlamaydi. Savollar yetarli bo‘lmasa o‘yin boshlanmaydi. Taklif o‘n daqiqada eskiradi. Duel mashq statistikasiga yoki XP hisobiga yozilmaydi.

### Aloqa uzilishi

Javob yuborilganda aloqa uzilsa, server holati aniqlanmaguncha tanlov qulflanadi. Javob yetib borgan bo‘lsa, keyingi savol yoki natija ochiladi. Yetib bormagan bo‘lsa, tanlov saqlanadi va o‘quvchi qayta yubora oladi. Sahifani yangilaganda oxirgi duel natijasi taymer tugaganidan keyin yana o‘n daqiqa davomida qayta ochiladi. Back to lobby tugmasi bu imkoniyatni faqat shu o‘quvchi uchun yopadi. Bu muddat ma’lumotlarni o‘chirish muddatini bildirmaydi.

`npm run db:tekshir` parallel xonalar, bir joyga ikki talabgor, takror va bir vaqtda berilgan javoblar hamda durangni alohida ulanishlarda tekshiradi. Lokal Astro dev serveri 4567-portda ishlayotganida `DUEL_UI_PORT=4567 npm run db:tekshir` orqali ikki brauzer sessiyasi ham sinaladi. Tizimdagi Chrome uchun buyruq oldiga `CHROME_CHANNEL=chrome` qo‘shing. Test lokal foydalanuvchilar va vaqtinchalik PostgreSQL orqali javob yetib bormasligi, tasdiq yo‘qolishi, sahifani qayta yuklash va natijani alohida yopishni tekshiradi.

## AI
SAT virtual sinfi mavjud ai-tutor va Max kvotalaridan foydalanadi. Sozlash tartibi docs/ai-tutor.md da. Dars mavzusi bo‘yicha faqat o‘quvchi boshlagan suhbat yuboriladi.

IELTS uchun 20261213020000_ielts_speaking.sql va ielts-speaking Edge Function kerak. Funksiya JWT ni Auth yordamida tekshiradi. Muallif alohida kunlik limitni private.ai_settings.speaking_daily orqali belgilaguncha standart qiymat 0. Oylik byudjet umumiy. Nol bo‘lmagan limit har bir kirgan hisobga tatbiq etiladi. Sotuv yoki tarif yoqilmaydi. API foydalanish xarajati uchun muvaffaqiyatsiz so‘rovlar ham kunlik limitga kiradi. Jonli ishga tushirishdan oldin qaysi tarifga ochilishi va matnni provayderga yuborish shartlarini tekshirish kerak.

Ovozli rejim brauzer nutqni aniqlash va matnni ovozga aylantirish xizmatlariga bog‘liq. Brauzer audioni o‘z xizmatiga yuborishi mumkin. Tayanch serveri faqat rozilik bilan tasdiqlangan savol va javob matnini oladi. Matn bazaga yozilmaydi. Talaffuz baholanmaydi.

## Mahalliy tekshiruv
- npm test
- deno test --no-lock --node-modules-dir=none supabase/functions/tests/ielts_speaking_test.ts
- npm run check
- npm run build
- Dev namunalari uchun SAT natijalarida ?mock=kop, haftalik rejada ?mock=reja va AI tutor sahifasida ?mock=tayyor.

Dev rejimidagi /uz/ielts/mashq/speaking/?sinov=namuna matnni serverga yubormaydi va uchta mahalliy namuna tavsiyasidan birini chiqaradi. Mikrofon tugmasi brauzerning nutq xizmatidan foydalanishi mumkin. SAT sinfida ?mock=tayyor uchun faqat Linear equations in one variable mavzusi namuna sifatida ishlaydi.

### Speaking brauzer sinovi

Lokal Astro dev serveri ishlayotganida `node scripts/ielts-speaking-sinov.mjs 4321` ni ishga tushiring. Port boshqa bo‘lsa, 4321 o‘rniga o‘sha portni yozing. Tizimdagi Chrome uchun buyruq oldiga `CHROME_CHANNEL=chrome` qo‘shing.

Sinov 390 va 1280 px da mikrofon rad etilishi, ovozli kiritish mavjud bo‘lmaganda yozib javob berish, rozilikning tahrirdan keyin bekor bo‘lishi, eski javobning e’tiborga olinmasligi, qayta urinish va keyingi savolni tekshiradi. Faqat lokal dev serveriga GET so‘rovlari ruxsat etiladi. Nutq xizmati va AI chaqiruvi sinov uchun almashtiriladi. Haqiqiy qurilmadagi nutq sifati va jonli AI alohida sinaladi.
