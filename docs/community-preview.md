# Tayanch Community — ichki prototip (1-bosqich)

Muallif tasdiqlagan Telegram-ilhomli, Tayanch uslubidagi V2 demo. Bu **faqat lokal dev**; haqiqiy foydalanuvchi, aloqa, server yoki moderatsiya yo'q.

## 7 bandli spetsifikatsiya
1. `npm run dev` → `/uz/community/demo/` faqat Astro dev marshruti. Build, sitemap, menyu va jonli saytda yo'q; auth sessiyasiga tegmaydi.
2. Xonalar: qidiruv, filtr, namuna yozish/javob, kontaktga o'xshagan matnni rad etish; hech qanday ma'lumot yuborilmaydi.
3. Speaking: daraja, mahalliy vaqt, namuna RSVP/bekor; mikrofon va audio/video o'chiq.
4. Loyihalar: ko'nikma/bosqich, namuna qo'shilish so'rovi. Odamlar: taxallus, maqsad, ingliz darajasi, qiziqish va ixtiyoriy profil ko'rinishi; izohli moslik va ikki tomonlama namuna rozilik, random chat/DM yo'q.
5. Yosh rejimi 12–17 yoki 18+ soxta ko'rinish; xonalar va moderatsiya alohida, hech qachon haqiqiy yosh/DOB so'ralmaydi. Rozilik rad qilinsa moslik o'chiq; bloklash va rejimni o'zgartirish so'rovlarni bekor qiladi.
6. Xabar/xona shikoyati → sabab → mahalliy navbat → ixtiyoriy mock moderator rejimi → yashirish/tiklash/yopish → shikoyatchiga fikr-mulohaza. Bular haqiqiy moderator huquqi emas.
7. Desktop uch panel, telefon ro'yxat/kontent va qaytish; klaviatura, dark/light, noindex. Barcha state xotirada, reload/reset bilan tozalanadi; localStorage, API, tracking yo'q.

## Keyingi backend — ishga tushirish uchun alohida tasdiq kerak

Mavjud yagona Tayanch Supabase Auth va Postgres/RLS qayta ishlatilishi rejalashtiriladi. Hozirgi prototipda auth ataylab ishlatilmaydi: haqiqiy sessiya, email, ID yoki profilni o'qish mumkin emas. `src/lib/community/domain.ts` faqat domen kontraktlari; mijozdagi gate server ruxsati o'rnini bosa olmaydi.

| Kontrakt (konsept, migratsiya emas) | Server siyosati |
|---|---|
| community membership: opaque user ID, verified cohort, consent version, state, role | JWT identity; feature disabled by default; RLS own row, consent revocation auto-disable; moderator role server-issued; age verification method and adult supervision reviewed before minors. |
| room, event, project, memberships | Only same cohort and permitted membership. No shared adult/minor rooms. RSVP and join intents idempotent/rate-limited. |
| opt-in profile & match request | Fixed taxonomy goal/level/interest only, no exact age, contact, school, GPS. Default hidden; symmetric consent; blocking/withdrawal revokes access; no DM. |
| message | Membership + cohort + consent required server-side; store minimum; contact and abusive-content safety screening, rate limit, human review. No attachments/links initially. |
| report/moderation decision | Reporter can see own feedback; moderator only approved cohort queue; hide/restore/dismiss audit events; private notes never exposed. Preserve fair appeals, deletion/retention and emergency escalation. |

Before pilot: reviewed privacy/child-safety policy and guardian/supervision obligations, legal data-location review, consent & access-control threat model, RLS unit tests including cross-cohort reads/writes, human Uzbek moderators/coverage/escalation, retention/deletion/export, incident plan, abuse/rate-limit and cost budgets. No open public youth pilot until each gate signed off. Audio-only speaking (no recording) considered later; real vendor, free quota and privacy terms must be checked then. No paid services, production migrations, analytics or external calls now.

`npm run community:sinov` checks pure contracts, `npm run build` confirms route absent from static output. Browser checks separate dev route; production build never emits demo.

## Tekshiruv (2026-12-24)
- Astro dev HTTP marshruti 200; production build `dist/uz/community` va sitemap'da yo'q.
- Mavjud testlar va yangi domen kontrakt testlari muvaffaqiyatli. Desktop/390px qo'lda klaviatura bilan: shikoyat navbati, yashirish/tiklash, fikr-mulohaza; RSVP/bekor, loyiha so'rovi/bekor; ixtiyoriy moslik, alohida ikki tomonlama namuna rozilik va bekor; yosh rejimi almashtirilganda so'rov/queue alohida; xona/loyiha tavsiya tugmalari.
- Repo manbasidan tayyorlangan izolyatsiyalangan fixture'da axe-core WCAG A/AA: desktop va 390px, dark/light, mobil chat, shikoyat modali, moderator va moslik holatlari — 0 aniqlangan buzilish. 390px gorizontal toshish yo'q.
- Mahalliy Playwright brauzer yuklash CDN ruxsati tufayli ishlamadi; funksional/axe sinovlar boshqariladigan test brauzerida source-fixture orqali bajarildi. Haqiqiy telefon, VoiceOver va jonli foydalanuvchi sinovi yo'q; haqiqiy backend yo'q.
