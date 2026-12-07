// Top Admission: ikki yangi kurs tuzilmasi (master reja, muallif qarori 2026-12-07:
// https://claude.ai/artifact/SutPLdLMRccs5Smetjnd9g). Yangi kurslar ALOHIDA quriladi: eski 16 darsli kurs
// (`kurs.ts`, /uz/top-admission/kurs/) o'z joyida qoladi va Kurslar sahifasida uchinchi karta bo'lib turadi.
// Darslar hozircha reja (sahifada "Tez orada"); mazmun keyingi PR'larda `href` bilan qo'shiladi.

import { DARS_MAZMUNI, darsKalit, type DarsMazmun } from './kurslarDarslar.ts';

export type KursSlug = 'topshirish' | 'yozish';
export type ModulTuri = 'hamma' | 'yol';
/** Topshirish yo'li vositasidagi davlat id'lari (`topshirishYoli.ts` SAVOLLAR.davlat). */
export type Davlat = 'aqsh' | 'uk' | 'turkiya' | 'vengriya' | 'boshqa';

export interface Dars { nom: string; /** Dars sahifasi qurilganda (base'siz yo'l) */ href?: string; mazmun?: DarsMazmun }
export interface Modul { raqam: number; nom: string; turi: ModulTuri; davlatlar?: Davlat[]; darslar: Dars[] }
export interface Kurs { slug: KursSlug; raqam: number; nom: string; tavsif: string; organasiz: string[]; modullar: Modul[] }

const r = (nom: string): Dars => ({ nom });

export const KURSLAR: Kurs[] = [
  {
    slug: 'topshirish', raqam: 1, nom: "Topshirish yo'llari",
    tavsif: "Qayerga va qaysi platforma orqali topshirishni tanlang: Common App, UCAS, Kaplan, universitet portali yoki davlat granti. Har yo'l bosqichma-bosqich.",
    organasiz: ["O'zingizga mos topshirish yo'lini tanlash", "Common App, UCAS va pathway arizalari tartibi", 'Moliyaviy yordam va grantlarga ariza berish', 'Hujjatlar, offer va viza bosqichlari'],
    modullar: [
      { raqam: 0, nom: "Yo'lni tanlash", turi: 'hamma', darslar: [r("Qaysi yo'l kimga mos"), r("Universitetlar ro'yxatini tuzish"), r('Byudjet va grant asoslari'), r('Umumiy taqvim: qaysi oyda nima qilinadi')] },
      { raqam: 1, nom: 'Common App (AQSH)', turi: 'yol', davlatlar: ['aqsh'], darslar: [r('Hisob va profil'), r('Education va transkript'), r('Testlar: SAT, IELTS va test-optional'), r("Activities bo'limi"), r("Writing bo'limi"), r('ED, EA, RD va muddatlar'), r('Topshirish va universitet portallari')] },
      { raqam: 2, nom: 'Kaplan orqali qabul', turi: 'yol', davlatlar: ['aqsh', 'uk', 'boshqa'], darslar: [r('Xizmat qanday ishlaydi'), r('Hujjatlar va bosqichlar'), r('Taklifni baholash')] },
      { raqam: 3, nom: 'Kaplan International Pathways', turi: 'yol', davlatlar: ['aqsh', 'uk', 'boshqa'], darslar: [r('Foundation, Year One va pre-master'), r('Kirish va progression shartlari'), r("Pathway'dan universitetga"), r('Narx va xavflar')] },
      { raqam: 4, nom: 'UCAS (Buyuk Britaniya)', turi: 'yol', davlatlar: ['uk'], darslar: [r('UCAS Hub va tanlovlar'), r('Personal statement'), r('Referee va predicted grades'), r('Offer turlari'), r('Firm va insurance')] },
      { raqam: 5, nom: 'Portallar va davlat grantlari', turi: 'yol', davlatlar: ['turkiya', 'vengriya', 'boshqa'], darslar: [r("Universitetning o'z portali"), r('Türkiye Bursları va Stipendium Hungaricum'), r('Grant arizasi bosqichlari')] },
      { raqam: 6, nom: 'Moliyaviy yordam', turi: 'hamma', darslar: [r('Need-based va merit'), r('CSS Profile va ISFAA'), r('Moliyaviy hujjatlar'), r('Grant va stipendiya qidirish')] },
      { raqam: 7, nom: 'Hujjatlar', turi: 'hamma', darslar: [r('Transkript va attestat'), r('Tarjima va notarius'), r('Apostil'), r('Attestatni baholash (WES)'), r('Hujjatlar papkasi')] },
      { raqam: 8, nom: 'Qabul xatidan keyin', turi: 'hamma', darslar: [r("Offer'larni solishtirish va tanlash"), r('Depozit va rad etish xati'), r('I-20 va CAS'), r('Viza intervyusi')] },
    ],
  },
  {
    slug: 'yozish', raqam: 2, nom: 'Yozish va hujjatlar',
    tavsif: "Personal statement, supplemental, gap year va transfer esselari, tavsiyanoma, activities va CV. Har dars namuna, shablon va tekshiruv ro'yxati bilan.",
    organasiz: ["O'z hikoyangizni topish va personal statement yozish", '"Why this college", gap year va transfer esselari', "Tavsiyanomani to'g'ri so'rash va tayyorlash", 'Activities list, CV va suhbatga tayyorgarlik'],
    modullar: [
      { raqam: 1, nom: 'Hikoyani topish', turi: 'hamma', darslar: [r('Dalillar inventari'), r('Mavzu tanlash'), r('Klishe va xavfli mavzular')] },
      { raqam: 2, nom: 'Personal statement', turi: 'hamma', darslar: [r('Qoralamadan tahrirgacha'), r('Common App essay: tuzilish va ovoz'), r('UCAS personal statement')] },
      { raqam: 3, nom: 'Supplemental esselar', turi: 'hamma', darslar: [r('Supplemental nima va qanday o\'qiladi'), r('"Why this college"'), r('"Why this major"')] },
      { raqam: 4, nom: 'Maxsus esselar', turi: 'hamma', darslar: [r('Scholarship va grant esselari'), r('Gap year essesi'), r('Transfer essesi'), r('Additional information')] },
      { raqam: 5, nom: 'Tavsiyanomalar', turi: 'hamma', darslar: [r("Kimdan va qachon so'rash"), r('Oʻqituvchi uchun "brag sheet"'), r('Maslahatchi xati va School Report')] },
      { raqam: 6, nom: 'Activities, mukofotlar va CV', turi: 'hamma', darslar: [r('Activities list: tanlash va tavsif'), r('Honors va mukofotlar'), r('Bakalavr uchun resume')] },
      { raqam: 7, nom: 'Suhbat', turi: 'hamma', darslar: [r('Suhbat turlari va savollar'), r('Onlayn suhbat texnikasi')] },
    ],
  },
];

// Mazmuni bor darslarga sahifa havolasi (kurslarDarslar.ts).
for (const k of KURSLAR) for (const m of k.modullar) m.darslar.forEach((d, i) => {
  const mz = DARS_MAZMUNI[darsKalit(k.slug, m.raqam, i + 1)];
  if (mz) { d.href = `/uz/top-admission/kurslar/${k.slug}/${mz.slug}/`; d.mazmun = mz; }
});

export const darsSoni = (k: Kurs) => k.modullar.reduce((s, m) => s + m.darslar.length, 0);
export const tayyorSoni = (k: Kurs) => k.modullar.reduce((s, m) => s + m.darslar.filter((d) => d.href).length, 0);
