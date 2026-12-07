// Top Admission yangi kurslari: dars mazmuni (master reja, muallif qarori 2026-12-07).
// Kalit: `<kurs-slug>/<modul-raqam>-<dars-tartibi>` (tartib 1 dan), masalan `topshirish/1-3`.
// Dars tartibi eski kurs bilan bir xil: Tushuntirish → Ishlangan misol ("Namuna") → Mashq → Tekshiruv mezonlari → Keyingi qadam → Rasmiy manbalar.
// Faktlar faqat rasmiy manbadan, `tekshirildi` sanasi bilan. Raqam yoki muddat rasmiy sahifada topilmasa, matnda yozilmaydi:
// o'quvchiga rasmiy sahifani tekshirish aytiladi. Hammasi muallif ko'rigida (sahifalar "Qoralama").
// Common App manbalari (2026-12-07 tekshirilgan): commonapp.org/apply/first-time-students, "What's new 2026–2027" webinar,
// "Activities" va "International" resurslari (PDF), essay-prompts sahifasi.

export interface DarsHavola { nom: string; url: string; ichki?: boolean }
export interface DarsMezon { id: string; matn: string }
export interface DarsMazmun {
  slug: string;
  tushuntirish: string[];
  misol: { matn: string; izoh?: string; til?: 'en' };
  mashq: string;
  mezonlar: DarsMezon[];
  keyingi: string;
  havolalar?: DarsHavola[];
  /** Faktlar tekshirilgan sana (YYYY-MM-DD) */
  tekshirildi: string;
}

const CA_BIRINCHI = { nom: 'Common App: Application guide for first-year students', url: 'https://www.commonapp.org/apply/first-time-students' };
const CA_YANGI = { nom: "Common App: What's new, first-year 2026–2027", url: 'https://commonapp.org/files/webinar_decks/Whats-New-with-Common-App-First-Year-2026-2027.pdf' };
const CA_XALQARO = { nom: 'Common App: International students resource', url: 'https://www.commonapp.org/static/86c21eb1e58b9961d498aa931e04d31c/Resource_FY_International_ENG_2025.06.24_0.pdf' };
const CA_ACTIVITIES = { nom: 'Common App: Activities resource', url: 'https://www.commonapp.org/static/f133e7d8d4aa22598e58fdafd14c0e4c/Resource_FY_Activities_ENG_2025.06.25.pdf' };
const CA_ESSE = { nom: 'Common App: Essay prompts', url: 'https://www.commonapp.org/apply/essay-prompts' };
const CA_YOZUV_TALAB = { nom: 'Common App: Writing requirements by college', url: 'https://appsupport.commonapp.org/applicantsupport/s/writing-requirements' };
const T = '2026-12-07';

export const DARS_MAZMUNI: Record<string, DarsMazmun> = {
  // ---------- 1-kurs, 0-modul: Yo'lni tanlash ----------
  'topshirish/0-1': {
    slug: 'qaysi-yol-kimga-mos',
    tushuntirish: [
      "Chet el universitetiga bitta umumiy yo'l yo'q. Har davlat va universitet arizani o'z tizimi orqali qabul qiladi: AQSHda ko'pincha Common App, Buyuk Britaniyada UCAS, ko'p Yevropa va Osiyo universitetlarida universitetning o'z portali, davlat grantlarida esa grant dasturining portali (masalan, Türkiye Bursları).",
      "Yana bir yo'l: pathway (foundation yoki birinchi kurs) dasturlari. Ular to'g'ridan-to'g'ri qabul talabiga hali yetmagan o'quvchi uchun ko'prik. Bunday dasturdan keyin universitetga o'tish o'z shartlariga bog'liq va narxi odatda alohida to'lanadi.",
      "Yo'lni uch savol bilan tanlang: qaysi davlat (yoki davlatlar), qaysi daraja (bakalavr yoki magistratura) va qancha moliyaviy yordam kerak. Shu uch javob qaysi modullarni o'qishingizni belgilaydi.",
    ],
    misol: {
      matn: "Davlat: AQSH va Turkiya. Daraja: bakalavr. Moliya: to'liq grant kerak. → O'qiladigan modullar: Common App (AQSH), Portallar va davlat grantlari (Türkiye Bursları), Moliyaviy yordam, Hujjatlar. Kaplan va UCAS modullari hozircha kerak emas.",
      izoh: "Har yo'l uchun bitta sabab yozilgan. Keraksiz modullar ochiq qoldirilgan, lekin rejaga kiritilmagan.",
    },
    mashq: "\"Topshirish yo'li\" vositasida uch savolga javob bering. Natijadagi davlatlar uchun qaysi ariza tizimi (Common App, UCAS, portal yoki grant) ishlatilishini va sizga qaysi modullar kerakligini bir ro'yxatga yozing.",
    mezonlar: [
      { id: 'uch-savol', matn: "Davlat, daraja va moliya savollariga javob yozilgan." },
      { id: 'tizim', matn: "Har tanlangan davlat uchun ariza tizimi aniqlangan." },
      { id: 'modullar', matn: "O'qiladigan modullar ro'yxati tuzilgan." },
    ],
    keyingi: "Keyingi darsda tanlangan yo'l bo'yicha universitetlar ro'yxatini tuzasiz.",
    havolalar: [
      { nom: "Topshirish yo'li vositasi", url: '/uz/top-admission/vosita/topshirish-yoli/', ichki: true },
      { nom: 'Platformalar xaritasi', url: '/uz/top-admission/platformalar/', ichki: true },
    ],
    tekshirildi: T,
  },
  'topshirish/0-2': {
    slug: 'universitetlar-royxati',
    tushuntirish: [
      "Universitetlar ro'yxati reytingdan emas, talablardan boshlanadi. Har universitet uchun uchta narsani rasmiy sahifadan yozing: sizning attestatingiz qabul qilinadimi, til va test talablari qanday, xalqaro talabaga moliyaviy yordam bormi.",
      "Ro'yxatni guruhlarga ajrating: talabga to'liq mos, talabga yaqin (bir narsa yetishmaydi) va tekshirish kerak (ma'lumot topilmadi). Faqat bitta guruhdan iborat ro'yxat xavfli: hammasi juda qiyin yoki hammasi bir xil bo'lib qoladi.",
      "Har qatorga manba havolasi va tekshirilgan sana qo'ying. Talablar har qabul yili o'zgarishi mumkin.",
    ],
    misol: {
      matn: "X universiteti · Computer Science · attestat: qabul qilinadi (manba, 2026-12) · til: IELTS talabi bor (manba) · xalqaro yordam: need-based bor (manba) → guruh: talabga mos.\nY universiteti · Economics · attestat: sahifada aniq yozilmagan → qabul bo'limiga savol yuborildi → guruh: tekshirish kerak.",
      izoh: "Raqamlar ataylab yozilmagan: har universitet uchun ularni rasmiy sahifadan o'zingiz olasiz.",
    },
    mashq: "8–12 universitetdan iborat ro'yxat tuzing. Har biriga attestat, til va test, moliyaviy yordam ustunlarini manba bilan to'ldiring va uch guruhga ajrating.",
    mezonlar: [
      { id: 'royxat', matn: "Kamida 8 universitet ro'yxatga kiritilgan." },
      { id: 'manba', matn: "Har talab yonida rasmiy manba havolasi va sana bor." },
      { id: 'guruh', matn: "Har universitet uch guruhdan biriga ajratilgan." },
    ],
    keyingi: "Keyingi darsda shu ro'yxatni byudjet va grant imkoniyatlari bilan solishtirasiz.",
    havolalar: [
      { nom: 'Universitetlar katalogi', url: '/uz/top-admission/universitetlar/', ichki: true },
      { nom: 'Davlatlar', url: '/uz/top-admission/davlatlar/', ichki: true },
    ],
    tekshirildi: T,
  },
  'topshirish/0-3': {
    slug: 'byudjet-va-grant',
    tushuntirish: [
      "O'qish narxi faqat kontrakt emas. Yillik byudjetga o'qish to'lovi (tuition), yashash, sug'urta, viza va yo'l xarajatlari kiradi. Ko'p universitet o'z sahifasida \"cost of attendance\" yoki taxminiy yillik xarajatni yozadi: shu raqamni oling.",
      "Moliyaviy yordam ikki asosiy turda bo'ladi: need-based (oilaning moliyaviy holatiga qarab) va merit (yutuqqa qarab). Davlat grantlari (Türkiye Bursları, Stipendium Hungaricum va boshqalar) alohida dastur bo'lib, o'z arizasi va muddati bor.",
      "Byudjetni oldindan bilish ro'yxatni o'zgartiradi: oilangiz to'lay oladigan summa va kerakli yordam miqdori har universitet qatorida turishi kerak.",
    ],
    misol: {
      matn: "Oila yiliga to'lay oladi: [summa]. X universiteti: cost of attendance [rasmiy summa], xalqaro need-based yordam bor → farq: [hisob]. Y universiteti: yordam yo'q, faqat merit → farq to'liq qoplanmasligi mumkin → ro'yxatda qoladi, lekin \"xavf\" belgisi bilan.",
      izoh: "Kvadrat qavsdagi joylarni o'z raqamlaringiz bilan to'ldirasiz. Namuna summasi ataylab yozilmagan.",
    },
    mashq: "Ro'yxatingizdagi har universitet uchun cost of attendance, yordam turi va oilangiz to'lay oladigan summa orasidagi farqni yozing. Kamida bitta davlat granti yoki arzon yo'lni ko'rib chiqing.",
    mezonlar: [
      { id: 'xarajat', matn: "Har universitet uchun rasmiy yillik xarajat yozilgan." },
      { id: 'yordam', matn: "Yordam turi (need-based, merit yoki yo'q) belgilangan." },
      { id: 'grant', matn: "Kamida bitta davlat granti yoki arzon yo'l ko'rib chiqilgan." },
    ],
    keyingi: "Keyingi darsda hammasini oyma-oy taqvimga joylaysiz.",
    havolalar: [
      { nom: 'Grantlar', url: '/uz/top-admission/grantlar/', ichki: true },
      { nom: "Arzon yo'llar", url: '/uz/top-admission/arzon-yollar/', ichki: true },
    ],
    tekshirildi: T,
  },
  'topshirish/0-4': {
    slug: 'umumiy-taqvim',
    tushuntirish: [
      "Ariza bir oyda tayyorlanmaydi. Testlar (SAT, IELTS), hujjatlar tarjimasi, tavsiyanomalar va esselar har biri bir necha hafta oladi. Shuning uchun muddatdan orqaga qarab reja tuziladi.",
      "Avval har universitet va grantning rasmiy muddatini yozing. Keyin har muddatdan oldin: test natijasi qachon tayyor bo'lishi kerak, tavsiyanoma qachon so'raladi, hujjatlar qachon tarjima qilinadi.",
      "Taqvimni oyma-oy yuriting: har oy uchun 2–4 aniq ish. \"Esse yozish\" emas, \"personal statement birinchi qoralamasi\" kabi tugallanadigan ish.",
    ],
    misol: {
      matn: "Muddat: [universitet rasmiy muddati]. 3 oy oldin: IELTS natijasi tayyor. 2 oy oldin: o'qituvchilardan tavsiyanoma so'ralgan. 6 hafta oldin: attestat tarjimasi tayyor. 1 oy oldin: esse yakuniy tahrir. 1 hafta oldin: ariza tekshiruvi va topshirish.",
      izoh: "Oraliqlar namuna. O'zingiz test sanasi va hujjat tayyorlash muddatiga qarab moslaysiz.",
    },
    mashq: "Ro'yxatingizdagi eng yaqin uchta muddat uchun orqaga qarab oyma-oy reja tuzing. Har oyga 2–4 tugallanadigan ish yozing.",
    mezonlar: [
      { id: 'muddat', matn: "Eng yaqin uchta rasmiy muddat manba bilan yozilgan." },
      { id: 'orqaga', matn: "Har muddat uchun test, tavsiyanoma, hujjat va esse sanalari belgilangan." },
      { id: 'oyma-oy', matn: "Har oyda 2–4 aniq, tugallanadigan ish bor." },
    ],
    keyingi: "0-modul tugadi. Endi tanlagan yo'lingiz modulini oching (AQSH uchun Common App).",
    havolalar: [
      { nom: 'Ariza zinapoyasi', url: '/uz/top-admission/qollanma/ariza-zinapoyasi/', ichki: true },
      { nom: 'Hujjat chamadoni', url: '/uz/top-admission/vosita/hujjat-chamadoni/', ichki: true },
    ],
    tekshirildi: T,
  },

  // ---------- 1-kurs, 1-modul: Common App (AQSH) ----------
  'topshirish/1-1': {
    slug: 'common-app-hisob-va-profil',
    tushuntirish: [
      "Common App — AQSHdagi ko'p universitetlarga bitta umumiy ariza orqali topshirish tizimi. Har yili 1-avgustda yangi qabul mavsumi uchun ochiladi. 2026–2027 mavsumidan boshlab yangi hisob ochishda email manzilni tasdiqlash shart.",
      "Hisob uchun doim tekshiradigan, uzoq ishlatiladigan shaxsiy email tanlang: universitetlar xatlari shu manzilga keladi. Ism va familiyani pasportdagidek yozing, chunki keyin I-20 va viza hujjatlari bilan mos kelishi kerak.",
      "Profile bo'limida manzil, fuqarolik va til ma'lumotlari so'raladi. Xalqaro o'quvchi ham Common App ariza to'lovidan ozod qilinishni (fee waiver) so'rashi mumkin, lekin 2026–2027 dan har universitet fee waiver'ni hammaga, faqat AQSH talabalariga yoki hech kimga qabul qilmasligini o'zi belgilaydi.",
    ],
    misol: {
      matn: "Email: shaxsiy Gmail (maktab emaili emas). Ism: pasportdagidek lotin harflarida. Fee waiver: ro'yxatdagi 8 universitetdan har birining sahifasida fee waiver siyosati tekshirildi, 3 tasida xalqaro talabaga ariza to'lovi yo'q.",
      izoh: "\"3 tasida\" namuna: sizning ro'yxatingizda bu son boshqacha bo'ladi.",
    },
    mashq: "Common App hisobini oching (yoki mavjudini tekshiring), Profile bo'limini to'ldiring. Ro'yxatdagi har universitet uchun ariza to'lovi va fee waiver siyosatini yozing.",
    mezonlar: [
      { id: 'hisob', matn: "Hisob ochilgan va email tasdiqlangan." },
      { id: 'profil', matn: "Profile bo'limi pasport ma'lumotlariga mos to'ldirilgan." },
      { id: 'tolov', matn: "Har universitet uchun ariza to'lovi va fee waiver siyosati yozilgan." },
    ],
    keyingi: "Keyingi darsda Education bo'limi va maktab hujjatlari bilan ishlaysiz.",
    havolalar: [CA_BIRINCHI, CA_YANGI, CA_XALQARO],
    tekshirildi: T,
  },
  'topshirish/1-2': {
    slug: 'common-app-education',
    tushuntirish: [
      "Education bo'limida maktabingiz, baholaringiz va hozir o'qiyotgan fanlaringiz yoziladi. Ba'zi universitetlar transkriptni o'zingiz kiritishingizni ham so'raydi: bu Courses & Grades bo'limi, u faqat shuni talab qilgan universitet bo'lsa chiqadi.",
      "Rasmiy transkript va maktab shakllarini (School Report) maslahatchi (counselor) yuboradi. Maktabingizda counselor lavozimi bo'lmasa, Common App akademik hujjatlaringizga kirishi bor istalgan maktab xodimini taklif qilishga ruxsat beradi, eng yaxshisi baholaringiz haqida gapira oladigan odam.",
      "O'zbek tilidagi attestat va baholarni tarjima qilish talabi universitetga bog'liq. Common App bu savolni universitetga yo'naltiradi: har universitet sahifasida aloqa ma'lumoti bor.",
    ],
    misol: {
      matn: "Counselor: maktab direktorining o'quv ishlari bo'yicha o'rinbosari (baholarimni biladi). Kelishilgan: transkript inglizcha tarjimasi bilan, maktab muhri bilan yuboriladi. Courses & Grades: ro'yxatdagi 2 universitet talab qiladi.",
      izoh: "Kim counselor bo'lishi oldindan og'zaki kelishib olingan, keyin tizimda taklif yuborilgan.",
    },
    mashq: "Maktabingizda kim counselor bo'lishini aniqlang va u bilan gaplashing. Ro'yxatdagi universitetlardan qaysilari Courses & Grades va transkript tarjimasini talab qilishini yozing.",
    mezonlar: [
      { id: 'counselor', matn: "Counselor (yoki maktab xodimi) tanlangan va rozi bo'lgan." },
      { id: 'education', matn: "Education bo'limi to'ldirilgan." },
      { id: 'tarjima', matn: "Har universitetning transkript va tarjima talabi yozilgan." },
    ],
    keyingi: "Keyingi darsda Testing bo'limi: SAT, IELTS va test-optional.",
    havolalar: [CA_BIRINCHI, CA_XALQARO, { nom: 'Hujjat chamadoni', url: '/uz/top-admission/vosita/hujjat-chamadoni/', ichki: true }],
    tekshirildi: T,
  },
  'topshirish/1-3': {
    slug: 'common-app-testlar',
    tushuntirish: [
      "Testing bo'limida SAT, ACT va boshqa test natijalari o'zingiz tomondan kiritiladi (self-report). Qaysi test kerakligini har universitet o'zi belgilaydi: test talab qiladigan, ixtiyoriy (test-optional) va testni umuman ko'rmaydigan universitetlar bor.",
      "Ingliz tili testlari ham shu bo'limda. 2026–2027 mavsumida Duolingo English Test, PTE Academic va TOEFL iBT maydonlari yangilangan. IELTS va boshqa testlarni qaysi universitet qabul qilishini uning sahifasidan tekshiring.",
      "Test-optional universitetda ballni yuborish-yubormaslik qarori sizniki. Qaror uchun universitet o'zi e'lon qilgan qabul qilinganlar ballari oralig'iga (agar e'lon qilgan bo'lsa) solishtiring.",
    ],
    misol: {
      matn: "X universiteti: test talab qilinadi → SAT kiritiladi. Y universiteti: test-optional, e'lon qilingan oraliq rasmiy sahifada bor, mening ballim oraliqdan past → ball yuborilmaydi. Til: har uchala universitet IELTS qabul qiladi (manbalar bilan).",
      izoh: "Qaror har universitet uchun alohida va manbaga asoslangan.",
    },
    mashq: "Ro'yxatdagi har universitet uchun test siyosati va qabul qilinadigan til testlarini yozing. Test-optional universitetlar uchun ball yuborish qarorini sababi bilan yozing.",
    mezonlar: [
      { id: 'siyosat', matn: "Har universitetning test siyosati manba bilan yozilgan." },
      { id: 'til', matn: "Har universitet qabul qiladigan til testlari yozilgan." },
      { id: 'qaror', matn: "Test-optional universitetlar uchun yuborish qarori sababi bilan bor." },
    ],
    keyingi: "Keyingi darsda Activities bo'limini to'ldirasiz.",
    havolalar: [CA_BIRINCHI, CA_YANGI],
    tekshirildi: T,
  },
  'topshirish/1-4': {
    slug: 'common-app-activities',
    tushuntirish: [
      "Activities bo'limiga 10 tagacha faoliyat yoziladi. 2026–2027 mavsumida bo'lim nomi \"Activities and experiences\" bo'ldi va maktabdan tashqari majburiyatlarni ham qamraydi. Hammasini to'ldirish shart emas: hikoyangizni eng yaxshi aytadiganlarini tanlang.",
      "Maydonlar qisqa: lavozim 50 belgi, tashkilot nomi 100 belgi, tavsif 150 belgi. Shuning uchun so'zlarni qisqartiring va grammatikani soddalashtiring. Haftasiga soat va yiliga hafta alohida maydonga yoziladi, ularni tavsifga takrorlamang.",
      "Tartib muhim: eng muhim faoliyat birinchi. Sizga ko'p vaqt olgan, natija bergan yoki boshqalarga ta'sir qilgan ish oldinda tursin. Oilaga yordam yoki ish ham faoliyat hisoblanadi.",
    ],
    misol: {
      matn: "Position: Founder, Math Circle (25 belgi). Organization: School No. 12, Tashkent. Description: Started weekly olympiad club; 18 members; wrote 40 practice sets; 3 members reached regional round.",
      izoh: "Tavsif fe'l bilan boshlanadi, raqamlar bor, vaqt tavsifda takrorlanmagan. Ism va raqamlar namuna.",
      til: 'en',
    },
    mashq: "Barcha faoliyatlaringizni yozing, keyin eng muhim 10 tasini tanlab tartiblang. Har biriga 150 belgigacha tavsif yozing.",
    mezonlar: [
      { id: 'royxat', matn: "Faoliyatlar ro'yxati tuzilgan va muhimlik bo'yicha tartiblangan." },
      { id: 'chegara', matn: "Har tavsif 150 belgidan oshmaydi va fe'l bilan boshlanadi." },
      { id: 'raqam', matn: "Har tavsifda kamida bitta aniq natija yoki raqam bor." },
    ],
    keyingi: "Keyingi darsda Writing bo'limi: personal essay va universitet savollari.",
    havolalar: [CA_ACTIVITIES, CA_YANGI],
    tekshirildi: T,
  },
  'topshirish/1-5': {
    slug: 'common-app-writing',
    tushuntirish: [
      "Writing bo'limida bitta personal essay barcha universitetlarga boradi. 2026–2027 mavsumida 7 ta mavzu (prompt) oldingi yildagidek qoldi, ulardan biri \"istalgan mavzu\". So'z chegarasi muharrir oynasida ko'rsatiladi.",
      "Har universitetning o'z savollari (supplement) My Colleges bo'limida bo'ladi. Ular universitetdan universitetga farq qiladi: ba'zilarida yo'q, ba'zilarida bir nechta qisqa esse. Common App ro'yxatini \"Writing requirements by college\" sahifasidan oldindan ko'rish mumkin.",
      "Additional information maydoni boshqa joyga sig'magan muhim kontekst uchun: masalan Activities'ga sig'magan tafsilot. Uni ikkinchi esse sifatida ishlatmang.",
    ],
    misol: {
      matn: "Personal essay: 1 ta, hamma universitetga. Supplement: X universiteti 2 ta qisqa savol, Y universiteti \"Why us\" essesi, Z universiteti supplementsiz. Additional information: maktabda AP fanlari yo'qligi haqida 2 gap.",
      izoh: "Yozish texnikasi 2-kurs \"Yozish va hujjatlar\"da. Bu dars faqat bo'lim tuzilmasi haqida.",
    },
    mashq: "Ro'yxatdagi har universitetning supplement savollarini \"Writing requirements\" sahifasidan yozib chiqing va jadval qiling: savol, so'z chegarasi, muddat.",
    mezonlar: [
      { id: 'prompt', matn: "7 mavzu o'qilgan va bittasi tanlangan." },
      { id: 'supplement', matn: "Har universitetning supplement savollari jadvalga yozilgan." },
      { id: 'additional', matn: "Additional information kerak-kerakmasligi hal qilingan." },
    ],
    keyingi: "Keyingi darsda ED, EA va RD muddatlarini tanlaysiz.",
    havolalar: [CA_ESSE, CA_YOZUV_TALAB],
    tekshirildi: T,
  },
  'topshirish/1-6': {
    slug: 'ed-ea-rd-muddatlar',
    tushuntirish: [
      "Universitetlar qabul rejalarini o'zi tanlaydi: Early Decision (ED), Early Action (EA), Regular Decision (RD) va Rolling. Muddatlar Common App'dagi Requirements jadvalida va Dashboard'da ko'rinadi.",
      "ED majburiy: qabul qilinsangiz, o'sha universitetga borishga va boshqa arizalarni qaytarib olishga rozilik berasiz. ED uchun ota-onadan ham shakl so'raladi. Moliyaviy yordam taklifini solishtirish imkoni kam bo'lgani uchun xalqaro o'quvchi ED'ni ehtiyotkorlik bilan tanlashi kerak. EA esa majburiy emas.",
      "Muddat sizning mahalliy vaqtingiz bilan soat 23:59 gacha. Shunga qaramay oxirgi kunni kutmang: sayt yuklamasi va to'lov muammolari bo'lishi mumkin.",
    ],
    misol: {
      matn: "X universiteti: EA (majburiy emas) → erta topshiriladi. Y universiteti: ED bor, lekin moliyaviy yordam taklifini solishtirish kerak → RD tanlandi. Z universiteti: faqat RD.",
      izoh: "Har tanlov yonida sabab bor. ED faqat eng birinchi tanlov va moliya aniq bo'lsa.",
    },
    mashq: "Ro'yxatdagi har universitetning qabul rejalari va muddatlarini Requirements jadvalidan yozing. Har biri uchun qaysi rejani tanlaganingiz va sababini yozing.",
    mezonlar: [
      { id: 'rejalar', matn: "Har universitetning qabul rejalari va muddatlari yozilgan." },
      { id: 'tanlov', matn: "Har universitet uchun reja tanlangan va sababi yozilgan." },
      { id: 'taqvim', matn: "Muddatlar 0-moduldagi taqvimga kiritilgan." },
    ],
    keyingi: "Oxirgi darsda arizani topshirasiz va universitet portallarini kuzatasiz.",
    havolalar: [CA_XALQARO, CA_BIRINCHI],
    tekshirildi: T,
  },
  'topshirish/1-7': {
    slug: 'topshirish-va-portallar',
    tushuntirish: [
      "Topshirishdan oldin Review and submit bo'limi arizaning PDF ko'rinishini ko'rsatadi. Har sahifani o'qing: kesilgan matn, noto'g'ri sana yoki bo'sh maydon shu yerda ko'rinadi. Har universitet uchun ariza alohida topshiriladi.",
      "Ba'zi universitetlarda writing supplement faqat shu universitetga ariza topshirilgandan keyin yuboriladi. Tavsiyanomalar va maktab shakllari ham alohida kuzatiladi: Common App'dagi holatni tekshirib boring.",
      "Topshirgandan keyin ko'p universitet o'z portaliga kirish uchun email yuboradi. Portalda yetishmayotgan hujjatlar, moliyaviy yordam shakllari va qaror chiqadi. Har portal parolini xavfsiz saqlang va haftada bir kiring.",
    ],
    misol: {
      matn: "X universiteti: topshirildi [sana] → portal xati keldi → portalda \"Missing: CSS Profile\" → moliyaviy yordam modulida bajariladi. Y universiteti: topshirildi → tavsiyanoma holati \"Not started\" → o'qituvchiga eslatma yuborildi.",
      izoh: "Portal holatlari namuna. Har universitet portali boshqacha ko'rinadi.",
    },
    mashq: "Birinchi arizangiz uchun PDF ko'rinishni oxirigacha o'qing. Topshirgandan keyin portallar jadvalini tuzing: universitet, portal havolasi, oxirgi tekshiruv sanasi, yetishmayotgan narsa.",
    mezonlar: [
      { id: 'pdf', matn: "Ariza PDF ko'rinishi to'liq o'qilgan." },
      { id: 'holat', matn: "Tavsiyanoma va maktab shakllari holati tekshirilgan." },
      { id: 'portal', matn: "Portallar jadvali tuzilgan va haftalik tekshiruv rejalashtirilgan." },
    ],
    keyingi: "Common App moduli tugadi. Keyingi: Moliyaviy yordam (CSS Profile, ISFAA) va Hujjatlar modullari.",
    havolalar: [CA_BIRINCHI, CA_XALQARO],
    tekshirildi: T,
  },
};

/** Dars mazmuni kaliti */
export const darsKalit = (kurs: string, modul: number, tartib: number) => `${kurs}/${modul}-${tartib}`;
