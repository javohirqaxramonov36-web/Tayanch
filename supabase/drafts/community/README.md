# Community backend v1 — faqat lokal ko‘rik qoralamasi

**Bu migratsiya emas.** SQL ataylab `supabase/drafts/` ichida; hech qachon production Supabase, Data API, realtime, mobil yoki sayt orqali ishga tushirilmagan. Hech qanday haqiqiy foydalanuvchi, profil, aloqa, secret, media yoki tashqi email yo‘q. Qoralama uchun alohida tasdiq va xavfsizlik ko‘rigi kerak.

## Model va kirish

- 11 jadval, alohida yopiq `community_private` sxemasi, RLS default-deny (policy yo‘q), anon/authenticated/service_role uchun to‘g‘ridan-to‘g‘ri grant yo‘q. Operator ma’lumotlarini faqat alohida tasdiqlangan trusted DB-owner jarayoni qo‘yishi mumkin. U jarayon hali yo‘q.
- Markaziy feature, moderation-ready va teen bayroqlari **false**. Mustaqil yosh guruhi tekshiruvi, operator tasdig‘i, teen vasiy tekshiruvi, joriy rozilik versiyasi hamda aktiv holat kerak. User metadata, email, tug‘ilgan sana va ism/vasiy nomi ishlatilmaydi. Suspended/unknown/consent-revoked default-denied.
- 12 public RPC: consent; rooms; join/leave; post; posts; profile; suggestions; block/unblock; report; my_reports; moderation_queue; moderate. Faqat authenticated EXECUTE, har RPC explicit auth.uid va scoped authorization; SECURITY DEFINER search_path bo‘sh, jadval nomlari qualified. Peer-room kirish va o‘qish faqat o‘sha yosh guruhi va a’zolik. Block ikki yo‘nalishda xabar va taklifni yashiradi.
- Moderatsiya peer kirishidan alohida. Faqat tasdiqlangan **voyaga yetgan** staff, operator beradigan aniq cohort assignment; teen navbatiga vakolatli adult moderator safety ko‘rigi uchun kira oladi, lekin teen peer xona, chat yoki matchga kira olmaydi. Har hide/restore/dismiss append-only auditga tushadi, reporter o‘z qarorlarini ko‘radi. Mazmun snapshot nusxasi auditga ko‘chirilmaydi. Real staff faqat huquqiy/funksional tasdiqdan keyin yoqiladi.
- Opt-in profil faqat fixed goal, English level, interest; boshqa ma’lumot yo‘q. Same-cohort suggestions, bloklangan yoki consent-off foydalanuvchilar yo‘q. Opaque random member key, auth ID peerga qaytmaydi. Hech qanday real matching request/relationship, DM, voice/video/recording yoki attachment hozircha yo‘q.
- Plain text 500 belgigacha; umumiy kontakt/URL/markup/control belgilar va telefon o‘xshash ketma-ketliklarni rad etadi. Bu evasion-proof filtr emas, keyingi bosqichda inson ko‘rigi, xavfsiz render va server input normalizatsiyasi kerak.
- Successful RPC actions uchun per-user NO KEY UPDATE locking (FK KEY SHARE bilan mos) va rate-window: post 10/min va 100/day, join/block 30/h, profile 20/h, report 10/h, moderate 60/h. Xato urinish, qo‘shimcha concurrent stress, pagination tie-breaker (bir timestampdagi postlar), feedback edge cases, API request throttling va global retention job staging sinovida yaxshilanishi lozim. Operator role yoki setting o‘zgargandagi asosiy native lock-race testlari pastda; realtime revoke va qo‘shimcha stress-testlar hali yo‘q.
- Rozilikni feature off bo‘lsa ham qaytarib olish mumkin; profile va membership o‘chadi, eski postlar withdrawn va qayta rozilikdan keyin ham chiqmaydi. Cohort o‘zgarsa eski operator/vasiy/rozilik, membership, moderator assignment va profil reset; eski postlar withdrawn. Report/audit content retention muddati hali qaror qilinmagan. Moderation audit reporterga/peerga ochilmaydi.

## Qayta ishlatilgan arxitektura

Tayanchning Supabase Auth (`auth.uid()`) va mavjud `lokal-shim.sql` o‘xshatmasi. Mavjud boshqa grant/paywall/guruh RLS va auth metadata qoidalari o‘zgarmaydi. Qoralama rollari real db'ga yozilmagan. Public API wrapper, frontend real integration, real-time, speech, project/RSVP persistent tables keyingi alohida bosqich.

## Tekshiruv — 2026-12-24

PGlite 0.6.4, PostgreSQL 19 embedded/WASM (Supabase production PostgreSQL/PostgREST emas); xotiradagi fresh DB, sintetik 11 test user ID va 3 xona. Mavjud auth shim + SQL ikki marta. **96 checks passed:** default deny, anonymous, direct table access, operator/guardian/consent, user_metadata spoof, same/different/outside cohort, blocked, suspended, malformed/PII body, separate moderator cohort and peer gates, reporter privacy, hide/restore/dismiss audit, opt-in, revoke and transition, rate cap. Tanlangan parallel race testlari native PostgreSQL’da pastda bajarilgan. Real JWT/PostgREST/grant-cache, deployed RLS, network load va retention sinovi hali yo‘q.

Optional local test (fresh temporary package directory, repo dependency qo‘shilmaydi):

```bash
tmp="$(mktemp -d)"
npm install --prefix "$tmp" --no-audit --no-fund @electric-sql/pglite@0.6.4
COMMUNITY_PGLITE_MODULE="$tmp/node_modules/@electric-sql/pglite/dist/index.js" \
  node supabase/drafts/community/community_draft_test.mjs
```

Test hech qanday remote DB URL qabul qilmaydi. Haqiqiy local PostgreSQL/Supabase staging uchun existing `scripts/rls-tekshir.sh` uslubida alohida private socket/transaction test (ko‘p connection), data API schema exposure hamda role escalation tekshiruvi kerak. Real migration uchun fresh owner approval, formal legal/child safety and privacy (data-residency, retention, deletion, appeals, consent verification) review, named moderators and operational escalation, monitoring/cost cap, staged closed pilot va gateway abuse controls majburiy. Demo UI ishlab turibdi, real Community ochilmagan.


## Native concurrency va mutation QA (review-only hardening, 2026-12-24)

Avvalgi qoralamada haqiqiy race aniqlandi: moderator vakolati post lock kutayotganda bekor qilinsa, avvalgi tekshiruvdan o‘tgan so‘rov postni yashira olardi. Bu jonli ishga tushirish uchun blocker edi. Tuzatish: actor lock → post lock → active scoped moderator assignment lock → live authorization recheck. Operator revocation avval yakunlansa, queued action rad qilinadi; action assignment lockni avval olsa, revoke action commitini kutadi. Inverse tartib ham testdan o‘tdi. Actor row uchun FOR NO KEY UPDATE bir akkauntning yozuvlarini hali ham ketma-ket qiladi, lekin boshqa actor’ga foreign-key KEY SHARE (o‘zaro block kabi) bilan mos. Operator backend yo‘li hali qurilmagan; kelajakda shu lock-order va PostgreSQL deadlock retry siyosatiga qat’iy rioya qilinsin.

Native PostgreSQL 17.12 (Debian 13, Linux x86_64): rasmiy Debian paketlari checksum tekshirilib faqat lokal scratch’ga extract qilingan; OS install, remote service, Docker yoki Supabase yo‘q. Unix socket OS sandboxda taqiqlanganligi sabab ephemeral random password bilan authenticated 127.0.0.1-only listener ishlatildi (external listener yo‘q). Temp cluster yopilib o‘chirildi. **16/16 native checks**: SQL ikki marta; 12 parallel post → 10 qabul/2 rate deny; queued consent revoke/suspend; duplicate report bir qator; hide/restore ketma-ket audit; queued moderator revoke deny; revoke inverse lock-wait; global gate off during post wait deny; duplicate join; leave-vs-post; cohort transition-vs-post; simultaneous ikki yo‘nalishli block, peer post/match hidden. Qolgan 96 embedded regression ham qayta o‘tdi. **2/2 intentionally unsafe mutations**: guardianni chetlab o‘tuvchi predicate va membership shartini olib tashlash — har ikkisi testda aynan kutilgan joyda muvaffaqiyatsiz. Mutant SQL saqlanmaydi.

Reproducible native runner (trusted local PostgreSQL 15+ bin path; must not point at a remote DB):

```bash
PGBIN=/path/to/postgresql/bin node supabase/drafts/community/community_native_test.mjs
# Only if Unix-domain sockets are disallowed by the environment:
PGBIN=/path/to/postgresql/bin node supabase/drafts/community/community_native_test.mjs --local-tcp
# See pinned PGlite setup above; mutation test uses same installed module:
COMMUNITY_PGLITE_MODULE="$tmp/node_modules/@electric-sql/pglite/dist/index.js"   node supabase/drafts/community/community_mutation_test.mjs
```

Native runner creates a new test-owned cluster with random path, refuses remote hosts/database URLs, verifies private socket or 127.0.0.1 listen address, uses only synthetic IDs, and destroys cluster on exit. TCP fallback generates one ephemeral local test password (never prints or saves in repo); no credentials from operator or user used. Do not use this runner on a real DB. Reference: [Debian PostgreSQL 17](https://packages.debian.org/trixie/amd64/postgresql-17), [PostgreSQL row locks](https://www.postgresql.org/docs/current/explicit-locking.html#LOCKING-ROWS), [Supabase RLS tests](https://supabase.com/docs/guides/database/postgres/testing-row-level-security), [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security), [PostgreSQL INSERT conflict handling](https://www.postgresql.org/docs/current/sql-insert.html).

### Remaining no-launch gates
No actual PostgREST exposure/JWT signer, schema cache, Supabase production version compatibility, cross-session network load, Uzbek data location/privacy/legal consent or operator workflow verified. Global flag disable rejects queued writes tested; operation that already linearized under a valid current authorization may complete, and realtime delivery (not implemented) would need immediate revocation and cache invalidation testing. Further test native lock ordering under wider operator bulk actions, concurrent read/visibility semantics, rate limits on failed actions at gateway, data retention and deletion, robust input moderation, child-safety human escalation and appeal. No DMs/media and no external signup. Real staging proposal and pilot require separately approved owner review before any connection/migration.
