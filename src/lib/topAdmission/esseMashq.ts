// Top Admission "Yozish va hujjatlar": Sawyer metodikasiga asoslangan interaktiv mashqlar uchun sof ma'lumot va funksiyalar.
// Saqlash faqat brauzerda: `tayanch:top-admission-esse-mashq` (mavjud progress kalitlariga tegilmaydi).
// Matnlar to'liq original, Ethan Sawyer'ning "College Essay Essentials" (2016) metodikasidan ilhomlanib yozilgan.

export const ESSE_MASHQ_KALIT = 'tayanch:top-admission-esse-mashq';

export type EsseInteraktivTur =
  | 'essence-objects'
  | 'core-values-type'
  | 'great-essay-test'
  | 'feelings-needs'
  | 'why-swap-test'
  | 'activities-counter'
  | 'interview-prep'
  | 'rec-request-builder'
  | 'brag-sheet-builder'
  | 'honors-builder'
  | 'resume-builder';

export type EsseYoli = 'A' | 'B' | 'C' | 'D';

export interface EsseTuriTavsif {
  kod: EsseYoli;
  nom: string;
  tuzilish: string;
  shior: string;
  reja: string[];
  maslahat: string;
}

export const ESSE_TURLARI: Record<EsseYoli, EsseTuriTavsif> = {
  A: {
    kod: 'A',
    nom: 'Type A — Qiyinchilik + aniq yo‘nalish',
    tuzilish: 'Voqeali (Narrative)',
    shior: 'Muammo va sizning qiziqishingiz bitta o‘zgarish hikoyasida birlashadi.',
    reja: [
      'Qiyinchilik va u sizga qanday ta’sir qilgani (hajmning ~1/3 qismi)',
      'Nimani o‘zgartirdingiz: harakatlar va qarorlar (~1/3 qismi)',
      'Bu tajribadan qaysi qadriyatlar shakllandi va nega shu sohani tanladingiz (~1/3 qismi)',
    ],
    maslahat: 'Kutilmagan qadriyatni qidiring: masalan, texnik loyiha faqat aniqlikni emas, tinglashni ham o‘rgatgan bo‘lishi mumkin.',
  },
  B: {
    kod: 'B',
    nom: 'Type B — Katta qiyinchilik yo‘q + aniq yo‘nalish',
    tuzilish: 'Montaj (yoki Voqeali + Montaj)',
    shior: 'Orqadan oldinga yozing: yaxshi mutaxassis qadriyatlaridan boshlab, ularni o‘zingizdagi sahnalarga bog‘lang.',
    reja: [
      'Sohangizdagi kuchli mutaxassisga xos 3–4 muhim qadriyatni tanlang',
      'Har bir qadriyatni kundalik hayotingizdagi kichik sahna bilan bog‘lang',
      'Har sahnadan «xo‘sh, bu nimani anglatadi?» degan yangi fikr chiqaring',
    ],
    maslahat: 'Faqat yutuqlarni sanab o‘tmang: har sahna sizning fikrlash uslubingiz qanday o‘sganini ko‘rsatsin.',
  },
  C: {
    kod: 'C',
    nom: 'Type C — Qiyinchilik bor + yo‘nalish hali noaniq',
    tuzilish: 'Voqeali (Narrative)',
    shior: 'Qiyinchilikning qurboni emas, undan o‘sib chiqqan inson sifatida yozing.',
    reja: [
      'Vaziyat va uning sizga qanday ta’sir qilgani (zarur kontekst)',
      'Ichki burilish: qanday qadamlar qo‘ydingiz va nimani tushundingiz',
      'Bugungi siz: bu tajriba hozirgi qarorlaringiz va qarashingizni qanday o‘zgartirdi',
    ],
    maslahat: 'Hali ichida yashayotgan og‘ir mavzudan ko‘ra, xulosa chiqara oladigan va yozishga tayyor bo‘lgan tajribani tanlang.',
  },
  D: {
    kod: 'D',
    nom: 'Type D — Katta qiyinchilik yo‘q + yo‘nalish hali noaniq',
    tuzilish: 'Montaj (mavzuviy)',
    shior: 'Bir nechta yorqin sahnani umumiy ko‘zoynak (g‘oya, buyum yoki ziddiyat) atrofida birlashtiring.',
    reja: [
      'Sizni turli tomondan ochadigan 4–5 xil sahna yoki detal yig‘ing',
      'Ularni birlashtiruvchi g‘oya toping (masalan, qadriyat, qarama-qarshilik yoki sevimli mashg‘ulot)',
      'Har bir paragraf siz haqingizda yangi qadriyatni ochsin va yakunda umumiy xulosaga kelsin',
    ],
    maslahat: 'Bitta sohani majburan tanlash shart emas — qiziqishlaringiz va qadriyatlar xilma-xilligi kuchingiz bo‘lishi mumkin.',
  },
};

export const QADRIYATLAR_ROYXATI: readonly string[] = [
  'Qiziquvchanlik',
  'Adolat',
  'Mas’uliyat',
  'Ijodkorlik',
  'Mustaqillik',
  'Hamkorlik',
  'Jasorat',
  'Halollik',
  'G‘amxo‘rlik',
  'Qat’iyat',
  'Ochiqlik',
  'Aniqlik',
  'Ustozlik',
  'Hamjamiyat',
  'Ozodlik',
  'Soddalik',
  'Tahlil',
  'Hurmat',
  'Sadoqat',
  'Ishonch',
  'Sabr',
  'Tashabbus',
  'Muvozanat',
  'Rivojlanish',
];

export const BUYUM_GOYALARI: readonly string[] = [
  'Har kuni ishlatadigan buyumingiz',
  'Oilaviy yoki bolalik xotirasi',
  'Qiyinchilikni eslatadigan detal',
  'Sizni kuldiradigan kichik narsa',
  'O‘qish yoki loyihangiz bilan bog‘liq buyum',
  'Odamlar sizni ko‘pincha nima bilan eslashadi',
];

export const HISSIYOTLAR_ROYXATI: readonly string[] = [
  'Xavotir',
  'Charchoq',
  'Hayajon',
  'Ranjish',
  'Tushunmovchilik',
  'Qo‘rquv',
  'Umid',
  'Qoniqish',
  'Hayrat',
  'G‘urur',
  'Yolg‘izlik',
  'Qiziqish',
];

export const EHTIYOJLAR_ROYXATI: readonly string[] = [
  'Tushunilish',
  'Xavfsizlik',
  'Mustaqillik',
  'Hurmat',
  'O‘sish',
  'Qo‘llab-quvvatlash',
  'Aniqlik',
  'Daxldorlik',
  'Halollik',
  'Ijod erkinligi',
  'Dam olish',
  'Ta’sir o‘tkazish',
];

export interface MezonBahosi {
  id: 'values' | 'vulnerability' | 'sowhat' | 'craft';
  nom: string;
  savol: string;
  maslahat: string;
}

export const BUYUK_ESSE_MEZONLARI: readonly MezonBahosi[] = [
  {
    id: 'values',
    nom: 'Qadriyatlar (Core Values)',
    savol: 'Esseda kamida 4–5 xil shaxsiy qadriyatingiz harakat orqali ko‘rinadimi?',
    maslahat: 'Sifatlarni shunchaki sanash o‘rniga, qaroringiz ko‘ringan bitta qisqa sahna qo‘shing.',
  },
  {
    id: 'vulnerability',
    nom: 'Ochiqlik (Vulnerability)',
    savol: 'Xato, ichki ziddiyat yoki haligacha o‘ylantirayotgan savol halol ochilganmi?',
    maslahat: 'Ideal «hammasi yaxshi tugadi» yakunidan qochib, hali nimani o‘rganayotganingizni yozing.',
  },
  {
    id: 'sowhat',
    nom: '“Xo‘sh, nima bo‘libdi?” (“So What”)',
    savol: 'Kamida 3 joyda voqeadan chuqurroq fikr yoki o‘zgargan qarashga o‘tilganmi?',
    maslahat: 'Har muhim paragrafdan keyin «Bu meni qanday o‘zgartirdi?» savoliga bir gap javob yozing.',
  },
  {
    id: 'craft',
    nom: 'Uslub va mahorat (Craft)',
    savol: 'Ovoz chiqarib o‘qiganda tabiiy eshitiladimi, ortiqcha so‘zlar qisqartirilganmi?',
    maslahat: 'Har paragrafning birinchi gapini alohida o‘qib, mantiqiy zanjirni tekshiring.',
  },
];

export const SUHBAT_SAVOLLARI: readonly { id: string; savol: string; izoh: string }[] = [
  { id: 'self', savol: '1. O‘zingiz haqingizda gapirib bering (Tell me about yourself).', izoh: '3 ta qisqa nuqta: kimligingiz, asosiy qiziqishingiz va 1 ta aniq loyiha.' },
  { id: 'college', savol: '2. Nega aynan shu universitet? (Why this university?)', izoh: 'Bitta aniq imkoniyatni o‘z tajribangiz bilan bog‘lang.' },
  { id: 'major', savol: '3. Nima o‘qimoqchisiz va nega? (Why this major?)', izoh: 'Qiziqishni tekshirgan bitta amaliy ishingizni eslang.' },
  { id: 'outside', savol: '4. Darsdan tashqari sizni nima qiziqtiradi?', izoh: 'Qaysi mashg‘ulotda o‘zingiz tashabbus ko‘rsatgansiz?' },
  { id: 'challenge', savol: '5. Qiyinchilikni qanday yengdingiz?', izoh: 'Xato yoki to‘siq → qo‘ygan qadam → o‘zgargan odat.' },
  { id: 'questions', savol: '6. Bizga savolingiz bormi?', izoh: 'Saytdan darrov topilmaydigan 2–3 ta jonli savol yozing.' },
];

export interface BuyumQator {
  buyum: string;
  izoh: string;
}

export interface FeelingsNeedsHolat {
  qiyinchilik: string;
  tasir: string;
  hissiyot: string;
  ehtiyoj: string;
  harakat: string;
  qadriyat: string;
}

export interface WhySwapHolat {
  universitet: string;
  imkoniyat: string;
  tajriba: string;
  reja: string;
  boshqaNom: string;
}

export interface ActivityHolat {
  lavozim: string;
  tashkilot: string;
  tavsif: string;
}

export interface TavsiyaXatHolat {
  kim: string;
  fan: string;
  yonalish: string;
  muddat: string;
  tizim: string;
  voqea: string;
  til: 'uz' | 'en';
}

export interface BragSheetHolat {
  tavsiyachi: string;
  universitetlar: string;
  muddatlar: string;
  voqea1: string;
  voqea2: string;
  voqea3: string;
  fazilat: string;
  faoliyat: string;
  tarjima: string;
}

export const MAX_MUKOFOT = 5;

export type MukofotDaraja = 'school' | 'regional' | 'national' | 'international';

export const MUKOFOT_DARAJALARI: readonly { id: MukofotDaraja; nom: string }[] = [
  { id: 'school', nom: 'School (Maktab)' },
  { id: 'regional', nom: 'State / Regional (Viloyat)' },
  { id: 'national', nom: 'National (Respublika)' },
  { id: 'international', nom: 'International (Xalqaro)' },
];

export interface MukofotQator {
  nom: string;
  daraja: MukofotDaraja;
  sinf: string;
}

export interface ResumeHolat {
  ism: string;
  aloqa: string;
  talim: string;
  testlar: string;
  faoliyatlar: string;
  mukofotlar: string;
  konikmalar: string;
  tillar: string;
}

export interface EsseMashqHolat {
  buyumlar: BuyumQator[];
  q10: string[];
  q5: string[];
  q3: string[];
  q1: string;
  qiyinchilik: boolean | null;
  yonalish: boolean | null;
  baholar: Partial<Record<MezonBahosi['id'], 0 | 1 | 2>>;
  nvc: FeelingsNeedsHolat;
  whySwap: WhySwapHolat;
  activity: ActivityHolat;
  suhbat: Record<string, string>;
  tavsiyaXat: TavsiyaXatHolat;
  bragSheet: BragSheetHolat;
  mukofotlar: MukofotQator[];
  resume: ResumeHolat;
}

export function boshEsseMashqHolat(): EsseMashqHolat {
  return {
    buyumlar: Array.from({ length: 5 }, () => ({ buyum: '', izoh: '' })),
    q10: [],
    q5: [],
    q3: [],
    q1: '',
    qiyinchilik: null,
    yonalish: null,
    baholar: {},
    nvc: {
      qiyinchilik: '',
      tasir: '',
      hissiyot: '',
      ehtiyoj: '',
      harakat: '',
      qadriyat: '',
    },
    whySwap: {
      universitet: '',
      imkoniyat: '',
      tajriba: '',
      reja: '',
      boshqaNom: '',
    },
    activity: {
      lavozim: '',
      tashkilot: '',
      tavsif: '',
    },
    suhbat: {},
    tavsiyaXat: {
      kim: '',
      fan: '',
      yonalish: '',
      muddat: '',
      tizim: 'Common App',
      voqea: '',
      til: 'uz',
    },
    bragSheet: {
      tavsiyachi: '',
      universitetlar: '',
      muddatlar: '',
      voqea1: '',
      voqea2: '',
      voqea3: '',
      fazilat: '',
      faoliyat: '',
      tarjima: '',
    },
    mukofotlar: Array.from({ length: MAX_MUKOFOT }, () => ({ nom: '', daraja: 'school' as MukofotDaraja, sinf: '11' })),
    resume: {
      ism: '',
      aloqa: '',
      talim: '',
      testlar: '',
      faoliyatlar: '',
      mukofotlar: '',
      konikmalar: '',
      tillar: '',
    },
  };
}

export function esseTuriniTop(qiyinchilik: boolean, yonalish: boolean): EsseYoli {
  if (qiyinchilik && yonalish) return 'A';
  if (!qiyinchilik && yonalish) return 'B';
  if (qiyinchilik && !yonalish) return 'C';
  return 'D';
}

function qator(v: unknown, max = 300): string {
  return typeof v === 'string' ? v.slice(0, max) : '';
}

function royxat(v: unknown, limit: number): string[] {
  if (!Array.isArray(v)) return [];
  const toza = v.filter((x): x is string => typeof x === 'string' && x.length > 0);
  return [...new Set(toza)].slice(0, limit);
}

/** Buzilgan yoki eski localStorage qiymatini xavfsiz shaklga keltiradi. */
export function esseMashqniTozala(x: unknown): EsseMashqHolat {
  const b = boshEsseMashqHolat();
  if (!x || typeof x !== 'object' || Array.isArray(x)) return b;
  const o = x as Record<string, unknown>;

  if (Array.isArray(o.buyumlar) && o.buyumlar.length > 0) {
    b.buyumlar = o.buyumlar.slice(0, 20).map((item) => {
      if (!item || typeof item !== 'object' || Array.isArray(item)) return { buyum: '', izoh: '' };
      const r = item as Record<string, unknown>;
      return { buyum: qator(r.buyum, 120), izoh: qator(r.izoh, 240) };
    });
    while (b.buyumlar.length < 5) b.buyumlar.push({ buyum: '', izoh: '' });
  }

  b.q10 = royxat(o.q10, 10);
  b.q5 = royxat(o.q5, 5).filter((q) => b.q10.includes(q));
  b.q3 = royxat(o.q3, 3).filter((q) => b.q5.includes(q));
  b.q1 = typeof o.q1 === 'string' && b.q3.includes(o.q1) ? o.q1 : '';

  b.qiyinchilik = typeof o.qiyinchilik === 'boolean' ? o.qiyinchilik : null;
  b.yonalish = typeof o.yonalish === 'boolean' ? o.yonalish : null;

  if (o.baholar && typeof o.baholar === 'object' && !Array.isArray(o.baholar)) {
    const bm = o.baholar as Record<string, unknown>;
    for (const m of BUYUK_ESSE_MEZONLARI) {
      const v = bm[m.id];
      if (v === 0 || v === 1 || v === 2) b.baholar[m.id] = v;
    }
  }

  if (o.nvc && typeof o.nvc === 'object' && !Array.isArray(o.nvc)) {
    const n = o.nvc as Record<string, unknown>;
    b.nvc = {
      qiyinchilik: qator(n.qiyinchilik),
      tasir: qator(n.tasir),
      hissiyot: qator(n.hissiyot, 80),
      ehtiyoj: qator(n.ehtiyoj, 80),
      harakat: qator(n.harakat),
      qadriyat: qator(n.qadriyat, 120),
    };
  }

  if (o.whySwap && typeof o.whySwap === 'object' && !Array.isArray(o.whySwap)) {
    const w = o.whySwap as Record<string, unknown>;
    b.whySwap = {
      universitet: qator(w.universitet, 120),
      imkoniyat: qator(w.imkoniyat, 200),
      tajriba: qator(w.tajriba, 300),
      reja: qator(w.reja, 300),
      boshqaNom: qator(w.boshqaNom, 120),
    };
  }

  if (o.activity && typeof o.activity === 'object' && !Array.isArray(o.activity)) {
    const a = o.activity as Record<string, unknown>;
    b.activity = {
      lavozim: qator(a.lavozim, 100),
      tashkilot: qator(a.tashkilot, 160),
      tavsif: qator(a.tavsif, 240),
    };
  }

  if (o.suhbat && typeof o.suhbat === 'object' && !Array.isArray(o.suhbat)) {
    const s = o.suhbat as Record<string, unknown>;
    for (const q of SUHBAT_SAVOLLARI) {
      const v = qator(s[q.id], 400);
      if (v) b.suhbat[q.id] = v;
    }
  }

  if (o.tavsiyaXat && typeof o.tavsiyaXat === 'object' && !Array.isArray(o.tavsiyaXat)) {
    const t = o.tavsiyaXat as Record<string, unknown>;
    b.tavsiyaXat = {
      kim: qator(t.kim, 120),
      fan: qator(t.fan, 120),
      yonalish: qator(t.yonalish, 120),
      muddat: qator(t.muddat, 80),
      tizim: qator(t.tizim, 80) || 'Common App',
      voqea: qator(t.voqea, 300),
      til: t.til === 'en' ? 'en' : 'uz',
    };
  }

  if (o.bragSheet && typeof o.bragSheet === 'object' && !Array.isArray(o.bragSheet)) {
    const bs = o.bragSheet as Record<string, unknown>;
    b.bragSheet = {
      tavsiyachi: qator(bs.tavsiyachi, 120),
      universitetlar: qator(bs.universitetlar, 240),
      muddatlar: qator(bs.muddatlar, 160),
      voqea1: qator(bs.voqea1, 320),
      voqea2: qator(bs.voqea2, 320),
      voqea3: qator(bs.voqea3, 320),
      fazilat: qator(bs.fazilat, 200),
      faoliyat: qator(bs.faoliyat, 280),
      tarjima: qator(bs.tarjima, 160),
    };
  }

  if (Array.isArray(o.mukofotlar) && o.mukofotlar.length > 0) {
    const ruxsatDaraja: readonly string[] = ['school', 'regional', 'national', 'international'];
    b.mukofotlar = o.mukofotlar.slice(0, MAX_MUKOFOT).map((item) => {
      if (!item || typeof item !== 'object' || Array.isArray(item)) {
        return { nom: '', daraja: 'school' as MukofotDaraja, sinf: '11' };
      }
      const r = item as Record<string, unknown>;
      const daraja = typeof r.daraja === 'string' && ruxsatDaraja.includes(r.daraja)
        ? (r.daraja as MukofotDaraja)
        : 'school';
      return {
        nom: qator(r.nom, 140),
        daraja,
        sinf: qator(r.sinf, 20) || '11',
      };
    });
    while (b.mukofotlar.length < MAX_MUKOFOT) {
      b.mukofotlar.push({ nom: '', daraja: 'school', sinf: '11' });
    }
  }

  if (o.resume && typeof o.resume === 'object' && !Array.isArray(o.resume)) {
    const rm = o.resume as Record<string, unknown>;
    b.resume = {
      ism: qator(rm.ism, 120),
      aloqa: qator(rm.aloqa, 200),
      talim: qator(rm.talim, 320),
      testlar: qator(rm.testlar, 200),
      faoliyatlar: qator(rm.faoliyatlar, 600),
      mukofotlar: qator(rm.mukofotlar, 400),
      konikmalar: qator(rm.konikmalar, 240),
      tillar: qator(rm.tillar, 200),
    };
  }

  return b;
}

export function bahoXulosasi(baholar: EsseMashqHolat['baholar']): {
  jami: number;
  max: number;
  bajarildi: number;
  engZaif: MezonBahosi | null;
  matn: string;
} {
  const max = BUYUK_ESSE_MEZONLARI.length * 2;
  let jami = 0;
  let bajarildi = 0;
  let engZaif: MezonBahosi | null = null;
  let minVal = 3;

  for (const m of BUYUK_ESSE_MEZONLARI) {
    const v = baholar[m.id];
    if (v === 0 || v === 1 || v === 2) {
      jami += v;
      bajarildi++;
      if (v < minVal) {
        minVal = v;
        engZaif = m;
      }
    }
  }

  if (bajarildi < BUYUK_ESSE_MEZONLARI.length) {
    return {
      jami,
      max,
      bajarildi,
      engZaif: null,
      matn: `${BUYUK_ESSE_MEZONLARI.length} ta mezondan ${bajarildi} tasiga baho qo‘yildi.`,
    };
  }
  if (jami >= 7) {
    return { jami, max, bajarildi, engZaif: null, matn: 'Kuchli asos bor. Endi ovoz chiqarib o‘qib, oxirgi sayqallashni bajaring.' };
  }
  if (jami >= 4) {
    return { jami, max, bajarildi, engZaif, matn: `Yaxshi yo‘nalish. Avvalo «${engZaif?.nom}» mezonini kuchaytiring.` };
  }
  return { jami, max, bajarildi, engZaif, matn: `Qoralamani chuqurlashtirish kerak. Birinchi qadam: «${engZaif?.nom}».` };
}

export function nvcGapYasa(nvc: FeelingsNeedsHolat): string {
  const q = nvc.qiyinchilik.trim();
  const h = nvc.hissiyot.trim();
  const e = nvc.ehtiyoj.trim();
  if (!q && !h && !e) return '';
  return `«${q || '...'}» bilan yuzlashganimda, o‘zimni ${h.toLowerCase() || '...'} his qildim, chunki menga ${e.toLowerCase() || '...'} kerak edi.`;
}

export function whySwapGapYasa(w: WhySwapHolat, almashtir = false): string {
  const nom = (almashtir ? w.boshqaNom : w.universitet).trim();
  const imk = w.imkoniyat.trim();
  const taj = w.tajriba.trim();
  const reja = w.reja.trim();
  if (!nom && !imk && !taj && !reja) return '';
  return `${taj || '[Avvalgi tajribangiz]'} dan so‘ng, ${nom || '[Universitet]'} dagi ${imk || '[aniq kurs/loyiha]'} orqali ${reja || '[u yerda qilmoqchi bo‘lgan ishingiz]'}.`;
}

export function activitiesTekshir(a: ActivityHolat): {
  lavozimLen: number;
  tashkilotLen: number;
  tavsifLen: number;
  ok: boolean;
  raqamBor: boolean;
} {
  const lavozimLen = a.lavozim.length;
  const tashkilotLen = a.tashkilot.length;
  const tavsifLen = a.tavsif.length;
  return {
    lavozimLen,
    tashkilotLen,
    tavsifLen,
    ok: lavozimLen <= 50 && tashkilotLen <= 100 && tavsifLen <= 150,
    raqamBor: /\d/.test(a.tavsif),
  };
}

export function tavsiyaXatiYasa(t: TavsiyaXatHolat): string {
  const kim = t.kim.trim() || (t.til === 'en' ? 'Teacher / Counselor' : 'ustoz');
  const fan = t.fan.trim();
  const yonalish = t.yonalish.trim();
  const muddat = t.muddat.trim();
  const tizim = t.tizim.trim() || 'Common App';
  const voqea = t.voqea.trim();

  if (t.til === 'en') {
    const lines = [
      `Subject: Recommendation Letter Request — ${yonalish || 'University Application'}`,
      '',
      `Dear ${kim},`,
      '',
      `I hope you are doing well. I am applying to university${yonalish ? ` for ${yonalish}` : ''} via ${tizim}, and I would be truly grateful if you would consider writing a letter of recommendation for me.`,
    ];
    if (fan || voqea) {
      lines.push(
        '',
        voqea
          ? `Your perspective means a lot to me${fan ? ` from ${fan}` : ''}, especially regarding ${voqea}.`
          : `Your perspective from ${fan} means a lot to my application.`,
      );
    }
    lines.push(
      '',
      `The earliest deadline is ${muddat || '[date]'}. If you agree, I will send you a short brag sheet with my target universities, deadlines, and a few reminders from class before submitting the invite in ${tizim}.`,
      '',
      'Thank you very much for your time and support.',
      '',
      'Best regards,',
      '[Your Name]',
    );
    return lines.join('\n');
  }

  const lines = [
    `Mavzu: Tavsiyanoma xati bo‘yicha murojaat — ${yonalish || 'Universitet arizasi'}`,
    '',
    `Assalomu alaykum, hurmatli ${kim}!`,
    '',
    `Men ${tizim} orqali universitetga${yonalish ? ` (${yonalish} yo‘nalishiga)` : ''} hujjat topshiryapman. Agar vaqtingiz va imkoningiz bo‘lsa, men uchun tavsiyanoma xati yozib bera olasizmi?`,
  ];
  if (fan || voqea) {
    lines.push(
      '',
      voqea
        ? `${fan ? `${fan} darslaringizdagi` : 'Birgalikdagi'} tajribamiz, xususan ${voqea} sizning fikringizni arizam uchun juda muhim qiladi.`
        : `${fan} bo‘yicha sizning bahoyingiz va fikringiz arizam uchun juda muhim.`,
    );
  }
  lines.push(
    '',
    `Eng yaqin topshirish muddati: ${muddat || '[sana]'}. Rozilik bersangiz, ${tizim} orqali taklif yuborishdan oldin qisqa brag sheet (universitetlar, muddatlar va bir nechta eslatma voqealar) yuboraman.`,
    '',
    'Vaqtingiz va qo‘llab-quvvatlashingiz uchun oldindan katta rahmat!',
    '',
    'Hurmat bilan,',
    '[Ismingiz]',
  );
  return lines.join('\n');
}

export function bragSheetSanoq(b: BragSheetHolat): number {
  const fields = [b.tavsiyachi, b.universitetlar, b.muddatlar, b.voqea1, b.voqea2, b.fazilat, b.faoliyat, b.tarjima];
  return fields.filter((v) => v.trim().length > 0).length;
}

export function mukofotSanoq(mukofotlar: readonly MukofotQator[]): number {
  return mukofotlar.filter((m) => m.nom.trim().length > 0).length;
}

export function mukofotDarajaNomi(id: MukofotDaraja): string {
  return MUKOFOT_DARAJALARI.find((d) => d.id === id)?.nom ?? id;
}

export function resumeSanoq(r: ResumeHolat): number {
  const fields = [r.ism, r.aloqa, r.talim, r.testlar, r.faoliyatlar, r.mukofotlar, r.konikmalar, r.tillar];
  return fields.filter((v) => v.trim().length > 0).length;
}

export function resumeMatniYasa(r: ResumeHolat): string {
  const qatorlar: string[] = [];
  if (r.ism.trim()) qatorlar.push(r.ism.trim().toUpperCase());
  if (r.aloqa.trim()) qatorlar.push(r.aloqa.trim());
  const bolim = (sarlavha: string, qiymat: string) => {
    if (!qiymat.trim()) return;
    if (qatorlar.length) qatorlar.push('');
    qatorlar.push(`${sarlavha}:`);
    qatorlar.push(qiymat.trim());
  };
  bolim('EDUCATION', r.talim);
  bolim('TESTS', r.testlar);
  bolim('ACTIVITIES & LEADERSHIP', r.faoliyatlar);
  bolim('HONORS & AWARDS', r.mukofotlar);
  bolim('SKILLS', r.konikmalar);
  bolim('LANGUAGES', r.tillar);
  return qatorlar.length ? qatorlar.join('\n') : 'Resume maydonlari hali to‘ldirilmagan.';
}

/** Nusxalash tugmasi uchun toza matn tayyorlaydi. */
export function esseMatniniYig(tur: EsseInteraktivTur, holat: EsseMashqHolat): string {
  if (tur === 'essence-objects') {
    const toldirilgan = holat.buyumlar.filter((x) => x.buyum.trim() || x.izoh.trim());
    if (!toldirilgan.length) return 'Essence Objects ro‘yxati hali bo‘sh.';
    const qatorlar = toldirilgan.map((x, i) => `${i + 1}. ${x.buyum.trim() || '—'}${x.izoh.trim() ? ` — ${x.izoh.trim()}` : ''}`);
    return ['Essence Objects (Muhim buyumlar ro‘yxati):', ...qatorlar].join('\n');
  }

  if (tur === 'core-values-type') {
    const qismlar: string[] = [];
    if (holat.q10.length) qismlar.push(`Top 10 qadriyat: ${holat.q10.join(', ')}`);
    if (holat.q5.length) qismlar.push(`Top 5 qadriyat: ${holat.q5.join(', ')}`);
    if (holat.q3.length) qismlar.push(`Top 3 qadriyat: ${holat.q3.join(', ')}`);
    if (holat.q1) qismlar.push(`#1 asosiy qadriyat: ${holat.q1}`);
    if (holat.qiyinchilik !== null && holat.yonalish !== null) {
      const yol = ESSE_TURLARI[esseTuriniTop(holat.qiyinchilik, holat.yonalish)];
      qismlar.push('', `Tavsiya etilgan esse turi: ${yol.nom}`, `Tuzilish: ${yol.tuzilish}`, ...yol.reja.map((r, i) => `${i + 1}. ${r}`));
    }
    return qismlar.length ? qismlar.join('\n') : 'Qadriyatlar va esse turi hali tanlanmagan.';
  }

  if (tur === 'great-essay-test') {
    const xulosa = bahoXulosasi(holat.baholar);
    const javobNomi = (v: 0 | 1 | 2 | undefined) => (v === 2 ? 'Aniq' : v === 1 ? 'Qisman' : v === 0 ? 'Yo‘q' : '—');
    const qatorlar = BUYUK_ESSE_MEZONLARI.map((m) => `- ${m.nom}: ${javobNomi(holat.baholar[m.id])}`);
    return ['Great College Essay Test (O‘z-o‘zini tekshiruv):', ...qatorlar, `Natija: ${xulosa.jami}/${xulosa.max} — ${xulosa.matn}`].join('\n');
  }

  if (tur === 'feelings-needs') {
    const n = holat.nvc;
    const qatorlar = [
      'Feelings & Needs (6 ustunli tahlil):',
      `1. Qiyinchilik: ${n.qiyinchilik.trim() || '—'}`,
      `2. Ta’sir: ${n.tasir.trim() || '—'}`,
      `3. Hissiyot: ${n.hissiyot.trim() || '—'}`,
      `4. Ehtiyoj: ${n.ehtiyoj.trim() || '—'}`,
      `5. Nima qildim: ${n.harakat.trim() || '—'}`,
      `6. Qadriyat / saboq: ${n.qadriyat.trim() || '—'}`,
    ];
    const gap = nvcGapYasa(n);
    if (gap) qatorlar.push('', `Gap shabloni: ${gap}`);
    return qatorlar.join('\n');
  }

  if (tur === 'why-swap-test') {
    const asl = whySwapGapYasa(holat.whySwap, false);
    return [
      'Why this college (Swap Test):',
      asl || 'Maydonlar hali to‘ldirilmagan.',
      holat.whySwap.boshqaNom.trim() ? `Almashtirib ko‘rilgan universitet: ${holat.whySwap.boshqaNom.trim()}` : '',
    ].filter(Boolean).join('\n');
  }

  if (tur === 'activities-counter') {
    const a = holat.activity;
    const t = activitiesTekshir(a);
    return [
      'Common App Activity qoralamasi:',
      `Position (${t.lavozimLen}/50): ${a.lavozim.trim() || '—'}`,
      `Organization (${t.tashkilotLen}/100): ${a.tashkilot.trim() || '—'}`,
      `Description (${t.tavsifLen}/150): ${a.tavsif.trim() || '—'}`,
    ].join('\n');
  }

  if (tur === 'rec-request-builder') {
    return tavsiyaXatiYasa(holat.tavsiyaXat);
  }

  if (tur === 'brag-sheet-builder') {
    const b = holat.bragSheet;
    const voqealar = [b.voqea1, b.voqea2, b.voqea3].map((v) => v.trim()).filter(Boolean);
    return [
      `Brag sheet${b.tavsiyachi.trim() ? ` (${b.tavsiyachi.trim()} uchun)` : ''}:`,
      `Universitetlar va yo‘nalish: ${b.universitetlar.trim() || '—'}`,
      `Muddatlar va tizim: ${b.muddatlar.trim() || '—'}`,
      `Aniq voqealar:`,
      ...(voqealar.length ? voqealar.map((v, i) => `  ${i + 1}. ${v}`) : ['  —']),
      `Ta’kidlanadigan fazilatlar: ${b.fazilat.trim() || '—'}`,
      `Asosiy faoliyatlar / yutuqlar: ${b.faoliyat.trim() || '—'}`,
      `Til / tarjima izohi: ${b.tarjima.trim() || '—'}`,
    ].join('\n');
  }

  if (tur === 'honors-builder') {
    const toldi = holat.mukofotlar.filter((m) => m.nom.trim());
    if (!toldi.length) return 'Common App Honors & Awards ro‘yxati hali bo‘sh.';
    return [
      `Common App Honors & Awards (${toldi.length}/${MAX_MUKOFOT}):`,
      ...toldi.map((m, i) => `${i + 1}. ${m.nom.trim()} — ${mukofotDarajaNomi(m.daraja)} (${m.sinf}-sinf)`),
    ].join('\n');
  }

  if (tur === 'resume-builder') {
    return resumeMatniYasa(holat.resume);
  }

  const javoblar = SUHBAT_SAVOLLARI.map((q) => `${q.savol}\n${holat.suhbat[q.id]?.trim() || '—'}`);
  return ['Suhbat tayyorgarligi (6 asosiy savol):', '', ...javoblar].join('\n\n');
}
