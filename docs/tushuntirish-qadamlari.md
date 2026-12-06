# Bosqichli tushuntirish (`explanation_steps`): taklif

Holat: **taklif, muallif tasdig'i kutilmoqda** (2026-12-06). UI tayyor (mock natijasi, `src/lib/sat/mockKorish.ts`), server va savol formati hali o'zgarmagan.

## Nima uchun
TopTierPrep tahlilida eng foydali qism: tushuntirish 3–5 qadam bo'lib ochiladi ("Find the clue → Predict → Match → Rule out"), o'quvchi har qadamda "Continue" bosadi. Tayanch'da hozir `explanation` bitta butun matn.

## UI (bu PR bilan qurilgan)
- Savolda `explanation_steps` (2–6 ta bo'sh bo'lmagan matn) bo'lsa: "Step-by-step explanation", birinchi qadam ochiq, "Continue" keyingisini ochadi va fokusni unga o'tkazadi; oxirgi qadamdan keyin tugma yo'qoladi. To'liq matn "Read full explanation" ichida qoladi.
- Bo'lmasa yoki shakli noto'g'ri bo'lsa: hozirgidek butun "Explanation".
- Qadam matni `xavfsizMatn` orqali (tushuntirish bilan bir xil teglar).

## Taklif qilinayotgan server va format o'zgarishi (alohida PR, tasdiqdan keyin)
1. `src/data/savolSxema.ts`: ixtiyoriy `explanation_steps?: string[] | null` (2–6 qadam, har biri bo'sh emas, `ruxsatTeglar`), `savolMaydonlari` ga qo'shiladi.
2. `verified_hash`: maydon **faqat bo'lsa** hash'ga qo'shiladi. Aks holda hamma tasdiqlangan savolning hash'i o'zgarib, ular draft'ga qaytadi.
3. Migratsiya: `public.questions` ga `explanation_steps jsonb null` (check: massiv, 2–6 element) va `get_mock_result` (hamda bank sessiyasi natijasi, keyinroq) javobiga `'explanation_steps', q.explanation_steps`. Avval `supabase migration list` va dry-run; jonli bazaga faqat muallif ruxsati bilan.
4. `scripts/savol-import.mjs` ustunni yozadi; `savol:korib-chiq` qadamlarni ko'rsatadi.
5. Qadamlarni AI o'ylab topmaydi: AI qoralama yozishi mumkin, muallif tekshirib tasdiqlaydi (`verified_by`), qadamlar o'zgarsa `version` oshadi.

## Ochiq savollar (muallif)
- Qadam soni chegarasi 2–6 mosmi?
- Qadam sarlavhasi alohida maydonmi (`{ title, text }`) yoki matn ichida ("Find the clue: …")? Hozirgi UI oddiy matn kutadi.
