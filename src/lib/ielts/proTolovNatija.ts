import { ieltsPro } from '../../data/ielts/pro';
import { hisobMijoz } from '../hisob';
import { funksiya } from '../funksiya';
import { UUID } from '../sat/tolov';
import { IELTS_PRO_KEYIN, ieltsKirishYoli, ieltsProKeyingiYol } from './proHisob';

export function ieltsTolovniTekshir(root: HTMLElement) {
  const el = <T extends HTMLElement>(s: string) => root.querySelector<T>(`[data-${s}]`)!;
  const holat = el('holat');
  const kirish = el<HTMLAnchorElement>('kirish');
  const qayta = el<HTMLButtonElement>('qayta');
  const tahlil = el('tahlil');
  const tolov = new URLSearchParams(location.search).get('tolov');
  let tekshiruv: AbortController | undefined;
  let taymer: number | undefined;

  function toxtat() {
    window.clearTimeout(taymer);
    tekshiruv?.abort();
  }

  function kirishniKorsat() {
    holat.textContent = 'To‘lov holatini ko‘rish uchun hisobingizga kiring.';
    kirish.href = ieltsKirishYoli(location.pathname + location.search);
    kirish.hidden = false;
  }

  function qaytaSorash(matn: string) {
    holat.textContent = matn;
    qayta.hidden = false;
  }

  async function yukla() {
    toxtat();
    tekshiruv = new AbortController();
    const { signal } = tekshiruv;
    qayta.hidden = true;
    kirish.hidden = true;
    tahlil.hidden = true;
    holat.textContent = 'To‘lov tekshirilmoqda…';
    if (!tolov || !UUID.test(tolov)) {
      holat.textContent = 'To‘lov raqami topilmadi.';
      return;
    }
    try {
      const c = hisobMijoz();
      if (!c) throw new Error('hisob_yuklanmadi');
      const sessiya = await c.auth.getSession();
      if (signal.aborted) return;
      if (sessiya.error) throw sessiya.error;
      if (!sessiya.data.session) { kirishniKorsat(); return; }
      const { data, error } = await c.from('payments').select('id').eq('id', tolov)
        .eq('bolim', 'ielts').eq('plan_code', ieltsPro.kod).abortSignal(signal).maybeSingle();
      if (signal.aborted) return;
      if (error) throw error;
      if (!data) {
        holat.textContent = 'Bu hisobda IELTS Pro to‘lovi topilmadi.';
        return;
      }

      const tugash = Date.now() + 60_000;
      const tekshir = async () => {
        try {
          const r = await funksiya<{ status: string }>('inpay-holat', { payment_id: tolov }, signal);
          if (signal.aborted) return;
          if (!r.ok && r.kod === 'not_signed_in') { kirishniKorsat(); return; }
          if (r.ok && r.data.status === 'success') {
            holat.textContent = 'IELTS Pro to‘lovi tasdiqlandi.';
            try {
              const keyin = ieltsProKeyingiYol(sessionStorage.getItem(IELTS_PRO_KEYIN));
              if (keyin) {
                sessionStorage.removeItem(IELTS_PRO_KEYIN);
                location.replace(keyin);
                return;
              }
            } catch { /* Saqlash cheklovida tahlil havolasi ko‘rinadi. */ }
            tahlil.hidden = false;
          } else if (r.ok && r.data.status === 'failed') {
            holat.textContent = 'To‘lov amalga oshmadi. Obuna sahifasida qayta urinishingiz mumkin.';
          } else if (Date.now() < tugash) {
            taymer = window.setTimeout(() => void tekshir(), 3_000);
          } else {
            qaytaSorash('To‘lov tasdiqlanishi kutilmoqda.');
          }
        } catch {
          if (!signal.aborted) qaytaSorash('To‘lov holatini yuklab bo‘lmadi.');
        }
      };
      await tekshir();
    } catch {
      if (!signal.aborted) qaytaSorash('To‘lov holatini yuklab bo‘lmadi.');
    }
  }

  qayta.addEventListener('click', () => void yukla());
  addEventListener('pagehide', toxtat);
  addEventListener('pageshow', (e) => { if (e.persisted) void yukla(); });
  void yukla();
}
