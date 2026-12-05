// Bino chiroqlari uchun har qavat vazifalari ro'yxati (itemId'lar). Progress moduli (src/lib/progress.ts) jami (total)ni
// faqat sahifalar registerItems bilan e'lon qilgan bandlardan biladi; bosh sahifa shu ro'yxatni e'lon qiladi.
// Yangi vazifa turi qo'shilsa, shu yerga qo'shiladi. Top Admission "chamadon-<yo'nalish id>", IELTS Writing taymeri,
// IELTS "tfng-<setId>" (True / False / Not Given swipe mashqi, /uz/ielts/mashq/tfng/),
// SAT "dars-<modul>" (interaktiv darsning hamma mashqi to'g'ri, DarsQolip),
// EYUF "suhbat-<N>" (har 5 ta tugagan Suhbat mashqi = bitta band, /uz/eyuf/suhbat-mashqi/).
import type { ProgressQavat } from '../lib/progress';
import { YOLLAR } from './topshirishYoli';
import { tfngToplamlar, tfngBandId } from './ielts/tfngToplamlar';
import { suhbatBandlari } from './eyuf/suhbatMashqi';
import { SAT_DARS_BANDLARI } from './satDarsBandlari';

export const QAVAT_BANDLARI: Record<ProgressQavat, string[]> = {
  navigator: [],
  'top-admission': Object.keys(YOLLAR).map((id) => `chamadon-${id}`),
  sat: SAT_DARS_BANDLARI,
  ielts: [
    'writing-task1', // Writing taymeri: Task 1 minimal so'zga vaqt ichida yetildi
    'writing-task2', // Writing taymeri: Task 2 minimal so'zga vaqt ichida yetildi
    ...tfngToplamlar.map((t) => tfngBandId(t.setId)),
  ],
  eyuf: suhbatBandlari,
};
