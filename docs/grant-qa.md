# Top Admission grant katalogi QA

Skript: `scripts/malumot/grant-qa.py` (faqat Python 3 standart kutubxonasi). Sinovlar: `scripts/malumot/grant-qa-sinov.py`.

Skript `src/data/topAdmission/grantlar/*.json` fayllarini `src/lib/topAdmission/{sxema,fakt,arizaHolati,grantKatalog}.ts` qoidalari bo'yicha o'qiydi va tekshiradi. **Grant, universitet yoki sayt ma'lumotlarini avtomatik o'zgartirmaydi.** Natija faqat qo'lda ko'rib chiqish uchun backlog; har bir qatorni muallif/tekshiruvchi alohida tekshiradi.

## Ishga tushirish

Natija papkasi majburiy (`--out-dir`). Tavsiya etilgan joy `.gitignore` da allaqachon yopilgan `tekshiruv/` ichi:

```bash
python3 scripts/malumot/grant-qa.py --as-of 2026-12-24 --out-dir tekshiruv/top-admission/grant-qa
```

`npm` orqali ham mumkin:

```bash
npm run malumot:grant-qa -- --as-of 2026-12-24 --out-dir tekshiruv/top-admission/grant-qa
```

`--as-of YYYY-MM-DD` sanasi qat'iy beriladi: eskirganlik shu sanaga nisbatan hisoblanadi (masalan, `2026-12-24` yoki keyingi `2027-03-01`). Boshqa ma'lumot papkasi uchun `--data-dir <yo'l>` ishlatiladi (sinovlarda soxta fixture bilan).

Chiqish fayllari faqat `--out-dir` ichida yaratiladi:

- `backlog.json` — to'liq hisobot (`ui_classifier_summary`, `totals`, `issues`, `diagnostics`);
- `backlog.csv` — `as_of, slug, category, state, reason, fields` ustunlari.

Bir xil `--as-of` va bir xil ma'lumot uchun JSON, CSV va stdout bayt-baytiga bir xil bo'ladi. Yaratilgan JSON/CSV repoga qo'shilmaydi.

## Sinovlar

```bash
python3 scripts/malumot/grant-qa-sinov.py
npm run malumot:grant-qa-sinov
```

Sinovlar faqat sintetik fixture'lardan foydalanadi va kelajakda katalog o'zgarsa ham o'tadi. Haqiqiy katalog bo'yicha tekshiruv alohida, belgilangan `--as-of` bilan qo'lda bajariladi.

## Hisobotni qanday o'qish kerak

- **Active-only UI classifier summary** — faqat katalogda ko'rinadigan grantlar bo'yicha `arizaTolovTuri`, `qabulHolati` (`keyingi[]` bilan) va `toliqQoplaydimi` natijalari. Bu saytdagi UI hisoblariga mos keladi va strict backlog emas.
- **Strict QA backlog** — barcha yozuvlar bo'yicha noaniq to'lov/toifa, noaniq qabul holati, noaniq o'qish tili, tasdiqlangan manba/sana yetishmasligi, sxema mojarosi va ko'rib chiqish nomzodlari. `unknown_admission_fee` — toifa/to'lov ma'lumoti noma'lum, yo'q, `null`, `qoralama` yoki `topilmadi`; bu **bepul degani emas** va 0/free deb hisoblanmaydi. Tasdiqlanmagan yoki eskirgan dalil "tasdiqlangan" deb belgilanmaydi.
- `full_funding_review_candidate` — matndagi markerlar bo'yicha **ko'rib chiqish nomzodi**, "isbotlangan ziddiyat" emas. Haqiqiy sxema ziddiyati (`toliq_ehtiyoj` + `toliq_qoplaydi.qiymat=true`) alohida `full_funding_schema_conflict`.
- `review_only_single_cycle_cancellation` — bir sikl bekor qilinishi, **doimiy yopilish emas**; `retired_entry_active` faqat aniq doimiy tugatilgan yozuv uchun.

Har bir tekshiruv natijasi faqat o'sha kuni berilgan `--as-of` sanasi va tekshirilgan ma'lumot holatiga tegishli; hozirgi katalog raqamlari uchun skriptni qayta ishga tushiring.
