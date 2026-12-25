// Top Admission: "Mening ro'yxatim" (shaxsiy ro'yxat va oylik reja) sof mantig'i.
// Build paytida nomzodlar tayyorlanadi (universitetlar + ko'rinadigan grantlar), brauzerda shu funksiya bilan saralanadi.
// Qoida: guruhlar FAQAT tasdiqlangan talablardan (universitetMoslik.moslik). Qabul ehtimoli hisoblanmaydi:
// "reach/match/safety" yo'q, chunki rasmiy qabul foizlari bazada yo'q (muallif qarori 2026-12-06).
import { moslik, type UniXulosa } from './universitetMoslik.ts';
import { kunFarqi } from '../muddat.ts';

export type NomzodTuri = 'universitet' | 'grant';
export type RoyxatGuruh = 'mos' | 'yaqin' | 'tekshirish';

export interface Nomzod {
  tur: NomzodTuri;
  slug: string;
  nom: string;
  davlat: string;
  davlatNom: string;
  daraja: 'bakalavr' | 'magistr' | 'ikkalasi';
  /** Tasdiqlangan deadline YYYY-MM-DD yoki null */
  sana: string | null;
  /** Tasdiqlangan deadline matni (sana bo'lmasa ham, masalan "Regular Decision: 1-yanvar") yoki null */
  muddatMatn: string | null;
  /** Rasmiy havola (https) */
  havola: string;
  /** Faqat universitet: moslik uchun xulosa */
  xulosa?: UniXulosa;
  /** Faqat grant: "to'liq qoplaydi" tasdiqlangan */
  toliq?: boolean;
  /** Grant bo‘yicha tekshirilgan izoh; raqamli talab sifatida talqin qilinmaydi. */
  tilTalabi?: string | null;
  tolovTalabi?: string | null;
}

/** Topshirish yo'li javoblari (variant id'lari, src/data/topshirishYoli.ts). */
export interface YolJavob {
  davlat?: string;
  daraja?: string;
  grant?: string;
}

export interface RoyxatKirish {
  javob: YolJavob;
  ielts: number | null;
  byudjet: number | null;
}

export interface RoyxatQator {
  n: Nomzod;
  guruh: RoyxatGuruh;
  /** Qisqa sabab (ekranda) */
  sabab: string;
}

export const ROYXAT_MAKS = 12;
/** "Yaqin": IELTS bali talabdan shu qadar kam bo'lsa (0.5 ball, bitta qadam). */
export const YAQIN_IELTS = 0.5;

const ASOSIY_DAVLATLAR: Record<string, string> = { aqsh: 'aqsh', uk: 'buyuk-britaniya', turkiya: 'turkiya', vengriya: 'vengriya' };

export function davlatMosmi(javob: string | undefined, davlat: string): boolean {
  if (!javob) return true;
  if (javob === 'boshqa') return !Object.values(ASOSIY_DAVLATLAR).includes(davlat);
  const d = ASOSIY_DAVLATLAR[javob];
  return d ? d === davlat : true;
}

export function darajaMosmi(javob: string | undefined, daraja: Nomzod['daraja']): boolean {
  if (javob === 'bak') return daraja !== 'magistr';
  if (javob === 'mag') return daraja !== 'bakalavr';
  return true;
}

/** Bitta nomzodning guruhi; null = ro'yxatga kirmaydi. */
export function guruhla(n: Nomzod, k: RoyxatKirish, bugun: string): RoyxatQator | null {
  if (!davlatMosmi(k.javob.davlat, n.davlat) || !darajaMosmi(k.javob.daraja, n.daraja)) return null;
  if (n.sana && kunFarqi(bugun, n.sana) < 0) return null; // muddat o'tgan
  const grantKerak = k.javob.grant === 'toliq' || k.javob.grant === 'qisman';

  if (n.tur === 'grant') {
    if (k.javob.grant === 'toliq' && !n.toliq) return null;
    // A future deadline and funding coverage do not establish individual eligibility.
    // The catalog has no structured, complete grant-specific eligibility inputs.
    const qismlar = ['Daraja va davlat bo‘yicha tanlangan variant; shaxsiy talablar tekshirilmagan (IELTS, byudjet, boshqa shartlar).'];
    if (n.toliq) qismlar.push('To‘liq qamrov faqat grant g‘oliblariga.');
    if (!n.sana) qismlar.push('Aniq muddat sanasini rasmiy sahifadan tekshiring.');
    if (n.tilTalabi) qismlar.push(`Til: ${n.tilTalabi}`);
    if (n.tolovTalabi) qismlar.push(`Ariza to‘lovi: ${n.tolovTalabi}`);
    return { n, guruh: 'tekshirish', sabab: qismlar.join(' ') };
  }

  const x = n.xulosa;
  if (!x) return null;
  if (grantKerak && x.yordam === false) return null;
  const m = moslik(x, { davlatlar: [], ielts: k.ielts, byudjet: k.byudjet, yordam: grantKerak, faqatMos: false });
  if (m.guruh === 'yashirin') return null;
  if (m.guruh === 'tekshirilmoqda') return { n, guruh: 'tekshirish', sabab: 'Rasmiy IELTS, xarajat yoki tanlangan moliyaviy yordam sharti yetarlicha tasdiqlanmagan.' };
  if (m.guruh === 'mos') {
    if (k.ielts === null && x.ielts !== null) {
      return { n, guruh: 'tekshirish', sabab: `Rasmiy IELTS talabi ${x.ielts.toFixed(1)}: balingizni kiritsangiz solishtiriladi` };
    }
    if (k.javob.grant === 'toliq') {
      return { n, guruh: 'tekshirish', sabab: 'Moliyaviy yordam mavjudligi to‘liq grant berilishini anglatmaydi. Shaxsiy grant shartlarini tekshiring.' };
    }
    const qismlar: string[] = [];
    if (k.ielts !== null && x.ielts !== null) qismlar.push(`IELTS umumiy bali kamida ${x.ielts.toFixed(1)}`);
    if (k.byudjet !== null && x.xarajatUsd !== null) qismlar.push(`taxminiy yillik xarajat ${x.xarajatUsd.toLocaleString('en-US')} USD kiritilgan byudjet ichida`);
    if (!qismlar.length) return { n, guruh: 'tekshirish', sabab: 'Solishtirish uchun IELTS yoki byudjetni kiriting; boshqa qabul talablari alohida tekshiriladi.' };
    const qolgan = k.byudjet === null ? ' Byudjet kiritilmagan.' : '';
    return { n, guruh: 'mos', sabab: `Kiritilgan mezonlar: ${qismlar.join(', ')}.${qolgan} Bu to‘liq qabulga moslik emas; bo‘lim ballari, hujjatlar va boshqa shartlarni tekshiring.` };
  }
  // "yetmaydi": faqat bitta kichik farq bo'lsa "yaqin", aks holda ro'yxatga kirmaydi.
  const ieltsFarq = m.ieltsPast && k.ielts !== null && x.ielts !== null ? x.ielts - k.ielts : 0;
  if (m.ieltsPast && !m.qimmat && ieltsFarq <= YAQIN_IELTS) {
    return { n, guruh: 'yaqin', sabab: `IELTS talabi ${x.ielts!.toFixed(1)}, sizda ${k.ielts!.toFixed(1)}` };
  }
  if (m.qimmat && !m.ieltsPast) return { n, guruh: 'yaqin', sabab: 'Xarajat byudjetdan oshadi' };
  return null;
}

const GURUH_TARTIB: Record<RoyxatGuruh, number> = { mos: 0, yaqin: 1, tekshirish: 2 };

/**
 * Ro'yxat: guruh tartibi (mos, yaqin, tekshirish), guruh ichida eng yaqin muddat, sanasizlar oxirida, keyin nom.
 * Universitet va grant aralash; ko'pi bilan ROYXAT_MAKS ta.
 */
export function royxatTuz(nomzodlar: readonly Nomzod[], k: RoyxatKirish, bugun: string, maks = ROYXAT_MAKS): RoyxatQator[] {
  return nomzodlar
    .map((n) => guruhla(n, k, bugun))
    .filter((q): q is RoyxatQator => q !== null)
    .sort((a, b) =>
      GURUH_TARTIB[a.guruh] - GURUH_TARTIB[b.guruh]
      || (a.n.sana ?? '9999') .localeCompare(b.n.sana ?? '9999')
      || a.n.nom.localeCompare(b.n.nom, 'uz'))
    .slice(0, maks);
}

export interface RejaBand { oy: string; ishlar: string[] }

/** YYYY-MM dan n oy oldingi YYYY-MM. */
export function oyOldin(sana: string, n: number): string {
  const [y, m] = sana.split('-').map(Number);
  const jami = y * 12 + (m - 1) - n;
  return `${Math.floor(jami / 12)}-${String((jami % 12) + 1).padStart(2, '0')}`;
}

/**
 * Oylik reja: aniq sanasi bor har dastur uchun 2 band: muddatdan 2 oy oldin hujjatlarni boshlash
 * (o'tib ketgan bo'lsa joriy oy) va muddat oyida ariza. Oylar o'sish tartibida.
 */
export function oylikReja(qatorlar: readonly RoyxatQator[], bugun: string): RejaBand[] {
  const joriy = bugun.slice(0, 7);
  const oylar = new Map<string, string[]>();
  const qosh = (oy: string, ish: string) => { const l = oylar.get(oy) ?? []; l.push(ish); oylar.set(oy, l); };
  for (const { n } of qatorlar) {
    if (!n.sana) continue;
    const boshla = oyOldin(n.sana, 2);
    qosh(boshla < joriy ? joriy : boshla, `${n.nom}: hujjatlar, tavsiyanoma va til sertifikatini tayyorlash`);
    qosh(n.sana.slice(0, 7), `${n.nom}: ariza muddati ${n.sana.split('-').reverse().join('.')}`);
  }
  return [...oylar.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([oy, ishlar]) => ({ oy, ishlar }));
}

const OYLAR = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'];
export const oyMatni = (oy: string): string => `${OYLAR[Number(oy.slice(5, 7)) - 1]} ${oy.slice(0, 4)}`;

/** Keyingi qadam: Top Admission kursi darslari (src/data/topAdmission/kurs.ts slug'lari). Qoida oddiy, shaxsiy baho emas. */
export interface Qadam { nom: string; dars: string }
const D = {
  mavzu: { nom: 'Personal essay mavzusi', dars: '05-personal-essay-mavzu' },
  supp: { nom: 'Supplemental esse', dars: '07-supplemental' },
  cv: { nom: 'Academic CV', dars: '09-academic-cv' },
  sop: { nom: 'Statement of Purpose', dars: '10-statement-of-purpose' },
  grant: { nom: 'Scholarship esselari', dars: '13-scholarship-esselari' },
  tavsiya: { nom: 'Tavsiyanoma va hujjatlar', dars: '14-tavsiyanoma-va-hujjatlar' },
} as const;

export function keyingiQadamlar(n: Nomzod, darajaJavob: string | undefined): Qadam[] {
  const magistr = darajaJavob === 'mag' || (darajaJavob !== 'bak' && n.daraja === 'magistr');
  if (n.tur === 'grant') return magistr ? [D.grant, D.sop, D.tavsiya] : [D.grant, D.mavzu, D.tavsiya];
  return magistr ? [D.sop, D.cv, D.tavsiya] : [D.mavzu, D.supp, D.tavsiya];
}

/** Bitta muddat uchun .ics (butun kunlik voqea, 7 va 1 kun oldin eslatma). Sana YYYY-MM-DD. */
export function icsMatni(n: Pick<Nomzod, 'nom' | 'sana' | 'havola' | 'slug'>, yaratildi: string): string | null {
  if (!n.sana) return null;
  const d = n.sana.replaceAll('-', '');
  const [y, m, k] = n.sana.split('-').map(Number);
  const ertasi = new Date(Date.UTC(y, m - 1, k + 1)).toISOString().slice(0, 10).replaceAll('-', '');
  const toza = (s: string) => s.replace(/[\;,]/g, (c) => `\\${c}`).replace(/\r?\n/g, ' ');
  const alarm = (kun: number) => ['BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${toza(n.nom)}: ${kun} kun qoldi`, `TRIGGER:-P${kun}D`, 'END:VALARM'];
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Tayanch//Mening royxatim//UZ', 'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT', `UID:${n.slug}-${d}@tayanchedu.uz`, `DTSTAMP:${yaratildi}`,
    `DTSTART;VALUE=DATE:${d}`, `DTEND;VALUE=DATE:${ertasi}`,
    `SUMMARY:${toza(`${n.nom}: ariza muddati`)}`, `DESCRIPTION:${toza(`Rasmiy sahifada vaqt mintaqasini tekshiring: ${n.havola}`)}`,
    ...alarm(7), ...alarm(1), 'END:VEVENT', 'END:VCALENDAR', '',
  ].join('\r\n');
}
