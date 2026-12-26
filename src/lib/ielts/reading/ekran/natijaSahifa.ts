import { RN } from '../../../../data/ielts/readingNatijaMatn.ts';
import { yol } from '../../../yol.ts';
import { readingBahosi } from '../ball.ts';
import { ieltsMockYakunla } from '../../mockLimit.ts';
import { urinishOmbori } from '../ombor.ts';
import { qoch } from '../turlar/tur.ts';
import { chizNatija, natijaYozuvi } from './natija.ts';
import { chizSavolTahlili, filtrla, filtrTop, natijaYoli, tahlilTuri, tahlilUstki } from './tahlil.ts';
import { READING_YOL, yuklaTest } from './yollar.ts';

export async function ishgaTushirNatija(tahlil = false): Promise<void> {
  const ildiz = document.getElementById(tahlil ? 'rn-tahlil' : 'rn');
  if (!ildiz) return;
  const repo = urinishOmbori();
  const query = new URLSearchParams(location.search);
  const id = query.get('urinish');
  const urinish = id ? repo.topUrinish(id) : repo.urinishlar().at(-1);
  const ustki = document.getElementById('if-ustki');
  const nomi = document.getElementById('if-nomi');
  const qaytish = document.querySelector<HTMLAnchorElement>('#if-yopish');

  function xabar(matn: string): void {
    ildiz!.innerHTML = `<p class="rn-bosh-xabar">${qoch(matn)}</p><p class="rn-amal"><a class="t-tugma t-tugma--ikkinchi" href="${qoch(yol(READING_YOL.boshlash))}">${RN.katalog}</a></p>`;
  }

  if (!urinish) {
    const eski = repo.eskiUrinishlar().some((u) => !id || id === u.id);
    xabar(eski ? `${RN.eski}. ${RN.takrorlabBolmaydi}` : id ? RN.topilmadi : RN.tarixBosh);
    return;
  }
  void ieltsMockYakunla(urinish.serverAttemptId);
  const test = await yuklaTest(urinish.testId);
  if (typeof test === 'string') {
    xabar(test === 'xato' ? RN.testXato : RN.testTopilmadi);
    return;
  }
  const baho = readingBahosi(test, urinish.answers);
  const yangisi = natijaYozuvi(urinish, test, baho);
  if (urinish.raw !== yangisi.raw || urinish.band !== yangisi.band ||
    JSON.stringify(urinish.perTypeStats) !== JSON.stringify(yangisi.perTypeStats)) {
    repo.qoshUrinish(yangisi, true);
  }

  const filtr = filtrTop(query.get('filtr'));
  if (tahlil) {
    if (qaytish) qaytish.href = natijaYoli(urinish.id, filtr);
    if (!baho) { xabar(RN.kalitYoq); return; }
    const raqam = Number(query.get('savol'));
    const q = chizSavolTahlili(ildiz, { id: urinish.id, test, baho, filtr, raqam });
    if (!q) { xabar('Savol topilmadi.'); return; }
    const royxat = filtrla(baho.qatorlar, filtr);
    if (ustki) ustki.textContent = tahlilUstki(filtr);
    if (nomi) nomi.textContent = `${royxat.indexOf(q) + 1} / ${royxat.length}`;
    if (qaytish) qaytish.href = natijaYoli(urinish.id, filtr, q);
    const headerTur = document.getElementById('rn-tahlil-tur');
    if (headerTur) {
      headerTur.textContent = tahlilTuri(q);
      headerTur.hidden = false;
    }
    document.getElementById('rn-savol-h')?.focus({ preventScroll: true });
    return;
  }

  if (ustki) { ustki.textContent = test.title; ustki.lang = 'en'; }
  const qism = Number(query.get('qism')) - 1;
  chizNatija(ildiz, { urinish: yangisi, test, baho, avto: query.get('avto') === '1', filtr, qism });
  if (query.get('yakun') === '1') document.getElementById('rn-sarlavha')?.focus();
}
