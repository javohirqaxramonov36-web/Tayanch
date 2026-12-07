# SAT progressini sinxronlash qoidalari

Holat: P04, PR #59 da 2026-11-13 merge qilingan. Adapter hisob moduliga (P03, `hisob.ts`) `holatHisob.ts` orqali ulangan. Hisobsiz foydalanuvchi uchun hamma narsa avvalgidek ishlaydi: supabase-js yuklanmaydi, serverga hech narsa ketmaydi.

## Fayllar

| Fayl | Vazifasi |
| --- | --- |
| `src/lib/holat.ts` | Saqlash adapteri: `holatOqi`, `holatYoz`, `holatOchir`; hisob bilan ulash (`ulash`, `uzish`), import, navbat |
| `src/lib/holatBirlashtir.ts` | Kalitlar ro'yxati va sof birlashtirish funksiyalari (brauzer API'si yo'q) |
| `src/lib/holatSupabase.ts` | `user_state` jadvali bilan ishlovchi server (supabase-js mijozini hisob moduli beradi) |
| `src/lib/holatHisob.ts` | Hisobga ulash: Supabase sozlangan build'da va brauzerda sessiya kaliti (`tayanch:auth`) bo'lsa supabase-js'ni yuklaydi, sessiya bo'yicha `ulash`, chiqishda (`SIGNED_OUT`, boshqa tabda chiqish) `uzish` |
| `src/components/SatSinxron.astro` | "Import this device's progress?" dialogi (BolimQobiq `bolim="sat"` va SatFokus) |
| `scripts/sinxron-test.ts` | Soxta server bilan sinov: `npm run sinxron:tekshir` |

Yozish nuqtalari adapterga ulangan: `darsSaqlash.oqi/yoz` (dars progressi, xato daftari, takrorlash, reja, xato sababi `xatoSabab.ts`), `mashq/test` (javoblar), `vosita/rasmiy-testlar` (Test tracker, P11; "Delete all data" `holatOchir` orqali), o'chirish tugmalari (`vosita/natijalar`, `vosita/reja`, `vosita/takrorlash`). Top Admission'dan bitta kalit: "Menga mos universitet" shortlisti (`tayanch:admission-shortlist`, Admission D-seriya Q4, `src/pages/uz/top-admission/universitetlar/`). IELTS'dan bitta kalit: mock natijalari (`tayanch:ielts-natijalar`, IELTS paneli, 2026-12-06; pleyer `holatYoz` orqali yozadi). Boshqa bo'limlar (IELTS'ning qolgan kalitlari, jumladan tugallanmagan urinishlar `tayanch:imtihon:*`, Top Admission'ning qolgan kalitlari) faqat localStorage'da qoladi: adapter ularni kuzatmaydi.

## Kalit → jadval xaritasi

Hamma SAT kaliti (va Top Admission shortlisti) `public.user_state` ga yoziladi (bitta qator = bitta kalit, `primary key (user_id, key)`, RLS: faqat o'z qatorlari).

| Brauzer kaliti | Shakl (localStorage) | Yozuv id'si | `user_state.key` |
| --- | --- | --- | --- |
| `tayanch:sat-javoblar` | `Javob[]`, yangisi birinchi, 500 tagacha | `Javob.id` (savol id + vaqt) | xuddi shu |
| `tayanch:sat-dars-progress` | `{ modul: { savolId: 'togri' \| 'xato' } }` | `modul` + TAB + `savolId` | xuddi shu |
| `tayanch:sat-xato-daftari` | `XatoYozuv[]`, 300 tagacha | `XatoYozuv.id` | xuddi shu |
| `tayanch:sat-takrorlash` | `{ versiya: 1, savollar: { id: { quti, keyingi, xatoSana } } }` | savol id | xuddi shu |
| `tayanch:sat-reja` | bitta obyekt yoki yo'q | `reja` (bitta yozuv) | xuddi shu |
| `tayanch:sat-xato-sabab` | `{ versiya: 1, savollar: { id: { teg, izoh } } }` (P09, `xatoSabab.ts`) | savol id | xuddi shu |
| `tayanch:sat-rasmiy-testlar` | `{ versiya: 1, testlar, xatolar }` (P11, `rasmiyTestlar.ts`) | `test` yoki `xato` + TAB + `id` | xuddi shu |
| `tayanch:sat-afzallik` | `{ versiya: 1, rejim: 'practice' \| 'timed', kunlikDaqiqa: 15 \| 30 \| 45 \| 60 \| null }` (My SAT profile, `src/lib/sat/afzallik.ts`) | `afzallik` (bitta yozuv) | xuddi shu |
| `tayanch:admission-shortlist` | `[{ id: slug }]`, yangisi birinchi, 200 tagacha (`src/lib/topAdmission/universitetMoslik.ts`) | `id` (universitet slug'i) | xuddi shu |
| `tayanch:admission-grantlar` | `[{ id: slug }]`, yangisi birinchi, 200 tagacha (`src/lib/topAdmission/grantKatalog.ts`, 2026-11-24) | `id` (grant slug'i) | xuddi shu |
| `tayanch:ielts-natijalar` | `MockNatija[]` (`src/lib/ielts/mock/panel.ts`), eskisi birinchi (`d` bo'yicha), 100 tagacha | `k` (urinish kaliti) | xuddi shu |
| `tayanch:ai-progress` | `{ versiya: 1, darslar: { 'kurs/dars': { qadam, bajarilgan, xato, xp, tugadi, t } }, kunlar: ['YYYY-MM-DD'] }` (`src/lib/ai-academy/progress.ts`, ADR 007, 2026-12-07), kunlar 400 tagacha | `dars` + TAB + `kurs/dars` (dars yozuvi butunicha) yoki `kun` + TAB + sana | xuddi shu |
| — | — | — | `tayanch:sat-import`: profil bayrog'i `{ versiya, migrated, birinchi, oxirgi, soni }` |

`user_state.value` shakli: `{ versiya: 1, qiymat, t, o }`. `qiymat` brauzerdagi qiymatning o'zi, `t` har yozuvning oxirgi o'zgarish vaqti (ms), `o` o'chirilgan yozuvlar (tombstone, ms; har kalitda eng yangi 1000 tasi).

## Hajm chegarasi

`user_state` qatori 256 KB. Test tracker'da yozuvlar soni cheklanmagan (izoh 2000 va 1000 belgigacha), shuning uchun sahifa saqlashdan oldin JSON hajmini tekshiradi: 200 KB dan oshsa yangi test yoki xato saqlanmaydi (`HAJM_CHEGARA`, `sigadimi`), forma xulosa qutisida (`role="alert"`) "Storage limit reached..." chiqadi. O'chirish va qisqartirish doim mumkin. Qaror: muallif tasdig'i, 2026-11-13.

## Ro'yxatda yo'q SAT kalitlari

| Kalit | Nega yo'q | Holat |
| --- | --- | --- |
| `tayanch:sat-lugat`, `tayanch:sat-lugat-takror` | P15 (PR #99) dan beri lug'at o'z jadvallarida: `vocab_progress` (RPC `vocab_rate`, `vocab_star`) va kirganda bir martalik `vocab_import_local`. Ikkinchi nusxa `user_state` da bo'lsa ikki manba bir-biriga zid bo'lardi. | Olib tashlandi (2026-11-12). `holatYoz` bu kalitni oddiy localStorage kabi yozadi, "Clear local copy" unga tegmaydi. |

**Nega `review_queue` emas:** `review_queue.question_id` `public.questions(id)` (uuid) ga bog'langan, darslardagi savol id'lari esa matn va bazada yo'q; mijozda bu jadvalga insert huquqi ham yo'q. Shuning uchun darslar takrorlashi (Leitner) `user_state` ga ko'chadi; `quti` va `keyingi` sanasi o'zgarishsiz saqlanadi, demak 1, 3, 7, 14 kunlik oraliqlar ham saqlanadi. `review_queue` savol banki (P02 `questions`) uchun qoladi.

**Nega bayroq `profiles` da emas:** `profiles` da bu ustun yo'q va mijoz faqat ruxsat berilgan ustunlarni yangilay oladi. Yangi migratsiyasiz yechim: `user_state` dagi `tayanch:sat-import` yozuvi (profil darajasida, hamma qurilmaga bitta).

## Brauzerdagi yordamchi kalitlar

| Kalit | Saqlash | Ma'nosi |
| --- | --- | --- |
| `tayanch:sat-sinxron-vaqt` | localStorage | Har kalit uchun `{ t, o }` (yozuv vaqtlari, tombstone). Hisobsiz holatda ham yuritiladi, faqat brauzerda. |
| `tayanch:sat-sinxron-navbat` | localStorage | Serverga yuborilmagan kalitlar (oflayn navbat) |
| `tayanch:sat-sinxron` | localStorage | Shu qurilmaning qarori: `{ foydalanuvchi, holat: 'ulangan' \| 'mahalliy' }` |
| `tayanch:sat-sinxron-keyin` | sessionStorage | "Not now" (shu sessiyada qayta so'ralmaydi) |

## Rozilik

1. Hisobsiz: serverga hech narsa yuborilmaydi, dialog chiqmaydi.
2. Hisob bilan kirilganda (`ulash`): shu qurilma shu foydalanuvchi uchun "ulangan" bo'lsa sinxron yoqiladi. Brauzerda SAT ma'lumoti umuman yo'q bo'lsa ham yoqiladi: yuboriladigan eski ma'lumot yo'q, keyingi mashqlar hisobga yoziladi.
3. Aks holda dialog sonlar bilan so'raydi. **Import**: birlashtirib yuboradi. **Not now**: shu sessiyada so'ramaydi. **Don't ask again**: shu qurilma shu hisob uchun faqat brauzerda qoladi (sinxron ham yo'q). Qaytarish uchun `importniQaytaTaklif()` (profil sahifasi uchun, hali tugmasi yo'q).
4. Esc = Not now. Import paytida dialog yopilmaydi.

## Birlashtirish qoidalari

- Yozuvlar id bo'yicha birlashadi; bir id ikki marta bo'lmaydi.
- Ikkala tomonda bo'lsa yangiroq `t` yutadi; teng bo'lsa (masalan eski yozuvlarda ikkalasi 0) server yutadi.
- **Import** rejimida hech narsa o'chirilmaydi: serverda tombstone bo'lsa ham brauzerdagi yozuv qoladi va vaqti tombstone + 1 bo'ladi.
- **Sinxron** rejimida (importdan keyingi kundalik ish) tombstone faqat yozuvdan qat'iy yangiroq bo'lsa o'chiradi. Shunda darsdagi to'g'ri javob xato daftaridan olib tashlagan yozuv boshqa qurilmada qaytib chiqmaydi, ya'ni darslar xatti-harakati o'zgarmaydi.
- Ro'yxat chegaralari (javoblar 500, xato daftari 300) birlashgandan keyin ham saqlanadi: eng yangilari qoladi.
- Idempotent: takror import yoki takror sinxron natijani o'zgartirmaydi, serverga faqat farq bo'lsa yoziladi.
- Server xatosida brauzer o'zgarmaydi. Import avval serverga yozadi, keyin brauzerga.
- Birlashtirish paytida foydalanuvchi shu kalitga yozsa, brauzerdagi yangi qiymat ustidan yozilmaydi; kalit navbatda qoladi va keyingi urinishda birlashadi.

## Yuborish

- Yozishdan keyin 2 soniya kutiladi (debounce), so'ng: serverdan o'qish → birlashtirish → brauzerga yozish → farq bo'lsa `upsert`.
- Xato yoki oflayn: navbat localStorage'da qoladi; 2 s, 10 s, keyin har 60 s qayta urinadi; `online` hodisasida darhol yuboradi; sahifa yashirinayotganda bir urinish.
- Serverdan yangi ma'lumot kelsa `tayanch:holat-yangilandi` hodisasi chiqadi. Hozirgi sahifalar uni tinglamaydi: yangilik sahifa qayta ochilganda ko'rinadi.
- Xato matni va qiymatlar console'ga yozilmaydi.

## Mahalliy nusxa

- Importdan keyin brauzerdagi nusxa qoladi (zaxira).
- **Clear local copy** (dialogning yakuniy qadamida, tasdiq bilan): brauzerdagi ro'yxatdagi kalitlar (SAT kalitlari va Top Admission shortlisti) va yordamchi kalitlarni o'chiradi, hisobdagi nusxaga tegmaydi (tombstone qo'yilmaydi). Yuborilmagan o'zgarish bo'lsa o'chirmaydi. Hisob bilan kirilgan holatda keyingi SAT sahifasida nusxa serverdan qayta yuklanadi.
- 1-qavatdagi "brauzer ma'lumotlarini o'chirish" tugmasi ham faqat brauzerni tozalaydi.

## Ma'lum cheklovlar

- Qurilma soatlari farq qilsa "yangiroq" noto'g'ri tanlanishi mumkin (vaqt brauzer soatidan olinadi).
- Bir vaqtda ikki tab: har biri o'z navbatini yuboradi, birlashtirish idempotent bo'lgani uchun ma'lumot yo'qolmaydi, lekin ortiqcha so'rov bo'lishi mumkin.
- `user_state` qatori 256 KB bilan cheklangan; hozirgi chegaralar (500 javob, 300 xato, 1000 tombstone) bilan bu yetarli bo'lishi kerak, haqiqiy hajm tekshirilmagan.
- Server qismi faqat soxta server bilan sinalgan; haqiqiy Supabase (upsert, RLS) bilan hali sinalmagan.

## Top Admission shortlisti (Q4)

- Server tomonda o'zgarish yo'q: `user_state.key` faqat `^tayanch:[a-z0-9:_-]{1,92}$` bilan tekshiriladi, RLS o'z qatorlari. Kalit faqat mijozdagi `SINXRON_KALITLAR` ga qo'shilgan (migratsiya, RPC, jadval yo'q).
- Rozilik umumiy: SAT dialogidagi "Import" yoki Top Admission sahifasidagi "Hisobga saqlash" tugmasi (`importQil`) bir xil qaror. "Hisobga saqlash" matni SAT progressi ham ko'chishini aytadi. Top Admission sahifasida avtomatik dialog yo'q: holat matni va tugma sahifa ichida (`sinxronHolati()`).
- `hisobniUla()` ni shortlist sahifasi o'zi chaqiradi (BolimQobiq faqat SAT'da chaqiradi). Hisobsiz: supabase-js yuklanmaydi, hech narsa yuborilmaydi.
- SAT dialogidagi sanoqda "saved university (Top Admission)" qatori ko'rinadi; "Clear local copy" shortlistni ham brauzerdan o'chiradi (hisobdagi nusxa qoladi).
- Sinov: `npm run sinxron:tekshir` dagi "Shortlist" sinovi (soxta server). Haqiqiy Supabase bilan sinalmagan.

## Hisob bilan ulash

`SatSinxron.astro` (har SAT sahifasi) `hisobniUla()` ni chaqiradi:

1. Build'da `PUBLIC_SUPABASE_URL` yoki ochiq kalit yo'q → hech narsa.
2. Brauzerda `tayanch:auth` kaliti yo'q (kirilmagan) → supabase-js yuklanmaydi.
3. Sessiya bor → `ulash(supabaseServer(mijoz, user.id), user.id)`; keyin yuqoridagi "Rozilik" qoidalari.
4. `SIGNED_OUT` yoki boshqa tabda sessiya kaliti o'chsa → `uzish()`; brauzerdagi nusxa qoladi.
5. Kirish sahifasidan keyin foydalanuvchi SAT sahifasiga (yoki profilga) qaytadi, dialog o'sha sahifada chiqadi.

## IELTS paneli (2026-12-06)

- Kalit faqat mijozdagi `SINXRON_KALITLAR` ga qo'shilgan (migratsiya, RPC, jadval yo'q). Shakl `natijalarShakl`: yozuv id `k`, birlashgandan keyin `d` (topshirilgan vaqt) bo'yicha tartiblanadi, eng yangi 100 tasi qoladi.
- Rozilik umumiy: `/uz/ielts/` panelidagi "Save to account" (`importQil`) SAT dialogidagi "Import" bilan bir xil qaror. Avtomatik dialog yo'q; holat matni panel ichida (`sinxronHolati()`).
- `hisobniUla()` ni IELTS bosh sahifasi va mock pleyer sahifasi chaqiradi. Hisobsiz: supabase-js yuklanmaydi.
- Panel `tayanch:holat-yangilandi` ni tinglaydi: boshqa qurilmadan kelgan natija sahifani qayta ochmasdan ko'rinadi.
- Sinov: `npm run sinxron:tekshir` dagi "IELTS natijalari" sinovi (soxta server). Haqiqiy Supabase bilan sinalmagan.
