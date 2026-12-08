# Top Admission kurslari: Codex uchun to'liq ish prompti

> **HAMMA ISH BAJARILDI (2026-12-08).** Kaplan moduli qurildi, PR #326 va PR #330 merge qilindi (main `10cdc66b`), 57 dars saytda chop etilgan. Bu fayl endi tarix uchun; qolgan ish yo'q. Keyingi ishlar (magistratura, shablonlar, takrorlash) faqat muallif so'rasa.

Holat sanasi: 2026-12-07. Muallif: Javohir (loyiha egasi). Bu faylni Codex'ga to'liq bering yoki "docs/rejalar/top-admission-kurslar-codex.md ni o'qi va bajar" deb ayting.

---

## 0. Sen kimsan va nima qilasan

Sen Tayanch (https://tayanchedu.uz) saytining 2-qavati **Top Admission** uchun ikki yangi kursni oxirigacha quradigan dasturchi va kontent muallifisan. Repo: `javohirqaxramonov36-web/Tayanch` (Astro, statik sayt, GitHub Pages). Muallif bilan **o'zbekcha (lotin)**, qisqa gaplash.

Ishni boshlashdan oldin o'qi (to'liq emas, kerakli qismini): `CLAUDE.md` (ish qoidalari), `HANDOFF.md` (eng yangi yozuvlar tepada), `DESIGN.md` ("Sirtlar", "Qavat rangi", "Qavat mini-DS'lari", "Taqiqlar"), `docs/kontent-siyosati.md`, `docs/interaktiv-dars-standarti.md`. `package-lock.json` ni o'qima.

---

## 1. Maqsad va muallif qarorlari (o'zgartirma)

Muallif 2026-12-07 da qaror qilgan (master reja: https://claude.ai/artifact/SutPLdLMRccs5Smetjnd9g, undagi "16 darsni ko'chirish" qismi ESKIRGAN):

1. **Ikki katta kurs**:
   - 1-kurs **"Topshirish yo'llari"** (slug `topshirish`): qayerga va qaysi tizim orqali topshirish (Common App, Kaplan, Kaplan International Pathways, UCAS, portallar, davlat grantlari, moliyaviy yordam, hujjatlar, qabuldan keyin).
   - 2-kurs **"Yozish va hujjatlar"** (slug `yozish`): personal statement, supplemental ("Why this college"), gap year essesi, transfer essesi, scholarship esselari, tavsiyanoma, activities, mukofotlar, CV, suhbat.
2. **Avval bakalavr (va transfer)**, magistratura keyin (alohida bosqich, hozir qurilmaydi).
3. **Narx: hozircha bepul.** Obuna/to'lov qo'shilmaydi.
4. **Eski 16 darsli kurs** "Kuchli STEM profilidan arizaga" (`src/data/topAdmission/kurs.ts`, `/uz/top-admission/kurs/`, `/uz/top-admission/kurs/<slug>/`, shablonlar, namunalar) **O'Z JOYIDA QOLADI. Uning darslarini yangi kurslarga KO'CHIRMA, URL'larini o'zgartirma, mazmuniga tegma.** U Kurslar sahifasida uchinchi karta bo'lib turadi.
5. **Muallif qo'shishni so'ragan 8 mavzu** (hammasi rejada bor, pastdagi jadvalga qara): UCAS va universitet portallari; "Why this college"/supplemental; activities list va mukofotlar; moliyaviy yordam (CSS Profile, ISFAA, grant esselari); suhbatga tayyorgarlik; hujjatlar (transkript, tarjima, apostil, WES); qabuldan keyin (offer, I-20/CAS, viza); oyma-oy taqvim.
6. **Vizual uslub — standart**: "Topshirish yo'llari" kurs sahifasining hozirgi ko'rinishi (Coursera kabi toza va tartibli: chapda modullar, o'ngda holat paneli, ikonkali kartalar; qorong'i mavzuda ham). Muallif aynan shuni yoqtirgan. Hamma yangi kurs/dars sahifalari shu uslubda: `src/styles/ta-kurs.css` (`.ks-*` klasslar), `KursSahifa.astro`, `KursIkon.astro`. Yangi uslub o'ylab topma.

### Kaplan savoli (HAL QILINGAN, 2026-12-08)
- Muallif javobi: "Kaplan orqali qabul" va "Kaplan International Pathways" BITTA yo'l. Ikki modul bitta 2-modul "Kaplan International Pathways" (4 dars) ga birlashtirildi, keyingi modullar raqami bittaga surildi (UCAS 3, Portallar 4, Moliyaviy yordam 5, Hujjatlar 6, Qabuldan keyin 7). Pastdagi eski matn tarix uchun.

### (Eski) Ochiq savol
- **"Kaplan orqali qabul" (2-modul) va "Kaplan International Pathways" (3-modul) farqi.** Muallif hali javob bermagan. Bu ikki modulni qurishdan oldin muallifdan so'ra: ular alohida xizmatmi (masalan, Kaplan'ning universitetga to'g'ridan-to'g'ri ariza yordami va Kaplan International Pathways'ning foundation/pathway dasturlari), yoki bitta modulga birlashtirilsinmi. Javob kelguncha boshqa modullarni qur.

---

## 2. Hozirgi holat (2026-12-07 kechqurun)

**Saytda (main, PR #326 merge qilingan):**
- `/uz/top-admission/kurslar/` — Kurslar sahifasi (3 karta: 2 yangi + eski kurs), `holat="qoralama"` (noindex, hech qayerdan havola yo'q).
- `/uz/top-admission/kurslar/topshirish/`, `/uz/top-admission/kurslar/yozish/` — kurs sahifalari (qoralama).
- `/uz/top-admission/kurs/` — eski kurs sahifasi yangi uslubda qayta qurilgan (chop etilgan; 16 dars va havolalar o'zgarmagan).

**Branch `claude/ta-kurs-darslar-1796666337` (push qilingan, PR HALI OCHILMAGAN):**
- 1-kurs 0-modul "Yo'lni tanlash" — 4 dars mazmuni.
- 1-kurs 1-modul "Common App (AQSH)" — 7 dars mazmuni.
- 1-kurs 6-modul "Moliyaviy yordam" (4), 7-modul "Hujjatlar" (5) va 8-modul "Qabul xatidan keyin" (4) — 2026-12-08. Eslatma: 2026-12-07 holatiga College Board CSS Profile va IDOC'ni vaqtincha o'chirgan (6-2 darsda yozilgan); qayta ochilganda darsni yangilang.
- Dars sahifasi qolipi `src/pages/uz/top-admission/kurslar/[kurs]/[dars].astro` (qoralama).
- Kurs sahifasida bajarilgan darslar belgisi.
- Test 501/501, `astro check` 0 xato, build 178 sahifa, a11y (`--yol=/uz/top-admission/kurslar/`) xatosiz.
- ~~**Birinchi ish:** shu branch'ni main bilan solishtir~~ **BAJARILDI:** PR #330 merge qilindi (2026-12-08). Eski matn:, muallifdan "PR ochaymi?" deb so'ra, ruxsat bo'lsa PR och. Muallif ko'rmaguncha 11 dars matni ham "muallif ko'rigida".

**Muhim fayllar:**
| Fayl | Nima |
| --- | --- |
| `src/data/topAdmission/kurslar.ts` | Kurslar, modullar, darslar ro'yxati (`KURSLAR`). Mazmuni bor darsga `href` va `mazmun` avtomatik qo'yiladi. `darsSoni`, `tayyorSoni`. |
| `src/data/topAdmission/kurslarDarslar.ts` | **Dars mazmuni shu yerga yoziladi.** `DARS_MAZMUNI` kaliti `"<kurs>/<modul-raqam>-<darsning modul ichidagi tartibi, 1 dan>"`, masalan `topshirish/6-2`. Maydonlar: `slug`, `tushuntirish[]`, `misol{matn, izoh?, til?}`, `mashq`, `mezonlar[{id, matn}]`, `keyingi`, `havolalar[{nom, url, ichki?}]`, `tekshirildi` (YYYY-MM-DD). |
| `src/pages/uz/top-admission/kurslar/[kurs]/[dars].astro` | Dars sahifasi (o'zgartirish shart emas). |
| `src/pages/uz/top-admission/kurslar/[kurs]/index.astro` | Kurs sahifasi → `KursSahifa.astro`. |
| `src/pages/uz/top-admission/kurslar/index.astro` | Kurslar sahifasi. |
| `src/components/topAdmission/KursSahifa.astro`, `KursIkon.astro` | Kurs sahifasi va ikonkalar (inline SVG, emoji EMAS). |
| `src/styles/ta-kurs.css` | Uslub standarti. |
| `src/lib/topAdmission/kursFiltr.ts` | "Mening yo'lim" filtri (`modulKorinadimi`, `davlatniOqi`). |
| `src/lib/topAdmission/kursProgress.ts` | Progress funksiyalari, kalitlar. |
| `src/lib/topAdmission/testlar/kurslar.test.ts` | Testlar (mazmun tuzilishi testi ham bor). |

**localStorage kalitlari (o'zgartirma):**
- `tayanch:top-admission-kurslar-progress` — yangi kurslar: `{ "<kurs>/<dars-slug>": ["mezon-id", ...] }`. Hamma mezon belgilansa dars "bajarildi".
- `tayanch:top-admission-kurs-progress` — eski 16 darsli kurs (tegma).
- `tayanch-topshirish-yoli` — "Topshirish yo'li" vositasi natijasi `{davlat, daraja, grant}`, davlat id'lari `aqsh | uk | turkiya | vengriya | boshqa`. Kurs sahifasi faqat o'qiydi.

---

## 3. Qolgan ish: dars ro'yxati va PR tartibi (BAJARILDI, 2026-12-08)

Har PR = 1 modul (yoki 2 ta kichik modul). Har PR'dan keyin muallif ko'radi. Yangi dars qo'shish uchun faqat `kurslarDarslar.ts` ga yozuv qo'shasan; sahifa, havola, filtr va progress o'zi ishlaydi.

### 1-kurs "Topshirish yo'llari"
| Modul | Darslar | Holat |
| --- | --- | --- |
| 0 Yo'lni tanlash (hamma) | Qaysi yo'l kimga mos; Universitetlar ro'yxatini tuzish; Byudjet va grant asoslari; Umumiy taqvim: qaysi oyda nima qilinadi (8-mavzu: oyma-oy taqvim) | Qurilgan (branch) |
| 1 Common App (aqsh) | Hisob va profil; Education va transkript; Testlar: SAT, IELTS va test-optional; Activities bo'limi; Writing bo'limi; ED, EA, RD va muddatlar; Topshirish va universitet portallari | Qurilgan (branch) |
| 2 Kaplan orqali qabul (aqsh, uk, boshqa) | Xizmat qanday ishlaydi; Hujjatlar va bosqichlar; Taklifni baholash | Bajarildi: KIP bilan bitta 2-modulga birlashtirildi (PR #330) |
| 3 Kaplan International Pathways (aqsh, uk, boshqa) | Foundation, Year One va pre-master; Kirish va progression shartlari; Pathway'dan universitetga; Narx va xavflar | Bajarildi: 2-modul "Kaplan International Pathways", 4 dars (PR #330) |
| 4 UCAS (uk) | UCAS Hub va tanlovlar; Personal statement; Referee va predicted grades; Offer turlari; Firm va insurance | Qurilgan (branch, 2026-12-08) |
| 5 Portallar va davlat grantlari (turkiya, vengriya, boshqa) | Universitetning o'z portali; Türkiye Bursları va Stipendium Hungaricum; Grant arizasi bosqichlari | Qurilgan (branch, 2026-12-08) |
| 6 Moliyaviy yordam (hamma) | Need-based va merit; CSS Profile va ISFAA; Moliyaviy hujjatlar; Grant va stipendiya qidirish | Qurilgan (branch, 2026-12-08) |
| 7 Hujjatlar (hamma) | Transkript va attestat; Tarjima va notarius; Apostil; Attestatni baholash (WES); Hujjatlar papkasi | Qurilgan (branch, 2026-12-08) |
| 8 Qabul xatidan keyin (hamma) | Offer'larni solishtirish va tanlash; Depozit va rad etish xati; I-20 va CAS; Viza intervyusi | Qurilgan (branch, 2026-12-08) |

### 2-kurs "Yozish va hujjatlar" (hamma modullar "hamma uchun")
| Modul | Darslar |
| --- | --- |
| 1 Hikoyani topish | Dalillar inventari; Mavzu tanlash; Klishe va xavfli mavzular — Qurilgan (branch, 2026-12-08) |
| 2 Personal statement | Qoralamadan tahrirgacha; Common App essay: tuzilish va ovoz; UCAS personal statement — Qurilgan (branch, 2026-12-08) |
| 3 Supplemental esselar | Supplemental nima va qanday o'qiladi; "Why this college"; "Why this major" — Qurilgan (branch, 2026-12-08) |
| 4 Maxsus esselar | Scholarship va grant esselari; Gap year essesi; Transfer essesi; Additional information — Qurilgan (branch, 2026-12-08) |
| 5 Tavsiyanomalar | Kimdan va qachon so'rash; O'qituvchi uchun "brag sheet"; Maslahatchi xati va School Report — Qurilgan (branch, 2026-12-08) |
| 6 Activities, mukofotlar va CV | Activities list: tanlash va tavsif; Honors va mukofotlar; Bakalavr uchun resume — Qurilgan (branch, 2026-12-08) |
| 7 Suhbat | Suhbat turlari va savollar; Onlayn suhbat texnikasi — Qurilgan (branch, 2026-12-08) |

### Tavsiya etilgan PR tartibi
1. ~~PR A: branch `claude/ta-kurs-darslar-1796666337` (0 va 1-modul) — muallif ruxsati bilan och.~~ Bajarildi: PR #330.
2. (6, 7 va 8-modul ham shu branch'da, 2026-12-08 qo'shilgan: jami 24 dars; 4-modul UCAS ham qo'shildi: jami 29 dars; 5-modul ham: jami 32 dars. 1-kursda faqat Kaplan modullari qoldi. 2-kurs 1 va 2-modul ham qo'shildi: jami 38 dars; 3 va 4-modul ham: jami 45 dars; 2-kurs 5, 6, 7-modul ham: jami 53 dars. Kaplan moduli ham qurildi (4 dars): JAMI 57 DARS, hamma reja tugadi.)
10. ~~PR J: 1-kurs 2 va 3-modul (Kaplan) — faqat muallif javobidan keyin.~~ Bajarildi: bitta Kaplan moduli, PR #330.
11. ~~PR K (yakuniy)~~ Bajarildi: PR #330 da sahifalar `chop-etilgan`, kirish plitkasi va yon panelda "Kurslar", HANDOFF yangilangan. Eski matn: `/kurslar/` sahifalarini `holat="chop-etilgan"` qilish, Top Admission kirish sahifasi va yon panelga "Kurslar" havolasini qo'shish, sitemap/noindex tekshiruvi, `HANDOFF.md` va `CLAUDE.md` "Joriy holat" yangilash.

Keyin (bu prompt doirasidan tashqari, faqat muallif so'rasa): magistratura yo'li, ishlangan shablonlar (`shablonlar.json` uslubida), Top Admission takrorlash.

---

## 4. Dars yozish qoidalari (majburiy)

- **Tartib:** Tushuntirish (2–4 paragraf) → Ishlangan misol (ekranda "Namuna" yorlig'i bilan) → Mashq (bitta aniq, tugallanadigan topshiriq) → Tekshiruv mezonlari (3 ta, har biri tekshirsa bo'ladigan) → Keyingi qadam → Rasmiy manbalar.
- **Faktlar faqat rasmiy manbadan** (universitet, Common App, UCAS, CSS Profile/College Board, ISFAA, WES, Kaplan, davlat sayti, AQSH Davlat departamenti, UK gov.uk/UKVI va h.k.), manba havolasi `havolalar` ga, tekshirilgan sana `tekshirildi` ga. Har faktni web'da shu kuni tekshir.
- **Uydirma raqam, sana, narx, foiz, sharh YO'Q.** Rasmiy sahifada topilmagan raqamni yozma; o'rniga "rasmiy sahifada tekshiring" deb yoz. Namuna misolidagi raqam/ism ataylab namuna ekanini `izoh` da ayt. Qabul kafolati va "prediction" yo'q.
- **College Board materiallari** (savol, passage, PDF matni) qo'yilmaydi. Raqobatchi yoki pullik kurs matnini ko'chirma, "o'zgartirib qayta yozish" ham taqiq (`docs/kontent-siyosati.md`).
- Til: o'zbekcha lotin; inglizcha atamalar (Common App, Early Decision, CSS Profile, offer, firm/insurance) asl holicha, birinchi marta o'zbekcha izoh bilan. Inglizcha namuna matniga `til: 'en'`.
- Har dars 3 mezonli, mezon `id` lari dars ichida noyob, `slug` kurs ichida noyob (test tekshiradi).
- Modul oxirgi darsining `keyingi` qismida keyingi modulni ayt.
- Ichki havola `ichki: true` bilan va base'siz yo'l (`/uz/top-admission/...`); kodda ichki havola faqat `yol()` orqali.
- Muallif ko'rmaguncha sahifalar `qoralama` (noindex) qoladi.

## 5. Kod va dizayn qoidalari

- Uslub faqat `ta-kurs.css` va DESIGN.md tokenlari (`--color-adm-*`, `--space-*`, `--radius-*`). Xom rang/o'lcham yozma. Gradient, yangi shisha effekti qo'shma.
- Tugma faqat `<button>` yoki `<a>` (`t-tugma`, `adm-tugma--urgu`, `t-tugma--ikkinchi`); ikonka emoji emas, `KursIkon`.
- Harakat faqat `transform`/`opacity`, 120–200ms.
- Yangi **interaktiv** funksiya (dars ichida test, drag, kalkulyator va h.k.) kerak bo'lsa, kod yozishdan oldin muallifga 5–8 qatorli spetsifikatsiya yoz (holatlar, hodisalar, klaviatura va telefon, `tayanch:...` kalit) va tasdig'ini kut. Oddiy mazmun qo'shish uchun spetsifikatsiya shart emas.
- Kalitlar/sirlar: service_role, Google client secret, inPAY ma'lumoti, token, `.env` — so'rama, o'qima, yozma. `grants-qoralama.json`, `inbox/`, `.env` repoga qo'shilmaydi.

## 6. Har PR oldidan tekshiruv (natijani muallifga ko'rsat)

```bash
npm test                     # hammasi o'tishi kerak
npx astro check              # 0 errors
npm run build                # sahifalar soni
npm run a11y -- --hammasi --yol=/uz/top-admission/kurslar/   # xato yo'q
npm run a11y -- --hammasi --yol=/uz/top-admission/kurs/      # eski kurs buzilmaganini tekshir
npm run repo:tekshir         # commit oldidan majburiy
```
Mac'da build: `PATH=/opt/homebrew/bin:$PATH npm run build` (Node 22+). Telefon (390px) va qorong'i mavzuda skrinshot olib ko'r (`npx astro dev`, Playwright). Sinamaganingni "sinalmagan" deb yoz.

## 7. Muallif bilan ishlash tartibi (majburiy)

- **Push, PR ochish, merge** va katta mahsulot qarorlaridan oldin muallifdan so'ra. `avto-merge` yorlig'ini faqat muallif aynan shu PR uchun "ha" desa qo'y.
- Merge'lar bittadan, har biridan keyin deploy (`deploy.yml`) tugashini kut.
- Savollarni kam va bir martada ber (ko'pi bilan 3 ta).
- Har PR tavsifi: nima qo'shildi (modul, darslar), manbalar ro'yxati va sanasi, nima sinalmagan, keyingi qadam.
- Har PR'dan keyin `HANDOFF.md` tepasiga qisqa yozuv qo'sh (sana, nima qilindi, qayerda, nima ochiq).
- Hisobot qisqa: nima o'zgardi, qaysi faylda, nima sinalmagan, keyingi qadam.

## 8. Unutma ro'yxati
- [x] Kaplan savolini muallifga eslat (hal qilingan 2026-12-08, bitta modul).
- [ ] Eski 16 darsli kursga tegma.
- [x] Hamma yangi sahifalar `qoralama` — ochish faqat muallif qarori bilan (PR K). Ochildi: PR #330.
- [ ] 8 qo'shimcha mavzu: taqvim (0-4 ✓), UCAS (4-modul), portallar (5), supplemental (2-kurs 3), activities va mukofotlar (1-4 ✓, 2-kurs 6), moliyaviy yordam (6), suhbat (2-kurs 7), hujjatlar (7), qabuldan keyin (8).
- [ ] Har faktda manba va sana; raqam topilmasa yozilmaydi.
- [ ] Bepul, to'lov qo'shilmaydi. Magistratura keyin.
- [ ] Tekshiruv buyruqlari natijasini ko'rsat.
