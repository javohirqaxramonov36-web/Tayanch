export type Formula = { h: number; k: number; a: number };
export type Holat = { bosqich: number; formula: Formula; iz?: Formula };
export const KALIT = 'tayanch:sat-parvoz:v1';

export const topshiriqlar = [
  {
    nom: 'Lunar crossing',
    start: { h: 4, k: 5, a: -0.5 },
    nishon: { h: 4, k: 8, a: -0.5 },
    yordam: 'Drag the blue dot up to the middle ring. Watch the last number change.',
    saboq: 'Raising k by 3 lifted every point on the path by 3 units.',
  },
  {
    nom: 'Off center',
    start: { h: 4, k: 7, a: -0.5 },
    nishon: { h: 5, k: 7, a: -0.25 },
    yordam: 'Move the peak to the right and widen the curve. A value of a closer to zero makes it wider.',
    saboq: 'The peak moved to (5, 7). Halving the size of a halved the drop on both sides.',
  },
  {
    nom: 'Blind flight',
    start: { h: 5, k: 6, a: -0.25 },
    nishon: { h: 3, k: 8, a: -0.5 },
    yordam:
      'Use only the equation. The first two rings are level. Where must the peak be? Launch to see the path.',
    saboq: 'The rings at x = 2 and x = 4 have the same height, so the peak is halfway between them at x = 3.',
  },
];
export const oraliq = {
  h: { min: 3, max: 5, step: 1, nom: 'Peak position' },
  k: { min: 5, max: 8, step: 1, nom: 'Peak height' },
  a: { min: -0.75, max: -0.25, step: 0.25, nom: 'Curvature' },
};
export const parametrlar = ['h', 'k', 'a'] as const;
export const balandlik = ({ h, k, a }: Formula, x: number) => a * (x - h) ** 2 + k;
export function halqalar(vazifa: number | Formula, f: Formula) {
  const nishon = typeof vazifa === 'number' ? topshiriqlar[vazifa].nishon : vazifa;
  return [2, 4, 6].map((x) => {
    const y = balandlik(nishon, x);
    const farq = balandlik(f, x) - y;
    return { x, y, farq, otdi: farq === 0 };
  });
}
// Ushbu kesmada rasm ham, parvozdagi halqa hisobi ham bir xil x dan foydalanadi.
export function kesma({ a, h, k }: Formula) {
  const dx = Math.sqrt((k + 2) / -a);
  return [Math.max(0, h - dx), Math.min(8, h + dx)] as const;
}
export function parvozX(f: Formula, vaqt: number) {
  const [bosh, oxir] = kesma(f);
  return bosh + vaqt * (oxir - bosh);
}

export function izoh(bosqich: number, iz: Formula) {
  const nishon = topshiriqlar[bosqich].nishon;
  const natija = halqalar(bosqich, iz);
  const son = natija.filter((n) => n.otdi).length;
  const hisob = `Last flight hit ${son} of 3. `;
  if (son === 3) return topshiriqlar[bosqich].saboq;
  if (iz.h !== nishon.h) {
    return (
      hisob +
      [
        'The outer rings are level. Put the peak halfway between them.',
        'Rings 2 and 3 are level. Move h halfway between their x values.',
        'Rings 1 and 2 are level. Find the midpoint of their x values.',
      ][bosqich]
    );
  }
  if (iz.a !== nishon.a) {
    const keng = iz.a > nishon.a;
    return (
      hisob +
      (keng
        ? 'The curve is too wide. Move a farther from zero to make the sides steeper.'
        : 'The curve is too narrow. Move a closer to zero to flatten the sides.')
    );
  }
  const farq = nishon.k - iz.k;
  return (
    hisob + `${farq > 0 ? 'Raise' : 'Lower'} k by ${Math.abs(farq)}. All three rings need the same shift.`
  );
}

export function yangi(bosqich = 0): Holat {
  return { bosqich, formula: { ...topshiriqlar[bosqich].start } };
}
export function mos(f: unknown): f is Formula {
  if (!f || typeof f !== 'object') return false;
  return parametrlar.every((p) => {
    const v = (f as Formula)[p];
    const { min, max, step } = oraliq[p];
    return Number.isFinite(v) && v >= min && v <= max && Number.isInteger((v - min) / step);
  });
}
export function tikla(matn: string | null): Holat {
  try {
    const s = JSON.parse(matn ?? 'null');
    if (s && Number.isInteger(s.bosqich) && topshiriqlar[s.bosqich] && mos(s.formula)) {
      const iz = mos(s.iz) ? s.iz : undefined;
      const bajarildi = iz && halqalar(s.bosqich, iz).every((n) => n.otdi);
      return { bosqich: s.bosqich, formula: bajarildi ? { ...iz } : s.formula, iz };
    }
  } catch {
    /* Buzilgan yozuv sahifani to‘xtatmaydi. */
  }
  return yangi();
}
