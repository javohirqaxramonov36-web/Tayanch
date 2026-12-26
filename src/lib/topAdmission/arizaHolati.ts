// Top Admission: ariza narxi va qabul sikli. Tasdiqlanmagan faktga ijobiy status berilmaydi.
import { faktEskirganmi, type Fakt } from './fakt.ts';
import { sanaTogri } from '../muddat.ts';
export const TOLOV_TURLARI = ['bepul', 'pullik', 'imtiyoz', 'nomalum'] as const;
export type TolovTuri = typeof TOLOV_TURLARI[number];
export const TOLOV_MATNI: Record<TolovTuri, string> = {
  bepul: 'Bepul ariza', pullik: 'Pullik ariza', imtiyoz: 'Toʻlovdan ozodlik mumkin (shartli)', nomalum: 'Toʻlov nomaʼlum',
};
export const QABUL_HOLATLARI = ['ochiq', 'yopiq', 'kutilmoqda', 'elon_qilinmagan', 'tekshirilmoqda'] as const;
export type QabulHolati = typeof QABUL_HOLATLARI[number];
export const QABUL_MATNI: Record<QabulHolati, string> = {
  ochiq: 'Ochiq', yopiq: 'Yopilgan', kutilmoqda: 'Ochilishi kutilmoqda', elon_qilinmagan: 'Yangi eʼlon topilmadi', tekshirilmoqda: 'Tekshirilmoqda',
};
export interface ArizaXarajatlari { universitet?: Fakt; grant?: Fakt; oldindan?: Fakt }
export interface QabulOyna { sikl: Fakt; holat: Fakt; boshlanishi?: Fakt; yakuni?: Fakt }
export interface QabulSikli extends QabulOyna { keyingi?: QabulOyna[] }
const yangiFakt = (f: Fakt | undefined, bugun: string): f is Fakt => !!f && f.holat === 'tasdiqlangan' && !!f.source_url && !!f.tekshirilgan_sana && f.tekshirilgan_sana <= bugun && !faktEskirganmi(f, bugun);
const sana = (f: Fakt | undefined, bugun: string): string | null => yangiFakt(f, bugun) && sanaTogri(f.qiymat) ? f.qiymat : null;

export function arizaTolovTuri(f: Fakt | undefined, bugun: string): TolovTuri {
  return yangiFakt(f, bugun) && TOLOV_TURLARI.includes(f.qiymat as TolovTuri) ? f.qiymat as TolovTuri : 'nomalum';
}

/** Faqat rasmiy ravishda ko'rsatilgan sikl va vaqt oralig'i. Kelajakdagi deadline yolg'iz o'zi ochiq qabul degani emas. */
function oynaHolati(q: QabulOyna | undefined, bugun: string): QabulHolati {
  if (!q || !yangiFakt(q.sikl, bugun) || !yangiFakt(q.holat, bugun)) return 'tekshirilmoqda';
  const h = q.holat.qiymat as QabulHolati;
  if (!QABUL_HOLATLARI.includes(h)) return 'tekshirilmoqda';
  const b = sana(q.boshlanishi, bugun), y = sana(q.yakuni, bugun);
  if (b && y && y < b) return 'tekshirilmoqda';
  if (h === 'tekshirilmoqda' || h === 'elon_qilinmagan') return h;
  if (h === 'yopiq') return h; // official closure overrides a scheduled window
  if (y && bugun > y) return 'yopiq';
  if (b && bugun < b) return 'kutilmoqda';
  if (h === 'kutilmoqda' && !b && !y) return 'kutilmoqda'; // official upcoming window may be described by month rather than exact day
  if (b && y && (h === 'ochiq' || h === 'kutilmoqda')) return 'ochiq';
  if (h === 'ochiq' && y && bugun <= y) return 'ochiq';
  if (h === 'ochiq' && q.holat.tekshirilgan_sana === bugun) return 'ochiq';
  return 'tekshirilmoqda';
}

/** Bir sikldagi tasdiqlangan keyingi oynalar ochiq bo'lsa, eski batch yopilishi butun grantni yopmaydi. */
export function qabulHolati(q: QabulSikli | undefined, bugun: string): QabulHolati {
  const primary = oynaHolati(q, bugun);
  const others = (q?.keyingi ?? []).map(x => oynaHolati(x, bugun));
  if (primary === 'ochiq' || others.includes('ochiq')) return 'ochiq';
  if (primary === 'kutilmoqda' || others.includes('kutilmoqda')) return 'kutilmoqda';
  if (primary === 'yopiq' && others.includes('tekshirilmoqda')) return 'tekshirilmoqda';
  return primary;
}
