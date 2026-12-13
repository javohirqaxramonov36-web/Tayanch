import { balandlik, halqalar, mos, oraliq, parametrlar, topshiriqlar, type Formula } from './model.ts';

export const SINOV_KALITI = 'tayanch:sat-parvoz:challenge:v1';
export type Sinov = {
  faol: boolean;
  nishon: Formula;
  formula: Formula;
  yakun: boolean;
  jami: number;
  yutuq: number;
  qolgan: number[];
};
export const teng = (f: Formula, g: Formula) => parametrlar.every((p) => f[p] === g[p]);

// Uchta mashqni takrorlamaymiz. Barcha halqalar koordinata to‘rida turadi.
function variantlar() {
  const { h, k, a } = oraliq;
  const b: Formula[] = [];
  for (let x = h.min; x <= h.max; x += h.step)
    for (let y = k.min; y <= k.max; y += k.step)
      for (let v = a.min; v <= a.max; v += a.step) {
        const f = { h: x, k: y, a: v };
        if (topshiriqlar.some((t) => teng(t.nishon, f))) continue;
        if (halqalar(f, f).every((n) => n.y > 0)) b.push(f);
      }
  return b;
}
export const bank = variantlar();

export function keyingiSinov(old?: Sinov): Sinov {
  if (old && !old.yakun) return { ...old, faol: true };
  const qolgan = old?.qolgan.length ? [...old.qolgan] : bank.map((_, i) => i);
  const tanlov = qolgan.filter((i) => !old || !teng(bank[i], old.nishon));
  const raqam = tanlov[Math.floor(Math.random() * tanlov.length)];
  const nishon = bank[raqam];
  return {
    faol: true,
    nishon,
    formula: { ...topshiriqlar[0].nishon },
    yakun: false,
    jami: old?.jami ?? 0,
    yutuq: old?.yutuq ?? 0,
    qolgan: qolgan.filter((i) => i !== raqam),
  };
}

// Natijani parvoz boshlanishida qayd etamiz. Animatsiya vaqtida reload ham bir urinish.
export function qayd(s: Sinov): Sinov {
  if (s.yakun) return s;
  return { ...s, yakun: true, jami: s.jami + 1, yutuq: s.yutuq + Number(teng(s.nishon, s.formula)) };
}
export function sinovniTikla(raw: string | null): Sinov | undefined {
  try {
    const s = JSON.parse(raw ?? 'null') as Sinov;
    if (
      !s ||
      !mos(s.formula) ||
      !mos(s.nishon) ||
      typeof s.faol !== 'boolean' ||
      typeof s.yakun !== 'boolean'
    )
      return;
    const id = bank.findIndex((f) => teng(f, s.nishon));
    if (
      id < 0 ||
      !Number.isSafeInteger(s.jami) ||
      !Number.isSafeInteger(s.yutuq) ||
      s.yutuq < 0 ||
      s.jami < s.yutuq
    )
      return;
    if (s.yakun && (teng(s.nishon, s.formula) ? s.yutuq < 1 : s.jami === s.yutuq)) return;
    if (
      !Array.isArray(s.qolgan) ||
      s.qolgan.length >= bank.length ||
      new Set(s.qolgan).size !== s.qolgan.length ||
      !s.qolgan.every((i) => Number.isInteger(i) && bank[i] && i !== id)
    )
      return;
    return s;
  } catch {
    return;
  }
}

export function yechim(f: Formula) {
  const { h, k, a } = f;
  const [x1, x2, x3] = h === 3 ? [2, 4, 6] : h === 4 ? [2, 6, 4] : [4, 6, 2];
  const y1 = balandlik(f, x1),
    y3 = balandlik(f, x3);
  const juft = (x1 - h) ** 2,
    boshqa = (x3 - h) ** 2;
  const qiyalik =
    boshqa > juft ? `(${y3} − ${y1}) ÷ (${boshqa} − ${juft})` : `(${y1} − ${y3}) ÷ (${juft} − ${boshqa})`;
  return {
    tenglama: `y = −${-a}(x − ${h})² + ${k}`,
    joy: `The rings at x = ${x1} and x = ${x2} are level. Their midpoint gives h = ${h}.`,
    egri: `Divide the change in height by the change in (x − ${h})². a = ${qiyalik} = −${-a}.`,
    tepa:
      h === 4
        ? `The ring at x = 4 is the peak, so k = ${k}.`
        : `At x = ${x1}, the ring is ${-a} below the peak. k = ${y1} + ${-a} = ${k}.`,
  };
}
