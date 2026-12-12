import { hisobMijoz, hisobYoli } from '../hisob';
import { yol } from '../yol';
import { ieltsPro } from '../../data/ielts/pro';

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
