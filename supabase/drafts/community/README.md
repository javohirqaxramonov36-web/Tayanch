# Community backend v1 — faqat lokal ko‘rik qoralamasi

**Bu migratsiya emas.** SQL ataylab `supabase/drafts/` ichida; hech qachon production Supabase, Data API, realtime, mobil yoki sayt orqali ishga tushirilmagan. Hech qanday haqiqiy foydalanuvchi, profil, aloqa, secret, media yoki tashqi email yo‘q. Qoralama uchun alohida tasdiq va xavfsizlik ko‘rigi kerak.

## Model va kirish

- 11 jadval, alohida yopiq `community_private` sxemasi, RLS default-deny (policy yo‘q), anon/authenticated/service_role uchun to‘g‘ridan-to‘g‘ri grant yo‘q. Operator ma’lumotlarini faqat alohida tasdiqlangan trusted DB-owner jarayoni qo‘yishi mumkin. U jarayon hali yo‘q.
- Markaziy feature, moderation-ready va teen bayroqlari **false**. Mustaqil yosh guruhi tekshiruvi, operator tasdig‘i, teen vasiy tekshiruvi, joriy rozilik versiyasi hamda aktiv holat kerak. User metadata, email, tug‘ilgan sana va ism/vasiy nomi ishlatilmaydi. Suspended/unknown/consent-revoked default-denied.
- 12 public RPC: consent; rooms; join/leave; post; posts; profile; suggestions; block/unblock; report; my_reports; moderation_queue; moderate. Faqat authenticated EXECUTE, har RPC explicit auth.uid va scoped authorization; SECURITY DEFINER search_path bo‘sh, jadval nomlari qualified. Peer-room kirish va o‘qish faqat o‘sha yosh guruhi va a’zolik. Block ikki yo‘nalishda xabar va taklifni yashiradi.
- Moderatsiya peer erişimdan alohida. Faqat tasdiqlangan **voyaga yetgan** staff, operator beradigan aniq cohort assignment; teen navbatiga vakolatli adult moderator safety ko‘rigi uchun kira oladi, lekin teen peer xona, chat yoki matchga kira olmaydi. Har hide/restore/dismiss append-only auditga tushadi, reporter o‘z qarorlarini ko‘radi. Mazmun snapshot nusxasi auditga ko‘chirilmaydi. Real staff faqat huquqiy/funksional tasdiqdan keyin yoqiladi.
- Opt-in profil faqat fixed goal, English level, interest; boshqa ma’lumot yo‘q. Same-cohort suggestions, bloklangan yoki consent-off foydalanuvchilar yo‘q. Opaque random member key, auth ID peerga qaytmaydi. Hech qanday real matching request/relationship, DM, voice/video/recording yoki attachment hozircha yo‘q.
- Plain text 500 belgigacha; umumiy kontakt/URL/markup/control belgilar va telefon o‘xshash ketma-ketliklarni rad etadi. Bu evasion-proof filtr emas, keyingi bosqichda inson ko‘rigi, xavfsiz render va server input normalizatsiyasi kerak.
- Successful RPC actions uchun per-user locking va rate-window: post 10/min va 100/day, join/block 30/h, profile 20/h, report 10/h, moderate 60/h. Xato urinish, concurrent race, pagination tie-breaker (bir timestampdagi postlar), feedback edge cases, API request throttling va global retention job staging sinovida yaxshilanishi lozim. Operator role yoki setting o‘zgargandagi realtime revoke stress-test hali yo‘q.
- Rozilikni feature off bo‘lsa ham qaytarib olish mumkin; profile va membership o‘chadi, eski postlar withdrawn va qayta rozilikdan keyin ham chiqmaydi. Cohort o‘zgarsa eski operator/vasiy/rozilik, membership, moderator assignment va profil reset; eski postlar withdrawn. Report/audit content retention muddati hali qaror qilinmagan. Moderation audit reporterga/peerga ochilmaydi.

## Qayta ishlatilgan arxitektura

Tayanchning Supabase Auth (`auth.uid()`) va mavjud `lokal-shim.sql` o‘xshatmasi. Mavjud boshqa grant/paywall/guruh RLS va auth metadata qoidalari o‘zgarmaydi. Qoralama rollari real db'ga yozilmagan. Public API wrapper, frontend real integration, real-time, speech, project/RSVP persistent tables keyingi alohida bosqich.

## Tekshiruv — 2026-12-24

PGlite 0.6.4, PostgreSQL 19 embedded/WASM (Supabase production PostgreSQL/PostgREST emas); xotiradagi fresh DB, sintetik 11 test user ID va 3 xona. Mavjud auth shim + SQL ikki marta. **96 checks passed:** default deny, anonymous, direct table access, operator/guardian/consent, user_metadata spoof, same/different/outside cohort, blocked, suspended, malformed/PII body, separate moderator cohort and peer gates, reporter privacy, hide/restore/dismiss audit, opt-in, revoke and transition, rate cap. To‘liq ko‘p ulanishli race, real JWT/PostgREST/grant/cache, deployed RLS, network load va retention sinovi hali yo‘q.

Optional local test (fresh temporary package directory, repo dependency qo‘shilmaydi):

```bash
tmp="$(mktemp -d)"
npm install --prefix "$tmp" --no-audit --no-fund @electric-sql/pglite@0.6.4
COMMUNITY_PGLITE_MODULE="$tmp/node_modules/@electric-sql/pglite/dist/index.js" \
  node supabase/drafts/community/community_draft_test.mjs
```

Test hech qanday remote DB URL qabul qilmaydi. Haqiqiy local PostgreSQL/Supabase staging uchun existing `scripts/rls-tekshir.sh` uslubida alohida private socket/transaction test (ko‘p connection), data API schema exposure hamda role escalation tekshiruvi kerak. Real migration uchun fresh owner approval, formal legal/child safety and privacy (data-residency, retention, deletion, appeals, consent verification) review, named moderators and operational escalation, monitoring/cost cap, staged closed pilot va gateway abuse controls majburiy. Demo UI ishlab turibdi, real Community ochilmagan.
