import type { MockProQator } from './mock';
import { satProTaklifiniOlcha } from './satProTaklif';

const DARAJA = { 1: 'Oson', 2: 'O‘rtacha', 3: 'Qiyin' } as const;

function vaqtMatni(ms: number) {
  const soniya = Math.round(ms / 1000);
  const daqiqa = Math.floor(soniya / 60);
  if (daqiqa === 0) return `${soniya} soniya`;
  return soniya % 60 ? `${daqiqa} daq ${soniya % 60} soniya` : `${daqiqa} daq`;
}

export function mockProPanelniUla(panel: HTMLElement, olish: () => Promise<MockProQator[] | null>, olchov: boolean) {
  const holat = panel.querySelector<HTMLElement>('[data-pro-holat]')!;
  const qayta = panel.querySelector<HTMLButtonElement>('[data-pro-qayta]')!;
  const taklif = panel.querySelector<HTMLElement>('[data-pro-taklif]')!;
  const tahlil = panel.querySelector<HTMLElement>('[data-pro-tahlil]')!;

  async function yukla(qaytaBosildi = false) {
    holat.textContent = 'SAT Pro tahlili yuklanmoqda…';
    qayta.disabled = true;
    try {
      const qatorlar = await olish();
      if (!panel.isConnected) return;
      if (qatorlar === null) {
        taklif.hidden = false;
        const tugma = taklif.querySelector('a');
        if (olchov && tugma) satProTaklifiniOlcha(tugma);
      } else if (qatorlar.length) {
        for (const jadval of tahlil.querySelectorAll<HTMLTableElement>('[data-pro-bolim]')) {
          const shuBolim = qatorlar.filter((q) => q.section === jadval.dataset.proBolim);
          jadval.hidden = shuBolim.length === 0;
          const tbody = jadval.tBodies[0];
          for (const q of shuBolim) {
            const tr = tbody.insertRow();
            const th = document.createElement('th');
            th.scope = 'row';
            th.textContent = DARAJA[q.band];
            tr.append(th);
            tr.insertCell().textContent = `${q.total} tadan ${q.correct} ta`;
            tr.insertCell().textContent = q.avg_ms === null ? 'Vaqt qayd etilmagan' : `${vaqtMatni(q.avg_ms)} (${q.timed} ta)`;
          }
        }
        tahlil.hidden = false;
      }
      qayta.hidden = true;
      holat.textContent = qatorlar?.length === 0 ? 'Bu test uchun qiyinlik va vaqt ma’lumotlari mavjud emas.' : '';
      if (qaytaBosildi) panel.querySelector('h2')?.focus({ preventScroll: true });
    } catch {
      holat.textContent = 'SAT Pro tahlilini yuklab bo‘lmadi. Ball va javoblar sahifada mavjud.';
      qayta.hidden = false;
    } finally {
      qayta.disabled = false;
    }
  }

  qayta.addEventListener('click', () => void yukla(true));
  void yukla();
}
