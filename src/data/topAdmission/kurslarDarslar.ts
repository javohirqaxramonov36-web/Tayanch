// Top Admission yangi kurslari: dars mazmuni (master reja, muallif qarori 2026-12-07).
// Kalit: `<kurs-slug>/<modul-raqam>-<dars-tartibi>` (tartib 1 dan), masalan `topshirish/1-3`.
// Dars tartibi eski kurs bilan bir xil: Tushuntirish → Ishlangan misol ("Namuna") → Mashq → Tekshiruv mezonlari → Keyingi qadam → Rasmiy manbalar.
// Faktlar faqat rasmiy manbadan, `tekshirildi` sanasi bilan. Raqam yoki muddat rasmiy sahifada topilmasa, matnda yozilmaydi:
// o'quvchiga rasmiy sahifani tekshirish aytiladi. Hammasi muallif ko'rigida (sahifalar "Qoralama").
// Common App manbalari (2026-12-07 tekshirilgan): commonapp.org/apply/first-time-students, "What's new 2026–2027" webinar,
// "Activities" va "International" resurslari (PDF), essay-prompts sahifasi.

import type { EsseInteraktivTur } from '../../lib/topAdmission/esseMashq';
import type { TopshirishInteraktivTur } from '../../lib/topAdmission/topshirishMashq';

export interface DarsHavola { nom: string; url: string; ichki?: boolean }
export interface DarsMezon { id: string; matn: string }
export interface DarsMazmun {
  slug: string;
  tushuntirish: string[];
  misol: { matn: string; izoh?: string; til?: 'en' };
  mashq: string;
  mashqQadamlari?: string[];
  interaktiv?: EsseInteraktivTur;
  topshirishInteraktiv?: TopshirishInteraktivTur;
  mezonlar: DarsMezon[];
  keyingi: string;
  havolalar?: DarsHavola[];
  /** Faktlar tekshirilgan sana (YYYY-MM-DD) */
  tekshirildi: string;
}

const CA_BIRINCHI = { nom: 'Common App: Application guide for first-year students', url: 'https://www.commonapp.org/apply/first-year-students/' };
const CA_YANGI = { nom: "Common App: What's new, first-year 2026–2027", url: 'https://commonapp.org/files/webinar_decks/Whats-New-with-Common-App-First-Year-2026-2027.pdf' };
const CA_XALQARO = { nom: 'Common App: International students resource', url: 'https://www.commonapp.org/static/67884e7e31b6083ad9952a7f8a913ec0/Common-App-for-International_0.pdf' };
const CA_ACTIVITIES = { nom: 'Common App: Activities resource', url: 'https://www.commonapp.org/static/f45949473bb80a91c80aface729d83df/Approaching-Activities.pdf' };
const CA_ESSE = { nom: 'Common App: Essay prompts', url: 'https://www.commonapp.org/apply/essay-prompts' };
const CA_ESSE_TALAB = { nom: 'Common App: Is the Personal Essay required?', url: 'https://appsupport.commonapp.org/applicantsupport/articles/Knowledge/Is-the-Personal-Essay-required' };
// Sawyer yozish metodikasi uchun manba. Ariza formatlari Common App va UCAS'dan olinadi.
const SAWYER_ESSE = { nom: 'Ethan Sawyer: College Essay Essentials (Sourcebooks, 2016)', url: 'https://www.sourcebooks.com/9781492635123-college-essay-essentials-tp.html' };
const CA_YOZUV_TALAB = { nom: 'Common App: Writing requirements by college', url: 'https://appsupport.commonapp.org/applicantsupport/s/writing-requirements' };

export const DARS_MAZMUNI: Record<string, DarsMazmun> = {
  // ---------- 1-kurs, 0-modul: Yo'lni tanlash ----------
  'topshirish/0-1': {
    slug: 'qaysi-yol-kimga-mos',
    tushuntirish: [
      "Chet el universitetiga bitta umumiy yo'l yo'q. Har davlat va universitet arizani o'z tizimi orqali qabul qiladi: AQSHda ko'pincha Common App, Buyuk Britaniyada UCAS, ko'p Yevropa va Osiyo universitetlarida universitetning o'z portali, davlat grantlarida esa grant dasturining portali (masalan, Türkiye Bursları).",
      "Yana bir yo'l: pathway (foundation yoki birinchi kurs) dasturlari. Ular to'g'ridan-to'g'ri qabul talabiga hali yetmagan o'quvchi uchun ko'prik. Bunday dasturdan keyin universitetga o'tish o'z shartlariga bog'liq va narxi odatda alohida to'lanadi.",
      "Avval mamlakat, o‘qish darajasi va kerakli moliyaviy yordamni aniqlang. «Topshirish yo‘li» vositasi bir vaqtda bitta davlatni tekshiradi. Bir necha davlatni ko‘rsangiz, har bir natijani jadvalga alohida yozing. Kursning ariza misollari asosan bakalavr uchun.",
    ],
    misol: {
      matn: "Davlat: AQSH va Turkiya. Daraja: bakalavr. Moliya: to'liq grant kerak. → O'qiladigan modullar: Common App (AQSH), Portallar va davlat grantlari (Türkiye Bursları), Moliyaviy yordam, Hujjatlar. Kaplan va UCAS modullari hozircha kerak emas.",
      izoh: "Har yo'l uchun bitta sabab yozilgan. Keraksiz modullar ochiq qoldirilgan, lekin rejaga kiritilmagan.",
    },
    mashq: "\"Topshirish yo'li\" vositasida uch savolga javob bering. Natijadagi davlatlar uchun qaysi ariza tizimi (Common App, UCAS, portal yoki grant) ishlatilishini va sizga qaysi modullar kerakligini bir ro'yxatga yozing.",
    mashqQadamlari: [
      "Vosita orqali bitta davlat, bakalavr va moliyaviy maqsadni tanlang.",
      "Natijadan ariza platformasi va mos modulni daftarga yozing.",
      "Ikkinchi davlatni ko‘rsangiz, uning natijasini alohida qatorga yozing.",
    ],
    mezonlar: [
      { id: 'uch-savol', matn: "Davlat, daraja va moliya savollariga javob yozilgan." },
      { id: 'tizim', matn: "Har tanlangan davlat uchun ariza tizimi aniqlangan." },
      { id: 'modullar', matn: "O'qiladigan modullar ro'yxati tuzilgan." },
    ],
    keyingi: "Keyingi darsda tanlangan yo'l bo'yicha universitetlar ro'yxatini tuzasiz.",
    havolalar: [
      { nom: "Kaplan: Entry requirements for UK courses", url: "https://www.kaplanpathways.com/how-to-apply/entry-requirements/uk/" }, { nom: "UCAS: Filling in your undergraduate application", url: "https://www.ucas.com/applying/applying-to-university/filling-in-your-ucas-application" },
      { nom: "Topshirish yo'li vositasi", url: '/uz/top-admission/vosita/topshirish-yoli/', ichki: true },
      { nom: 'Platformalar xaritasi', url: '/uz/top-admission/platformalar/', ichki: true },
    ],
    tekshirildi: '2026-12-11',
  },
  'topshirish/0-2': {
    slug: 'universitetlar-royxati',
    tushuntirish: [
      "Universitetlar ro'yxati reytingdan emas, talablardan boshlanadi. Har universitet uchun uchta narsani rasmiy sahifadan yozing: sizning attestatingiz qabul qilinadimi, til va test talablari qanday, xalqaro talabaga moliyaviy yordam bormi.",
      "Har qatorni «talabga mos», «tayyorgarlik kerak» yoki «tekshirish kerak» deb belgilang. Minimal talabga moslik qabul ehtimolini hisoblab bermaydi. Ro‘yxatda moliyaviy jihatdan amalga oshadigan variant ham bo‘lsin.",
      "Har qatorga manba havolasi va tekshirilgan sana qo'ying. Talablar har qabul yili o'zgarishi mumkin.",
    ],
    misol: {
      matn: "X universiteti · Computer Science · attestat: qabul qilinadi (manba, 2026-12) · til: IELTS talabi bor (manba) · xalqaro yordam: need-based bor (manba) → guruh: talabga mos.\nY universiteti · Economics · attestat: sahifada aniq yozilmagan → qabul bo'limiga savol yuborildi → guruh: tekshirish kerak.",
      izoh: "Raqamlar ataylab yozilmagan: har universitet uchun ularni rasmiy sahifadan o'zingiz olasiz.",
    },
    mashq: "8–12 universitetdan iborat ro'yxat tuzing. Har biriga attestat, til va test, moliyaviy yordam ustunlarini manba bilan to'ldiring va uch guruhga ajrating.",
    mashqQadamlari: [
      "Har kursning rasmiy sahifasidan kirish va moliyalashtirish talabini toping.",
      "Attestat, til, test va moliyaviy yordam ustunlarini havola hamda sana bilan to‘ldiring.",
      "Noaniq bandni belgilab, qabul bo‘limiga beriladigan savolni qoralang.",
    ],
    mezonlar: [
      { id: 'royxat', matn: "Kamida 8 universitet ro'yxatga kiritilgan." },
      { id: 'manba', matn: "Har talab yonida rasmiy manba havolasi va sana bor." },
      { id: 'guruh', matn: "Har universitet uch guruhdan biriga ajratilgan." },
    ],
    keyingi: "Keyingi darsda shu ro'yxatni byudjet va grant imkoniyatlari bilan solishtirasiz.",
    havolalar: [
      { nom: "Cambridge: International entry requirements", url: "https://www.undergraduate.study.cam.ac.uk/international-students/international-entry-requirements" },
      { nom: 'Universitetlar katalogi', url: '/uz/top-admission/universitetlar/', ichki: true },
      { nom: 'Davlatlar', url: '/uz/top-admission/davlatlar/', ichki: true },
    ],
    topshirishInteraktiv: 'uni-list-builder',
    tekshirildi: '2026-12-11',
  },
  'topshirish/0-3': {
    slug: 'byudjet-va-grant',
    tushuntirish: [
      "Yillik byudjetga o‘qish, yashash, sug‘urta, viza va yo‘lni kiriting. Universitet e’lon qilgan cost of attendance tarkibini o‘qing. Hisobda bor xarajatni qayta qo‘shmang va bir martalik xarajatni yillik xarajatdan ajrating.",
      "Moliyaviy yordam ikki asosiy turda bo'ladi: need-based (oilaning moliyaviy holatiga qarab) va merit (yutuqqa qarab). Davlat grantlari (Türkiye Bursları, Stipendium Hungaricum va boshqalar) alohida dastur bo'lib, o'z arizasi va muddati bor.",
      "Byudjetni oldindan bilish ro'yxatni o'zgartiradi: oilangiz to'lay oladigan summa va kerakli yordam miqdori har universitet qatorida turishi kerak.",
    ],
    misol: {
      matn: "Oila yiliga to'lay oladi: [summa]. X universiteti: cost of attendance [rasmiy summa], xalqaro need-based yordam bor → farq: [hisob]. Y universiteti: need-based yordam yo‘q, merit bor → farq to'liq qoplanmasligi mumkin → ro'yxatda qoladi, lekin \"xavf\" belgisi bilan.",
      izoh: "Kvadrat qavsdagi joylarni o'z raqamlaringiz bilan to'ldirasiz. Namuna summasi ataylab yozilmagan.",
    },
    mashq: "Ro'yxatingizdagi har universitet uchun cost of attendance, yordam turi va oilangiz to'lay oladigan summa orasidagi farqni yozing. Kamida bitta davlat granti yoki arzon yo'lni ko'rib chiqing.",
    mashqQadamlari: [
      "Yillik umumiy xarajatni qismlarga ajrating.",
      "Faqat tasdiqlangan grantni ayiring va qolgan summani oila byudjeti bilan solishtiring.",
      "Hali tasdiqlanmagan grant uchun alohida ssenariy hisoblang.",
    ],
    mezonlar: [
      { id: 'xarajat', matn: "Har universitet uchun rasmiy yillik xarajat yozilgan." },
      { id: 'yordam', matn: "Yordam turi (need-based, merit yoki yo'q) belgilangan." },
      { id: 'grant', matn: "Kamida bitta davlat granti yoki arzon yo'l ko'rib chiqilgan." },
    ],
    topshirishInteraktiv: 'budget-calc',
    keyingi: "Keyingi darsda hammasini oyma-oy taqvimga joylaysiz.",
    havolalar: [
      { nom: "Common App: Paying for college", url: "https://www.commonapp.org/plan/paying-for-college/" },
      { nom: "UDST: Tuition and fees", url: "https://www.udst.edu.qa/admissions/admissions-information/tuition-and-fees" },
      { nom: 'Grantlar', url: '/uz/top-admission/grantlar/', ichki: true },
      { nom: "Arzon yo'llar", url: '/uz/top-admission/arzon-yollar/', ichki: true },
    ],
    tekshirildi: '2026-12-11',
  },
  'topshirish/0-4': {
    slug: 'umumiy-taqvim',
    tushuntirish: [
      "Har ariza muddatidan orqaga qarab reja tuzing. Test turi, natija chiqishi va hujjat tayyorlash vaqti siz tanlagan xizmatga bog‘liq. Vaqtni navbat, qayta urinish va maktabdagi ichki muddat uchun ham ajrating.",
      "Ariza, moliyaviy yordam va tavsiyanoma muddatlarini alohida yozing. Rasmiy sana yoniga platformadagi vaqt zonasini va mahalliy vaqtga o‘girilgan muddatni qo‘shing.",
      "Taqvimni oyma-oy yuriting: har oy uchun 2–4 aniq ish. \"Esse yozish\" emas, \"personal statement birinchi qoralamasi\" kabi tugallanadigan ish.",
    ],
    misol: {
      matn: "Muddat: [universitet rasmiy muddati]. 3 oy oldin: IELTS natijasi tayyor. 2 oy oldin: o'qituvchilardan tavsiyanoma so'ralgan. 6 hafta oldin: attestat tarjimasi tayyor. 1 oy oldin: esse yakuniy tahrir. 1 hafta oldin: ariza tekshiruvi va topshirish.",
      izoh: "Oraliqlar namuna. O'zingiz test sanasi va hujjat tayyorlash muddatiga qarab moslaysiz.",
    },
    mashq: "Ro'yxatingizdagi eng yaqin uchta muddat uchun orqaga qarab oyma-oy reja tuzing. Har oyga 2–4 tugallanadigan ish yozing.",
    mashqQadamlari: [
      "Eng yaqin uch muddatni manbasi va vaqt zonasi bilan yozing.",
      "Har muddat uchun test natijasi, tarjima va tavsiyanoma qachon tayyor bo‘lishini orqaga qarab hisoblang.",
      "Taqvimga birinchi bajariladigan ish va tekshiruv kunini kiriting.",
    ],
    mezonlar: [
      { id: 'muddat', matn: "Eng yaqin uchta rasmiy muddat manba bilan yozilgan." },
      { id: 'orqaga', matn: "Har muddat uchun test, tavsiyanoma, hujjat va esse sanalari belgilangan." },
      { id: 'oyma-oy', matn: "Har oyda 2–4 aniq, tugallanadigan ish bor." },
    ],
    topshirishInteraktiv: 'deadline-tracker',
    keyingi: "0-modul tugadi. Endi tanlagan yo'lingiz modulini oching (AQSH uchun Common App).",
    havolalar: [
      { nom: "UCAS: Dates and deadlines", url: "https://www.ucas.com/applying/applying-to-university/dates-and-deadlines-for-uni-applications" },
      { nom: 'Ariza zinapoyasi', url: '/uz/top-admission/qollanma/ariza-zinapoyasi/', ichki: true },
      { nom: 'Hujjat chamadoni', url: '/uz/top-admission/vosita/hujjat-chamadoni/', ichki: true },
    ],
    tekshirildi: '2026-12-11',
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
    mashqQadamlari: [
      "Profile uchun pasportdagi ism va ishlatiladigan emailni qayd qiling. Mashqda tasavvuriy ma’lumot ishlatish mumkin.",
      "Ikki universitet uchun ariza narxi va xalqaro arizachiga fee waiver tatbiq etilishini rasmiy sahifadan yozing.",
      "To‘lov nol bo‘lgan holat va fee waiver talab qilinadigan holatni alohida belgilang.",
    ],
    mezonlar: [
      { id: 'hisob', matn: "Hisob ochilgan va email tasdiqlangan." },
      { id: 'profil', matn: "Profile bo'limi pasport ma'lumotlariga mos to'ldirilgan." },
      { id: 'tolov', matn: "Har universitet uchun ariza to'lovi va fee waiver siyosati yozilgan." },
    ],
    keyingi: "Keyingi darsda Education bo'limi va maktab hujjatlari bilan ishlaysiz.",
    havolalar: [CA_BIRINCHI, CA_YANGI, CA_XALQARO, { nom: "Common App: Fees and fee waivers", url: "https://www.commonapp.org/static/653ded5d8d0d5d685e10ae814a7b2c85/Understanding-App-Fees-and-Waivers.pdf" }],
    tekshirildi: '2026-12-11',
  },
  'topshirish/1-2': {
    slug: 'common-app-education',
    tushuntirish: [
      "Education bo‘limida o‘qigan maktablar, bitirish holati va joriy fanlar ko‘rsatiladi. Courses & Grades ayrim universitetlar so‘raydigan alohida bo‘lim. Baholarni maktab yozgan shkalada kiriting va tizimdagi universitetlar jadvalidan talabni tekshiring.",
      "Rasmiy transkript va maktab shakllarini (School Report) maslahatchi (counselor) yuboradi. Maktabingizda counselor lavozimi bo'lmasa, Common App akademik hujjatlaringizga kirishi bor istalgan maktab xodimini taklif qilishga ruxsat beradi, eng yaxshisi baholaringiz haqida gapira oladigan odam.",
      "O'zbek tilidagi attestat va baholarni tarjima qilish talabi universitetga bog'liq. Common App bu savolni universitetga yo'naltiradi: har universitet sahifasida aloqa ma'lumoti bor.",
    ],
    misol: {
      matn: "Counselor: maktab direktorining o'quv ishlari bo'yicha o'rinbosari (baholarimni biladi). Kelishilgan: transkript inglizcha tarjimasi bilan, maktab muhri bilan yuboriladi. Courses & Grades: ro'yxatdagi 2 universitet talab qiladi.",
      izoh: "Kim counselor bo'lishi oldindan og'zaki kelishib olingan, keyin tizimda taklif yuborilgan.",
    },
    mashq: "Maktabingizda kim counselor bo'lishini aniqlang va u bilan gaplashing. Ro'yxatdagi universitetlardan qaysilari Courses & Grades va transkript tarjimasini talab qilishini yozing.",
    mashqQadamlari: [
      "Rasmiy hujjatni yuboradigan maktab xodimini aniqlang yoki namunadagi vaziyat uchun rolni belgilang.",
      "Har universitet uchun School Report, Courses & Grades va tarjima talabini alohida ustunga yozing.",
      "Bahoni ayni shkala bilan qanday kiritishni bitta namuna qatorida ko‘rsating.",
    ],
    mezonlar: [
      { id: 'counselor', matn: "Counselor (yoki maktab xodimi) tanlangan va rozi bo'lgan." },
      { id: 'education', matn: "Education bo'limi to'ldirilgan." },
      { id: 'tarjima', matn: "Har universitetning transkript va tarjima talabi yozilgan." },
    ],
    keyingi: "Keyingi darsda Testing bo'limi: SAT, IELTS va test-optional.",
    havolalar: [CA_BIRINCHI, CA_XALQARO, { nom: 'Hujjat chamadoni', url: '/uz/top-admission/vosita/hujjat-chamadoni/', ichki: true }],
    tekshirildi: '2026-12-11',
  },
  'topshirish/1-3': {
    slug: 'common-app-testlar',
    tushuntirish: [
      "Testing bo'limida SAT, ACT va boshqa test natijalari o'zingiz tomondan kiritiladi (self-report). Qaysi test kerakligini har universitet o'zi belgilaydi: test talab qiladigan, ixtiyoriy (test-optional) va testni umuman ko'rmaydigan universitetlar bor.",
      "Ingliz tili testlari ham shu bo'limda. 2026–2027 mavsumida Duolingo English Test, PTE Academic va TOEFL iBT maydonlari yangilangan. IELTS va boshqa testlarni qaysi universitet qabul qilishini uning sahifasidan tekshiring.",
      "Test-optional siyosati SAT yoki ACT’ga tegishli bo‘lishi mumkin. Til imtihoni talabi va undan ozod bo‘lish shartlarini alohida tekshiring. Universitet e’lon qilgan ballar oralig‘ini yo‘l-yo‘riq sifatida ishlating. Rasmiy natija jo‘natish kerak bo‘lsa, qachon kerakligini ham yozing.",
    ],
    misol: {
      matn: "X universiteti: test talab qilinadi → SAT kiritiladi. Y universiteti: test-optional, e'lon qilingan oraliq rasmiy sahifada bor, mening ballim oraliqdan past → ball yuborilmaydi. Til: X va Y IELTS qabul qilishini alohida manbalardan tekshirish kerak.",
      izoh: "Qaror har universitet uchun alohida va manbaga asoslangan.",
    },
    mashq: "Ro'yxatdagi har universitet uchun test siyosati va qabul qilinadigan til testlarini yozing. Test-optional universitetlar uchun ball yuborish qarorini sababi bilan yozing.",
    mashqQadamlari: [
      "Har universitetga SAT/ACT siyosatini va til imtihoni talabini alohida yozing.",
      "Qabul qilinadigan test, minimal natija yoki imtiyoz bo‘lsa, rasmiy manbasini qayd qiling.",
      "Self-report va rasmiy natija yuborish qadamlarini muddatlari bilan ajrating.",
    ],
    mezonlar: [
      { id: 'siyosat', matn: "Har universitetning test siyosati manba bilan yozilgan." },
      { id: 'til', matn: "Har universitet qabul qiladigan til testlari yozilgan." },
      { id: 'qaror', matn: "Test-optional universitetlar uchun yuborish qarori sababi bilan bor." },
    ],
    keyingi: "Keyingi darsda Activities bo'limini to'ldirasiz.",
    havolalar: [CA_BIRINCHI, CA_YANGI],
    tekshirildi: '2026-12-11',
  },
  'topshirish/1-4': {
    slug: 'common-app-activities',
    tushuntirish: [
      "Activities and experiences bo‘limiga 10 tagacha faoliyat yoziladi. Ish, uy mas’uliyati, sevimli mashg‘ulot va mustaqil izlanish ham mos kelishi mumkin. Eng mazmunli faoliyatlarni tanlang.",
      "Maydonlar qisqa: lavozim 50 belgi, tashkilot nomi 100 belgi, tavsif 150 belgi. Shuning uchun so'zlarni qisqartiring va grammatikani soddalashtiring. Haftasiga soat va yiliga hafta alohida maydonga yoziladi, ularni tavsifga takrorlamang.",
      "Tartib muhim: eng muhim faoliyat birinchi. Sizga ko'p vaqt olgan, natija bergan yoki boshqalarga ta'sir qilgan ish oldinda tursin. Oilaga yordam yoki ish ham faoliyat hisoblanadi.",
    ],
    misol: {
      matn: "Position: Founder, Math Circle (20 belgi). Organization: School No. 12, Tashkent. Description: Started weekly olympiad club; 18 members; wrote 40 practice sets; 3 members reached regional round.",
      izoh: "Tavsif fe'l bilan boshlanadi, raqamlar bor, vaqt tavsifda takrorlanmagan. Ism va raqamlar namuna.",
      til: 'en',
    },
    mashq: "Eng mazmunli faoliyatlaringizni tanlang va 10 tagacha bandni muhimligi bo‘yicha tartiblang. Har biriga 150 belgigacha tavsif yozing.",
    mashqQadamlari: [
      "Faoliyatlarni ish, oilaviy mas’uliyat, o‘qish va qiziqishlar bo‘yicha yozing.",
      "Muhim bandlar uchun lavozim, tashkilot va natijani alohida yozing.",
      "50, 100 va 150 belgi chegaralarini tekshiring. Vaqtni alohida maydonda qoldiring.",
    ],
    mezonlar: [
      { id: 'royxat', matn: "Faoliyatlar ro'yxati tuzilgan va muhimlik bo'yicha tartiblangan." },
      { id: 'chegara', matn: "Har tavsif 150 belgidan oshmaydi va fe'l bilan boshlanadi." },
      { id: 'raqam', matn: "Har tavsifda kamida bitta aniq natija yoki raqam bor." },
    ],
    keyingi: "Keyingi darsda Writing bo'limi: personal essay va universitet savollari.",
    havolalar: [CA_ACTIVITIES, CA_YANGI],
    tekshirildi: '2026-12-11',
  },
  'topshirish/1-5': {
    slug: 'common-app-writing',
    tushuntirish: [
      "Common App first-year shaxsiy essesi 250–650 so‘zdan iborat. Har universitet esse majburiy yoki ixtiyoriyligini belgilaydi. 2026–2027 mavsumida yettita mavzu saqlangan, ulardan biri erkin mavzu.",
      "My Colleges’da universitet savollari va alohida Writing Supplement bo‘lishi mumkin. Har ikkalasini tekshiring. Ayrim savollar avvalgi javoblarga qarab paydo bo‘ladi.",
      "Common App first-year shaklida ikkita ixtiyoriy maydon bor. Challenges and circumstances (250 so‘zgacha) arizaga ta’sir qilgan vaziyat uchun. Additional information (300 so‘zgacha) boshqa joyda yoritilmagan tegishli ma’lumot uchun.",
    ],
    misol: {
      matn: "Personal essay: X universitetida majburiy, Y universitetida ixtiyoriy. Supplement: X universiteti 2 ta qisqa savol, Y universiteti \"Why us\" essesi, Z universiteti supplementsiz. Additional information: maktabda AP fanlari yo'qligi haqida 2 gap.",
      izoh: "Yozish texnikasi 2-kurs \"Yozish va hujjatlar\"da. Bu dars faqat bo'lim tuzilmasi haqida.",
    },
    mashq: "Ro'yxatdagi har universitetning supplement savollarini \"Writing requirements\" sahifasidan yozib chiqing va jadval qiling: savol, so'z chegarasi, muddat.",
    mashqQadamlari: [
      "Bir universitetning umumiy esse talabi va o‘ziga xos savollarini ajrating.",
      "Har savol uchun talab, so‘z yoki belgi chegarasi, muddat va bitta dalilni yozing.",
      "Qisqa kontekst kerak bo‘lsa, ikkita ixtiyoriy Common App maydonidan mosini tanlang.",
    ],
    mezonlar: [
      { id: 'prompt', matn: "7 mavzu o'qilgan va bittasi tanlangan." },
      { id: 'supplement', matn: "Har universitetning supplement savollari jadvalga yozilgan." },
      { id: 'additional', matn: "Additional information kerak-kerakmasligi hal qilingan." },
    ],
    keyingi: "Keyingi darsda ED, EA va RD muddatlarini tanlaysiz.",
    havolalar: [CA_ESSE, CA_ESSE_TALAB, CA_YOZUV_TALAB, { nom: "Common App: Personal essay length", url: "https://www.commonapp.org/files/Common-App-UI-updates.pdf#page=11" }, { nom: "Common App: Optional writing prompts", url: "https://www.commonapp.org/blog/announcing-2025-2026-common-app-essay-prompts/" }],
    tekshirildi: '2026-12-11',
  },
  'topshirish/1-6': {
    slug: 'ed-ea-rd-muddatlar',
    tushuntirish: [
      "Universitetlar qabul rejalarini o'zi tanlaydi: Early Decision (ED), Early Action (EA), Regular Decision (RD) va Rolling. Muddatlar Common App'dagi Requirements jadvalida va Dashboard'da ko'rinadi.",
      "ED majburiy kelishuv. Qabul qilinsangiz, kelishuv bo‘yicha boshqa arizalarni qaytarib olasiz. Moliyaviy yordamga murojaat qilganlar avval yordam qarorini kutishi mumkin. Mablag‘ yetarli bo‘lmasa, universitet bilan bog‘lanib kelishuvdan ozod qilish tartibini so‘rang. EA odatda majburiy emas, ayrim erta rejalar boshqa arizalarni cheklaydi.",
      "Common App orqali topshirish muddati arizachining mahalliy vaqtida soat 23:59 gacha. Universitetning o‘z portali yoki yordam shaklida boshqa vaqt zonasi bo‘lishi mumkin. Har bir muddatni o‘z manbasidan yozing.",
    ],
    misol: {
      matn: "X universiteti: EA (majburiy emas) → erta topshiriladi. Y universiteti: ED bor, lekin moliyaviy yordam taklifini solishtirish kerak → RD tanlandi. Z universiteti: faqat RD.",
      izoh: "Har tanlov yonida sabab bor. ED faqat eng birinchi tanlov va moliya aniq bo'lsa.",
    },
    mashq: "Ro'yxatdagi har universitetning qabul rejalari va muddatlarini Requirements jadvalidan yozing. Har biri uchun qaysi rejani tanlaganingiz va sababini yozing.",
    mashqQadamlari: [
      "Har universitet qabul rejasi, ariza va yordam muddatini alohida yozing.",
      "ED yoki cheklovli erta reja bo‘lsa, kelishuv bandini ochib o‘qing.",
      "Tanlangan reja, mahalliy vaqt va nima sababdan mos kelishini taqvimga qo‘shing.",
    ],
    mezonlar: [
      { id: 'rejalar', matn: "Har universitetning qabul rejalari va muddatlari yozilgan." },
      { id: 'tanlov', matn: "Har universitet uchun reja tanlangan va sababi yozilgan." },
      { id: 'taqvim', matn: "Muddatlar 0-moduldagi taqvimga kiritilgan." },
    ],
    keyingi: "Oxirgi darsda arizani topshirasiz va universitet portallarini kuzatasiz.",
    havolalar: [CA_XALQARO, CA_BIRINCHI, { nom: "Common App: Early Decision requirements", url: "https://appsupport.commonapp.org/applicantsupport/s/article/What-are-the-Early-Decision-requirements" }],
    topshirishInteraktiv: 'round-planner',
    tekshirildi: '2026-12-11',
  },
  'topshirish/1-7': {
    slug: 'topshirish-va-portallar',
    tushuntirish: [
      "Topshirishdan oldin Review and submit bo'limi arizaning PDF ko'rinishini ko'rsatadi. Har sahifani o'qing: kesilgan matn, noto'g'ri sana yoki bo'sh maydon shu yerda ko'rinadi. Har universitet uchun ariza alohida topshiriladi.",
      "Agar universitet alohida Writing Supplement so‘rasa, uni asosiy arizadan keyin yuborish talab qilinishi mumkin. Har ikkisi uchun yuborilgan holatni tekshiring. Tavsiyanoma va hujjatlar holatini ham kuzating. O‘qituvchilar tegishli universitetga biriktirilganini tekshiring.",
      "Topshirgandan keyin ko'p universitet o'z portaliga kirish uchun email yuboradi. Portalda yetishmayotgan hujjatlar, moliyaviy yordam shakllari va qaror chiqadi. Har portal parolini xavfsiz saqlang va haftada bir kiring.",
    ],
    misol: {
      matn: "X universiteti: topshirildi [sana] → portal xati keldi → portalda \"Missing: CSS Profile\" → moliyaviy yordam modulida bajariladi. Y universiteti: topshirildi → tavsiyanoma holati \"Not started\" → o'qituvchiga eslatma yuborildi.",
      izoh: "Portal holatlari namuna. Har universitet portali boshqacha ko'rinadi.",
    },
    mashq: "Arizangiz tayyor bo‘lsa, PDF ko‘rinishini ko‘rib chiqing. Mashq uchun namuna ariza jadvalini tuzing. Haqiqiy ariza yuborgach, ayni jadvalda supplement, tavsiya va portal holatini kuzating.",
    mashqQadamlari: [
      "PDF namunasida ism, sana, esse, kurs va talab qilingan shakllarni tekshiring.",
      "Jadvalda ariza, writing supplement va tavsiyanoma uchun alohida holat yarating.",
      "Portal havolasi, tasdiq va yetishmayotgan hujjatlarni qanday kuzatishni yozing.",
    ],
    mezonlar: [
      { id: 'pdf', matn: "Ariza PDF ko'rinishi to'liq o'qilgan." },
      { id: 'holat', matn: "Tavsiyanoma va maktab shakllari holati tekshirilgan." },
      { id: 'portal', matn: "Portallar jadvali tuzilgan va haftalik tekshiruv rejalashtirilgan." },
    ],
    keyingi: "Common App moduli tugadi. Keyingi: Moliyaviy yordam (CSS Profile, ISFAA) va Hujjatlar modullari.",
    havolalar: [CA_BIRINCHI, CA_XALQARO, { nom: "Common App: Assigning recommenders", url: "https://appsupport.commonapp.org/applicantsupport/articles/Knowledge/How-do-I-assign-my-recommenders" }],
    tekshirildi: '2026-12-11',
  },

  // ---------- 1-kurs, 5-modul: Moliyaviy yordam ----------
  'topshirish/5-1': {
    slug: 'need-based-va-merit',
    tushuntirish: [
      "Need-based yordam universitet hisoblagan moliyaviy ehtiyojga bog‘liq. Qancha ehtiyoj qoplanishi va yordam grant, ish yoki qarzdan tuzilishi universitet siyosatiga bog‘liq. Merit yordamda akademik natija, iste’dod yoki boshqa yutuqlar hisobga olinadi.",
      "Xalqaro talaba uchun muhim savol: universitet qabulda moliyaviy ehtiyojni hisobga oladimi. Need-blind universitet qaror qilishda yordam so'raganingizga qaramaydi; need-aware universitet esa buni omillardan biri sifatida ko'radi. Masalan, Cornell xalqaro bakalavr qabulini rasmiy sahifasida \"need-aware\" deb yozadi.",
      "Bu ma'lumot har universitetning moliyaviy yordam (financial aid) sahifasida, ko'pincha \"international students\" bo'limida bo'ladi. Uni ro'yxatingizdagi har universitet uchun yozing: yordam turi, need-blind yoki need-aware, qaysi shakllar kerak.",
    ],
    misol: {
      matn: "X universiteti: need-based, xalqaro uchun need-aware, CSS Profile kerak (manba). Y universiteti: faqat merit, alohida ariza yo'q, qabul arizasi asosida ko'riladi (manba). Z universiteti: xalqaro talabaga institutsional yordam yo'q → ro'yxatda faqat to'liq to'lay olsam.",
      izoh: "Universitet nomlari namuna. Har qator rasmiy sahifadan to'ldiriladi.",
    },
    mashq: "Ro'yxatingizdagi har universitet uchun jadval tuzing: yordam turi (need-based, merit, ikkalasi, yo'q), need-blind yoki need-aware, kerakli shakllar, manba havolasi.",
    mashqQadamlari: [
      "Universitet xalqaro bakalavr uchun qaysi yordamga ruxsat berishini tekshiring.",
      "Qabulda ehtiyoj hisobga olinishi va qancha yordam berilishi haqidagi bandlarni ajrating.",
      "Kerakli shakl va moliyaviy yordam muddatini yozing.",
    ],
    mezonlar: [
      { id: 'tur', matn: "Har universitet uchun yordam turi yozilgan." },
      { id: 'aware', matn: "Qabulda moliyaviy ehtiyoj hisobga olinishi yoki siyosatni aniqlashtirish kerakligi qayd etilgan." },
      { id: 'shakl', matn: "Har universitet so'raydigan shakllar ro'yxati bor." },
    ],
    keyingi: "Keyingi darsda eng ko'p so'raladigan ikki shakl: CSS Profile va xalqaro moliyaviy yordam arizasi.",
    havolalar: [{ nom: 'Cornell: International first-year and transfer students (financial aid)', url: 'https://finaid.cornell.edu/first-year-and-transfer-students-international' }, { nom: "Common App: Paying for college", url: "https://www.commonapp.org/plan/paying-for-college/" }, { nom: "Common App: Understanding your financial aid offer", url: "https://www.commonapp.org/static/35f24f6577494fafc5a5ff5ec3e5a11b/Understanding-Financial-Aid-Offer.pdf" }],
    topshirishInteraktiv: 'aid-fit-table',
    tekshirildi: '2026-12-11',
  },
  'topshirish/5-2': {
    slug: 'css-profile-va-isfaa',
    tushuntirish: [
      "CSS Profile — College Board’ning moliyaviy yordam arizasi. Siz boshlaydigan o‘quv yiliga mos shaklni tanlang. Masalan, 2027-yil kuzida boshlash uchun odatda 2027–28 shakli kerak. Muassasa talabi va topshirish muddatini uning sahifasidan tekshiring.",
      "2026-yil 11-dekabr tekshiruvida College Board CSS Profile vaqtincha o‘chirilganini ko‘rsatmoqda. Muddat yaqin bo‘lsa, universitetning moliyaviy yordam bo‘limidan amaldagi muddat, muqobil shakl va xavfsiz yuborish yo‘lini aniqlang. College Board xabarini ham kuzating.",
      "Ba'zi universitetlar CSS Profile o'rniga yoki unga qo'shimcha o'zining xalqaro talaba moliyaviy yordam arizasini so'raydi (nomi har xil: ISFAA, ISAFA va boshqalar). Bu odatda PDF shakl bo'lib, oila daromadi va xarajatlari so'raladi. Qaysi shakl kerakligini faqat universitet sahifasi aytadi.",
    ],
    misol: {
      matn: "X universiteti: CSS Profile, ED muddati [rasmiy sana], keyin IDOC orqali hujjatlar so'ralishi mumkin. Y universiteti: o'z PDF shakli (international financial aid application), RD muddati bilan birga. Z universiteti: hech qanday shakl yo'q (faqat merit).",
      izoh: "Sanalar ataylab yozilmagan: har universitet uchun rasmiy sahifadan olasiz.",
    },
    mashq: "Ro'yxatingizdagi har universitet uchun kerakli moliyaviy shakl (CSS Profile, o'z shakli yoki yo'q) va uning muddatini yozing. Muddatlarni 0-moduldagi taqvimga qo'shing.",
    mashqQadamlari: [
      "Qabul yiliga mos yordam shakli va rasmiy muddatni toping.",
      "CSS Profile holati va universitetning muqobil ko‘rsatmasini tekshiring.",
      "Shakl va xavfsiz yuborish kanalini taqvimdagi yozuvga qo‘shing.",
    ],
    mezonlar: [
      { id: 'shakl', matn: "Har universitet uchun kerakli shakl aniqlangan." },
      { id: 'muddat', matn: "Har shaklning rasmiy muddati manba bilan yozilgan." },
      { id: 'taqvim', matn: "Muddatlar taqvimga kiritilgan." },
    ],
    keyingi: "Keyingi darsda shu shakllar uchun oiladan qanday hujjatlar kerakligini tayyorlaysiz.",
    topshirishInteraktiv: 'aid-form-tracker',
    havolalar: [
      { nom: "College Board: Service status and deadlines", url: "https://newsroom.collegeboard.org/securityupdate" },
      { nom: 'CSS Profile: Frequently asked questions', url: 'https://cssprofile.collegeboard.org/frequently-asked-questions' },
      { nom: 'Cornell: International financial aid', url: 'https://finaid.cornell.edu/first-year-and-transfer-students-international' },
      { nom: 'Bates: ISAFA, 2025–26 (eski shakl namunasi)', url: 'https://www.bates.edu/financial-services/files/2024/10/2025-26-ISAFA.pdf' },
    ],
    tekshirildi: '2026-12-11',
  },
  'topshirish/5-3': {
    slug: 'moliyaviy-hujjatlar',
    tushuntirish: [
      "Moliyaviy yordam arizasidagi raqamlar hujjat bilan tasdiqlanadi. Ko'pincha ota-onaning daromad ma'lumotnomasi (ish joyidan), soliq yoki pensiya hujjatlari, bank hisob ma'lumotnomasi so'raladi. CSS Profile so'ragan universitetlar qo'shimcha hujjatlarni IDOC tizimi orqali so'rashi mumkin.",
      "Faqat universitet so‘ragan hujjatlarni, o‘sha muassasa ko‘rsatgan xavfsiz kanal orqali yuboring. Chet tilidagi hujjat uchun tarjima va uni kim tasdiqlashi kerakligini tekshiring.",
      "Arizadagi raqamlarni so‘ralgan yil yoki davr bo‘yicha hujjatga solishtiring. CSS Profile’ga o‘z mamlakatingiz valyutasida kiriting, AQSH dollariga aylantirishni tizim bajaradi. Universitetning boshqa shaklida o‘sha shakl so‘ragan valyutadan foydalaning.",
    ],
    misol: {
      matn: "Namuna. Ariza oilaning bir yillik daromadini so‘radi. Ish joyidan shu davr uchun ma’lumotnoma olindi. CSS Profile qiymati so‘mda kiritiladi. Universitet boshqa hujjatda USD so‘rasa, o‘sha shaklning aylantirish yo‘riqnomasiga amal qilinadi.",
      izoh: "Hujjatlar ro'yxati namuna. Universitet so'ragan ro'yxat ustun turadi.",
    },
    mashq: "Oilangiz bilan birga moliyaviy hujjatlar papkasini tuzing: har hujjat, kim beradi, tarjima kerakmi, qachon tayyor bo'ladi.",
    mashqQadamlari: [
      "Har shakl so‘ragan hisobot davri va valyutani yozing.",
      "Hujjat turini, kim berishini va tarjima talabini jadvalga kiriting.",
      "CSS Profile’dagi mahalliy valyutani boshqa shaklning valyuta qoidasidan ajrating.",
    ],
    mezonlar: [
      { id: 'royxat', matn: "Kerakli moliyaviy hujjatlar ro'yxati tuzilgan." },
      { id: 'tarjima', matn: "Har hujjat uchun tarjima kerak-kerakmasligi belgilangan." },
      { id: 'moslik', matn: "Ariza raqamlari hujjatlar bilan solishtirilgan." },
    ],
    keyingi: "Keyingi darsda universitetdan tashqari grant va stipendiyalarni qidirasiz.",
    topshirishInteraktiv: 'fin-doc-tracker',
    havolalar: [{ nom: 'Cornell: International financial aid (IDOC)', url: 'https://finaid.cornell.edu/first-year-and-transfer-students-international' }, { nom: "College Board: Currency for CSS Profile", url: "https://cssprofile.collegeboard.org/help-center/do-i-complete-css-profile-my-home-countrys-currency" }],
    tekshirildi: '2026-12-11',
  },
  'topshirish/5-4': {
    slug: 'grant-qidirish',
    tushuntirish: [
      "Universitet yordamidan tashqari davlat grantlari (Türkiye Bursları, Stipendium Hungaricum va boshqalar), xalqaro jamg'arma stipendiyalari va O'zbekistondagi dasturlar bor. Har birining o'z arizasi, muddati va talablari bor.",
      "Grantning asl e’lonidan ariza tartibi, rasmiy portal va to‘lov bo‘lsa uning asosini tekshiring. Grantni kafolatlaydigan pullik takliflarga tayanmang. Har dasturda nimalar qoplanishi va qancha xarajat o‘zingizda qolishini yozing.",
      "Grant esselari (scholarship essay) alohida yoziladi: ularni 2-kurs \"Yozish va hujjatlar\"dagi \"Scholarship va grant esselari\" darsida o'rganasiz.",
    ],
    misol: {
      matn: "Türkiye Bursları: bakalavr, ariza [rasmiy muddat], qoplaydi: o'qish, yotoqxona, oylik (rasmiy sahifa). Stipendium Hungaricum: [rasmiy muddat], avval O'zbekiston nomzodligi kerakmi → tekshirish kerak. UDST Amiri Scholarship (Qatar): bakalavr, 2027-01-10–2027-03-31 (odatiy qabul 2027-02-28 gacha), xalqaro g'oliblarga kontrakt, stipendiya, darslik, sug'urta, turar joy, transport, viza va yillik aviachipta.",
      izoh: "Kvadrat qavsdagi muddatlar rasmiy sahifadan to'ldiriladi.",
    },
    mashq: "Sizga mos 3–5 grant yoki stipendiyani toping. Har biri uchun rasmiy sayt, talablar, muddat va qoplanadigan xarajatlarni yozing.",
    mashqQadamlari: [
      "Davlat, universitet va jamg‘arma variantlaridan moslarini toping.",
      "Rasmiy e’londan talab, muddat va qamrovni qayd qiling.",
      "Qoplanmagan xarajatni hisoblab, grantlar jadvalini saralang.",
    ],
    mezonlar: [
      { id: 'royxat', matn: "Kamida 3 grant topilgan va rasmiy sayti yozilgan." },
      { id: 'talab', matn: "Har grantning talabi va muddati manba bilan yozilgan." },
      { id: 'xavf', matn: "Pullik vositachisiz, rasmiy yo'l bilan ariza berish rejalangan." },
    ],
    keyingi: "Moliyaviy yordam moduli tugadi. Keyingi: Hujjatlar moduli (transkript, tarjima, apostil, WES).",
    havolalar: [
      { nom: "Common App: Paying for college", url: "https://www.commonapp.org/plan/paying-for-college/" }, { nom: "Stipendium Hungaricum: How to apply", url: "https://stipendiumhungaricum.hu/apply/" }, { nom: "UDST: Amiri Scholarship", url: "https://www.udst.edu.qa/amirischolarship" },
      { nom: 'Grantlar katalogi', url: '/uz/top-admission/grantlar/', ichki: true },
      { nom: 'Türkiye Bursları', url: '/uz/top-admission/turkiye-burslari/', ichki: true },
    ],
    tekshirildi: '2026-12-11',
  },

  // ---------- 1-kurs, 6-modul: Hujjatlar ----------
  'topshirish/6-1': {
    slug: 'transkript-va-attestat',
    tushuntirish: [
      "Transkript o‘tilgan fanlar va baholar ro‘yxati. Maktabdan rasmiy baholar ko‘chirmasini qanday olish mumkinligini aniqlang. Necha yil, imzo va yuborish usulini har universitetdan tekshiring.",
      "Common App'da rasmiy transkriptni maktab (counselor) yuboradi. Boshqa tizimlarda (portal, UCAS) o'zingiz yuklaysiz yoki maktab yuboradi: har universitet qoidasini o'qing.",
      "Attestat hali berilmagan bo‘lsa, dastur so‘ragan joriy natijalarni yuboring. Yakuniy hujjat qachon va qayerga yuborilishini qabul talabi yoki offer’dan aniqlang.",
    ],
    misol: {
      matn: "Maktabdan: 9–11-sinf baholari ko'chirmasi, direktor imzosi va muhri bilan. Attestat: 2027-yil iyunda beriladi → qabuldan keyin yuboriladi. Har universitet talabi: X — 3 yil, Y — 4 yil (manba).",
      izoh: "Yillar soni namuna; har universitet uchun o'zingiz tekshirasiz.",
    },
    mashq: "Maktabingizdan baholar ko'chirmasini qanday va qancha vaqtda olish mumkinligini aniqlang. Ro'yxatdagi har universitet necha yillik transkript so'rashini yozing.",
    mashqQadamlari: [
      "Qancha o‘quv yilining bahosi talab qilinishini rasmiy ko‘rsatmadan toping.",
      "Joriy va yakuniy hujjatlar uchun kim, qayerga va qachon yuborishini yozing.",
      "Attestat hali chiqmagan namuna holatida yakuniy yuborish vazifasini taqvimga qo‘ying.",
    ],
    mezonlar: [
      { id: 'maktab', matn: "Ko'chirmani kim, qanday va qancha vaqtda berishi aniqlangan." },
      { id: 'yillar', matn: "Har universitetning transkript talabi yozilgan." },
      { id: 'yakuniy', matn: "Yakuniy attestatni yuborish rejasi bor." },
    ],
    keyingi: "Keyingi darsda hujjatlarni tarjima qilish va notarial tasdiqlash.",
    havolalar: [CA_XALQARO, { nom: 'Hujjat chamadoni', url: '/uz/top-admission/vosita/hujjat-chamadoni/', ichki: true }, { nom: "Cornell: High school transcripts", url: "https://admissions.cornell.edu/resources/submit-high-school-transcript" }],
    tekshirildi: '2026-12-11',
  },
  'topshirish/6-2': {
    slug: 'tarjima-va-notarius',
    tushuntirish: [
      "Universitet qaysi tildagi hujjatni qabul qilishini tekshiring. Tarjima kerak bo‘lsa, uni maktab, sertifikatlangan tarjimon yoki notariusdan kim tasdiqlashi kerakligini aniqlang.",
      "Tarjima asl hujjat mazmunini aniq aks ettirsin. Baho va shkalani o‘zgartirmang. Baholash tizimiga izoh kerak bo‘lsa, maktabdan rasmiy izoh qo‘shishni so‘rang.",
      "Bir nechta universitetga topshirsangiz, bitta sifatli tarjimani hammasiga ishlatish mumkin, agar talablari bir xil bo'lsa. Asl hujjat va tarjimani birga skanerlab saqlang.",
    ],
    misol: {
      matn: "Attestat ilovasi (o'zbekcha) → notariusda tasdiqlangan inglizcha tarjima. Fan nomi: \"Algebra va analiz asoslari\" → \"Algebra and Fundamentals of Analysis\". Baho \"5\" → \"5\" (5 ballik shkala, izoh maktab xatida).",
      izoh: "Baho boshqa shkalaga o'girilmagan, faqat izohlangan.",
    },
    mashq: "Ro'yxatdagi har universitetning tarjima talabini yozing. Bitta hujjatni (masalan, baholar ko'chirmasi) tarjimaga topshirish rejasini tuzing: kim tarjima qiladi, notarius kerakmi, narx va muddatni joyida so'rang.",
    mashqQadamlari: [
      "Universitet qabul qiladigan tarjima tili, tarjimon va tasdiq turini tekshiring.",
      "Bitta fan nomini asl baho va shkalasi bilan tarjima rejasiga yozing.",
      "Asl hujjat va tarjimaga alohida nom bering va ularni yonma-yon tekshiring.",
    ],
    mezonlar: [
      { id: 'talab', matn: "Har universitetning tarjima talabi yozilgan." },
      { id: 'sozma-soz', matn: "Tarjima baholarni o'zgartirmasdan, so'zma-so'z qilinishi rejalangan." },
      { id: 'reja', matn: "Tarjimon, notarius va muddat aniqlangan." },
    ],
    keyingi: "Keyingi darsda apostil: qachon kerak va qanday olinadi.",
    havolalar: [CA_XALQARO, { nom: "WES: Translation requirements", url: "https://www.wes.org/resource-library/blog/credential-advice/translation-requirements-for-a-wes-credential-evaluation/" }],
    tekshirildi: '2026-12-11',
  },
  'topshirish/6-3': {
    slug: 'apostil',
    tushuntirish: [
      "Apostil 1961-yilgi Gaaga konvensiyasi doirasida davlat hujjatidagi imzo, muhr yoki imzo qo‘ygan shaxs vakolatini tasdiqlaydi. U hujjat mazmunini yoki diplomning xorijiy darajaga tengligini tasdiqlash vazifasini bajarmaydi.",
      "O‘zbekiston Apostil konvensiyasida qatnashadi. Qabul qiluvchi muassasa apostil so‘rasa, Konvensiya ikki mamlakat o‘rtasida qo‘llanishini va hujjat turini HCCH jadvalidan tekshiring. Boshqa tasdiq tartibi bo‘lsa, qabul qiluvchi idoradan aniqlang.",
      "Vakolatli idora hujjat turiga bog‘liq. O‘zbekistondagi murojaat tartibini my.gov.uz xizmatidan tekshiring. Universitet aynan asl nusxa, tarjima yoki boshqa hujjatga tasdiq so‘rayotganini ajrating.",
    ],
    misol: {
      matn: "X universiteti (Vengriya): attestatga apostil kerak (manba). Y universiteti (AQSH): apostil so'ralmaydi. Grant: tasdiqlangan nusxa yetarli (manba). → Apostil faqat attestatga, bitta nusxa.",
      izoh: "Har qarordan oldin rasmiy talab o'qilgan, keraksiz apostil qilinmagan.",
    },
    mashq: "Ro'yxatdagi har universitet va grant apostil so'rashini tekshiring. Kerak bo'lsa, qaysi hujjatga va qayerda qo'yilishini aniqlang.",
    mashqQadamlari: [
      "Apostil talabini va aynan qaysi hujjatga so‘ralganini aniqlang.",
      "HCCH jadvalidan qabul qiluvchi davlatni, my.gov.uz’dan murojaat tartibini tekshiring.",
      "Talab aniqlanmagan satr uchun savol yozing, tasdiqlangan talab uchun ish rejasini belgilang.",
    ],
    mezonlar: [
      { id: 'talab', matn: "Har universitet va grant uchun apostil talabi tekshirilgan." },
      { id: 'hujjat', matn: "Apostil qo'yiladigan hujjatlar ro'yxati bor." },
      { id: 'idora', matn: "Apostil qo'yadigan idora va tartib rasmiy manbadan aniqlangan." },
    ],
    keyingi: "Keyingi darsda attestatni baholash xizmatlari (WES) bilan tanishasiz.",
    havolalar: [{ nom: 'HCCH: Apostille Convention, Uzbekistan', url: 'https://www.hcch.net/en/instruments/conventions/status-table/?cid=41' }, { nom: "my.gov.uz: Rasmiy hujjatlarga apostil qo‘yish", url: "https://my.gov.uz/uz/service/543" }],
    tekshirildi: '2026-12-11',
  },
  'topshirish/6-4': {
    slug: 'wes-baholash',
    tushuntirish: [
      "Ba'zi universitetlar (ko'proq AQSH va Kanadada) chet el hujjatini o'z tizimiga moslab baholashni talab qiladi. Buni WES kabi baholash xizmatlari qiladi. Bu har universitetda shart emas: talab bo'lsagina buyurtma bering.",
      "WES Required Documents vositasida hujjat berilgan mamlakat, ta’lim darajasi va baholash yo‘nalishini tanlang. Qaysi hujjatni maktab yuborishi, qaysisini arizachi yuklashi va elektron yuborish mumkinligi natijada ko‘rsatiladi.",
      "Tarjima so‘ralsa, WES ko‘rsatgan tilda va shaklda yuboring. So‘ralgan nusxa bilan cheklaning. Muhrlangan konvert, elektron yuborish yoki hisobga yuklash variantini Required Documents natijasidan aniqlang.",
    ],
    misol: {
      matn: "X universiteti: course-by-course baholash talab qilinadi (manba) → WES'da hisob ochildi, maktab hujjatni yopiq konvertda jo'natadi. Y va Z universitetlari: baholash talab qilinmaydi → buyurtma yo'q.",
      izoh: "Baholash faqat talab qilgan universitet uchun buyurtma qilingan.",
    },
    mashq: "Ro'yxatdagi universitetlardan qaysilari hujjat baholashni talab qilishini tekshiring. Talab bo'lsa, maktab bilan hujjatni qanday yuborishni kelishing.",
    mashqQadamlari: [
      "Universitet WES yoki boshqa baholash xizmatini qabul qilishini tekshiring.",
      "Required Documents’da mamlakat, daraja va yo‘nalishni tanlang.",
      "Maktab yuboradigan va o‘zingiz yuklaydigan hujjatlarni alohida ustunlarda yozing.",
    ],
    mezonlar: [
      { id: 'talab', matn: "Har universitetning baholash talabi tekshirilgan." },
      { id: 'maktab', matn: "Maktab hujjatni qanday yuborishi kelishilgan (kerak bo'lsa)." },
      { id: 'tarjima', matn: "Tarjima tayyorligi tekshirilgan." },
    ],
    keyingi: "Keyingi darsda hamma hujjatlarni bitta papkaga yig'asiz.",
    havolalar: [{ nom: 'WES: Understanding WES required documents', url: 'https://www.wes.org/resource-library/blog/credential-advice/understanding-required-documents-for-credential-evaluation/' }, { nom: "WES: Required Documents", url: "https://apps.wes.org/required-documents" }],
    tekshirildi: '2026-12-11',
  },
  'topshirish/6-5': {
    slug: 'hujjatlar-papkasi',
    tushuntirish: [
      "Ariza davomida bir xil hujjat ko'p marta kerak bo'ladi: universitetlarga, grantlarga, keyin vizaga. Hamma hujjatni bitta tartibli papkada saqlang: asl nusxa skani, tarjima, notarial yoki apostil nusxasi alohida fayl.",
      "Fayl nomini tushunarli qiling: hujjat, til, sana. Pasportdagi ism yozilishi hamma hujjatda bir xil bo'lishini tekshiring: farq bo'lsa (masalan, \"Kh\" va \"X\"), buni oldindan izohlang.",
      "Pasport va test natijasining amal qilish muddati yoki tashkilot qabul qiladigan yoshini yozing. Bank ma’lumotnomasi uchun qabul qiluvchi muassasa belgilagan davrni tekshiring. Hujjatlarni kirishi cheklangan joyda saqlang.",
    ],
    misol: {
      matn: "01-pasport_2026.pdf · 02-attestat_uz.pdf · 02-attestat_en_notarial.pdf · 03-baholar_9-11_en.pdf · 04-IELTS_2026-10.pdf (amal qilish muddati: rasmiy sahifa) · 05-bank_2026-12.pdf.",
      izoh: "Raqamli prefiks tartibni saqlaydi, til va sana nomda bor.",
    },
    mashq: "\"Hujjat chamadoni\" vositasi yordamida hujjatlar ro'yxatini tuzing va papkangizni shu tartibda yig'ing. Har hujjatning amal qilish muddatini yozing.",
    mashqQadamlari: [
      "Hujjat chamadonida namuna turlarini ko‘ring. O‘zingizga kerakli hujjatlarni muassasa ro‘yxatidan aniqlang.",
      "Asl nusxa, tarjima va tasdiq uchun alohida fayl nomlarini yozing.",
      "Amal qilish muddati yoki tashkilot so‘ragan davrni jadvalga qo‘shing.",
    ],
    mezonlar: [
      { id: 'papka', matn: "Hamma hujjatlar bitta papkada, tushunarli nomlar bilan." },
      { id: 'ism', matn: "Ism yozilishi hamma hujjatda tekshirilgan." },
      { id: 'muddat', matn: "Amal qilish muddati bor hujjatlar belgilangan." },
    ],
    topshirishInteraktiv: 'doc-tracker',
    keyingi: "Hujjatlar moduli tugadi. Keyingi: Qabul xatidan keyin moduli (offer, I-20/CAS, viza).",
    havolalar: [{ nom: 'Hujjat chamadoni', url: '/uz/top-admission/vosita/hujjat-chamadoni/', ichki: true }, { nom: "GOV.UK: Financial evidence for Student visa", url: "https://www.gov.uk/guidance/financial-evidence-for-student-and-child-student-route-applicants" }],
    tekshirildi: '2026-12-11',
  },

  // ---------- 1-kurs, 7-modul: Qabul xatidan keyin ----------
  'topshirish/7-1': {
    slug: 'offerlarni-solishtirish',
    tushuntirish: [
      "Qabul xati (offer yoki admission letter) kelganda birinchi navbatda shartlarini o'qing: shartsiz (unconditional) yoki shartli (conditional) — masalan, yakuniy attestat yoki til natijasini yuborish sharti bilan. Shartli offer'da har shart va uning muddatini yozib oling.",
      "Takliflarni bir xil valyuta va davrda solishtiring. Grant va stipendiyani umumiy xarajatdan ayiring. Qarz va ish imkoniyatini alohida yozing. Qaysi yordam har yili yangilanishi va qanday shartda saqlanishini tekshiring.",
      "Moliyaviy yordam taklifi yetmasa, universitetning moliyaviy yordam bo'limiga murojaat qilib, holatingiz o'zgargan bo'lsa qayta ko'rib chiqishni so'rash mumkin. Bu imkon har universitetda bor-yo'qligini uning sahifasidan tekshiring.",
    ],
    misol: {
      matn: "X universiteti: shartsiz offer, umumiy xarajat [rasmiy summa], grant [summa, har yil yangilanadi], oila to'laydi: [hisob]. Y universiteti: shartli (IELTS natijasini [sana]gacha yuborish), grant yo'q, oila to'laydi: [hisob]. → X tanlanadi: qolgan summa oila imkoniyatiga sig'adi.",
      izoh: "Qaror summalar va shartlar asosida, kvadrat qavsdagilar offer xatidan olinadi.",
    },
    mashq: "Olgan (yoki kutayotgan) offer'laringiz uchun solishtirish jadvali tuzing: shartlar, umumiy xarajat, grant, qolgan summa, javob berish muddati.",
    mashqQadamlari: [
      "Ikki taklif xarajatini bir o‘quv yili va bir valyutada yozing.",
      "Grantni xarajatdan ayiring, qarz va ish imkoniyatini alohida ko‘rsating.",
      "Qolgan summa, grantni yangilash sharti va javob muddatini solishtiring.",
    ],
    mezonlar: [
      { id: 'shart', matn: "Har offer'ning shartlari va muddatlari yozilgan." },
      { id: 'pul', matn: "Har offer uchun oila to'laydigan qolgan summa hisoblangan." },
      { id: 'qaror', matn: "Tanlov sababi bilan yozilgan." },
    ],
    topshirishInteraktiv: 'offer-compare',
    keyingi: "Keyingi darsda tanlovni rasmiylashtirasiz: depozit va qolgan universitetlarga javob.",
    havolalar: [{ nom: "Common App: Understanding your financial aid offer", url: "https://www.commonapp.org/static/35f24f6577494fafc5a5ff5ec3e5a11b/Understanding-Financial-Aid-Offer.pdf" }, { nom: "UCAS: Types of offers", url: "https://www.ucas.com/applying/after-you-apply/types-of-offers" }],
    tekshirildi: '2026-12-11',
  },
  'topshirish/7-2': {
    slug: 'depozit-va-rad-etish',
    tushuntirish: [
      "Tanlagan universitetga javob berish muddati offer xatida yoki portalda yoziladi. Ko'p universitet joyni band qilish uchun depozit (enrollment deposit) so'raydi; uning summasi, qaytarilishi va to'lash usulini universitet sahifasidan o'qing.",
      "AQSHda qabul qilingan bitta o‘rinni tasdiqlash uchun universitet ko‘rsatmasiga amal qiling. Kutish ro‘yxatidan yangi taklif kelib, uni qabul qilsangiz, avvalgi universitetga qaroringizni bildiring va qaytarish shartini tekshiring. ED kelishuvida moliyaviy yordamga oid tartibni ham o‘qing.",
      "Qolgan takliflarga portal orqali javob bering yoki universitet so‘rasa qisqa xat yuboring. Depozit va yuborilgan javob tasdig‘ini saqlang.",
    ],
    misol: {
      matn: "Dear Admissions Committee, thank you for offering me a place in the Class of 2031. After careful consideration, I have decided to enroll at another university. I am grateful for your time and wish you all the best. Sincerely, [Ism]",
      izoh: "Qisqa, minnatdorchilik bilan, sabab tafsilotisiz. Ism va yil namuna.",
      til: 'en',
    },
    mashq: "Tanlagan universitetning depozit summasi, muddati va to'lash usulini yozing. Qolgan universitetlar uchun rad etish xatini tayyorlang yoki portaldagi \"decline\" yo'lini toping.",
    mashqQadamlari: [
      "Rasmiy portalda depozit miqdori, sanasi va qaytarish bandini toping.",
      "Bitta taklifni tanlash bo‘yicha namuna qaror yozing va qolganlariga javob qoralang.",
      "Kutish ro‘yxatidan yangi taklif kelsa, avvalgi universitetga qanday xabar berishingizni yozing.",
    ],
    mezonlar: [
      { id: 'depozit', matn: "Depozit summasi, muddati va to'lash usuli yozilgan." },
      { id: 'bitta', matn: "Faqat bitta universitetga depozit rejalangan." },
      { id: 'rad', matn: "Qolgan universitetlarga javob tayyor." },
    ],
    keyingi: "Keyingi darsda viza uchun asosiy hujjat: AQSH uchun I-20, Buyuk Britaniya uchun CAS.",
    havolalar: [{ nom: "NACAC: Ethical practice in college admission", url: "https://www.nacacnet.org/who-we-are/what-we-do/guiding-ethics/nacacs-guide-to-ethical-practice-in-college-admission/" }],
    tekshirildi: '2026-12-11',
  },
  'topshirish/7-3': {
    slug: 'i-20-va-cas',
    tushuntirish: [
      "AQSHda SEVP tasdiqlagan ta’lim muassasasining mas’ul xodimi (DSO) Form I-20 beradi. Odatda muassasa avval moliyaviy dalillarni tekshiradi. Dastlabki F-1 arizasida I-20 olgach, viza suhbatidan oldin I-901 SEVIS to‘lovini bajaring va kvitansiyani saqlang.",
      "Buyuk Britaniyada shartsiz taklifdan keyin litsenziyali ta’lim muassasasi CAS beradi. Student visa uchun CAS berilganidan keyin 6 oy ichida ariza bering. Chet eldan ariza kurs boshlanishidan eng erta 6 oy oldin, Buyuk Britaniya ichidan esa odatda eng erta 3 oy oldin beriladi. Ikkala muddatga ham qarang.",
      "I-20 yoki CAS'dagi ism, tug'ilgan sana va dastur ma'lumotlarini pasport bilan solishtiring. Xato bo'lsa, viza arizasidan oldin universitetdan tuzatishni so'rang.",
    ],
    misol: {
      matn: "AQSH: depozit to'landi → universitet moliyaviy hujjatlarni so'radi → I-20 keldi, ism pasportdagidek → I-901 SEVIS to'lovi to'landi, kvitansiya saqlandi → viza arizasiga o'tildi.",
      izoh: "Ketma-ketlik muhim: SEVIS to'lovi vizadan oldin.",
    },
    mashq: "Tanlagan davlatingiz uchun (AQSH yoki Buyuk Britaniya) I-20 yoki CAS olish bosqichlarini universitet sahifasidan yozing: qanday hujjat so'raladi, qachon yuboriladi.",
    mashqQadamlari: [
      "Universitetdan I-20 yoki CAS uchun talab qilinadigan dalillarni toping.",
      "Hujjatdagi ism, dastur va boshlanish sanasini tekshirish ro‘yxatini tuzing.",
      "AQSH uchun SEVIS to‘lovi vaqtini, Buyuk Britaniya uchun CAS va viza oynasini yozing.",
    ],
    mezonlar: [
      { id: 'bosqich', matn: "I-20 yoki CAS olish bosqichlari yozilgan." },
      { id: 'hujjat', matn: "Universitet so'raydigan moliyaviy hujjatlar aniqlangan." },
      { id: 'tekshiruv', matn: "Hujjatdagi ma'lumotlarni pasport bilan solishtirish rejalangan." },
    ],
    keyingi: "Oxirgi darsda viza arizasi va suhbatga tayyorlanasiz.",
    havolalar: [
      { nom: "GOV.UK: When to apply", url: "https://www.gov.uk/student-visa" },
      { nom: 'Study in the States: F-1 postsecondary guide', url: 'https://studyinthestates.dhs.gov/guide/f-1/f-1-postsecondary' },
      { nom: 'GOV.UK: Student visa, your course (CAS)', url: 'https://www.gov.uk/student-visa/course' },
    ],
    tekshirildi: '2026-12-11',
  },
  'topshirish/7-4': {
    slug: 'viza-intervyusi',
    tushuntirish: [
      "AQSH F-1 arizasida DS-160, I-20 va tegishli to‘lov dalillari bo‘yicha elchixona ko‘rsatmasiga amal qiling. Yangi F-1 talaba I-20’dagi dastur boshlanishidan 30 kundan avval shu maqomda kira olmaydi. Chegarada kirishga ruxsatni CBP belgilaydi.",
      "Buyuk Britaniya Student visa arizasi onlayn topshiriladi. Pasport va CAS’ni tayyorlang. Holatingizga qarab moliyaviy dalil, sil testi, ATAS yoki 18 yoshga yetmaganlar uchun ota-ona roziligi va qarindoshlik dalili so‘raladi. Rasmiy ro‘yxatni o‘qing.",
      "Suhbatda (bo'lsa) aniq va qisqa javob bering: nima o'qiysiz, nega shu universitet, kim to'laydi, o'qishdan keyingi rejangiz. Javoblar hujjatlaringizga mos bo'lsin. Yodlangan matn emas, o'z so'zlaringiz.",
    ],
    misol: {
      matn: "Savol: Why this university? Javob: I will study Computer Science; the program offers undergraduate research in machine learning from the second year, which matches my project on crop data. Savol: Who is paying? Javob: My university grant covers most of the cost; my parents cover the rest, as shown in the bank statement.",
      izoh: "Javob qisqa, aniq, hujjatlar bilan mos. Mazmun namuna: o'z holatingizni yozing.",
      til: 'en',
    },
    mashq: "Tanlangan davlatning rasmiy viza ro‘yxatini yozing va sizga tegishli bandlarni belgilang. Suhbat kerak bo‘lsa, o‘qish, sabab, moliya va rejangiz haqida mashq qiling. Faqat ro‘yxat va mashq tayyorlang.",
    mashqQadamlari: [
      "Rasmiy ro‘yxatdan viza hujjatlari va shartli dalillarni ajrating.",
      "Taklif, moliyalashtirish va reja haqida o‘z so‘zlaringiz bilan qisqa javob tayyorlang.",
      "Ariza, suhbat kerak bo‘lsa suhbat va eng erta kirish sanasini taqvimda tekshiring.",
    ],
    mezonlar: [
      { id: 'bosqich', matn: "Viza bosqichlari va hujjatlar rasmiy sahifadan yozilgan." },
      { id: 'javob', matn: "4 asosiy savolga o'z javoblaringiz tayyor." },
      { id: 'moslik', matn: "Javoblar hujjatlaringiz bilan solishtirilgan." },
    ],
    keyingi: "Topshirish yo'llari kursining asosiy qismi tugadi. Esse, tavsiyanoma va suhbat uchun 2-kurs \"Yozish va hujjatlar\"ga o'ting.",
    havolalar: [
      { nom: "GOV.UK: Student visa documents", url: "https://www.gov.uk/student-visa/documents-you-must-provide" }, { nom: "GOV.UK: Tuberculosis testing in Uzbekistan", url: "https://www.gov.uk/government/publications/tuberculosis-test-for-a-uk-visa-clinics-in-uzbekistan/tuberculosis-testing-in-uzbekistan" },
      { nom: 'Study in the States: F-1 postsecondary guide', url: 'https://studyinthestates.dhs.gov/guide/f-1/f-1-postsecondary' },
      { nom: 'USAGov: Student visa', url: 'https://www.usa.gov/student-visa' },
      { nom: 'GOV.UK: Student visa', url: 'https://www.gov.uk/student-visa' },
    ],
    tekshirildi: '2026-12-11',
  },

  // ---------- 1-kurs, 2-modul: Kaplan International Pathways (muallif qarori 2026-12-08: "Kaplan orqali qabul" va KIP bitta yo'l) ----------
  'topshirish/2-1': {
    slug: 'kaplan-pathways-qanday-ishlaydi',
    tushuntirish: [
      "Kaplan International Pathways hamkor universitetlar bilan tayyorlov dasturlarini taklif qiladi. Dasturlar va o‘tish mumkin bo‘lgan universitetlar joriy katalogda ko‘rsatiladi.",
      "Foundation bakalavrning birinchi kursiga tayyorlaydi. Kaplan’ning Buyuk Britaniyadagi International Year One dasturidan ikkinchi kursga o‘tish uchun belgilangan shartlar bajariladi. Pre-Master’s magistraturaga tayyorlaydi. AQSHdagi pathway shu mamlakat uchun alohida dastur.",
      "Avval tanlangan universitetning to‘g‘ridan-to‘g‘ri qabul mezonini tekshiring. Kaplan’ning University Placement Service xizmati ayrim ariza yo‘llarini tanlashda yordam beradi. Xizmatdan foydalanish shartlarini Kaplan’dan aniqlang.",
    ],
    misol: {
      matn: "Namuna. 11 yillik attestat bor. Kaplan UK talablari bo‘yicha Foundation’ni tekshiramiz. IYO odatda kamida 12 yillik ta’lim talab qiladi, shuning uchun bu arizachi yozma tasdiqsiz IYO’ni mos deb belgilamaydi. To‘g‘ridan-to‘g‘ri qabul uchun esa universitetning O‘zbekiston attestatiga oid talabi alohida tekshiriladi.",
      izoh: "Bir xil til natijasi ta’lim hujjatining talabga mosligini hal qilmaydi.",
    },
    mashq: "O'zingiz uchun uch variantni solishtiring: to'g'ridan-to'g'ri qabul, Foundation, International Year One. Har biri uchun talabingizga mosligini va qancha vaqt qo'shilishini yozing.",
    mashqQadamlari: [
      "Bir kurs uchun direct entry, Foundation va IYO rasmiy talablarini toping.",
      "Har variantdagi ta’lim yili, til testi va universitetga qaysi bosqichda o‘tishni solishtiring.",
      "Mosligi tasdiqlanmagan variantga yozma savol tayyorlang.",
    ],
    mezonlar: [
      { id: 'tur', matn: "Foundation, IYO va Pre-Master's farqi yozilgan." },
      { id: 'moslik', matn: "Uch variant o'zingizning holatingizga solishtirilgan." },
      { id: 'zarurat', matn: "Pathway nega kerak (yoki kerak emas) asoslangan." },
    ],
    keyingi: "Keyingi darsda kirish talablari va ariza tartibi.",
    havolalar: [
      { nom: "Kaplan: Entry requirements for UK courses", url: "https://www.kaplanpathways.com/how-to-apply/entry-requirements/uk/" },
      { nom: 'Kaplan: UK university guidance for counselors', url: 'https://www.kaplanpathways.com/us/counselors/' },
      { nom: 'Kaplan: International Year One', url: 'https://www.kaplanpathways.com/study-options/degree-preparation/bachelors/international-year-one/' },
      { nom: 'Platformalar xaritasi: Pathway', url: '/uz/top-admission/platformalar/', ichki: true },
    ],
    tekshirildi: '2026-12-11',
  },
  'topshirish/2-2': {
    slug: 'kaplan-kirish-talablari',
    tushuntirish: [
      "Kaplan Buyuk Britaniyada IYO uchun odatda kamida 12 yillik ta’lim va UKVI IELTS 4.0–5.5 yoki qabul qilinadigan ekvivalentni ko‘rsatadi. Davomiylik 6–18 oy oralig‘ida bo‘lishi mumkin. Aniq talab va muddatni dasturdan tekshiring.",
      "11 yillik attestat bilan Foundation’ning talablarini tekshiring. IYO’ga moslik bo‘yicha tanlangan dasturdan yozma javob oling. Kollej, litsey yoki Foundation hujjati qabul qilinadimi, degan savolni aynan siz topshiradigan dasturga bering.",
      "Hujjatlar ro‘yxati dasturga bog‘liq. Kaplan UK pasport, akademik hujjatlar va kerak bo‘lsa tasdiqlangan tarjima, shuningdek, qabul qilinadigan til natijasini ko‘rsatadi. Til testiga yozilishdan oldin test turini yozma tasdiqlating.",
    ],
    misol: {
      matn: "Dastur: IYO Computing, [universitet] International College. Talab (rasmiy sahifa): 12 yillik ta'lim, UKVI IELTS [ball]. Mening holatim: 11 yil + IELTS Academic 5.5 (UKVI emas) → savollar Kaplan'ga: 11 yillik attestat qabul qilinadimi? UKVI IELTS qayta topshirish kerakmi?",
      izoh: "Mos kelmaydigan joylar ochiq savol sifatida yozilgan, taxmin qilinmagan.",
    },
    mashq: "Tanlagan Kaplan dasturingiz uchun rasmiy talablarni yozing va o'z hujjatlaringiz bilan solishtiring. Mos kelmagan har band uchun Kaplan'ga savol tayyorlang.",
    mashqQadamlari: [
      "Bitta dastur uchun attestat, til testi turi va natija talabini yozing.",
      "Namunadagi 11 yillik attestat va UKVI bo‘lmagan testni talablar yoniga qo‘ying.",
      "IYO yoki Foundation mosligi uchun Kaplan’ga beriladigan ikki savolni qoralang.",
    ],
    mezonlar: [
      { id: 'talab', matn: "Dasturning ta'lim va til talablari manba bilan yozilgan." },
      { id: 'solishtir', matn: "O'z hujjatlaringiz har talab bilan solishtirilgan." },
      { id: 'savol', matn: "11 yillik attestat va UKVI test bo'yicha savollar yozma so'ralgan." },
    ],
    keyingi: "Keyingi darsda pathway'dan universitetga o'tish (progression) shartlari.",
    havolalar: [{ nom: 'Kaplan: International Year One', url: 'https://www.kaplanpathways.com/study-options/degree-preparation/bachelors/international-year-one/' }, { nom: "Kaplan: Entry requirements for UK courses", url: "https://www.kaplanpathways.com/how-to-apply/entry-requirements/uk/" }],
    tekshirildi: '2026-12-11',
  },
  'topshirish/2-3': {
    slug: 'kaplan-progression',
    tushuntirish: [
      "Progression pathway dasturidan muayyan bakalavr dasturiga o‘tishdir. Kaplan IYO’da kerakli daraja va davomat shartlari bajarilganda tanlangan darajaga joy kafolatlanishini ko‘rsatadi. Taklifda qaysi dastur, qaysi kurs va qanday shartga amal qilish ko‘rsatilishini tekshiring.",
      "Har universitet va fan uchun progression talabi alohida (masalan, ma'lum o'rtacha baho). Raqobatli fanlarda talab yuqoriroq bo'lishi mumkin. Bu raqamni ariza berishdan oldin yozma ko'rinishda oling.",
      "Agar birinchi tanlovingiz talabiga yetmasangiz, Kaplan University Placement Service orqali boshqa variantlar bo'yicha maslahat beradi. Bu zaxira — lekin boshqa universitet yoki fan bo'lishi mumkin, buni oldindan hisobga oling.",
    ],
    misol: {
      matn: "Dastur: IYO Business. Progression (rasmiy jadval): [universitet], Business Management, 2-kurs, talab [o'rtacha baho] va davomat. Zaxira: shu fan boshqa hamkor universitetda, talab pastroq (manba). Xavf: talabga yetmasam, boshqa shahar.",
      izoh: "Progression raqami taxmin emas, rasmiy jadvaldan.",
    },
    mashq: "Tanlagan dasturingiz uchun progression talablari, kafolat shartlari va zaxira variantlarni yozing.",
    mashqQadamlari: [
      "Taklifdagi daraja, o‘tish kursi va progression bahosini belgilang.",
      "Davomat va har bir fan uchun qo‘shimcha talab bor-yo‘qligini yozing.",
      "Shart bajarilmasa, rasmiy manbadan zaxira variantning makon va narxini tekshiring.",
    ],
    mezonlar: [
      { id: 'talab', matn: "Progression baho va davomat talabi yozilgan." },
      { id: 'shart', matn: "Kafolat shartlari tushunilgan va yozilgan." },
      { id: 'zaxira', matn: "Talabga yetmaslik holati uchun zaxira reja bor." },
    ],
    keyingi: "Oxirgi darsda narx, xavflar va Kaplan taklifini baholash.",
    havolalar: [
      { nom: 'Kaplan: International Year One', url: 'https://www.kaplanpathways.com/study-options/degree-preparation/bachelors/international-year-one/' },
      { nom: 'Kaplan: UK university guidance', url: 'https://www.kaplanpathways.com/us/counselors/' },
    ],
    tekshirildi: '2026-12-11',
  },
  'topshirish/2-4': {
    slug: 'kaplan-narx-va-xavflar',
    tushuntirish: [
      "Dastur narxini Kaplan’ning tegishli college va qabul mavsumi uchun Fees and dates sahifasidan oling. Qolgan universitet yillari narxini ham rasmiy manbadan tekshiring. Yashash, viza va sug‘urta qancha ekanini alohida yozing.",
      "Har variant uchun pathway davri, o‘tish bosqichi va darajani bitirishgacha qolgan vaqtni hisoblang. Stipendiya bo‘lsa, uning qaysi o‘quv yiliga va qaysi xarajatga tatbiq etilishini tekshiring.",
      "Xavflar: progression talabiga yetmaslik, to'lovni qaytarish shartlari, vizaning dastur bilan bog'liqligi. Taklifni (offer) qabul qilishdan oldin uchta hujjatni o'qing: progression jadvali, to'lov va qaytarish qoidasi, CAS yoki I-20 qachon beriladi.",
    ],
    misol: {
      matn: "Variant A (IYO, Buyuk Britaniya): pathway yili [rasmiy narx] + 2 yil universitet [rasmiy narx] + yashash → jami [hisob]. Variant B (Foundation + 3 yil): jami [hisob], 1 yil uzoq. Variant C (to'g'ridan-to'g'ri, IELTS'ni oshirib, keyingi yil): jami [hisob], 1 yil kutish. → Qaror oila byudjeti va vaqtga qarab.",
      izoh: "Narxlar ataylab yozilmagan: faqat rasmiy \"Fees and dates\" sahifasidan.",
    },
    mashq: "Kaplan pathway, to'g'ridan-to'g'ri qabul va bir yil kutib IELTS'ni oshirish variantlarining umumiy narxi va vaqtini jadvalda solishtiring. Offer'dagi progression, qaytarish va CAS/I-20 shartlarini yozing.",
    mashqQadamlari: [
      "Bir qabul mavsumidagi narx manbalarini toping va har variantning yillarini yozing.",
      "Kontrakt, yashash va boshqa xarajatlarni bir valyutada hisoblang.",
      "Taklifdan qaytarish, progression va viza hujjati bandlarini toping.",
    ],
    mezonlar: [
      { id: 'narx', matn: "Har variantning umumiy narxi rasmiy manbadan hisoblangan." },
      { id: 'vaqt', matn: "Har variant necha yil olishi yozilgan." },
      { id: 'xavf', matn: "Progression, qaytarish va viza shartlari o'qilgan." },
    ],
    keyingi: "Kaplan moduli tugadi. Buyuk Britaniya uchun UCAS moduliga yoki Moliyaviy yordam moduliga o'ting.",
    havolalar: [
      { nom: 'Kaplan: Fees and dates (KIC London namunasi)', url: 'https://www.kaplanpathways.com/where-to-study/kaplan-international-college-london/fees-and-dates/' },
      { nom: 'Kaplan: UK progression scholarships', url: 'https://www.kaplanpathways.com/how-to-apply/fees-and-costs/scholarships-for-international-students/uk-progression-scolarships/' },
    ],
    tekshirildi: '2026-12-11',
  },

  // ---------- 1-kurs, 3-modul: UCAS (Buyuk Britaniya) ----------
  'topshirish/3-1': {
    slug: 'ucas-hub-va-tanlovlar',
    tushuntirish: [
      "UCAS bakalavr arizasiga beshtagacha tanlov kiritish mumkin. 2027-yil qabuli uchun umumiy to‘lov £34.50. Tibbiyot, stomatologiya va veterinariya yo‘nalishlarida UCAS to‘rttagacha tanlovga ruxsat beradi. Odatda Oxford yoki Cambridge’dan bittasiga topshiriladi.",
      "2027 qabuli uchun 2026-yil 15-oktabr va 2027-yil 13-yanvar equal consideration muddatlari Buyuk Britaniya vaqti bilan 18:00 da. Ko‘p kurslarga yanvar sanasi tegishli. 30-iyundan keyingi arizalar Clearing’ga o‘tadi, Clearing 2027-yil 2-iyulda ochiladi. Har kursning sanasini UCAS Course Search’da tekshiring.",
      "UCAS Hub’da ariza bo‘limlarini to‘ldiring. Education’da tugallangan va natijasi hali chiqmagan malakalarni ko‘rsating. Attestat nomi hamda bahoni asl hujjat yoki uning tarjimasiga muvofiq yozing.",
    ],
    misol: {
      matn: "5 tanlov: 3 ta Computer Science (turli universitetlar, talabi har xil), 1 ta Data Science, 1 ta foundation year bilan Computer Science (zaxira). Oxford/Cambridge yo'q → muddat 2027-yil 13-yanvar. Ta'lim: \"Certificate of Complete Secondary Education (Uzbekistan)\", baholar attestatdagidek.",
      izoh: "Universitetlar ataylab nomlanmagan. Attestat nomi inglizchada qanday yozilishini tarjimangizdan oling.",
    },
    mashq: "UCAS Course Search’da sizga mos tanlovlarni, ularning umumiy soni va har birining muddatini tekshiring. Hisobingiz bo‘lsa, Hub’dagi Education ko‘rsatmasini ham ko‘ring.",
    mashqQadamlari: [
      "Course Search’da bir nechta mos kursni toping va har birining deadline’ini qayd qiling.",
      "Qaysi kursga 15-oktabr, qaysisiga 13-yanvar muddati tegishli ekanini manba bilan tekshiring.",
      "Talablar, attestat va bahoni jadvalga yozing. Maxsus fan va Oxford yoki Cambridge cheklovini tekshiring.",
    ],
    mezonlar: [
      { id: 'tanlov', matn: "Mos tanlovlar va har birining talablari yozilgan." },
      { id: 'muddat', matn: "Sizga tegishli UCAS muddati aniqlangan va taqvimga kiritilgan." },
      { id: 'talim', matn: "Ta'lim bo'limi uchun attestat nomi va baholar tayyor." },
    ],
    keyingi: "Keyingi darsda UCAS personal statement: 3 savolli yangi format.",
    havolalar: [
      { nom: "UCAS: 2027 application fee", url: "https://www.ucas.com/faqs/what-is-the-application-fee-for-the-2027-cycle" },
      { nom: 'UCAS: Dates and deadlines', url: 'https://www.ucas.com/applying/applying-to-university/dates-and-deadlines-for-uni-applications' },
      { nom: 'UCAS: Filling in your undergraduate application', url: 'https://www.ucas.com/applying/applying-to-university/filling-in-your-ucas-undergraduate-application' },
    ],
    tekshirildi: '2026-12-11',
  },
  'topshirish/3-2': {
    slug: 'ucas-personal-statement',
    tushuntirish: [
      "UCAS personal statement endi 3 savolga javob ko'rinishida: (1) nega shu kurs yoki fanni o'qimoqchisiz; (2) bilim va o'qishingiz sizni bu kursga qanday tayyorlagan; (3) ta'limdan tashqari yana nima qilgansiz va bu tajriba nega foydali.",
      "Umumiy chegara bo‘shliqlar bilan 4 000 belgi, har javob kamida 350 belgi. Bitta bayonot barcha tanlovlaringizga yuboriladi. Har biriga tegishli bo‘ladigan tajriba va fan dalillarini tanlang.",
      "Fan yoki kursga tayyorgarligingizni tajriba orqali oching. Har savolda nima qilganingiz va undan nimani o‘rganganingizni tushuntiring. Ishlangan to‘liq javoblar «Yozish va hujjatlar» kursida bor.",
    ],
    misol: {
      matn: "1-savol (Why this subject): \"I became interested in economics when I tried to explain why bread prices in our local market rose faster than wages...\" 2-savol: maktabdagi matematika va iqtisodiyot to'garagi, o'qilgan kitob. 3-savol: oilaviy do'konda hisob yuritish tajribasi va undan olingan xulosa.",
      izoh: "Har javob kursga bog'langan. Matn namuna, o'zingiznikini yozasiz.",
      til: 'en',
    },
    mashq: "Uch savol uchun dalillar ro'yxatini tuzing (har savolga 2–3 dalil). So'ng birinchi qoralamani yozing va belgilar sonini tekshiring.",
    mashqQadamlari: [
      "Uch savol uchun qiziqish, ta’lim va tashqi tajribadan turli dalillar tanlang.",
      "Har dalilni tanlovlaringizdagi umumiy fanga bog‘lang.",
      "Har javob va umumiy hajmni hisoblang, yozish kursidagi to‘liq misol bilan solishtiring.",
    ],
    mezonlar: [
      { id: 'dalil', matn: "Har savol uchun 2–3 aniq dalil bor." },
      { id: 'chegara', matn: "Qoralama 4 000 belgidan oshmaydi, har javob kamida 350 belgi." },
      { id: 'umumiy', matn: "Bayonot barcha tanlovlarimga mos." },
    ],
    keyingi: "Keyingi darsda reference va predicted grades.",
    havolalar: [
      { nom: "To‘liq UCAS namunasi", url: "/uz/top-admission/kurslar/yozish/ucas-personal-statement-yozish/", ichki: true },
      { nom: 'UCAS: How to write your personal statement', url: 'https://www.ucas.com/applying/applying-to-university/writing-your-personal-statement/how-to-write-your-personal-statement' },
      { nom: 'UCAS: Personal statement builder', url: 'https://www.ucas.com/applying/applying-to-university/writing-personal-statement/personal-statement-builder' },
    ],
    tekshirildi: '2026-12-11',
  },
  'topshirish/3-3': {
    slug: 'ucas-reference',
    tushuntirish: [
      "Har UCAS arizasi reference (tavsiya) talab qiladi. Uni oila a'zosi, do'st yoki sherik yozolmaydi. Odatda maktab yoki kollej yozadi; maktab orqali emas, mustaqil topshirsangiz, maktab, kollej yoki UCAS'da ro'yxatdan o'tgan markazdan so'rashingiz mumkin.",
      "Predicted grades natijasi hali chiqmagan malakalar uchun qo‘shilishi mumkin. Maktab yoki mustaqil referee UCAS shaklidagi tegishli bo‘limni tekshiradi. Baho bashorat qilinmasa, UCAS’dagi izoh yo‘lidan foydalaniladi. O‘zbekiston attestati bo‘yicha kurs talabini universitetdan aniqlang.",
      "UCAS reference'ni ta'lim bo'limini tugatishingiz bilan so'rashni maslahat beradi, chunki yozuvchiga vaqt kerak. Muddatdan kamida bir necha hafta oldin so'rang.",
    ],
    misol: {
      matn: "Referee: sinf rahbari (ingliz tili o'qituvchisi), maktab nomidan. Unga berilgan: fanlar va baholar ro'yxati, tanlangan kurslar, personal statement qoralamasi, muddat. Predicted grades: maktab muhri bilan alohida xat ham tayyorlanadi (universitet so'rasa).",
      izoh: "Referee'ga ish osonlashtiradigan materiallar oldindan berilgan.",
    },
    mashq: "Referee'ni tanlang, u bilan gaplashing va unga materiallar to'plamini (baholar, kurslar, statement qoralamasi, muddat) tayyorlang.",
    mashqQadamlari: [
      "Maktab yoki mustaqil yo‘l uchun referee vazifasini aniqlang.",
      "Fanlar, kurslar va topshirish muddatini bitta varaqda tayyorlang.",
      "Natijasi chiqmagan malaka uchun predicted grade yoki izoh talabini tekshiring.",
    ],
    mezonlar: [
      { id: 'kim', matn: "Referee tanlangan va rozi bo'lgan (oila a'zosi emas)." },
      { id: 'material', matn: "Referee uchun materiallar to'plami tayyor." },
      { id: 'predicted', matn: "Predicted grades bo'yicha universitet talabi tekshirilgan." },
    ],
    keyingi: "Keyingi darsda offer turlari: conditional va unconditional.",
    havolalar: [{ nom: 'UCAS: Filling in your undergraduate application', url: 'https://www.ucas.com/applying/applying-to-university/filling-in-your-ucas-undergraduate-application' }, { nom: "UCAS: Predicted grades", url: "https://www.ucas.com/advisers/help-and-training/guides-resources-and-training/application-overview/predicted-grades-what-you-need-to-know-for-entry-this-year" }],
    tekshirildi: '2026-12-11',
  },
  'topshirish/3-4': {
    slug: 'ucas-offer-turlari',
    tushuntirish: [
      "UCAS Hub’da conditional, unconditional, unsuccessful va withdrawn holatlari ko‘rinishi mumkin. Conditional offer’dagi o‘rin shartlarga bog‘liq. Unconditional offer o‘rin taklif qiladi, ammo javob berish yoki boshqa rasmiy talablar saqlanishi mumkin.",
      "Conditional offer'dagi har shartni yozib oling: qaysi baho, qaysi test, qaysi sanagacha. Xalqaro talaba uchun ko'pincha ingliz tili sharti bo'ladi.",
      "Natijalarni isbotlash: UCAS ba'zi natijalarni (masalan, IB) o'zi yuboradi, lekin ko'p xalqaro hujjatlarni universitetga o'zingiz yuborasiz. Har universitet qoidasi boshqacha.",
    ],
    misol: {
      matn: "X universiteti: conditional — attestat o'rtacha bahosi [rasmiy talab] va IELTS [talab], [sana]gacha. Y universiteti: unconditional (foundation year bilan). Z universiteti: rad etish.",
      izoh: "Shartlar offer matnidan so'zma-so'z ko'chiriladi.",
    },
    mashq: "Olgan (yoki kutayotgan) har offer uchun turi, shartlari va natijani qanday yuborishingizni jadvalga yozing.",
    mashqQadamlari: [
      "Har offer’ning holati, sharti va muddatini alohida yozing.",
      "Universitetga attestat yoki til natijasi qanday yetib borishini rasmiy yo‘riqnomadan toping.",
      "Yuborish va portal tasdig‘i uchun jadvalda alohida holat qoldiring.",
    ],
    mezonlar: [
      { id: 'tur', matn: "Har offer turi yozilgan." },
      { id: 'shart', matn: "Har shart va uning muddati yozilgan." },
      { id: 'isbot', matn: "Natijani universitetga yuborish yo'li aniqlangan." },
    ],
    keyingi: "Oxirgi darsda firm va insurance tanlovini qilasiz.",
    havolalar: [{ nom: 'UCAS: Filling in your undergraduate application', url: 'https://www.ucas.com/applying/applying-to-university/filling-in-your-ucas-undergraduate-application' }, { nom: "UCAS: Types of offers", url: "https://www.ucas.com/applying/after-you-apply/types-of-offers" }, { nom: "UCAS: Sending exam results", url: "https://www.ucas.com/applying/after-you-apply/clearing-and-results-day/results-day/sending-exam-results" }],
    tekshirildi: '2026-12-11',
  },
  'topshirish/3-5': {
    slug: 'firm-va-insurance',
    tushuntirish: [
      "Barcha qarorlar kelgach, takliflardan bittasini firm sifatida qabul qilishingiz mumkin. Firm shartli bo‘lsa, xohlasangiz bitta insurance tanlang. Firm sharti bajarilsa, insurance’ga o‘ta olmaysiz. Ikkala taklifni ham qabul qilmaslikni tanlash mumkin.",
      "Insurance sifatida sharti bajarilishi osonroq va o‘qishga tayyor bo‘lgan kursni ko‘ring. Shartsiz firm tanlaganda insurance bo‘lmaydi. Takliflar doirasidagi moliya, viza va yashash shartlarini ham tekshiring.",
      "Shaxsiy javob muddati UCAS Hub’da. 2027 qabuli uchun 22-iyuldan keyin javoblar almashtirilmaydi. Ungacha ham o‘zgartirish uchun UCAS’ga murojaat qilish va ayrim hollarda universitetlar roziligini olish kerak.",
    ],
    misol: {
      matn: "Firm: X universiteti (conditional, IELTS [talab]). Insurance: Y universiteti (pastroq shart, foundation year bilan). Z universiteti: rad etildi. Sabab: X dasturi mos, Y xavfsiz zaxira, ikkalasida xarajat oila imkoniyatiga sig'adi.",
      izoh: "Tanlov sababi bilan, zaxira pastroq shartli.",
    },
    mashq: "Takliflaringiz asosida firm, mos bo‘lsa insurance tanlang. Agar hali taklif olmagan bo‘lsangiz, namunadagi holat uchun tanlovni yozing va javob muddatini qayerdan topishingizni belgilang.",
    mashqQadamlari: [
      "Firm uchun moliyaviy jihatdan amalga oshadigan taklifni tanlang.",
      "Firm shartli bo‘lsa, insurance sizga kerakmi va uning shartlari qandayligini yozing.",
      "Shaxsiy javob sanasini Hub’dan yoki namuna shartidan aniqlang.",
    ],
    mezonlar: [
      { id: 'tanlov', matn: "Firm qarori va insurance kerak yoki kerak emasligi yozilgan." },
      { id: 'zaxira', matn: "Insurance tanlansa, uning shartlari va xarajati tekshirilgan." },
      { id: 'muddat', matn: "Javob muddati taqvimga kiritilgan." },
    ],
    keyingi: "UCAS moduli tugadi. Keyingi: Qabul xatidan keyin moduli (CAS va viza).",
    havolalar: [{ nom: 'UCAS: Dates and deadlines', url: 'https://www.ucas.com/applying/applying-to-university/dates-and-deadlines-for-uni-applications' }, { nom: "UCAS: Replying to offers", url: "https://www.ucas.com/applying/after-you-apply/types-of-offers/replying-to-your-offers" }],
    tekshirildi: '2026-12-11',
  },

  // ---------- 1-kurs, 4-modul: Portallar va davlat grantlari ----------
  // Türkiye Bursları va Stipendium Hungaricum faktlari: src/data/manbalar.ts TB01–TB05, SH01 (rasmiy, 2026-11-05/09).
  'topshirish/4-1': {
    slug: 'universitet-portali',
    tushuntirish: [
      "Ko'p Yevropa, Osiyo va boshqa davlat universitetlari umumiy tizim (Common App, UCAS) ishlatmaydi: ariza universitetning o'z onlayn portali orqali beriladi. Har portalda alohida hisob, alohida hujjat yuklash va ko'pincha alohida ariza to'lovi bo'ladi.",
      "Portal arizasida odatda: shaxsiy ma'lumot, ta'lim va attestat (tarjimasi bilan), til sertifikati, motivatsion xat yoki esse, ba'zan tavsiyanoma va CV so'raladi. Hujjat formati (PDF, hajm) va nomlash talabini oldindan o'qing.",
      "Jadvalda rasmiy portal havolasi, muddat va ariza holatini kuzating. Parolni jadvaldan tashqarida, parol boshqaruvchisida saqlang. Ariza yuborilganda tasdiq xati yoki ariza raqamini saqlang.",
    ],
    misol: {
      matn: "X universiteti (portal): hisob ochildi, kerak: attestat + notarial tarjima, IELTS, motivatsion xat (sahifada hajm talabi bor), to'lov bor (rasmiy summa). Holat: 3/4 hujjat yuklandi. Muddat: [rasmiy sana].",
      izoh: "Holat ustuni qaysi hujjat yetishmasligini ko'rsatadi.",
    },
    mashq: "Ro'yxatingizdagi portal orqali qabul qiladigan universitetlar uchun jadval tuzing: portal havolasi, kerakli hujjatlar, format, to'lov, muddat, holat.",
    mashqQadamlari: [
      "Qabul sahifasidan portalga o‘ting va ariza bosqichlarini yozing.",
      "Fayl turi, hajmi, to‘lov va muddatni jadvalga qo‘ying.",
      "Bitta hujjat yetishmayotgan namuna holatini yozing va keyingi ishni belgilang.",
    ],
    mezonlar: [
      { id: 'jadval', matn: "Har portal uchun havola, hujjatlar va muddat yozilgan." },
      { id: 'format', matn: "Hujjat formati va hajm talablari tekshirilgan." },
      { id: 'holat', matn: "Ariza holatini kuzatish ustuni bor." },
    ],
    keyingi: "Keyingi darsda ikki katta davlat granti: Türkiye Bursları va Stipendium Hungaricum.",
    havolalar: [{ nom: 'Platformalar xaritasi', url: '/uz/top-admission/platformalar/', ichki: true }],
    topshirishInteraktiv: 'portal-tracker',
    tekshirildi: '2026-12-11',
  },
  'topshirish/4-2': {
    slug: 'turkiye-burslari-va-stipendium-hungaricum',
    tushuntirish: [
      "Türkiye Bursları umumiy ariza taqvimida 10-yanvar–20-fevral oynasi ko‘rsatilgan. Joriy mavsum e’lonini tekshiring. Bakalavr uchun minimal o‘zlashtirish 70%, tibbiyot, stomatologiya va farmatsiyada 90%. Bakalavr yosh talabi 21 dan kichik.",
      "Türkiye Bursları o‘qish to‘lovi, yotoqxona, tibbiy sug‘urta, aviachipta ko‘magi va oylik stipendiya kabi bandlarni ko‘rsatadi. C1 turk tili sertifikati bo‘lmagan stipendiatlar bir yillik til kursiga qatnashadi. Joriy e’londan har bandni tekshiring.",
      "Stipendium Hungaricum’da O‘zbekiston yuboruvchi hamkor sifatida ro‘yxatda. 2027/28 uchun rasmiy hujjatlar ro‘yxatida asosiy yuklash muddati 2027-yil 15-yanvar soat 14:00 CET deb berilgan. Yuboruvchi hamkorning nomzodlik va alohida muddat talablarini ham tekshiring.",
    ],
    misol: {
      matn: "Türkiye Bursları uchun 18 yosh va 92% o‘zlashtirish yosh va baho mezonlariga mos keladigan tasavvuriy holat. Keyin tanlangan dastur, bitirish holati va hujjatlar tekshiriladi. Stipendium Hungaricum uchun 14:00 CET Toshkentda 18:00 bo‘ladi. Hamkorning alohida sanasi jadvalga boshqa qator sifatida yoziladi.",
      izoh: "Shaxsiy raqamlar namuna. Har mavsum rasmiy e’lon va hujjatlar ro‘yxatini tekshiring.",
    },
    mashq: "Ikkala grant uchun rasmiy sahifadan joriy yil talablari, muddatlar va hujjatlar ro'yxatini yozing. O'zingiz mos kelishingizni har talab bo'yicha tekshiring.",
    mashqQadamlari: [
      "Ikkala grantning e’loni va hujjatlar ro‘yxatini oching.",
      "Yosh, baho, daraja va hamkor nomzodligi bo‘yicha moslikni tekshiring.",
      "Grant muddati va bo‘lsa alohida hamkor muddatini Toshkent vaqti bilan yozing.",
    ],
    mezonlar: [
      { id: 'talab', matn: "Ikkala grant talablari manba va sana bilan yozilgan." },
      { id: 'moslik', matn: "Har talab bo'yicha mos-mos emasligingiz belgilangan." },
      { id: 'muddat', matn: "Muddatlar taqvimga kiritilgan." },
    ],
    keyingi: "Keyingi darsda grant arizasini bosqichma-bosqich tayyorlaysiz.",
    havolalar: [
      { nom: "Stipendium Hungaricum: 2027/28 application documents", url: "https://stipendiumhungaricum.hu/wp-content/uploads/2026/12/document-for-applicants-ba-ma-otm_27.pdf" }, { nom: "Türkiye Scholarships: Full-time programmes", url: "https://cdnweb.turkiyeburslari.gov.tr/fulltimeprograms" },
      { nom: 'Türkiye Bursları sahifasi', url: '/uz/top-admission/turkiye-burslari/', ichki: true },
      { nom: 'Türkiye Scholarships: Application calendar', url: 'https://www.turkiyeburslari.gov.tr/calendar' },
      { nom: 'Türkiye Scholarships: Criteria', url: 'https://www.turkiyeburslari.gov.tr/scholarshipsprograms' },
      { nom: 'Stipendium Hungaricum: Partners', url: 'https://stipendiumhungaricum.hu/partners/' },
    ],
    tekshirildi: '2026-12-11',
  },
  'topshirish/4-3': {
    slug: 'grant-arizasi-bosqichlari',
    tushuntirish: [
      "Davlat granti arizasi odatda bir necha bosqichdan iborat: onlayn ariza va hujjatlar, hujjat tanlovi, intervyu yoki imtihon, natija va joylashtirish (qaysi universitetga). Har bosqichning muddati bor va oldingisidan o'tmasangiz keyingisi bo'lmaydi.",
      "Grant arizasida motivatsion xat yoki esse muhim: nega aynan shu davlat, shu dastur va grantdan keyin nima qilasiz. Uni 2-kursdagi \"Scholarship va grant esselari\" darsida yozasiz.",
      "Intervyuga tayyorlanishda o'z arizangizni qayta o'qing: har javob arizadagi ma'lumot bilan mos bo'lsin. Natija kelgach, joylashtirilgan universitet va dasturni qabul qilish muddatini o'tkazib yubormang.",
    ],
    misol: {
      matn: "Türkiye Bursları umumiy taqvimida ariza yanvar–fevral, baholash mart–aprel, taklif bo‘lsa intervyu aprel–iyun, natija avgust boshida. Qoralamada har bosqich uchun keyingi ishni yozing. Masalan, intervyu taklifi kelsa, ariza matni va rasmiy taklifdagi hujjatlar ro‘yxatini qayta o‘qing.",
      izoh: "Bu umumiy taqvim. Joriy e’lon va shaxsiy taklif sanasi ustuvor.",
    },
    mashq: "Tanlagan grantingiz uchun bosqichlar taqvimini tuzing: har bosqich, muddat va unga nima tayyorlash kerak.",
    mashqQadamlari: [
      "E’londan ariza, baholash, intervyu va natija bosqichlarini ajrating.",
      "Sanasi chiqmagan shaxsiy intervyuni alohida «taklif kutilmoqda» deb belgilang.",
      "Motivatsiya xati uchun dalil va intervyu taklifi kelsa tayyorlanadigan hujjatlarni yozing.",
    ],
    mezonlar: [
      { id: 'bosqich', matn: "Grant bosqichlari va muddatlari yozilgan." },
      { id: 'esse', matn: "Motivatsion xat yozish rejasi bor." },
      { id: 'intervyu', matn: "Intervyuga tayyorlanish vaqti taqvimda." },
    ],
    keyingi: "Portallar moduli tugadi. Keyingi: Moliyaviy yordam moduli.",
    havolalar: [
      { nom: "Türkiye Scholarships: Application calendar", url: "https://cdnweb.turkiyeburslari.gov.tr/calendar" }, { nom: "Grant essesi darsi", url: "/uz/top-admission/kurslar/yozish/scholarship-esselari/", ichki: true },
      { nom: 'Türkiye Scholarships: 5 steps to application', url: 'https://www.turkiyeburslari.gov.tr/applysteps' },
      { nom: 'Grantlar katalogi', url: '/uz/top-admission/grantlar/', ichki: true },
    ],
    tekshirildi: '2026-12-11',
  },

  // ---------- 2-kurs "Yozish va hujjatlar", 1-modul: Hikoyani topish ----------
  'yozish/1-1': {
    slug: 'dalillar-inventari',
    tushuntirish: [
      "Yozishni boshlashdan avval esingizda qolgan kichik detallarni yig‘ing. Ishlatilgan buyum, tanish joy yoki kimningdir savoli sizni aniq vaziyatga qaytarishi mumkin. Detalni yozib, uning yoniga o‘sha paytda nimani ko‘rganingiz, nima qilganingiz va nima uchun shunday yo‘l tutganingizni qo‘shing.",
      "Dalildan qadriyatga o‘ting. «Men e’tiborliman» degan gapni tekshirish uchun «Qachon shoshilish o‘rniga to‘xtab, boshqa odamning nima deyayotganini tekshirdim?» deb so‘rang. Qaroringizni ko‘rsata oladigan sahna topilsa, sifatni keyin ham nomlash mumkin.",
      "Bir sahna bir nechta jihatingizni ko‘rsatishi mumkin. Kutubxonadagi muammo izlanish haqida essega, boshqa tillarda qidiradigan o‘quvchilar haqidagi kuzatuv esa jamoa savoliga dalil bera oladi. Ro‘yxatda sahna bilan birga u qaysi tomoningizni ochishini yozing.",
    ],
    misol: {
      matn: "Buyum — maktab kutubxonasidagi katalog daftari. Bir o‘quvchi daftarni varaqlab, kitobni muqovadagi nomidan boshqa nom bilan so‘radi.\nTanlov — Dilnoza kitobni o‘zi topib berish bilan kifoyalanmadi. Boshqa o‘quvchilar qanday so‘z ishlatishini yozib oldi va ro‘yxatga shu nomlarni ham kiritdi.\nMa’no — aniqlik Dilnoza uchun avval yozuvlarni tartibga solish edi. Tajribadan keyin ro‘yxatni odamlar kitob topa olishiga qarab baholay boshladi.",
      izoh: "So‘nggi qator dalilning ma’nosini ochadi. «Kitoblarni ro‘yxatladim» faoliyatni aytadi, «ro‘yxatni qanday baholay boshladim» esa fikrlashdagi o‘zgarishni ko‘rsatadi.",
    },
    mashq: "Keyingi darsda ishlatish uchun olti qatorli dalillar inventarini tuzing.",
    mashqQadamlari: [
      "O‘qishdan, kundalik mas’uliyatdan va o‘z qiziqishlaringizdan ikkitadan kichik tafsilot tanlang.",
      "Har bir tafsilotga joy, harakat va qarorni qo‘shing. Esingizdagi suhbatni aniq tiklay olmasangiz, gapning ma’nosini yozing.",
      "Har qator yoniga «Bu tanlovda men uchun nima muhim edi?» savolining javobini yozing.",
      "Sizni turli tomondan ko‘rsatadigan uch qatorni belgilang va keyingi dars uchun saqlang.",
    ],
    mezonlar: [
      { id: 'ustun', matn: "Olti tafsilot uch xil soha bo‘yicha yozildi." },
      { id: 'soni', matn: "Har qatorga harakat va qaror qo‘shildi." },
      { id: 'aniq', matn: "Shaxsiy qadriyatni ochadigan uchta dalil tanlandi." },
    ],
    interaktiv: 'essence-objects',
    keyingi: "Tanlagan uch qatoringizni keyingi darsda mavzu nomzodlari sifatida solishtiring.",
    havolalar: [SAWYER_ESSE],
    tekshirildi: '2026-12-11',
  },
  'yozish/1-2': {
    slug: 'mavzu-tanlash',
    tushuntirish: [
      "Mavzu tanlash uchun voqeaning nomi yetarli emas. «Kutubxonada yordam berdim» nimaga olib borishini aytmaydi. «Ro‘yxat tartibli edi. Sinovda o‘quvchilar kitob topolmadi» esa tekshirishga arziydigan muammoni ko‘rsatadi.",
      "Har nomzodni uch savol bilan sinang. O‘quvchi tasavvur qila oladigan sahna bormi? O‘sha sahnada men tanlov qilganmanmi? Bu qarorim arizaning boshqa qismida ko‘rinmaydigan nimani ochadi? Agar uchinchi savolga javob topish qiyin bo‘lsa, qarordan oldingi taxminingiz va keyingi xatti-harakatingizni solishtiring.",
      "Bir yo‘nalishga qiziqishingiz aniq bo‘lsa, tajriba shu qiziqishni qanday rivojlantirganini yozishingiz mumkin. Hali yo‘nalish tanlamagan bo‘lsangiz, turli vaziyatlarda takrorlanadigan qiziqish yoki odatni ko‘ring. O‘zingiz qulay his qiladigan mavzuda chuqur tahlil qilish mumkin.",
    ],
    misol: {
      matn: "Loyiha natijasi — Dilnoza nechta kitobni ro‘yxatlaganini yoza oladi. Bu raqam faoliyat ko‘lamini ko‘rsatadi.\nXato taxmin — tartibli ro‘yxat hammaga tushunarli bo‘lishini kutgan. Ro‘yxatni o‘quvchilar bilan sinash unga nima yetishmayotganini ko‘rsatgan.\nJamoa tajribasi — o‘quvchilar bir kitobni turli nomlar bilan so‘rashgan. Bu sahna tilda va odatlarda farqlarni qanday hisobga olishini ochadi.",
      izoh: "Dilnoza asosiy esse uchun xato taxminni tanladi, chunki unda qaror va o‘zgarish bor. Jamoa tajribasi uchun esa fan ko‘rgazmasidan boshqa sahnani olib, qo‘shimcha javobga yangi material qoldirishi mumkin.",
    },
    mashq: "Uch mavzuni solishtirib, bittasi uchun ikki gaplik esse g‘oyasini yozing.",
    mashqQadamlari: [
      "Har mavzuga bitta sahna va undagi qaroringizni yozing.",
      "Shu qarordan oldin nimaga ishonganingizni va undan keyin nimani boshqacha qilganingizni tekshiring.",
      "Tanlangan mavzu uchun birinchi gapga voqeani, ikkinchisiga o‘quvchi siz haqingizda bilib oladigan fikrni yozing.",
      "Ikkinchi kuchli nomzodni boshqa savolga mos kelishi uchun saqlang.",
    ],
    mezonlar: [
      { id: 'nomzod', matn: "Uch nomzod mavzu solishtirildi." },
      { id: 'sinov', matn: "Tanlangan g‘oyada mening qarorim ko‘rinadi." },
      { id: 'sahna', matn: "Ikki gaplik g‘oya arizaga qanday yangi ma’lumot qo‘shishini ko‘rsatadi." },
    ],
    interaktiv: 'core-values-type',
    keyingi: "Tanlangan g‘oya asosida bir paragraf yozing. Keyingi mashqda shu paragrafdagi umumiy gaplarni aniqlashtirasiz.",
    havolalar: [SAWYER_ESSE],
    tekshirildi: '2026-12-11',
  },
  'yozish/1-3': {
    slug: 'klishe-va-xavfli-mavzular',
    tushuntirish: [
      "Qoralamada «men sabrli bo‘ldim» yoki «jamoa muhimligini bildim» kabi umumiy gaplarni qidiring. Qachon buning aksini qilishingiz mumkin edi? Siz nima qildingiz? Shu ikki savol javobi sahna uchun material beradi.",
      "Sahnaga harakatni tushuntiradigan detallarni kiriting. Muallif nomi bilan qidirayotgan o‘quvchi katalogdagi muammoni ochadi. O‘sha kuni qanday kiyim kiyganingiz sabab-oqibatga xizmat qilsa, uni ham yozishingiz mumkin.",
      "Sahnadan keyin bir jumla to‘xtab, ma’nosini o‘ylang. Sizning fikringiz qayerda o‘zgardi? Keyingi vaziyatda boshqacha yo‘l tutdingizmi? Yozishga rozi bo‘lgan xato yoki noaniqlikning o‘zi ham yetarli, shaxsiy tafsilotlarni o‘zingiz tanlang.",
    ],
    misol: {
      matn: "First draft. I rebuilt our library catalogue and learned to listen to other people.\nRevised draft. “It’s not here,” a sixth grader said, turning my list over. I pointed to the right category. She read me the title her cousin had used, and I realized I had filed the book under a name she had never heard.\nThat afternoon I sat by the desk and wrote down how students asked for books. One boy drew the cover on a scrap of paper. My list had a place for every book. It had nowhere for that drawing.\nA month later, when I made signs for our science fair, I asked a friend to find the physics room using my first draft. She walked past my sign. I followed her to see where she would look next.",
      izoh: "Ikkinchi variantda muammo suhbatda, keyingi qaror kuzatuvda, o‘rgangan odat esa yangi vaziyatda ko‘rinadi. Rasm chizgan bola toifalar bilan ishlaydigan ro‘yxat qaysi ehtiyojni qamrab olmaganini ochadi.",
      til: 'en',
    },
    mashq: "Oldingi darsda yozgan paragrafingizdan ikkita umumiy gapni tanlang. Zarur bo‘lsa, g‘oyani ikki umumiy gapda yozib, so‘ng ularni sahna va tahlil bilan oching.",
    mashqQadamlari: [
      "Har gap uchun joy, bitta harakat va esda qolgan detalni yozing.",
      "Har detal nimani tushuntirishini tekshiring. Keraksiz tafsilotni qisqartiring.",
      "Sahnadan keyin o‘sha tajriba sizning keyingi qaroringizga qanday ta’sir qilganini yozing.",
      "Qayta o‘qib, o‘zingiz baham ko‘rishga tayyor bo‘lgan tafsilotlarni qoldiring.",
    ],
    mezonlar: [
      { id: 'klishe', matn: "Ikkita umumiy gap aniq detal bilan qayta yozildi." },
      { id: 'fokus', matn: "Tajribadan chiqqan o‘zgarish yoki keyingi qaror ko‘rinadi." },
      { id: 'qayta', matn: "Baham ko‘rishga tayyor bo‘lgan tafsilotlarni tanladim." },
    ],
    keyingi: "Shu sahnadan boshlab qisqa qoralama yozing. Nima qilganingiz va fikringiz qanday o‘zgarganiga alohida joy bering.",
    havolalar: [SAWYER_ESSE],
    tekshirildi: '2026-12-11',
  },

  // ---------- 2-kurs, 2-modul: Personal statement ----------
  'yozish/2-1': {
    slug: 'qoralamadan-tahrirgacha',
    tushuntirish: [
      "Hali to‘liq qoralamangiz yo‘q bo‘lsa, oldingi darsdagi sahnani kengaytiring. Vaziyatni, qilgan tanlovingizni va undan keyingi qaroringizni alohida paragraflarda yozing. Tahrirda avval mazmun, keyin gaplar bilan shug‘ullaning. Aks holda chiroyli yozilgan paragrafni keyinchalik olib tashlashga to‘g‘ri kelishi mumkin.",
      "Tuzilishni tekshirish uchun teskari reja tuzing. Har paragrafning birinchi gapini yoki uning vazifasini bir qatorda yozing. Bu qatorlarni birga o‘qib, voqealar sabab-oqibat bilan bog‘langanmi yoki har paragraf umumiy mavzuga yangi tomondan kelganmi, tekshiring. Bir xil ishni qiladigan ikki bo‘limni birlashtiring.",
      "Mazmunni tekshirishda to‘rt savoldan foydalaning. Qaysi qarorimdan qadriyat ko‘rinadi? Qayerda o‘zim haqimda ochiq gapirdim? Tajriba haqida qanday aniq xulosa chiqardim? Paragraflar va tafsilotlar o‘sha xulosani ochadimi? Savolga javob topilmagan joy uchun yana dalil izlang.",
      "Fikr so‘rashda o‘quvchiga bitta vazifa bering. Masalan, undan fikringiz qaysi joyda o‘zgarganini belgilashini so‘rang. Bir necha fikrni eshitganingizda oxirgi tanlovni o‘zingiz qiling. Tilni tekshirish uchun tahrirlangan matnni ovoz chiqarib o‘qing.",
    ],
    misol: {
      matn: "Avvalgi teskari reja — katalogni tuzdim → kitoblarni saraladim → katalogni tuzish yoqdi → o‘quvchilar kitob topolmadi.\nYangi reja — o‘quvchi kitob topolmadi → men nega topolmaganini kuzatdim → katalogga qidiriladigan nomlarni qo‘shdim → keyingi loyihada yozuvlarni oldindan sinadim.\nFikr so‘rash — «Qaysi paragrafdan keyin ro‘yxatga yondashuvim nima uchun o‘zgarganini tushundingiz?»",
      izoh: "Yangi rejada har paragraf boshqa ishni bajaradi. Sabab va keyingi qaror paydo bo‘lgani uchun yakun avvalgi sahnadan kelib chiqadi.",
    },
    mashq: "Birinchi qoralamadan tahrirlangan ikkinchi nusxani tayyorlang.",
    mashqQadamlari: [
      "Har paragrafning vazifasini bitta qatorga yozib, faqat shu qatorlarni o‘qing.",
      "Bitta takrorni olib tashlang yoki uzilish bor joyda sababni qo‘shing.",
      "Birinchi nusxa bilan ikkinchisini solishtirib, qaysi o‘zgarish o‘quvchiga yangi ma’lumot berganini belgilang.",
      "O‘quvchidan bitta aniq savolga javob oling yoki matnni tanaffusdan keyin shu savol bilan o‘zingiz qayta o‘qing.",
    ],
    mezonlar: [
      { id: 'qoralama', matn: "Birinchi qoralama va uning teskari rejasi tayyor." },
      { id: 'tuzilish', matn: "Tahrirda kamida bitta takror yoki mantiqiy uzilish hal qilindi." },
      { id: 'fikr', matn: "Qoralamaga aniq savol bilan fikr olindi yoki shu savol bilan qayta o‘qildi." },
    ],
    interaktiv: 'great-essay-test',
    keyingi: "Qoralamaning ikki xil tuzilishini chizing.",
    havolalar: [SAWYER_ESSE],
    tekshirildi: '2026-12-11',
  },
  'yozish/2-2': {
    slug: 'common-app-essay',
    tushuntirish: [
      "Common App savolini o‘qib, unda aynan nima so‘ralganini yozib oling. Personal essay ayrim universitetlarda majburiy, ayrimlarida ixtiyoriy. First-year shaxsiy essesi 250–650 so‘zdan iborat. Tanlagan universitetlaringiz talabini arizada tekshiring.",
      "Voqeali tuzilishda bir hodisa keyingisiga olib keladi. Reja uchun vaziyat, tanlov, oqibat va o‘zgargan xatti-harakatni yozing. O‘quvchiga voqeani tushunish uchun qancha kontekst kerakligini tekshiring. Yosh bo‘yicha to‘liq tarixni yozishga hojat yo‘q.",
      "Montajda turli vaziyatlar bitta aniq fikr atrofida yig‘iladi. Har sahna o‘sha fikrga yangi tomondan yondashsin. Masalan, ikki tilda yozilgan yorliq, kutubxona ro‘yxati va ko‘rgazma belgisi bir-biriga bog‘lanishi mumkin. Har biri boshqa savolni ochsin: odam qaysi tilni ishlatadi, qanday so‘z bilan qidiradi, qayerga qaraydi?",
      "Boshlanish va yakunni birga tekshiring. Kirishda paydo bo‘lgan bir detal yoki savol yakunda yangi ma’no olishi mumkin. Ovoz uchun gapni baland o‘qing. Agar murakkab jumlani oddiyroq ayta olsangiz, shu variantni sinab ko‘ring.",
      "Qoralamani o‘z tajribangiz va so‘zlaringiz bilan yozing. Common App boshqa odam yozgan matnni yoki AI yaratgan mazmunli matnni o‘zingizniki qilib topshirishni firibgarlik deb hisoblaydi. Fikr so‘raganingizda matnni o‘zingiz qayta ishlang.",
    ],
    misol: {
      matn: "I trusted my catalogue until a sixth grader asked for a book I had filed under a title she did not recognize. I took her straight to the shelf and felt briefly proud that I could help. When she left, I looked at the list I had spent two weeks putting in order. It worked beautifully as long as I stood beside it.\nThe next afternoon, I sat by the library desk with a blank sheet. Instead of correcting what pupils called a book, I wrote down the words they used. One boy remembered the green cover and the name of a river. Another knew an author’s surname in Russian and a title in Uzbek. My catalogue had a space for every book, but almost no space for what readers remembered.\nI added alternate titles to the same entry and asked the sixth grader to try the list again. She found the shelf herself. I still had questions: would someone who did not already know the book find it just as easily? I had proved less than I wanted, but I finally knew what to test next.\nA month later, I printed a single sign for our science fair and asked a friend to find the physics room. She walked past it. My first impulse was to point behind her. Instead, I asked what she was looking for. She said she expected a room number, so we went back and added one before printing the other signs.\nI still like making an orderly first draft. I now show it to someone early enough that there is time to find out whose habits it fits. Sometimes the best thing I can do for a project is bring a blank sheet and wait to see where somebody looks.",
      izoh: "Bu bir butun voqeali namuna. Kutubxonadagi sinov yangi odatga, o‘sha odat esa ko‘rgazmadagi yangi qarorga olib keladi. To‘rtinchi paragrafdagi qaror yakunda aytilgan o‘zgarishni isbotlaydi. Montaj variantida oshxonadagi ikki tildagi yorliqlar, kutubxona ro‘yxati va ko‘rgazma belgisidan bittadan sahna ishlatish mumkin. Uch sahnani «odam nimani biladi va qayerdan izlaydi?» degan savol bog‘laydi.",
      til: 'en',
    },
    mashq: "Shaxsiy essengiz uchun ikki reja tuzing. Eng mosidan foydalanib avvalgi qoralamangizni qayta yozing.",
    mashqQadamlari: [
      "Voqeali variantda har burilish orasiga «shuning natijasida» deb yozib, mantiqni tekshiring.",
      "Montaj variantida har sahna yoniga u umumiy fikrga nimani qo‘shishini yozing.",
      "Ariza savoliga yaqinroq va siz haqingizda aniqroq ma’lumot beradigan rejani tanlang.",
      "Kirish va yakun orasidagi asosiy paragraflarni yozing. Matnni ovoz chiqarib o‘qing va Common App hisoblagichida hajmini tekshiring.",
    ],
    mezonlar: [
      { id: 'sahna', matn: "Tanlangan rejada kamida bitta sahna qarorimni ochadi." },
      { id: 'tuzilish', matn: "Voqeali va montaj variantlari yozildi, mos tuzilish tanlandi." },
      { id: 'ovoz', matn: "Kirish va yakun ovoz chiqarib o‘qildi, matn o‘z uslubimda yozildi." },
    ],
    interaktiv: 'feelings-needs',
    keyingi: "AQSH arizasini tayyorlayotgan bo‘lsangiz, Common App savoliga qaytib mosligini tekshiring. UCAS yo‘li uchun navbatdagi darsdagi uch savolga o‘ting.",
    havolalar: [CA_ESSE, CA_ESSE_TALAB, SAWYER_ESSE, { nom: 'Common App: Personal essay word limit', url: 'https://www.commonapp.org/files/Common-App-UI-updates.pdf#page=11' }, { nom: 'Common App: Application fraud', url: 'https://appsupport.commonapp.org/applicantsupport/s/article/How-does-Common-App-handle-fraud' }],
    tekshirildi: '2026-12-11',
  },
  'yozish/2-3': {
    slug: 'ucas-personal-statement-yozish',
    tushuntirish: [
      "UCAS personal statement uch savoldan iborat. Birinchi savol fanga qiziqishingiz, ikkinchisi ta’limingiz orqali olgan tayyorgarlik, uchinchisi ta’limdan tashqarida qilgan ishlaringiz va ularning foydasi haqida. Har javob kamida 350 belgi, umumiy chegara bo‘shliqlar bilan 4 000 belgi.",
      "Dalil tanlashda fan bilan bog‘liqlikni tekshiring. Har misolga «Nima qildim? Nimani o‘rgandim? Bu fan uchun nega kerak?» deb qarang. Dars yoki kitobning nomini yozsangiz, undan olgan tushuncha yoki ishlatgan usulingizni ham ayting.",
      "Uchala javob birgalikda o‘qiladi. Bitta tajribani ikki joyda bir xil mazmunda takrorlash o‘rniga, har band uchun alohida dalil tanlang. Belgilarni savolga mos taqsimlang va hisoblagich orqali tekshiring.",
      "Bitta personal statement UCAS’dagi barcha tanlovlaringizga yuboriladi. Misollarni umumiy fan yoki bir-biriga yaqin yo‘nalishlarga bog‘lang. UCAS yo‘riqnomasiga ko‘ra, bayonotning matni o‘zingizniki bo‘lishi kerak.",
    ],
    misol: {
      matn: "Q1. I want to study information systems because I am curious about how people find the same item using different terms. I tried looking up one book using its translated title and got results for the translation without seeing the original edition. I want to learn how databases represent alternative names and how to decide when search results should be grouped together or kept apart.\nQ2. In computing class I used identifiers to join two tables. I repeated the task using a spreadsheet matched by title and changed a title to see what would happen. The title match broke, while the linked tables still pointed to the right record. This exercise showed me why a reliable identifier matters when records are edited, and why I should test what happens when the data changes.\nQ3. At our school library I watched pupils search by author, title and language. I added alternative titles to the same record and asked pupils to try the list again. One found the book without my help, which gave me a way to evaluate the change. In another trial, a pupil remembered a cover rather than a title. I learned to ask users what they already know before deciding what a system should let them search.",
      izoh: "Uch javobdagi urg‘u turlicha. Birinchisi fan ichidagi savolni, ikkinchisi darsda ishlatilgan usulni, uchinchisi darsdan tashqaridagi sinovni ochadi. Har javob minimal belgiga yetadi. O‘z javoblaringizni UCAS hisoblagichida tekshiring.",
      til: 'en',
    },
    mashq: "UCAS uch savoli uchun alohida dalillarga tayangan qoralama yozing.",
    mashqQadamlari: [
      "Har savol uchun mos misolni inventardan ajrating va uning boshqa javobni takrorlamasligini tekshiring.",
      "Har misolga nimani o‘rganganingiz va bu tanlangan fan uchun qayerda asqatishini qo‘shing.",
      "Uch javobni birga o‘qib, tegishli fan yoki kurs bilan bog‘lanishni tekshiring.",
      "Har javob 350 belgiga yetganini va jami 4 000 belgidan oshmaganini tekshiring. Qisqa javobga izoh yoki dalil qo‘shing, ortiqcha joylarni qisqartiring.",
    ],
    mezonlar: [
      { id: 'zanjir', matn: "Har javobda tajriba, undan chiqqan fikr va fan bilan aloqa bor." },
      { id: 'chegara', matn: "Har javob va umumiy matn UCAS belgi chegarasiga mos." },
      { id: 'fan', matn: "Uch javob tanlangan fanga oid turli dalillar beradi." },
    ],
    keyingi: "Universitetning alohida savollari bo‘lsa, ularni keyingi darsdagi jadvalga kiriting.",
    havolalar: [{ nom: "UCAS: How to write your personal statement", url: "https://www.ucas.com/applying/applying-to-university/writing-your-personal-statement/how-to-write-your-personal-statement" }, { nom: 'UCAS: One personal statement for multiple courses', url: 'https://www.ucas.com/applying/applying-to-university/writing-your-personal-statement/how-to-write-a-personal-statement-that-works-for-multiple-courses-0' }, { nom: 'UCAS: AI and your personal statement', url: 'https://www.ucas.com/applying/applying-to-university/writing-your-personal-statement/a-guide-to-using-ai-and-chatgpt-with-your-personal-statement' }],
    tekshirildi: '2026-12-11',
  },

  // ---------- 2-kurs, 3-modul: Supplemental esselar ----------
  'yozish/3-1': {
    slug: 'supplemental-nima',
    tushuntirish: [
      "Qo‘shimcha savolni yozishdan avval nima so‘ralganini oddiy gapda ifodalang. Masalan, «Jamoaga qanday hissa qo‘shdingiz va undan nimani bildingiz?» ikki vazifali savol. Qoralamangizda ham qilgan ish, ham undan chiqqan fikr ko‘rinishi kerak.",
      "Savollar ro‘yxatini saqlang. Har qatorga universitet, arizadagi savol, chegarasi, javob g‘oyasi va dalil yozing. Savol ko‘chirma, g‘oya esa o‘z so‘zingizda bo‘lsa, tahrir paytida ikkalasini solishtirish osonlashadi.",
      "Butun arizani birga ko‘ring. Bir tajriba turli savollarda xizmat qilishi mumkin, agar ikkinchi javob undan yangi jihat ochsa. Bir xil xulosani takrorlayotganingiz sezilsa, dalillar inventaridan boshqa sahnani toping.",
    ],
    misol: {
      matn: "Shaxsiy esse — kutubxona katalogi orqali Dilnoza o‘z taxminini foydalanuvchilar bilan tekshirishni o‘rgandi.\nJamoa savoli — fan ko‘rgazmasining belgilarini ikki tilda tushunarli qilish uchun o‘quvchilar bilan yo‘nalishni sinadi.\nYo‘nalish savoli — turli tillardagi qidiruvlarni bitta kitob yozuviga bog‘lash haqida qanday savol tug‘ilganini aytadi.",
      izoh: "Uch javob orasida mavzu yaqin, ammo o‘quvchi har biridan boshqa ma’lumot oladi: o‘zgargan odat, jamoaga qo‘shilgan hissa va akademik qiziqish.",
    },
    mashq: "Bir universitetning yozish savollari uchun ishlatiladigan dalillar jadvalini tuzing.",
    mashqQadamlari: [
      "Har savolni, uning so‘z yoki belgi chegarasini hamda majburiy yoki ixtiyoriy ekanini rasmiy arizadan qayd qiling.",
      "Har savolning barcha qismini o‘z so‘zingizda yozing.",
      "Har qatorga bitta dalil va u arizangizga qo‘shadigan ma’lumotni kiriting.",
      "Bir xil fikr ikki joyda paydo bo‘lsa, boshqa dalil yoki yangi jihat tanlang.",
    ],
    mezonlar: [
      { id: 'royxat', matn: "Savollar va hajm chegaralari rasmiy manbaga solishtirildi." },
      { id: 'tur', matn: "Har savolning vazifasi va barcha qismlari ajratildi." },
      { id: 'dalil', matn: "Har javobga dalil tanlandi, takroriy tajribadan yangi jihat ochildi." },
    ],
    keyingi: "Universitetga moslik haqida savolni ishlash uchun bitta rasmiy dastur sahifasini oching.",
    havolalar: [CA_YOZUV_TALAB, CA_BIRINCHI],
    tekshirildi: '2026-12-11',
  },
  'yozish/3-2': {
    slug: 'why-this-college',
    tushuntirish: [
      "Universitetdagi imkoniyat bilan o‘zingizning ishingizni bog‘lang. Rasmiy sahifadan kurs, loyiha yoki tashkilot toping. Kim qatnasha olishi va u siz tanlayotgan dasturga qanday aloqadorligini tekshiring. Noaniq bo‘lsa, javobda undan qanday foydalanishingizni shartli va aniq ifodalang.",
      "Har imkoniyatga uch savol bering. Bu menga nega kerak? Bunga meni qaysi tajribam tayyorladi? U yerda aniq nima qilaman? Universitet sahifasidagi tavsifni takrorlagan gapning yoniga o‘z harakatingizni qo‘shing.",
      "Bir nechta nomni terish o‘rniga eng kuchli bog‘lanishni batafsilroq yozing. Universitet nomini boshqa universitet bilan almashtirib o‘qing. Javob hanuz mos bo‘lsa, dastur tafsiloti va undan foydalanish rejangizni aniqroq qiling.",
    ],
    misol: {
      matn: "Generic draft. I want to join your university because it values innovation and has excellent research opportunities.\nSpecific draft using a fictional programme. After I tested our school catalogue with pupils, I wanted to learn how to compare search designs more carefully. In the undergraduate design studio, I would build two ways to search for books across languages and observe which one helps users find the right record.",
      izoh: "Ikkinchi variant avvalgi tajriba, o‘rganish maqsadi va bajariladigan ishni bog‘laydi. O‘quvchi o‘z qoralamasida tasavvuriy kurs o‘rniga universitetning tekshirilgan imkoniyatini ishlatadi.",
      til: 'en',
    },
    mashq: "Tanlangan universitet uchun dalilli «Why this college» javobini yozing.",
    mashqQadamlari: [
      "Rasmiy saytdan ikkita imkoniyat toping. Har biri uchun sahifa havolasini, amaldagi nomini va bakalavr talabalari qatnasha olishini qayd qiling.",
      "Ularning har biriga tegishli o‘z tajribangiz va u yerda qilmoqchi bo‘lgan ishingizni yozing.",
      "Savol hajmiga mos bog‘lanishni tanlab, bitta paragrafga joylang.",
      "Universitet nomini almashtirib ko‘ring. Qaysi jumla aynan shu dasturga tegishli ekanini belgilang.",
    ],
    mezonlar: [
      { id: 'imkoniyat', matn: "Ikki imkoniyat va ularning rasmiy havolalari qayd qilindi." },
      { id: 'boglanish', matn: "Qoralama eng kuchli imkoniyatni tajribam va rejamga bog‘laydi." },
      { id: 'sinov', matn: "Universitetga xos tafsilot boshqa nom bilan almashtirib tekshirildi." },
    ],
    interaktiv: 'why-swap-test',
    keyingi: "Shu universitet haqida yozmasdan turib, sohaning o‘zi sizni nima uchun qiziqtirishini tushuntirib ko‘ring.",
    tekshirildi: '2026-12-11',
  },
  'yozish/3-3': {
    slug: 'why-this-major',
    tushuntirish: [
      "Qiziqishingizni vaqt bo‘yicha kuzating. «Bolaligimdan shu sohaga qiziqaman» deb boshlashdan avval, qiziqishni tekshirish uchun qachon mustaqil ish qilganingizni eslang. Uni aniq ko‘rsatish o‘quvchiga qiziqish qanday rivojlanganini tushuntiradi.",
      "Rejani to‘rtta bo‘lakka ajrating: dastlabki savol yoki taxmin, uni tekshirish uchun qilgan ish, o‘rgangan narsangiz, keyingi savol. Uchinchi va to‘rtinchi bo‘laklar faoliyat ro‘yxatini tahlilga aylantiradi.",
      "Qiziqish hali shakllanayotgan bo‘lsa, izlanayotgan savolingizni aniq ayting. Bir nechta qiziqish o‘rtasida bog‘lanish bo‘lsa, ularning qanday tutashishini misol bilan oching. Ariza muayyan yo‘nalishni so‘rasa, o‘sha yo‘nalishda nimalarni o‘rganmoqchi ekaningiz bilan yakunlang.",
    ],
    misol: {
      matn: "I expected students to choose one language when they searched our catalogue. When I watched them work, I saw them use an author’s name in one language and a title in another. I linked alternate titles to one record, but that left me with a question: how should a search system rank two plausible results for the same mixed-language query?",
      izoh: "Matn qiziqishni kasb nomi bilan emas, tajriba va undan chiqqan savol bilan ko‘rsatadi. Oxirgi savolni faqat kuzatuvdan keyin berish mumkin edi.",
      til: 'en',
    },
    mashq: "Qiziqish qanday chuqurlashganini ko‘rsatadigan bitta akademik paragraf yozing.",
    mashqQadamlari: [
      "Dastlabki taxmin yoki savolingizni bitta gapga joylang.",
      "Uni tekshirish uchun o‘zingiz qilgan ish va kuzatgan natijani yozing. Natija taxminingizga mos kelgan bo‘lsa, u nimani aniqlashtirganini ayting.",
      "Bitta aniq tushuncha, usul yoki mavzuni tanlab, nega endi shu haqda ko‘proq bilmoqchi ekaningizni ayting.",
      "Matnni qayta o‘qing va soha nomini olib tashlasangiz ham qiziqishingiz nimaga qaratilgani bilinishi yoki bilinmasligini tekshiring.",
    ],
    mezonlar: [
      { id: 'zanjir', matn: "Taxmin, harakat, tushuncha va keyingi savol ko‘rinadi." },
      { id: 'savol', matn: "Keyingi savol tanlangan sohada nimani o‘rganmoqchi ekanimni ochadi." },
      { id: 'harakat', matn: "Qoralamada o‘zim bajargan ish va kuzatgan natijam bor." },
    ],
    keyingi: "Grant yoki maxsus ariza savolingiz bo‘lsa, unga kerakli dalilni inventardan oling.",
    tekshirildi: '2026-12-11',
  },

  // ---------- 2-kurs, 4-modul: Maxsus esselar ----------
  'yozish/4-1': {
    slug: 'scholarship-esselari',
    tushuntirish: [
      "Grant savolini ochib, matn qaysi mezonga javob berishi kerakligini belgilang. Agar savol hissa va kelajak rejasini so‘rasa, ikkalasiga alohida gap ajrating. Mezonning o‘zini rasmiy e’londan oling.",
      "Har mezon uchun qilgan ishingiz, undagi hissangiz va ko‘rgan natijangizni yozing. Jamoa natijasi haqida gapirganda, o‘zingiz javobgar bo‘lgan ishni ko‘rsating. Son ishlatsangiz, uni tekshira olishingiz kerak.",
      "Kelajak rejasi uchun kim bilan, nimadan boshlash va natijani qanday bilishni ayting. Reja oldingi tajribadan kelib chiqsa, o‘quvchi nega aynan shu ishni davom ettirmoqchi ekaningizni tushunadi.",
    ],
    misol: {
      matn: "Tasavvuriy grant maktab jamoasiga foyda keltiradigan loyihani so‘raydi.\nBajarilgan ish — Dilnoza maktab kutubxonasida bitta kitobni topish uchun turli nomlarni ro‘yxatga kiritdi. Sinovda avval yordam so‘ragan o‘quvchi kitobni yangi ro‘yxatdan mustaqil topdi.\nReja — boshqa kutubxona bilan kichik sinov tuzish va o‘quvchi qidirgan kitobini yordamsiz topa olganini kuzatish.",
      izoh: "Bajarilgan ish loyihani boshlashga asos beradi. Keyingi qadam hujjat ustidagi va’dadan ko‘ra aniqroq, chunki nimani sinash va nimani kuzatish aytilgan.",
    },
    mashq: "Tanlangan grant uchun savolga mos dalil va amalga oshiriladigan reja yozing.",
    mashqQadamlari: [
      "Rasmiy savoldan mezon va so‘ralgan natijani ajrating.",
      "Har mezonga mos oldingi ishni va undagi shaxsiy hissangizni yozing.",
      "Grant yordam bersa, bajaradigan birinchi qadam va uni qanday tekshirishingizni bayon qiling.",
      "Qoralamada qilingan ish, kuzatilgan natija va kelajak rejasi aniq ifodalanganini tekshiring.",
    ],
    mezonlar: [
      { id: 'maqsad', matn: "Qoralama grantning rasmiy savoliga javob beradi." },
      { id: 'uch', matn: "Oldingi ish va undagi shaxsiy hissam aniq." },
      { id: 'moslik', matn: "Kelajak rejasi bajariladigan birinchi qadam va kuzatiladigan natijani ko‘rsatadi." },
    ],
    keyingi: "Tanaffus yilini tushuntirish kerak bo‘lsa, keyingi darsni ishlang.",
    tekshirildi: '2026-12-11',
  },
  'yozish/4-2': {
    slug: 'gap-year-essesi',
    tushuntirish: [
      "Arizada o‘qishdagi tanaffus haqida so‘ralsa, avval davrni belgilang. Boshlanish va tugash sanalari hujjatlaringiz va faoliyat ro‘yxati bilan mos bo‘lsin. Tanaffus davom etayotgan bo‘lsa, boshlanish sanasi bilan birga «hozirgacha» deb yozing.",
      "Savolning vazifasini ajrating. «Bu davrda nima qildingiz?» qisqa vaqt va faoliyat izohini talab qilishi mumkin. «Bu davrda nimani o‘rgandingiz?» so‘ralsa, mas’uliyat o‘zgarganini yoki muammoni qanday hal qilganingizni bitta voqea ochib beradi.",
      "O‘zingiz ochishga tayyor bo‘lgan faktlardan foydalaning. Oilaviy mas’uliyat haqida yozganda o‘zingiz bajargan ishni va arizani tushunish uchun kerakli davrni aytish kifoya bo‘lishi mumkin.",
    ],
    misol: {
      matn: "Qisqa izoh — maktabni bitirgach, oilam ustaxonada yordamga muhtoj bo‘lgani uchun o‘qishga kirishni keyingi qabulgacha surdim. Sentabrdan yanvargacha buyurtmalarni daftar va telefon orqali qabul qildim.\nTahlil so‘ralganda — vaqt o‘tishi bilan buyurtma daftarida bir mijoz ikki marta yozilganini payqadi. Buyurtmaga raqam berib, tugallangan ishlarni boshqa ustunga o‘tkaza boshladi.",
      izoh: "Birinchi izoh tanaffus davrini aniqlashtiradi. Davomida o‘quvchi mas’uliyatni qanday bajargani va usulini nima uchun o‘zgartirgani ko‘rinadi.",
    },
    mashq: "Tanaffus davri uchun ikki nusxa tayyorlang va arizangizga mosini tanlang.",
    mashqQadamlari: [
      "Hujjatlarga mos boshlanish va tugash vaqtini qayd qiling.",
      "Ikki gapda tanaffus sababini va davrdagi asosiy mas’uliyatingizni yozing.",
      "Alohida gapda o‘zgargan odat, qaror yoki o‘rgangan narsangizni misol bilan oching.",
      "Savol va hajm chegarasini o‘qib, kerakli qismlarnigina qoldiring.",
    ],
    mezonlar: [
      { id: 'sabab', matn: "Tanaffus davri boshqa hujjatlardagi sanalarga mos." },
      { id: 'faoliyat', matn: "Tanaffusning sababi va mas’uliyatim tushunarli." },
      { id: 'joy', matn: "Tanlangan nusxa ariza savoli va hajm chegarasiga mos." },
    ],
    keyingi: "Universitet almashtirishni rejalayotgan bo‘lsangiz, hozirgi va bo‘lajak dasturingiz imkoniyatlarini solishtiring.",
    tekshirildi: '2026-12-11',
  },
  'yozish/4-3': {
    slug: 'transfer-essesi',
    tushuntirish: [
      "Transfer savolida nima so‘ralganini tekshiring. Ba’zi savollar o‘tish sababiga, boshqalari esa bo‘lajak dastur va o‘quv maqsadiga urg‘u beradi. Savol ikki qismli bo‘lsa, qoralamada ikkala qism uchun joy belgilang.",
      "Hozirgi ta’limingizda nimani o‘rganganingiz va nima bilan shug‘ullanganingizdan boshlang. Keyin o‘sha tajriba orqali paydo bo‘lgan akademik ehtiyojni aniqlang. Qaysi loyiha yoki savol uchun yangi imkoniyat kerakligini tushuntiring.",
      "Yangi dasturdagi imkoniyatni rasmiy sahifadan tekshiring. «U yerda nimani o‘rganaman?» bilan birga «O‘rganganimni qaysi ishda qo‘llayman?» savoliga ham javob bering.",
      "Essega kirishishdan oldin o‘zingiz tanlagan universitetning first-year va transfer mezonlarini tekshiring. Avvalgi o‘qish tajribangiz qaysi ariza turiga mos kelishini universitetning o‘z qoidasi belgilaydi.",
    ],
    misol: {
      matn: "My statistics course taught me to compare average bus delays by route. When I tried to map which stops were consistently delayed, I realized I had treated location as a label instead of something I could analyse. In the spatial analysis course listed by the new programme, I want to compare delay patterns by stop location and time of day.",
      izoh: "Namuna hozirgi tayyorgarlikdan boshlanadi, haqiqiy o‘quv bo‘shlig‘ini ko‘rsatadi va tasavvuriy yangi dasturdagi imkoniyatni ish bilan bog‘laydi.",
      til: 'en',
    },
    mashq: "Transfer savolingizga shu ketma-ketlikda qoralama yozing.",
    mashqQadamlari: [
      "Hozirgi dasturdan nimani o‘rganganingizni bitta aniq ish orqali ko‘rsating.",
      "O‘sha ish davomida qaysi yangi savol yoki o‘quv ehtiyoji paydo bo‘lganini yozing.",
      "Yangi dasturdagi imkoniyatni rasmiy manbadan tekshirib, undan qanday foydalanishingizni tushuntiring.",
      "Ariza savolining har bir qismi javobda ko‘rinishini tekshiring.",
    ],
    mezonlar: [
      { id: 'jadval', matn: "Hozirgi ta’limimdan aniq dalil bor." },
      { id: 'hurmat', matn: "O‘tish sababi keyingi akademik maqsad bilan bog‘langan." },
      { id: 'talab', matn: "Yangi dastur imkoniyati rasmiy sahifadan tekshirildi." },
    ],
    keyingi: "Arizani ko‘zdan kechiring va izoh talab qiladigan kontekst borligini tekshiring.",
    havolalar: [{ nom: 'Harvard: Transfer applicants and eligibility', url: 'https://college.harvard.edu/admissions/apply/transfer-applicants' }],
    tekshirildi: '2026-12-11',
  },
  'yozish/4-4': {
    slug: 'additional-information',
    tushuntirish: [
      "Arizaning qolgan qismini o‘qigan odamda qaysi ma’lumot bo‘yicha savol tug‘ilishi mumkinligini toping. Masalan, ikki hujjatdagi sanalar ustma-ust ko‘rinadi yoki bir fan nima uchun transkriptda boshqa nom bilan yozilgan. Common App’da Additional information bo‘limidagi ko‘rsatmani o‘qing.",
      "Kontekst kerak bo‘lsa, nima bo‘lganini, qaysi davrga tegishli ekanini va qaysi yozuvni tushuntirishini qisqa ayting. Hujjat allaqachon masalani tushuntirsa, qo‘shimcha izohni yozmaslikni tanlashingiz mumkin.",
      "Yakuniy arizani birga o‘qing. Har javob uchun savolga moslik, aniq dalil, dalildan chiqqan xulosa va so‘z yoki belgi chegarasini tekshiring. Tahrir qilganda avval tushunarsiz bo‘lakka, keyin gaplarning tabiiy ohangiga e’tibor bering.",
      "Common App first-year shaklida ikki ixtiyoriy savol bor. Challenges and circumstances (250 so‘zgacha) arizaga ta’sir qilgan qiyinchiliklar haqida. Additional information (300 so‘zgacha) arizaning boshqa qismida ko‘rinmaydigan tegishli ma’lumot uchun. Boshqa ariza turida shakldagi chegaralarni tekshiring.",
    ],
    misol: {
      matn: "I attended School B for the second term while my family lived in another district. School A’s transcript shows the full academic year, and School B’s statement lists the individual classes I took during that term.",
      izoh: "Bu tasavvuriy izoh qaysi hujjatda nima borligini aytadi. O‘quvchi endi bir xil davr uchun ikki yozuv ko‘rinishining sababini tushuna oladi.",
      til: 'en',
    },
    mashq: "Qo‘shimcha izoh kerakligini aniqlang va arizangizni bir marta to‘liq tekshiring.",
    mashqQadamlari: [
      "Arizada chalkash ko‘rinadigan bitta ma’lumotni ajrating yoki izoh talab qiladigan joy topilmaganini qayd qiling.",
      "Izoh kerak bo‘lsa, voqea, davr va ta’sirlangan yozuvni ikki yoki uch gapda bayon qiling.",
      "Esse va qisqa javoblaringizni ariza savollariga yonma-yon qo‘yib, takror, dalil va tahlilni tekshiring.",
      "Yakuniy javoblarni ovoz chiqarib o‘qing va arizadagi hajm chegaralariga solishtiring.",
    ],
    mezonlar: [
      { id: 'tekshiruv', matn: "Qo‘shimcha izoh kerak yoki kerak emasligi aniqlandi." },
      { id: 'qisqa', matn: "Izoh bo‘lsa, davr va tegishli yozuv fakt bilan aniqlashtirildi." },
      { id: 'takror', matn: "Yakuniy javoblar savolga, dalilga va hajm chegarasiga qarab tekshirildi." },
    ],
    keyingi: "Yakuniy matnlarni arizadagi savollar bilan solishtiring. Qoralamadagi har muhim fikr uchun dalil, uning sizga ta’siri va savolga mosligi ko‘rinishini tekshiring. So‘ng matnni ovoz chiqarib o‘qing.",
    havolalar: [{ nom: "Common App: Where can I provide additional information?", url: "https://appsupport.commonapp.org/s/article/where-can-i-provide-additional-information-drdiqiit" }, { nom: 'Common App: Optional writing prompts and limits', url: 'https://www.commonapp.org/blog/announcing-2025-2026-common-app-essay-prompts/' }],
    tekshirildi: '2026-12-11',
  },

  // ---------- 2-kurs, 5-modul: Tavsiyanomalar ----------
  'yozish/5-1': {
    slug: 'kimdan-va-qachon-sorash',
    tushuntirish: [
      "Common App'da tavsiyanoma beruvchilar turlari: counselor (butun sinf kontekstini beradi, School Report va transkriptni yuboradi), teacher (o'qituvchi: intellektual qiziqish va fikrlashingizni o'z ko'zi bilan ko'rgan), other recommender (murabbiy, ish beruvchi kabi). Qaysi va nechta tavsiya kerakligini har universitet o'zi belgilaydi.",
      "O'qituvchini tanlashda eng yuqori baho emas, sizni eng yaxshi biladigan odam muhim: darsda savol bergan, loyiha qilgan, qiyinchilikni yengganingizni ko'rgan o'qituvchi. Yo'nalishingizga yaqin fan o'qituvchisi afzal.",
      "Tavsiyani muddatdan ancha oldin so'rang: o'qituvchiga vaqt kerak va u bir nechta o'quvchiga yozishi mumkin. Avval og'zaki so'rang, rozilik olgach tizimda taklif yuboring.",
      "Common App orqali yuborayotgan bo‘lsangiz, My Colleges → Recommenders and FERPA bo‘limida FERPA Release Authorization’ni to‘ldiring. O‘qituvchi yoki boshqa tavsiyachini avval ro‘yxatga qo‘shing, so‘ng uni tegishli universitetga biriktiring. Taklif xati kamida bitta universitetga biriktirilganda yuboriladi. Maktab boshqa ulangan tizimdan foydalansa, Common App ko‘rsatmasiga amal qiling.",
    ],
    misol: {
      matn: "Counselor: o'quv ishlari bo'yicha direktor o'rinbosari. Teacher 1: fizika o'qituvchisi (olimpiadaga tayyorlagan, 2 yil). Teacher 2: ingliz tili o'qituvchisi (esse to'garagi). So'rash: muddatdan 2 oy oldin og'zaki, keyin Common App taklifi.",
      izoh: "Har tanlov sababli, muddat oldindan rejalangan.",
    },
    mashq: "Ro'yxatdagi universitetlar qancha va qanday tavsiya so'rashini yozing. Har tur uchun odam tanlang va sababini yozing, so'rash sanasini taqvimga kiriting.",
    mashqQadamlari: [
      "Universitetlar bo‘yicha tavsiyalar jadvalini tuzing: turi, soni va muddati.",
      "Tavsiyachidan rozilik oling. Kerakli shakl va muddatni yozma ravishda yuboring.",
      "Tizimda taklif va universitetga biriktirish holatini tekshiring.",
    ],
    mezonlar: [
      { id: 'talab', matn: "Har universitetning tavsiya talabi yozilgan." },
      { id: 'tanlov', matn: "Har tavsiyachi sababi bilan tanlangan." },
      { id: 'sana', matn: "So'rash sanasi taqvimda." },
    ],
    keyingi: "Keyingi darsda o'qituvchiga yordam beradigan \"brag sheet\" tayyorlaysiz.",
    interaktiv: 'rec-request-builder',
    havolalar: [CA_BIRINCHI, { nom: 'Common App: Assign a recommender', url: 'https://appsupport.commonapp.org/applicantsupport/articles/Knowledge/How-do-I-assign-my-recommenders' }],
    tekshirildi: '2026-12-11',
  },
  'yozish/5-2': {
    slug: 'brag-sheet',
    tushuntirish: [
      "\"Brag sheet\" — tavsiyachiga beriladigan qisqa ma’lumot varaqasi. U o'qituvchiga aniq misollar eslatadi va tavsiyani umumiy maqtovdan aniq dalilga aylantiradi.",
      "Unda: qaysi universitetlar va yo'nalish, muddatlar, siz bilan bog'liq 2–3 ta aniq voqea (aynan shu o'qituvchi darsida), qaysi fazilatingizni ta'kidlashni xohlaysiz, activities qisqacha. O'qituvchi inglizcha yozmasa, universitet talabini tekshiring va tarjima masalasini oldindan hal qiling.",
      "Tavsiya matnini o'zingiz yozib bermang. Brag sheet faqat ma'lumot beradi, tavsiya o'qituvchining o'z so'zlari bo'ladi.",
    ],
    misol: {
      matn: "Fizika o'qituvchisi uchun: 1) 10-sinfda laboratoriya ishida xatoni topib, tajribani qayta qildim. 2) Olimpiadaga tayyorgarlikda kichik sinflarga 3 ta mashg'ulot o'tdim. 3) Muddat: [universitet muddati], Common App orqali. Ta'kidlash: qiziquvchanlik va xatodan qo'rqmaslik.",
      izoh: "Voqealar aynan shu o'qituvchi ko'rgan holatlar.",
    },
    mashq: "Har tavsiyachi uchun bir sahifalik brag sheet tayyorlang: universitetlar, muddatlar, 2–3 voqea, ta'kidlanadigan fazilat.",
    mashqQadamlari: [
      "Tavsiyachi o‘zi guvoh bo‘lgan ikki voqeani tanlang.",
      "Har voqea uchun vaziyat, sizning harakatingiz va natijani yozing.",
      "Universitet, muddat va yuborish yo‘lini qo‘shib, tayyor varaqni tavsiyachi bilan bo‘lishing.",
    ],
    mezonlar: [
      { id: 'voqea', matn: "Har varaqda 2–3 ta shu o'qituvchi ko'rgan voqea bor." },
      { id: 'muddat', matn: "Universitetlar va muddatlar yozilgan." },
      { id: 'til', matn: "Tavsiya tili va tarjima masalasi hal qilingan." },
    ],
    keyingi: "Keyingi darsda counselor xati va School Report.",
    interaktiv: 'brag-sheet-builder',
    havolalar: [{ nom: 'Common App: Teacher and counselor brag sheet templates', url: 'https://www.commonapp.org/apply/fy-toolkit/' }],
    tekshirildi: '2026-12-11',
  },
  'yozish/5-3': {
    slug: 'counselor-va-school-report',
    tushuntirish: [
      "Common App'da counselor School Report va transkriptni yuboradi hamda butun sinf kontekstini beradi. Maktabingizda counselor lavozimi bo‘lmasa, baholaringizga kira oladigan maktab xodimi bilan gaplashing. Common App xalqaro arizachilarga shu xodimni counselor sifatida taklif qilish yo‘lini ko‘rsatadi.",
      "Counselor uchun ham qisqa varaqa tayyorlang: maktab haqida ma'lumot (sinfda necha o'quvchi, qaysi fanlar bor, baholash tizimi), siz haqingizda qisqa ma'lumot va muddatlar. Ko'p xodim Common App tizimini birinchi marta ko'radi: tizimdagi qadamlarni birga ko'rib chiqing.",
      "Universitet Midyear Report’ni so‘rasa, uni counselor yuboradi. Common App’ning 2026–2027 shaklida counselor hujjat yuklash bilan birga yoki uning o‘rniga yozma yangilanish kirita oladi. So‘raladigan ma’lumotni har universitetdan tekshiring.",
    ],
    misol: {
      matn: "Counselor varaqasi: maktab — umumta'lim, 11-sinfda 28 o'quvchi, AP/IB yo'q, 5 ballik tizim. Men: fizika va matematika chuqurlashtirilgan guruhi. Kerak: School Report, transkript (inglizcha tarjima bilan), midyear report — 2 universitet so'raydi. Muddatlar ro'yxati ilova.",
      izoh: "Maktab ma'lumotlari namuna.",
    },
    mashq: "Counselor bilan uchrashing, Common App'dagi vazifalarini birga ko'rib chiqing va unga maktab hamda muddatlar varaqasini bering.",
    mashqQadamlari: [
      "School Report va transkriptni kim yuborishini maktab bilan aniqlang.",
      "Maktabning baholash tizimi va muddatlar ro‘yxatini xodimga bering.",
      "Har universitet Midyear Report so‘rashini va yuborilgan hujjatlar holatini tekshiring.",
    ],
    mezonlar: [
      { id: 'kim', matn: "Counselor (yoki maktab xodimi) aniqlangan va tizimga taklif qilingan." },
      { id: 'varaqa', matn: "Maktab va muddatlar varaqasi berilgan." },
      { id: 'midyear', matn: "Midyear report talabi tekshirilgan." },
    ],
    keyingi: "Tavsiyanomalar moduli tugadi. Keyingi: Activities, mukofotlar va CV moduli.",
    havolalar: [CA_BIRINCHI, CA_XALQARO, CA_YANGI],
    tekshirildi: '2026-12-11',
  },

  // ---------- 2-kurs, 6-modul: Activities, mukofotlar va CV ----------
  'yozish/6-1': {
    slug: 'activities-list-tavsif',
    tushuntirish: [
      "Common App’ning Activities and experiences bo‘limida 10 tagacha faoliyat yozish mumkin. Har bandda lavozim 50 belgi, tashkilot 100 belgi, tavsif 150 belgi (1-kursdagi Common App darsiga qarang). Bu darsda tavsifni qanday kuchli yozishni o'rganasiz.",
      "Formula: kuchli fe'l + nima qildingiz + natija yoki ko‘lam. Ishonchli raqam bo‘lsa, ishlating. Aks holda, ko‘lamni aniq vazifa yoki auditoriya bilan ifodalang. \"Member of club\" emas, \"Led weekly sessions for 15 students; wrote 30 practice problems\". Vaqt (soat va hafta) alohida maydonda, tavsifda takrorlanmaydi.",
      "Tartibni muhimlik bo'yicha qiling: eng ko'p vaqt, mas'uliyat yoki ta'sir bergan faoliyat birinchi. Oilaga yordam, ish va mustaqil loyihalar ham to'liq faoliyat.",
    ],
    misol: {
      matn: "Zaif: \"I was a member of the robotics club and participated in competitions.\" Kuchli: \"Rebuilt dormant robotics club; recruited 12 members; designed line-following robot; placed 2nd in city contest.\"",
      izoh: "Kuchli variant fe'l bilan boshlanadi, raqam va natija bor. Mazmun namuna.",
      til: 'en',
    },
    mashq: "Har faoliyatingiz tavsifini formula bo'yicha qayta yozing va 150 belgidan oshmasligini tekshiring.",
    mashqQadamlari: [
      "Ikki faoliyatni tanlab, lavozim va tashkilotni alohida maydonlarga ajrating.",
      "Tavsifda qilgan ishingiz va natijani yozing. Jamoaning natijasida hissangizni aniqlashtiring.",
      "Belgilarni hisoblang va ayni usulni ro‘yxatning qolgan qismida qo‘llang.",
    ],
    mezonlar: [
      { id: 'formula', matn: "Har tavsif fe'l + ish + natija formulasida." },
      { id: 'raqam', matn: "Tavsiflarda natija yoki ish ko‘lami ishonchli dalil bilan ko‘rsatilgan." },
      { id: 'chegara', matn: "Hech bir tavsif 150 belgidan oshmaydi." },
    ],
    interaktiv: 'activities-counter',
    keyingi: "Keyingi darsda Honors va mukofotlar.",
    havolalar: [CA_ACTIVITIES],
    tekshirildi: '2026-12-11',
  },
  'yozish/6-2': {
    slug: 'honors-va-mukofotlar',
    tushuntirish: [
      "Common App'da akademik mukofot va yutuqlar Activities'dan alohida bo'limda yoziladi. Bu yerga olimpiada o'rinlari, akademik tanlovlar, sertifikatlar va maktab mukofotlari kiradi. First-year shaklida 5 tagacha akademik yutuq kiritish mumkin. Mukofot nomining chegarasini arizadagi hisoblagichda tekshiring.",
      "Har mukofot uchun darajasini to'g'ri belgilang: maktab, viloyat (state/regional), respublika (national) yoki xalqaro. O'zbekcha nomni tushunarli inglizchaga o'giring va kerak bo'lsa qisqa kontekst bering (masalan, nechta ishtirokchi).",
      "Mukofot oz bo'lsa ham muammo emas. Kam, lekin haqiqiy mukofot ko'p, lekin ahamiyatsiz ro'yxatdan yaxshiroq.",
    ],
    misol: {
      matn: "\"Regional Physics Olympiad, 3rd place (Tashkent region)\" — daraja: State/Regional, sinf: 10. \"School Best Student Award\" — daraja: School, sinf: 11.",
      izoh: "Nom tushunarli, daraja to'g'ri belgilangan. Mukofotlar namuna.",
      til: 'en',
    },
    mashq: "Mukofotlaringiz ro'yxatini tuzing, har birining inglizcha nomi, darajasi va sinfini yozing. Eng muhimlarini tanlang.",
    mashqQadamlari: [
      "Mukofot nomi, darajasi va olingan sinfni diplom yoki e’lon bilan solishtiring.",
      "Inglizcha nomni yozing. Tushunarsiz unvon yoki tanlov nomiga qisqa kontekst bering.",
      "Akademik yutuqlarni tanlang va ro‘yxatni arizaga joylashdan avval tekshiring.",
    ],
    mezonlar: [
      { id: 'royxat', matn: "Mukofotlar ro'yxati tuzilgan." },
      { id: 'daraja', matn: "Har mukofot darajasi to'g'ri belgilangan." },
      { id: 'nom', matn: "Nomlar tushunarli inglizchada." },
    ],
    interaktiv: 'honors-builder',
    keyingi: "Keyingi darsda bakalavr uchun resume.",
    havolalar: [CA_BIRINCHI, { nom: 'Common App: Gather your materials', url: 'https://www.commonapp.org/static/72c7fb82f0c0c0b7832c341d2d5cb486/Gather-Materials-First-Year_3.pdf' }],
    tekshirildi: '2026-12-11',
  },
  'yozish/6-3': {
    slug: 'bakalavr-resume',
    tushuntirish: [
      "Ba'zi universitetlar, grantlar va portal arizalari resume (CV) so'raydi yoki ixtiyoriy yuklashga ruxsat beradi. Arizada boshqa shakl ko‘rsatilmagan bo‘lsa, bir sahifalik variant tayyorlab ko‘ring. Ta’lim, faoliyatlar, mukofotlar, ko‘nikmalar va tillardan arizaga tegishlilarini tanlang. Test natijalarini kerak bo‘lsa kiriting.",
      "Activities ro'yxatingiz resume uchun tayyor material: tavsiflarni biroz kengaytirib, sanalar bilan yozing. Tartib — eng yangisi yuqorida. Shrift oddiy, bo'limlar aniq, foto va shaxsiy ma'lumot (tug'ilgan sana, oilaviy holat) odatda kerak emas, agar talab qilinmasa.",
      "Resume’ni faqat universitet yoki grant so‘rasa yoki qabul qilsa yuboring. Masalan, Duke alohida resume qabul qilmaydi. Ixtiyoriy bo‘lsa, qaysi yangi ma’lumotni yetkazishini o‘ylang.",
    ],
    misol: {
      matn: "EDUCATION: School No. 12, Tashkent, 2023–2027 (expected). TESTS: IELTS [ball, sana]. ACTIVITIES: Founder, Math Circle (2025–present) — weekly olympiad sessions for 18 students. HONORS: Regional Physics Olympiad, 3rd place (2025). SKILLS: Python (basic), Excel. LANGUAGES: Uzbek (native), Russian (fluent), English (C1).",
      izoh: "Bir sahifa, bo'limlar aniq. Ma'lumotlar namuna.",
      til: 'en',
    },
    mashq: "Activities va mukofotlaringiz asosida bir sahifalik resume tuzing. Qaysi universitet va grantlar uni so'rashini yozing.",
    mashqQadamlari: [
      "Avval CV so‘ralgan yoki qabul qilinadigan arizalarni belgilang.",
      "Ta’lim va tegishli faoliyatlarni sana bilan yozing. Har faoliyat ostiga qilgan ishingizni qisqa qo‘shing.",
      "Hajm va fayl formatini portal ko‘rsatmasiga solishtiring. Eksport qilingan faylni ochib o‘qib chiqing.",
    ],
    mezonlar: [
      { id: 'sahifa', matn: "Resume so‘ralgan hajmga mos." },
      { id: 'bolim', matn: "Resume arizaga mos bo‘lim va ma’lumotlardan tuzilgan." },
      { id: 'talab', matn: "Resume qayerga kerakligi aniqlangan." },
    ],
    interaktiv: 'resume-builder',
    keyingi: "Activities moduli tugadi. Keyingi: Suhbat moduli.",
    havolalar: [{ nom: 'Duke Admissions: Application materials and resumes', url: 'https://admissions.duke.edu/apply/' }],
    tekshirildi: '2026-12-11',
  },

  // ---------- 2-kurs, 7-modul: Suhbat ----------
  'yozish/7-1': {
    slug: 'suhbat-turlari-va-savollar',
    tushuntirish: [
      "Suhbat (interview) har universitetda bo'lmaydi. Qabul suhbati bitiruvchi yoki qabul vakili bilan bo‘lishi mumkin. Grant suhbati grant dasturiga, viza suhbati esa viza arizasiga tegishli. Ba'zilari ixtiyoriy, ba'zilari taklif bo'yicha. Qaysi universitetda qanday suhbat borligini rasmiy sahifadan tekshiring.",
      "Ko'p uchraydigan savollar: o'zingiz haqingizda gapirib bering; nega shu universitet; nima o'qimoqchisiz va nega; sizni nima qiziqtiradi; qiyinchilikni qanday yengdingiz; bizga savolingiz bormi. Har biriga dalillar inventaringizdan 1–2 voqea tayyorlang.",
      "Javoblar yodlangan matn emas, tayyorlangan nuqtalar bo'lsin. Oxirida suhbatdoshga beriladigan 2–3 ta aniq savol tayyorlang: bu qiziqishingizni ko'rsatadi.",
    ],
    misol: {
      matn: "Savol: \"Tell me about yourself.\" Nuqtalar: Toshkentdanman; fizika va dasturlash; robototexnika to'garagini tikladim; qishloqlar uchun oflayn ilova g'oyasi. Suhbatdoshga savol: \"What do students in your engineering program usually do in their first summer?\"",
      izoh: "Javob nuqtalar ko'rinishida, matn yodlanmagan. Mazmun namuna.",
    },
    mashq: "6 asosiy savolning har biriga 1–2 voqea va 3 nuqtali javob tayyorlang. Suhbatdoshga 3 ta savol yozing.",
    mashqQadamlari: [
      "Oltita savol uchun javobning asosiy fikrini bitta gapda yozing.",
      "Har javobda qisqa misol keltiring. «Bizga savolingiz bormi?» uchun o‘zingiz qiziqqan mavzuga oid savollar yozing.",
      "Javoblarni ovoz chiqarib, yozuvga qaramay ayting. Misol ortiqcha cho‘zilgan joyni qisqartiring.",
    ],
    mezonlar: [
      { id: 'savol', matn: "6 asosiy savolga nuqtali javob tayyor." },
      { id: 'voqea', matn: "Asosiy javoblarda aniq voqea bor." },
      { id: 'teskari', matn: "Suhbatdoshga 3 ta savol tayyor." },
    ],
    interaktiv: 'interview-prep',
    keyingi: "Keyingi darsda onlayn suhbat texnikasi.",
    havolalar: [{ nom: 'Yale Admissions: Interviews by invitation', url: 'https://admissions.yale.edu/interviews' }, { nom: 'MIT Admissions: What if an interview is unavailable?', url: 'https://mitadmissions.org/help/faq/interview-waived/' }],
    tekshirildi: '2026-12-11',
  },
  'yozish/7-2': {
    slug: 'onlayn-suhbat-texnikasi',
    tushuntirish: [
      "Suhbat onlayn bo‘lsa, taklifda yozilgan platformani ochib ko‘ring. Texnik tayyorgarlik: internet tezligi, zaxira variant (telefon interneti), quloqchin, kamera ko'z darajasida, yuz yorug' tomondan yoritilgan, orqa fon tinch.",
      "Vaqt zonasini ikki marta tekshiring: suhbat vaqti Toshkent vaqtida qachon ekanini yozib qo'ying. Taklifdagi sana va vaqt zonasini konvertorga birga kiriting. Platformani oldindan sinab ko‘ring va suhbatdan avval ulanish uchun vaqt qoldiring.",
      "Mashq: do'st yoki o'qituvchi bilan sinov suhbati o'tkazing va uni yozib oling (ikkala tomon rozi bo'lsa). Yozuvni ko'rib, tez gapirish, \"umm\" so'zlari va ko'z kontaktini tahlil qiling.",
    ],
    misol: {
      matn: "Suhbat: [universitet vaqti] = Toshkent vaqti 19:00. Tayyorgarlik: 18:30 internet va kamera sinovi, 18:50 ulanish. Zaxira: telefon interneti, suhbatdosh emaili qo'l ostida. Sinov suhbati: 2 marta, yozuvdan keyin javoblar 30% qisqartirildi.",
      izoh: "Vaqt zonasi va zaxira oldindan yozilgan.",
    },
    mashq: "Texnik tekshiruv ro'yxatini bajaring va kamida bitta sinov suhbatini o'tkazing. Uchta kuzatuv yozing va ulardan bittasini takroriy mashqda sinang. Yozuvga rozilik bo‘lmasa, suhbatdoshdan og‘zaki fikr oling.",
    mashqQadamlari: [
      "Taklifdagi sana, vaqt zonasi, havola va aloqa manzilini bir joyga yozing.",
      "Kamera, mikrofon, yorug‘lik va zaxira internetni sinang.",
      "Sinov javobidan uch kuzatuv oling. Bitta javobni qayta aytib, tanlagan o‘zgarishni tekshiring.",
    ],
    mezonlar: [
      { id: 'texnik', matn: "Internet, kamera, yorug'lik va zaxira tekshirilgan." },
      { id: 'vaqt', matn: "Suhbat vaqti Toshkent vaqtiga o'girilgan." },
      { id: 'sinov', matn: "Sinov suhbati o'tkazilgan va 3 ta xulosa yozilgan." },
    ],
    keyingi: "\"Yozish va hujjatlar\" kursi tugadi. Topshirish jarayonini kuzatish uchun 1-kurs \"Topshirish yo'llari\"ga qayting.",
    tekshirildi: '2026-12-11',
  },
};

/** Dars mazmuni kaliti */
export const darsKalit = (kurs: string, modul: number, tartib: number) => `${kurs}/${modul}-${tartib}`;
