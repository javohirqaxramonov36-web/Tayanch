import { hisobMijoz, hisobYoli } from '../hisob';
import { yol } from '../yol';
import { ieltsPro } from '../../data/ielts/pro';

export const IELTS_PRO_KEYIN = 'tayanch:ielts-pro-keyin';

export function ieltsProKeyingiYol(yolQiymati: string | null): string | null {
  if (!yolQiymati?.startsWith(yol('/uz/ielts/')) || yolQiymati.includes('\\')) return null;
  const manzil = new URL(yolQiymati, location.origin);
  if (manzil.origin !== location.origin || !manzil.pathname.startsWith(yol('/uz/ielts/'))) return null;
  return manzil.pathname + manzil.search + manzil.hash;
}

export interface IeltsProHolat {
  pro: boolean;
  ends_at: string | null;
}

export async function ieltsProHolati(c: NonNullable<ReturnType<typeof hisobMijoz>>): Promise<IeltsProHolat> {
  const { data, error } = await c.rpc('ielts_pro_status');
  if (error || typeof data?.pro !== 'boolean') throw new Error('ielts_pro_status');
  return data;
}

export function ieltsKirishYoli(keyin: string = yol(ieltsPro.obunaYoli)) {
  return `${hisobYoli('kirish')}?keyin=${encodeURIComponent(keyin)}`;
}
