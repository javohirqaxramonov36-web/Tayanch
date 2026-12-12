import { hisobMijoz } from '../hisob';
import { LISTENING_KALITLAR } from './listening/turlar';
import { NATIJALAR_KALIT, natijalarniOqi } from './mock/panel';
import { urinishOmbori } from './reading/ombor';
import { brauzerOmbori } from '../navigator/ombor';
import { ieltsKirishYoli, ieltsProHolati } from './proHisob';
import { mockTahlili, urinishTahlili, xatolarniGuruhla, type IeltsImtihonBolimi, type TahlilNatija } from './proTahlil';

const sanaMatni = new Intl.DateTimeFormat('uz-UZ', { dateStyle: 'medium', timeZone: 'Asia/Tashkent' });
function vaqtMatni(soniya: number) {
  if (!Number.isFinite(soniya) || soniya < 0) return 'Vaqt mavjud emas';
  return soniya >= 60 ? `${Math.round(soniya / 60)} daq` : `${Math.round(soniya)} soniya`;
}

function brauzerNatijalari(): TahlilNatija[] {
  const ombor = brauzerOmbori();
  let mock: unknown;
  try { mock = JSON.parse(ombor.oqi(NATIJALAR_KALIT) ?? 'null'); } catch { mock = []; }
  return [
    ...natijalarniOqi(mock).map(mockTahlili),
    ...urinishOmbori(ombor).urinishlar().map((u) => urinishTahlili('reading', u)),
    ...urinishOmbori(ombor, LISTENING_KALITLAR).urinishlar().map((u) => urinishTahlili('listening', u)),
  ].filter((n): n is TahlilNatija => !!n && Number.isFinite(n.tugagan) && n.tugagan >= 0 && n.tugagan <= Date.now())
    .sort((a, b) => b.tugagan - a.tugagan);
}

export function ieltsProTahlilniUla(root: HTMLElement) {
  const el = <T extends HTMLElement>(s: string) => root.querySelector<T>(`[data-${s}]`)!;
  const holat = el('holat');
  const kirish = el<HTMLAnchorElement>('kirish');
  const tarif = el('tarif');
  const qayta = el<HTMLButtonElement>('qayta');
  const kontent = el('tahlil');
  const bolimlar = kontent.querySelectorAll<HTMLElement>('[data-bolim]');

  function chiz(natijalar: TahlilNatija[]) {
    for (const b of bolimlar) {
      const shu = natijalar.filter((n) => n.bolim === b.dataset.bolim as IeltsImtihonBolimi);
      b.querySelector<HTMLElement>('[data-tahlil-bosh]')!.hidden = shu.length > 0;
      b.querySelector<HTMLElement>('[data-bolim-tahlil]')!.hidden = shu.length === 0;
      const yaroqliVaqtlar = shu.map((n) => n.vaqtS).filter((s) => Number.isFinite(s) && s >= 0);
      const orta = yaroqliVaqtlar.length ? yaroqliVaqtlar.reduce((a, s) => a + s, 0) / yaroqliVaqtlar.length : NaN;
      b.querySelector('[data-ortacha]')!.textContent = vaqtMatni(orta);
      b.querySelector('[data-soni]')!.textContent = String(shu.length);
      const turlar = xatolarniGuruhla(shu);
      b.querySelector<HTMLElement>('[data-tur-bosh]')!.hidden = turlar.length > 0;
      const turJadvali = b.querySelector<HTMLTableElement>('[data-tur-jadval]')!;
      turJadvali.hidden = turlar.length === 0;
      const tbody = turJadvali.tBodies[0];
      tbody.replaceChildren();
      for (const tur of turlar) {
        const tr = tbody.insertRow();
        const th = document.createElement('th');
        th.scope = 'row';
        th.textContent = tur.nomi;
        tr.append(th);
        tr.insertCell().textContent = `${tur.jami} tadan ${tur.xato} ta`;
      }
      const tarix = b.querySelector('ol')!;
      tarix.replaceChildren(...shu.slice(0, 10).map((n) => {
        const qator = document.createElement('li');
        const nomi = document.createElement('strong');
        nomi.textContent = n.sarlavha;
        const tafsilot = document.createElement('span');
        tafsilot.textContent = `${sanaMatni.format(n.tugagan)} · ${n.togri}/${n.jami} · ${vaqtMatni(n.vaqtS)}`;
        qator.append(nomi, tafsilot);
        return qator;
      }));
    }
  }

  let sorovRaqami = 0;
  async function yukla() {
    const joriy = ++sorovRaqami;
    kirish.hidden = true;
    qayta.hidden = true;
    tarif.hidden = true;
    kontent.hidden = true;
    holat.textContent = 'IELTS Pro holati tekshirilmoqda…';
    try {
      const c = hisobMijoz();
      if (!c) {
        holat.textContent = 'Hisob xizmati hozircha mavjud emas.';
        return;
      }
      const { data, error } = await c.auth.getSession();
      if (joriy !== sorovRaqami) return;
      if (error) throw error;
      if (!data.session) {
        kirish.href = ieltsKirishYoli(location.pathname);
        kirish.hidden = false;
        holat.textContent = 'Tahlilni ko‘rish uchun hisobingizga kiring.';
        return;
      }
      const h = await ieltsProHolati(c);
      if (joriy !== sorovRaqami) return;
      if (!h.pro) {
        holat.textContent = 'Kengaytirilgan tahlil IELTS Pro bilan ochiladi. Avvalgi natijalaringiz mashq sahifalarida saqlanadi.';
        tarif.hidden = false;
        return;
      }
      chiz(brauzerNatijalari());
      holat.textContent = '';
      kontent.hidden = false;
    } catch {
      if (joriy !== sorovRaqami) return;
      holat.textContent = 'Tahlilni yuklab bo‘lmadi.';
      qayta.hidden = false;
    }
  }

  qayta.addEventListener('click', () => void yukla());
  addEventListener('pageshow', (e) => { if (e.persisted) void yukla(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) void yukla(); });
  void yukla();
}
