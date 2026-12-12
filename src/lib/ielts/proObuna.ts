import { ieltsPro } from '../../data/ielts/pro';
import { hisobMijoz, rozilikHolati, rozilikYoli } from '../hisob';
import { funksiya } from '../funksiya';
import { narxYozuv, tolovXatoMatni } from '../sat/tolov';
import { IELTS_PRO_KEYIN, ieltsProHolati, ieltsProKeyingiYol } from './proHisob';

const soat = new Intl.DateTimeFormat('uz-UZ', { timeZone: 'Asia/Tashkent', dateStyle: 'long' });

export function ieltsProObunaniUla(root: HTMLElement) {
  const el = <T extends HTMLElement>(s: string) => root.querySelector<T>(`[data-${s}]`)!;
  const holat = el('holat');
  const kirish = el<HTMLAnchorElement>('kirish');
  const xarid = el<HTMLButtonElement>('sotib-ol');
  const qayta = el<HTMLButtonElement>('qayta');
  const tahlil = el('tahlil');
  const keyin = ieltsProKeyingiYol(new URLSearchParams(location.search).get('keyin'));
  const obunaYoli = location.pathname + location.search;
  if (keyin) {
    const kirishManzili = new URL(kirish.href);
    kirishManzili.searchParams.set('keyin', obunaYoli);
    kirish.href = kirishManzili.href;
  }

  async function yukla() {
    qayta.hidden = true;
    kirish.hidden = true;
    xarid.hidden = true;
    tahlil.hidden = true;
    holat.textContent = 'Obuna holati tekshirilmoqda…';
    try {
      const c = hisobMijoz();
      if (!c) {
        holat.textContent = 'Obuna xizmati hozircha mavjud emas.';
        return;
      }
      const [session, plan] = await Promise.all([
        c.auth.getSession(),
        c.from('plans').select('price_uzs, period_days').eq('code', ieltsPro.kod).eq('bolim', 'ielts').eq('is_active', true).maybeSingle(),
      ]);
      if (session.error || plan.error) throw new Error('ielts_pro_status');
      const s = session.data.session;
      const pro = s ? await ieltsProHolati(c) : null;
      const tarif = plan.data;
      const sotuvda = tarif !== null && Number.isSafeInteger(tarif.price_uzs) && tarif.price_uzs > 0 && tarif.period_days > 0;
      if (sotuvda) {
        el('narx').textContent = narxYozuv(tarif.price_uzs);
        el('kun').textContent = String(tarif.period_days);
      }
      tahlil.hidden = !pro?.pro;
      kirish.hidden = !sotuvda || !!s;
      xarid.hidden = !sotuvda || !s;
      xarid.textContent = pro?.pro ? 'IELTS Pro’ni uzaytirish' : 'IELTS Pro sotib olish';
      if (pro?.pro) {
        holat.textContent = pro.ends_at ? `IELTS Pro ${soat.format(new Date(pro.ends_at))} gacha faol.` : 'IELTS Pro faol.';
      } else {
        holat.textContent = sotuvda ? '' : 'IELTS Pro tayyorlanmoqda.';
      }
    } catch {
      holat.textContent = 'Obuna holatini yuklab bo‘lmadi.';
      qayta.hidden = false;
    }
  }

  xarid.addEventListener('click', async () => {
    if (xarid.disabled) return;
    xarid.disabled = true;
    xarid.setAttribute('aria-busy', 'true');
    holat.textContent = 'inPAY to‘lov sahifasi ochilmoqda…';
    try {
      const c = hisobMijoz();
      if (!c) throw new Error('server_not_configured');
      const { data, error } = await c.auth.getSession();
      if (error) throw error;
      if (!data.session) {
        location.assign(kirish.href);
        return;
      }
      if (await rozilikHolati(c, data.session) === 'yoq') {
        location.assign(rozilikYoli(obunaYoli));
        return;
      }
      const r = await funksiya<{ checkout_url: string }>('tolov-yaratish', { plan_code: ieltsPro.kod, period: 'oylik' });
      if (r.ok && typeof r.data.checkout_url === 'string' && r.data.checkout_url.startsWith('https://')) {
        try {
          if (keyin) sessionStorage.setItem(IELTS_PRO_KEYIN, keyin);
          else sessionStorage.removeItem(IELTS_PRO_KEYIN);
        } catch { /* Saqlash cheklovida To‘lov natijasidan tahlilga o‘tiladi. */ }
        location.assign(r.data.checkout_url);
      } else if (!r.ok && r.kod === 'not_signed_in') {
        location.assign(kirish.href);
      } else {
        holat.textContent = tolovXatoMatni(r.ok ? 'invalid_response' : r.kod);
      }
    } catch {
      holat.textContent = 'To‘lov sahifasini ochib bo‘lmadi. Qayta urinib ko‘ring.';
    } finally {
      xarid.disabled = false;
      xarid.removeAttribute('aria-busy');
    }
  });
  qayta.addEventListener('click', () => void yukla());
  addEventListener('pageshow', (e) => { if (e.persisted) void yukla(); });
  void yukla();
}
