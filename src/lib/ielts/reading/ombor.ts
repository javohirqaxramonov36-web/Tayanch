import { brauzerOmbori, type Ombor } from '../../navigator/ombor.ts';
import type { FaolUrinish, Urinish } from './urinish.ts';

export const FAOL_KALIT = 'tayanch:ielts-reading-faol:v1';
export const ESKI_URINISHLAR_KALIT = 'tayanch:ielts-reading-urinishlar:v1';
export const URINISHLAR_KALIT = 'tayanch:ielts-reading-urinishlar:v2';
export const URINISH_CHEGARA = 100;

export interface EskiUrinish {
  id: string | null;
  testId: string | null;
  finishedAt: string | null;
}

export interface UrinishOmbori {
  readonly doimiy: boolean;
  faol(): FaolUrinish | null;
  saqlaFaol(u: FaolUrinish): boolean;
  tozalaFaol(): void;
  /** Finished attempts, oldest first. */
  urinishlar(): Urinish[];
  eskiUrinishlar(): EskiUrinish[];
  qoshUrinish(u: Urinish, tartibSaqlansin?: boolean): boolean;
  topUrinish(id: string): Urinish | null;
}

const obyekt = (x: unknown): x is Record<string, unknown> => !!x && typeof x === 'object' && !Array.isArray(x);
const matn = (x: unknown): x is string => typeof x === 'string' && x.trim() !== '';
const sana = (x: unknown): x is string => matn(x) && Number.isFinite(Date.parse(x));
const ball = (x: unknown): x is number => typeof x === 'number' && Number.isSafeInteger(x) && x >= 0 && x <= 40;

function faolmi(x: unknown): x is FaolUrinish {
  return obyekt(x) && x.v === 1 && typeof x.id === 'string' && typeof x.testId === 'string' &&
    typeof x.startedAt === 'string' && typeof x.deadline === 'number' && Number.isFinite(x.deadline) &&
    obyekt(x.answers) && Array.isArray(x.flags);
}

function urinishmi(x: unknown): x is Urinish {
  return obyekt(x) && matn(x.id) && matn(x.testId) && Number.isSafeInteger(x.schemaVersion) &&
    sana(x.startedAt) && sana(x.finishedAt) && obyekt(x.answers) &&
    Object.values(x.answers).every((v) => typeof v === 'string' || Array.isArray(v) && v.every((a) => typeof a === 'string')) &&
    (x.raw === null || ball(x.raw)) && (x.band === null || typeof x.band === 'number' && Number.isFinite(x.band)) &&
    obyekt(x.perTypeStats) && Object.values(x.perTypeStats).every((v) =>
      obyekt(v) && ball(v.togri) && ball(v.jami) && v.togri <= v.jami) &&
    (x.syncedAt === null || sana(x.syncedAt));
}

function ochJson(xom: string | null): unknown {
  if (xom === null) return null;
  try { return JSON.parse(xom); } catch { return undefined; }
}

function eskiBelgi(x: unknown): EskiUrinish {
  const yozuv = obyekt(x) ? x : {};
  return {
    id: matn(yozuv.id) ? yozuv.id : null,
    testId: matn(yozuv.testId) ? yozuv.testId : null,
    finishedAt: sana(yozuv.finishedAt) ? yozuv.finishedAt : null,
  };
}

export function urinishOmbori(
  ombor: Ombor = brauzerOmbori(),
  kalitlar = { faol: FAOL_KALIT, urinishlar: URINISHLAR_KALIT },
): UrinishOmbori {
  const reading = kalitlar.urinishlar === URINISHLAR_KALIT;
  let xotirada: Urinish[] = [];

  function tarix() {
    const xom = ombor.oqi(kalitlar.urinishlar);
    const joriy = ochJson(xom);
    const hammasi = Array.isArray(joriy) ? joriy : [];
    const versiyaMos = (u: unknown): u is Urinish => urinishmi(u) && (!reading || u.version === 2);
    const boshqa = hammasi.filter((u) => !versiyaMos(u));
    const yaroqli = hammasi.filter(versiyaMos);
    const yozsaBoladi = xom === null || Array.isArray(joriy);
    const eskiXom = reading ? ombor.oqi(ESKI_URINISHLAR_KALIT) : null;
    const v1 = ochJson(eskiXom);
    const eski = Array.isArray(v1) ? v1 : [];
    const birlashgan = new Map<string, Urinish>();
    for (const u of eski) {
      if (urinishmi(u) && u.version === undefined) birlashgan.set(u.id, { ...u, version: 2 });
    }
    for (const u of [...yaroqli, ...xotirada]) {
      birlashgan.delete(u.id);
      birlashgan.set(u.id, u);
    }
    const urinishlar = [...birlashgan.values()].slice(-URINISH_CHEGARA);
    const eskiUrinishlar = [
      ...eski.filter((u) => !urinishmi(u) || u.version !== undefined),
      ...boshqa,
    ].map(eskiBelgi).filter((u) => !u.id || !birlashgan.has(u.id));
    if (!yozsaBoladi || (eskiXom !== null && !Array.isArray(v1))) eskiUrinishlar.push(eskiBelgi(null));
    const json = JSON.stringify([...boshqa, ...urinishlar]);
    if (reading && yozsaBoladi && eski.length && json !== JSON.stringify(hammasi)) {
      ombor.yoz(kalitlar.urinishlar, json);
    }
    return { urinishlar, eskiUrinishlar, boshqa, yozsaBoladi };
  }

  return {
    get doimiy() { return ombor.doimiy; },
    faol() {
      const xom = ombor.oqi(kalitlar.faol);
      if (xom === null) return null;
      const x = ochJson(xom);
      if (!faolmi(x)) {
        ombor.ochir(kalitlar.faol);
        return null;
      }
      if (x.currentQuestion !== undefined && (!Number.isSafeInteger(x.currentQuestion) || x.currentQuestion < 1)) {
        const { currentQuestion: _joriy, ...urinish } = x;
        return urinish;
      }
      return x;
    },
    saqlaFaol(u) { return ombor.yoz(kalitlar.faol, JSON.stringify(u)) && ombor.doimiy; },
    tozalaFaol() { ombor.ochir(kalitlar.faol); },
    urinishlar() { return tarix().urinishlar; },
    eskiUrinishlar() { return tarix().eskiUrinishlar; },
    qoshUrinish(u, tartibSaqlansin = false) {
      const { urinishlar, boshqa, yozsaBoladi } = tarix();
      const yangisi: Urinish = reading ? { ...u, version: 2 } : u;
      const bor = urinishlar.some((x) => x.id === u.id);
      const hammasi = tartibSaqlansin && bor
        ? urinishlar.map((x) => x.id === u.id ? yangisi : x)
        : [...urinishlar.filter((x) => x.id !== u.id), yangisi].slice(-URINISH_CHEGARA);
      const yozildi = yozsaBoladi && ombor.yoz(kalitlar.urinishlar, JSON.stringify([...boshqa, ...hammasi]));
      xotirada = yozildi ? [] : hammasi;
      return yozildi && ombor.doimiy;
    },
    topUrinish(id) { return tarix().urinishlar.find((x) => x.id === id) ?? null; },
  };
}
