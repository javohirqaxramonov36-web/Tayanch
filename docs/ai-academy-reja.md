# AI Academy (6-qavat): reja va arxitektura

Qarorlar va sabablari: `docs/qarorlar/007-ai-academy.md`. Bu fayl: qanday quriladi va qaysi tartibda.

## 1. Sahifalar

| Yo'l | Kimga | Indeks | Mazmun |
| --- | --- | --- | --- |
| `/uz/ai-academy/` | hamma | ha (1-kurs ochilgach) | Katalog, yo'l xaritasi, "Davom etish" (kirgan bo'lsa) |
| `/uz/ai-academy/<kurs>/` | hamma | ha | Kurs haqida, darslar ro'yxati (bepul/obuna belgisi, progress), "Boshlash" |
| `/uz/ai-academy/<kurs>/<dars>/` | tanishtiruv hamma, davomi login | ha (tanishtiruv) | 1-qadam statik; davomi bepulda statik + yumshoq darvoza, pullikda RPC'dan |
| `/uz/ai-academy/obuna/` | hamma | ha | Tarif (pullik darslar tayyor bo'lgach ochiladi, ADR 006) |

Hisob, kirish, obunalar boshqaruvi: mavjud 1-qavat sahifalari (`/uz/hisob/`, `/uz/hisob/obunalar/`). Yangi login yozilmaydi.

## 2. Dars sxemasi (bitta format)

`src/lib/ai-academy/darsSxema.ts` (zod yoki qo'lda tekshiruv, savolSxema kabi):

```
Dars { kurs, slug, tartib, nomi, daqiqa, bepul: boolean, qadamlar: Qadam[] }
Qadam =
  | { tur: 'matn', sarlavha, matn }                       // qisqa tushuntirish
  | { tur: 'misol', yomon, yaxshi, nega }                 // yomon prompt → yaxshi prompt
  | { tur: 'tanlov', savol, variantlar, togri, izoh }     // tekshiruv savoli
  | { tur: 'prompt-mashq', topshiriq, qolip, qoidalar[], tekshiruv[] }
  | { tur: 'loyiha', topshiriq, natija, tekshiruv[] }     // kurs oxiri
```

- **`prompt-mashq`**: o'quvchi promptni textarea'da yozadi → brauzerdagi qoidalar (`qoidalar`: rol bormi, kontekst, format, cheklov, uzunlik) darhol izoh beradi → "Nusxa olish" va "ChatGPT / Claude / Gemini'da ochish" havolalari → o'quvchi AI javobini o'zi `tekshiruv` ro'yxati bo'yicha belgilaydi. Sayt AI chaqirmaydi.
- Qoida tekshiruvi sof funksiya: `src/lib/ai-academy/promptTekshir.ts` + unit test.
- Bepul darslar: `src/data/ai-academy/<kurs>/<dars>.json` (repoda). Pullik darslar: repodan tashqarida (`TAYANCH_AI_DARSLAR_DIR`), bir xil sxema.

## 3. Komponentlar

- `AiDars.astro` — sahifa qobig'i (`BolimQobiq`, `bolim="ai-academy"`), 1-qadamni statik chizadi.
- `AiDarsKorsatkich.ts` — sxemadan qadamlarni chizuvchi klient renderer (statik JSON yoki RPC javobi uchun bitta kod). `DarsQolip` ning qadam/tekshiruv uslubini qayta ishlatadi (`docs/interaktiv-dars-standarti.md`).
- `AiDarvoza` — kirmagan foydalanuvchiga "Davom etish uchun kiring" (`?keyin=` bilan); pullik darsda obunasizga "Bu dars obuna bilan" + tarif havolasi.
- Dizayn: 6-qavat binafsha tokenlari (`--color-floor-ai-*`), DESIGN.md qoidalari; yangi qavat mini-DS kerak bo'lsa alohida PR.

## 4. Server (Supabase)

Migratsiya `…_ai_academy.sql`:

- `public.ai_darslar (kurs text, slug text, tartib int, bepul bool, mazmun jsonb, versiya int, primary key (kurs, slug))` — RLS yoqilgan, to'g'ridan-to'g'ri `select` yo'q.
- RPC `ai_dars_ol(p_kurs, p_slug)` (security definer): `auth.uid()` bo'lmasa `not_authenticated`; `bepul = false` va `private.current_plan(auth.uid(), 'ai-academy')` Free bo'lsa `plan_required`; aks holda `mazmun`.
- RPC `ai_kurs_royxat(p_kurs)`: darslar ro'yxati, mazmunsiz (nom, tartib, bepul).
- `plans` qatori `ai-academy` Pro: narx muallifdan, `is_active = false` pullik darslar tayyor bo'lguncha.
- Import: `npm run ai-dars:import` (dry-run standart; `.env` siz: SQL fayl + `supabase db query --linked`, savol importi tartibi bilan).
- SQL sinov: `supabase/tests/ai_academy_test.sql` (kirmagan, Free, Pro, bepul/pullik dars).

## 5. Progress, XP, seriya

- Kalit `tayanch:ai-progress`: `{ versiya: 1, darslar: { "<kurs>/<dars>": { qadam, tugadi, t } }, xp, seriya: { kun, uzunlik } }`.
- Hisob bilan `user_state` ga sinxron (P04 qoidalari, `docs/sinxron-qoidalari.md` jadvaliga qator). Login majburiy bo'lgani uchun asosiy nusxa serverda.
- XP (taklif, muallif tasdiqlaydi): qadam tugatish +5, tanlov birinchi urinishda to'g'ri +5, prompt-mashq barcha qoidadan o'tsa +10, dars tugashi +20. Seriya: Toshkent kuni bo'yicha kamida bitta qadam (`Kun savoli` dagi kun hisobi).
- "Davom etish": eng oxirgi tugamagan dars va qadam.

## 6. Bosqichlar (har biri alohida branch va PR)

| # | Nima | Natija | Bog'liq |
| --- | --- | --- | --- |
| 0 | ADR 007 + shu reja | hujjat | — |
| 1 | Dars sxemasi, renderer, `promptTekshir`, darvoza, progress/XP/seriya, 1 namuna dars (noindex) | lokal ishlaydigan dars | 0 |
| 2 | Prompt Engineering 1–2 dars (bepul) kontenti | muallif ko'rigi | 1 |
| 3 | Supabase: `ai_darslar`, RPC'lar, import, SQL test; 3–6 dars repodan tashqarida | pullik darslar bazada | 1 |
| 4 | Tarif: `plans` narxi, `/uz/ai-academy/obuna/`, `tolov-yaratish` returnUrl, `holat: 'ochiq'`, `noindex` olib tashlash | MVP saytda | 2, 3 |
| 5+ | Keyingi kurslar: Vibe coding, Obsidian, AI bilan o'qish, AI bilan ariza/esse, Avtomatlashtirish, AI asoslari | har kurs = 1–2 PR | 4 |

Har interaktiv bosqichdan oldin CLAUDE.md bo'yicha 5–8 qatorli xatti-harakat spetsifikatsiyasi va muallif tasdig'i.

## 7. Prompt Engineering: dars taklifi (muallif tasdiqlaydi)

1. AI nima qila oladi va nima qila olmaydi (bepul) — gallyutsinatsiya, tekshirish odati.
2. Yaxshi promptning 4 qismi: rol, kontekst, vazifa, format (bepul).
3. Misol berish (few-shot) va uslubni boshqarish.
4. Uzun vazifani bo'lish: bosqichma-bosqich so'rash, suhbatni davom ettirish.
5. Javobni tekshirish va tuzattirish: manba so'rash, qarshi savol.
6. Loyiha: o'z ishing uchun 5 ta tayyor prompt kutubxonasi.

## 8. Ochiq savollar (muallif)

- `ai-academy` Pro narxi va davri (SAT Pro 59 000 / 30 kun bilan bog'liqmi?).
- Prompt Engineering 6 dars mavzulari (7-bo'lim) tasdig'i.
- XP qiymatlari va seriya qoidasi.
- Obsidian kursi: maqsad (shaxsiy bilim bazasi + AI) va kim uchun.
- Pullik dars matni yozish tartibi: AI qoralama → muallif tasdig'i (savollar kabi `verified_by`)mi?

## 9. Sinalmagan / tekshirish kerak

- Faqat hujjat; hech narsa qurilmagan.
- Hal qilindi (3-bosqich, PR #329): `current_plan` kodi bo'sh, `free` yoki boshqa qavat bo'lsa `ai_dars_ol` `plan_required` beradi (SQL test AA03–AA05).
- Tashqi AI'larda prompt bilan ochish havolasi (`?q=` kabi) har xizmatda ishlashi tekshirish kerak; ishlamasa faqat "Nusxa olish".
