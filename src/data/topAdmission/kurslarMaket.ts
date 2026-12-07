// MAKET (2026-12-07): Top Admission ikki kursli tuzilma vizual prototipi. Master reja:
// https://claude.ai/artifact/SutPLdLMRccs5Smetjnd9g. Haqiqiy ma'lumot emas, sahifalar noindex.
export type ModulTuri = 'hamma' | 'yol';
export interface MaketModul { raqam: number; nom: string; turi: ModulTuri; yol?: string; darslar: string[] }
export interface MaketKurs { slug: string; raqam: number; nom: string; tavsif: string; organasiz: string[]; modullar: MaketModul[] }

export const TOPSHIRISH: MaketKurs = {
  slug: 'topshirish', raqam: 1, nom: "Topshirish yo'llari",
  tavsif: "Qayerga va qaysi platforma orqali topshirishni tanlang: Common App, UCAS, Kaplan, universitet portali yoki davlat granti. Har yo'l bosqichma-bosqich.",
  organasiz: ["O'zingizga mos topshirish yo'lini tanlash", "Common App, UCAS va pathway arizalarini to'ldirish", 'Moliyaviy yordam va grantlarga ariza berish', 'Hujjatlar, offer va viza bosqichlari'],
  modullar: [
    { raqam: 0, nom: "Yo'lni tanlash", turi: 'hamma', darslar: ["Qaysi yo'l kimga mos", "Universitetlar ro'yxatini tuzish", 'Byudjet va grant asoslari', 'Umumiy taqvim: qaysi oyda nima qilinadi'] },
    { raqam: 1, nom: 'Common App (AQSH)', turi: 'yol', yol: 'AQSH', darslar: ['Hisob va profil', 'Education va transkript', 'Testlar: SAT, IELTS, test-optional', "Activities bo'limi", "Writing bo'limi", 'ED, EA, RD va muddatlar', 'Topshirish va universitet portallari'] },
    { raqam: 2, nom: 'Kaplan orqali qabul', turi: 'yol', yol: 'Kaplan', darslar: ['Xizmat qanday ishlaydi', 'Hujjatlar va bosqichlar', 'Taklifni baholash'] },
    { raqam: 3, nom: 'Kaplan International Pathways', turi: 'yol', yol: 'Pathway', darslar: ['Foundation, Year One, pre-master', 'Kirish va progression shartlari', "Pathway'dan universitetga", 'Narx va xavflar'] },
    { raqam: 4, nom: 'UCAS (Buyuk Britaniya)', turi: 'yol', yol: 'UK', darslar: ['UCAS Hub va 5 tanlov', 'Personal statement', 'Referee va predicted grades', 'Offer turlari', 'Firm va insurance'] },
    { raqam: 5, nom: 'Portallar va davlat grantlari', turi: 'yol', yol: 'Grantlar', darslar: ["Universitetning o'z portali", 'Türkiye Bursları, Stipendium Hungaricum', 'Grant arizasi bosqichlari'] },
    { raqam: 6, nom: 'Moliyaviy yordam', turi: 'hamma', darslar: ['Need-based va merit', 'CSS Profile va ISFAA', 'Moliyaviy hujjatlar', 'Grant va stipendiya qidirish'] },
    { raqam: 7, nom: 'Hujjatlar', turi: 'hamma', darslar: ['Transkript va attestat', 'Tarjima va notarius', 'Apostil', 'Attestatni baholash (WES)', 'Hujjatlar papkasi'] },
    { raqam: 8, nom: 'Qabul xatidan keyin', turi: 'hamma', darslar: ["Offer'larni solishtirish", 'Depozit va rad etish xati', 'I-20 va CAS', 'Viza intervyusi', "Jo'nashdan oldingi ro'yxat"] },
  ],
};

export const YOZISH: MaketKurs = {
  slug: 'yozish', raqam: 2, nom: 'Yozish va hujjatlar',
  tavsif: "Personal statement, supplemental, gap year va transfer esselari, tavsiyanoma, activities va CV. Har dars namuna, shablon va tekshiruv ro'yxati bilan.",
  organasiz: ["O'z hikoyangizni topish va personal statement yozish", '"Why this college", gap year va transfer esselari', "Tavsiyanomani to'g'ri so'rash va tayyorlash", 'Activities list, CV va suhbatga tayyorgarlik'],
  modullar: [
    { raqam: 1, nom: 'Hikoyani topish', turi: 'hamma', darslar: ['Dalillar inventari', 'Mavzu tanlash', 'Klishe va xavfli mavzular'] },
    { raqam: 2, nom: 'Personal statement', turi: 'hamma', darslar: ['Common App essay: tuzilish va ovoz', 'UCAS personal statement', 'Qoralamadan tahrirgacha', "O'z-o'zini baholash"] },
    { raqam: 3, nom: 'Supplemental esselar', turi: 'hamma', darslar: ['"Why this college"', '"Why this major"', 'Qisqa javoblar va community'] },
    { raqam: 4, nom: 'Maxsus esselar', turi: 'hamma', darslar: ['Gap year essesi', 'Transfer essesi', 'Additional information', 'Scholarship va grant esselari'] },
    { raqam: 5, nom: 'Tavsiyanomalar', turi: 'hamma', darslar: ["Kimdan va qachon so'rash", 'O\'qituvchi uchun "brag sheet"', 'Maslahatchi xati va School Report', 'Tarjima va rasmiylashtirish', 'Odob qoidalari'] },
    { raqam: 6, nom: 'Activities, mukofotlar va CV', turi: 'hamma', darslar: ['Activities list: tanlash', 'Qisqa tavsif yozish', 'Honors va mukofotlar', 'Bakalavr uchun resume', 'Akademik CV asoslari'] },
    { raqam: 7, nom: 'Suhbat', turi: 'hamma', darslar: ['Suhbat turlari', "Ko'p beriladigan savollar", 'Onlayn suhbat texnikasi', 'Mashq va baholash'] },
  ],
};

export const darsSoni = (k: MaketKurs) => k.modullar.reduce((s, m) => s + m.darslar.length, 0);
// Namuna holat: o'quvchi AQSH yo'lini tanlagan, 0-modulni tugatgan.
export const NAMUNA_YOL = 'AQSH';
export const NAMUNA_BAJARILGAN: Record<string, number> = { 'topshirish-0': 4, 'topshirish-1': 2, 'yozish-1': 3, 'yozish-2': 1 };
