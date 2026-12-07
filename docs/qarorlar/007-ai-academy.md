# 007. AI Academy (6-qavat): auditoriya, format, kirish va kontent arxitekturasi

- **Holat**: qabul qilingan (muallif, 2026-12-07, savol-javob orqali).
- **To'ldiradi**: 001 (hisob, server), 005 (qavat DS), 006 (qavat obunalari). Ulardagi qoidalar o'zgarmaydi.
- **Bosqichlar va ish rejasi**: `docs/ai-academy-reja.md`.

## Savol

6-qavat hozir faqat qobiq (PR #190): `/uz/ai-academy/` va "tez orada" turgan Prompt Engineering. Kim uchun, qanday formatda, qaysi kurslar bilan, bepul yoki pullik, va statik sayt hamda ochiq repo sharoitida login ortidagi darslar qanday quriladi?

## Qaror

1. **Auditoriya: keng omma.** Faqat abituriyent emas: talaba, ishchi, o'qituvchi, tadbirkor. Matn o'zbekcha (SAT/IELTS kabi inglizcha emas), misollar kundalik hayot va ishdan.
2. **Birinchi 3 oy maqsadi: trafik va ishonch.** AI Academy Tayanch'ga yangi odam olib keladi; daromad ikkinchi o'rinda.
3. **Format: interaktiv dars + tashqi AI'da amaliyot.** Darslar `DarsQolip` uslubida (qisqa qadamlar, misol, tekshiruv). AI amaliyotini o'quvchi o'zining ChatGPT, Claude yoki Gemini hisobida bajaradi: sayt topshiriq, prompt qolipi ("Nusxa olish" tugmasi), tekshiruv ro'yxati va brauzerda ishlaydigan qoidaga asoslangan prompt tekshiruvini beradi. **Saytda AI chaqiruvi yo'q**, xarajat 0, `AI_API_KEY` ga bog'liq emas. O'quvchidan API kalit so'ralmaydi va saqlanmaydi.
4. **Kurslar: mustaqil kurslar + tavsiya etilgan yo'l xaritasi.** Tartib (muallif): Prompt Engineering → Vibe coding → Obsidian → AI bilan o'qish → AI bilan ariza/esse → Avtomatlashtirish → AI asoslari. Har kurs alohida ochiladi; yo'l xaritasi faqat tavsiya, qulf yo'q.
5. **Vibe coding amaliyoti tashqi vositada** (Claude, Cursor, Replit va boshqa bepul vositalar). Saytda yo'riqnoma, prompt namunalari va tekshiruv ro'yxati; saytda kod muharriri yoki sandbox qurilmaydi.
6. **Darslar login bilan, tanishtiruv ochiq.** Kurs sahifasi va har darsning birinchi qadami (tanishtiruv) hammaga ochiq va indekslanadi. Davomi uchun kirish kerak (bitta Tayanch hisobi, `?keyin=` bilan qaytadi).
7. **Pul: har kursda birinchi 2 dars bepul, qolgani `ai-academy` obunasida** (ADR 006: alohida qavat obunasi, `plans.bolim = 'ai-academy'`). Narx muallifdan; obuna faqat pullik darslar tayyor bo'lgach sotiladi.
8. **Kontent joyi.** Bepul darslar (1–2) statik build'da, login faqat ekranda to'sadi (yumshoq darvoza: matn HTML'da bor, bu ataylab). Pullik darslar (3+) **faqat Supabase'da**: repoga va statik build'ga yozilmaydi, RLS va `private.current_plan(user, 'ai-academy')` tekshiruvidan keyin RPC orqali keladi.
9. **Motivatsiya: progress, "davom etish", XP va kunlik seriya.** Guvohnoma va reyting hozircha yo'q.
10. **MVP: Prompt Engineering, 6 dars** (1–2 bepul, 3–6 pullik), katalog, login darvozasi, progress/XP/seriya. Qolgan kurslar "tez orada".

## Nega

- Keng auditoriya va trafik maqsadi uchun tanishtiruvni indekslash shart; to'liq yopiq darslarni Google ko'rmaydi.
- Ochiq repo va GitHub Pages: statik HTML'dagi har matn baribir ochiq. Shuning uchun haqiqiy to'siq faqat pullik qismda kerak va u server (Supabase) tomonida bo'ladi. Bepul darsni serverga ko'chirish SEO va tezlikni yomonlashtiradi, foyda bermaydi.
- AI chaqiruvi yo'qligi: byudjet, kalit, Anthropic ma'lumot saqlash shartlari va limit qarorlari (P33 AI Tutor'da hali ochiq) MVP'ni to'xtatmaydi. O'quvchi baribir AI'ni o'z vositasida ishlatishni o'rganishi kerak.
- Sxema tayyor: `subscriptions.bolim` va `plans.bolim` `ai-academy` ni qabul qiladi (`20261121120000_qavat_obunalari.sql`), to'lov kodi qayta yozilmaydi.

## Oqibatlar

- Bitta dars sxemasi (JSON) statik va server darslar uchun umumiy, bitta renderer ikkalasini ko'rsatadi. Darslar Astro komponenti sifatida emas, ma'lumot sifatida yoziladi.
- Pullik dars matni repodan tashqarida yoziladi (savollar kabi, `TAYANCH_AI_DARSLAR_DIR`) va import skripti bilan bazaga tushadi.
- Progress va XP hisob bilan `user_state` ga sinxronlanadi (`docs/sinxron-qoidalari.md` ga yangi kalit qo'shiladi).
- `/uz/ai-academy/` dagi `noindex` birinchi kurs ochilganda olinadi.
- Ochiq savollar (muallif): Pro narxi va davri, Prompt Engineering dars mavzulari tasdig'i, XP qoidalari. `docs/ai-academy-reja.md` "Ochiq savollar".
