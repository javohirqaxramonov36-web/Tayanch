import { ieltsPro } from '../../data/ielts/pro';
import { hisobMijoz } from '../hisob';
import { yol } from '../yol';
import { ieltsKirishYoli } from './proHisob';
import type { IeltsImtihonBolimi } from './proTahlil';

type Ruxsat =
  | { status: 'open' }
  | { status: 'authorized'; id: string; startedAt: number };

type Rad =
  | { status: 'signed_out' | 'unavailable' | 'error' }
  | { status: 'limit'; pro: boolean; max: number; resetsAt: number };

export async function ieltsMockRuxsati(
  section: IeltsImtihonBolimi, testKey: string, opts: { resume?: string; replace?: string } = {},
): Promise<Ruxsat | Rad> {
  const mijoz = hisobMijoz();
  if (!mijoz) return import.meta.env.DEV ? { status: 'open' } : { status: 'error' };
  try {
    const { data, error } = await mijoz.rpc('ielts_mock_start', {
      p_section: section, p_test_key: testKey,
      p_resume_id: opts.resume ?? null, p_replace_id: opts.replace ?? null,
    }).abortSignal(AbortSignal.timeout(10_000));
    if (error) return { status: 'error' };
    if (data?.status === 'open' || data?.status === 'signed_out' || data?.status === 'unavailable') {
      return { status: data.status };
    }
    if (data?.status === 'authorized') {
      const startedAt = Date.parse(data.started_at);
      if (typeof data.id === 'string' && Number.isFinite(startedAt)) return { status: 'authorized', id: data.id, startedAt };
    }
    if (data?.status === 'limit') {
      const resetsAt = Date.parse(data.resets_at);
      if (typeof data.pro === 'boolean' && Number.isSafeInteger(data.max) && data.max > 0 && Number.isFinite(resetsAt)) {
        return { status: 'limit', pro: data.pro, max: data.max, resetsAt };
      }
    }
  } catch { /* Tugma qayta urinib ko'rish uchun ochiq qoladi. */ }
  return { status: 'error' };
}

export async function ieltsMockYakunla(id?: string): Promise<void> {
  if (!id) return;
  try {
    await hisobMijoz()?.rpc('ielts_mock_finish', { p_attempt: id }).abortSignal(AbortSignal.timeout(10_000));
  } catch { /* Natija brauzerda saqlanadi, ochilganda yana uriniladi. */ }
}

const sana = new Intl.DateTimeFormat('uz-UZ', { dateStyle: 'long', timeZone: 'Asia/Tashkent' });

export function ieltsMockXabari(
  ildiz: HTMLElement, section: IeltsImtihonBolimi, rad: Rad, className: string,
  keyin: string = location.pathname + location.search + location.hash,
): void {
  const nomi = section === 'reading' ? 'Reading' : 'Listening';
  const oram = document.createElement('div');
  oram.lang = 'uz';
  const matn = document.createElement('p');
  oram.append(matn);
  let amal: { href: string; text: string } | undefined;
  switch (rad.status) {
    case 'signed_out':
      matn.textContent = `To‘liq ${nomi} testini boshlash yoki davom ettirish uchun hisobingizga kiring.`;
      amal = { href: ieltsKirishYoli(keyin), text: 'Hisobga kirish' };
      break;
    case 'limit':
      matn.textContent = `Bu oy uchun ${nomi} limiti tugadi (${rad.max} ta). Limit ${sana.format(rad.resetsAt)} kuni yangilanadi. Avvalgi natijalaringiz saqlanadi.`;
      if (!rad.pro) amal = { href: yol(ieltsPro.obunaYoli), text: 'IELTS Pro’ni ko‘rish' };
      break;
    case 'unavailable':
      matn.textContent = 'Bu urinishni davom ettirib bo‘lmadi. Urinishni boshlagan hisobingizga kiring yoki testlar ro‘yxatiga qayting.';
      break;
    default:
      matn.textContent = 'Testga ruxsatni tekshirib bo‘lmadi. Qayta urinib ko‘ring.';
  }
  if (amal) {
    const a = document.createElement('a');
    a.className = className;
    a.href = amal.href;
    a.textContent = amal.text;
    oram.append(a);
  }
  ildiz.replaceChildren(oram);
  ildiz.hidden = false;
}
