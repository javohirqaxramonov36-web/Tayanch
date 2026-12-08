// Navigator yo'l xaritasi qadamlari uchun sahifalar ro'yxati (1-qavat, o'zbekcha).
// Bu fayl faqat ma'lumot: node testlari ham o'qiydi, shuning uchun yol() yoki astro import qilinmaydi.
// "Tayyor"lik bu yerda yozilmaydi: build paytida src/pages ichida sahifa fayli bor-yo'qligidan
// hisoblanadi (YolXaritasi.astro). `manzil` bo'lmasa yoki `qurilmoqda: true` bo'lsa qadam "Tez orada".
// Matnlarda fakt yo'q: faqat sahifada nima qilinishi yozilgan.

export type Maqsad = 'top-admission' | 'sat' | 'ielts' | 'eyuf';

/** Maqsadlarning doimiy tartibi (kartalar va "boshqa maqsadlar" shu tartibda) */
export const MAQSADLAR: Maqsad[] = ['top-admission', 'sat', 'ielts', 'eyuf'];

export interface NavigatorSahifa {
  id: string;
  maqsad: Maqsad | 'umumiy';
  nomi: string;
  izoh: string;
  /** base'siz manzil: "/uz/sat/mashq/test/". Yo'q bo'lsa sahifa hali rejada */
  manzil?: string;
  /** Sahifa fayli bor, lekin "qavat qurilmoqda" ekrani: havola berilmaydi */
  qurilmoqda?: true;
}

export const navigatorSahifalar: NavigatorSahifa[] = [
  // 1-qavat
  { id: 'umumiy-muddatlar', maqsad: 'umumiy', nomi: 'Muddatlarni tekshiring', izoh: "Rasmiy muddatlar roʻyxati, manba va sana bilan.", manzil: '/uz/deadline/' },
  { id: 'umumiy-manbalar', maqsad: 'umumiy', nomi: 'Rasmiy manbalar', izoh: "Qoida va talablarni asl manbada oʻqing.", manzil: '/uz/manbalar/' },

  // 2-qavat: Top Admission
  { id: 'ta-kirish', maqsad: 'top-admission', nomi: 'Top Admission boʻlimini koʻring', izoh: "Boʻlimda nima borligi va qayerdan boshlash.", manzil: '/uz/top-admission/' },
  { id: 'ta-topshirish-yoli', maqsad: 'top-admission', nomi: "Topshirish yoʻlingizni tuzing", izoh: "Davlat va dastur boʻyicha umumiy qadamlar.", manzil: '/uz/top-admission/vosita/topshirish-yoli/' },
  { id: 'ta-zinapoya', maqsad: 'top-admission', nomi: 'Ariza zinapoyasi darsi', izoh: 'Ariza bosqichlarini tartib bilan mashq qiling.', manzil: '/uz/top-admission/qollanma/ariza-zinapoyasi/' },
  { id: 'ta-turkiye', maqsad: 'top-admission', nomi: 'Türkiye Bursları', izoh: "Yoʻnalish sahifasi: shartlar va hujjatlar.", manzil: '/uz/top-admission/turkiye-burslari/' },
  { id: 'ta-grantlar', maqsad: 'top-admission', nomi: 'Grantlar katalogi', izoh: "Davlat va daraja boʻyicha filtrlang, eng yaqin muddat birinchi.", manzil: '/uz/top-admission/grantlar/' },
  { id: 'ta-davlatlar', maqsad: 'top-admission', nomi: 'Davlatlarni taqqoslang', izoh: "Xarajat, til talabi va grant imkoniyati yonma-yon.", manzil: '/uz/top-admission/davlatlar/' },
  { id: 'ta-universitetlar', maqsad: 'top-admission', nomi: 'Menga mos universitet', izoh: "IELTS balingiz va byudjetingizni rasmiy talablar bilan solishtiring.", manzil: '/uz/top-admission/universitetlar/' },
  { id: 'ta-kurs', maqsad: 'top-admission', nomi: 'Top Admission kurslari', izoh: "Topshirish yo'llari (Common App, UCAS, Kaplan, grantlar) va yozish: esse, tavsiyanoma, CV, suhbat.", manzil: '/uz/top-admission/kurslar/' },

  // 3-qavat: SAT
  { id: 'sat-kirish', maqsad: 'sat', nomi: "SAT boʻlimini koʻring", izoh: "Boʻlimda nima borligi va qayerdan boshlash.", manzil: '/uz/sat/' },
  { id: 'sat-reja', maqsad: 'sat', nomi: 'SAT reja tuzgich', izoh: 'Imtihon sanasigacha haftalik reja.', manzil: '/uz/sat/vosita/reja/' },
  { id: 'sat-test', maqsad: 'sat', nomi: 'SAT mashq testi', izoh: 'Qisqa test: Reading & Writing va Math.', manzil: '/uz/sat/mashq/test/' },
  { id: 'sat-bank', maqsad: 'sat', nomi: 'SAT savol banki', izoh: "Mavzu boʻyicha savollar.", manzil: '/uz/sat/mashq/bank/' },
  { id: 'sat-natijalar', maqsad: 'sat', nomi: "Natijalaringizni koʻring", izoh: "Qaysi mavzuda koʻproq xato borligini toping.", manzil: '/uz/sat/vosita/natijalar/' },
  { id: 'sat-takrorlash', maqsad: 'sat', nomi: 'Xato daftarini takrorlang', izoh: 'Avvalgi xatolarni qayta yeching.', manzil: '/uz/sat/vosita/takrorlash/' },
  { id: 'sat-lugat', maqsad: 'sat', nomi: "SAT lugʻat kartalari", izoh: "Qisqa soʻz mashqi.", manzil: '/uz/sat/mashq/lugat/' },
  { id: 'sat-math-hajm', maqsad: 'sat', nomi: 'Math darsi: hajm', izoh: 'Interaktiv dars va mashqlar.', manzil: '/uz/sat/qollanma/math/hajm/' },
  { id: 'sat-math-grafik', maqsad: 'sat', nomi: 'Math darsi: funksiya grafiklari', izoh: 'Interaktiv dars va mashqlar.', manzil: '/uz/sat/qollanma/math/grafik/' },
  { id: 'sat-math-aylana', maqsad: 'sat', nomi: 'Math darsi: birlik aylana', izoh: 'Interaktiv dars va mashqlar.', manzil: '/uz/sat/qollanma/math/birlik-aylana/' },
  { id: 'sat-math-statistika', maqsad: 'sat', nomi: 'Math darsi: statistika', izoh: 'Interaktiv dars va mashqlar.', manzil: '/uz/sat/qollanma/math/statistika/' },
  { id: 'sat-rw-xato', maqsad: 'sat', nomi: 'R&W darsi: xatoni toping', izoh: 'Interaktiv dars va mashqlar.', manzil: '/uz/sat/qollanma/reading-writing/xatoni-toping/' },
  { id: 'sat-rw-dalil', maqsad: 'sat', nomi: 'R&W darsi: dalilni belgilang', izoh: 'Interaktiv dars va mashqlar.', manzil: '/uz/sat/qollanma/reading-writing/dalil/' },
  { id: 'sat-rw-otish', maqsad: 'sat', nomi: "R&W darsi: oʻtish soʻzlari", izoh: 'Interaktiv dars va mashqlar.', manzil: '/uz/sat/qollanma/reading-writing/otish-sozlari/' },
  { id: 'sat-rw-lugat', maqsad: 'sat', nomi: "R&W darsi: lugʻat kontekstda", izoh: 'Interaktiv dars va mashqlar.', manzil: '/uz/sat/qollanma/reading-writing/lugat-kontekstda/' },
  { id: 'sat-strategiya', maqsad: 'sat', nomi: 'SAT strategiya qoʻllanmasi', izoh: 'Imtihon kuni va vaqtni boshqarish.', manzil: '/uz/sat/qollanma/strategiya/' },
  { id: 'sat-vaqt', maqsad: 'sat', nomi: 'Vaqt va qayta topshirish', izoh: "Vaqtni taqsimlash va retake rejasi.", manzil: '/uz/sat/qollanma/vaqt/' },

  // 4-qavat: IELTS (faqat havola; IELTS fayllari o'zgartirilmaydi)
  { id: 'ielts-kirish', maqsad: 'ielts', nomi: "IELTS boʻlimini koʻring", izoh: "Boʻlimda nima borligi va qayerdan boshlash.", manzil: '/uz/ielts/' },
  { id: 'ielts-reja', maqsad: 'ielts', nomi: 'IELTS 30 kunlik reja', izoh: 'Uch savol asosida kunma-kun reja.', manzil: '/uz/ielts/vosita/reja/' },
  { id: 'ielts-reading', maqsad: 'ielts', nomi: "Reading qoʻllanmasi", izoh: 'Skimming, scanning va savol turlari.', manzil: '/uz/ielts/qollanma/reading/' },
  { id: 'ielts-tfng', maqsad: 'ielts', nomi: 'Reading darsi: True / False / Not Given', izoh: 'Interaktiv dars va mashqlar.', manzil: '/uz/ielts/qollanma/reading/tfng/' },
  { id: 'ielts-sarlavhalar', maqsad: 'ielts', nomi: 'Reading darsi: Matching headings', izoh: 'Interaktiv dars va mashqlar.', manzil: '/uz/ielts/qollanma/reading/sarlavhalar/' },
  { id: 'ielts-listening', maqsad: 'ielts', nomi: "Listening qoʻllanmasi", izoh: 'Audio bilan mashq.' },
  { id: 'ielts-writing', maqsad: 'ielts', nomi: "Writing Task 2 qoʻllanmasi", izoh: "Mezonlar, insho tuzilmasi va oʻzini tekshirish.", manzil: '/uz/ielts/qollanma/writing-task-2/' },
  { id: 'ielts-speaking', maqsad: 'ielts', nomi: "Speaking qoʻllanmasi", izoh: "Uch qism va oʻzingizni yozib eshitish.", manzil: '/uz/ielts/qollanma/speaking/' },

  // 5-qavat: EYUF
  { id: 'eyuf-kirish', maqsad: 'eyuf', nomi: "El-Yurt Umidi boʻlimi", izoh: 'Tanlov bosqichlari: hujjat, test, suhbat.', manzil: '/uz/eyuf/' },
  { id: 'eyuf-iq', maqsad: 'eyuf', nomi: 'IQ test', izoh: "Taymer bilan mashq va xatolar tahlili.", manzil: '/uz/eyuf/iq/' },
  { id: 'eyuf-reja', maqsad: 'eyuf', nomi: 'Tayyorgarlik rejasi', izoh: "Holatingiz va kunlik ishlar.", manzil: '/uz/eyuf/reja/' },
  { id: 'eyuf-mock', maqsad: 'eyuf', nomi: 'Test simulyatsiyasi', izoh: "Darajangizga mos bloklar va taymer.", manzil: '/uz/eyuf/mock/' },
  { id: 'eyuf-suhbat', maqsad: 'eyuf', nomi: 'Suhbatga tayyorgarlik', izoh: "Savol kartalari va oʻzingizni yozib eshitish.", manzil: '/uz/eyuf/suhbat/' },
  { id: 'eyuf-kurslar', maqsad: 'eyuf', nomi: 'El-Yurt Umidi kurslari', izoh: "Hujjat va esse boʻyicha bepul kirish kurslari.", manzil: '/uz/eyuf/kurslar/' },
];

/** id -> sahifa */
export const sahifaById = (id: string) => navigatorSahifalar.find((s) => s.id === id);
