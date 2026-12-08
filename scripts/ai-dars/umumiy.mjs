// AI Academy pullik darslari importi: sof funksiyalar (scripts/ai-dars-import.mjs va testlar ishlatadi).
// Pullik dars matni repodan tashqarida (TAYANCH_AI_DARSLAR_DIR, standart ~/Tayanch-ai-darslar), ADR 007, 8-band.
import { darsniTekshir } from '../../src/lib/ai-academy/darsSxema.ts';

/** Faylda dars bilan birga turadigan, lekin mazmunga kirmaydigan maydonlar */
export const TASDIQ_MAYDONLARI = ['tasdiqlagan', 'tasdiqSana'];

export const faylNomi = (d) => `${String(d.tartib).padStart(2, '0')}-${d.slug}.json`;

const teng = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/**
 * Bitta faylni tekshiradi. stub: repodagi tanishtiruv (yo'q bo'lsa null).
 * Natija: { xatolar: string[], tasdiqlangan: boolean, mazmun, qator }.
 */
export function darsniTayyorla(xom, fayl, stub) {
  const xatolar = [];
  const mazmun = { ...xom };
  for (const k of TASDIQ_MAYDONLARI) delete mazmun[k];
  const r = darsniTekshir(mazmun);
  if (!r.ok) return { xatolar: r.xatolar.map((x) => `${fayl}: ${x}`), tasdiqlangan: false };
  const d = r.dars;
  if (d.bepul !== false) xatolar.push(`${fayl}: bepul dars repoda yoziladi, bu yerda faqat pullik (bepul: false)`);
  if (fayl.split('/').pop() !== faylNomi(d)) xatolar.push(`${fayl}: fayl nomi ${faylNomi(d)} bo'lishi kerak`);
  if (!stub) xatolar.push(`${fayl}: repoda tanishtiruv yo'q (src/data/ai-academy/${d.kurs}/${faylNomi(d)})`);
  else {
    const s = darsniTekshir(stub, 'tanishtiruv');
    if (!s.ok) xatolar.push(`${fayl}: repodagi tanishtiruv noto'g'ri: ${s.xatolar.join('; ')}`);
    else {
      for (const k of ['kurs', 'slug', 'tartib', 'nomi', 'daqiqa', 'maqsad']) {
        if (!teng(s.dars[k], d[k])) xatolar.push(`${fayl}: "${k}" repodagi tanishtiruvdan farq qiladi`);
      }
      if (!teng(s.dars.qadamlar[0], d.qadamlar[0])) xatolar.push(`${fayl}: 1-qadam repodagi tanishtiruvdan farq qiladi`);
      if (s.dars.qadamSoni !== d.qadamlar.length) xatolar.push(`${fayl}: qadamSoni ${s.dars.qadamSoni}, darsda ${d.qadamlar.length} qadam`);
    }
  }
  const tasdiqlangan = typeof xom.tasdiqlagan === 'string' && xom.tasdiqlagan.trim().length > 0;
  return {
    xatolar,
    tasdiqlangan,
    mazmun,
    qator: { kurs: d.kurs, slug: d.slug, tartib: d.tartib, bepul: false, tasdiqlagan: tasdiqlangan ? xom.tasdiqlagan.trim() : null },
  };
}

const lit = (s) => `'${String(s).replace(/'/g, "''")}'`;

/** Tasdiqlangan darslar uchun upsert SQL (bitta tranzaksiya). Mazmun o'zgarsa versiya oshadi. */
export function sqlYasa(tayyorlar) {
  const qatorlar = tayyorlar.map(({ qator: q, mazmun }) =>
    `  (${lit(q.kurs)}, ${lit(q.slug)}, ${q.tartib}, false, ${lit(JSON.stringify(mazmun))}::jsonb, ${lit(q.tasdiqlagan)})`);
  return [
    '-- AI Academy pullik darslari (scripts/ai-dars-import.mjs). Pullik matn: repoga qo\'shilmaydi.',
    'begin;',
    'insert into public.ai_darslar (kurs, slug, tartib, bepul, mazmun, tasdiqlagan) values',
    qatorlar.join(',\n'),
    'on conflict (kurs, slug) do update set',
    '  tartib = excluded.tartib, bepul = excluded.bepul, mazmun = excluded.mazmun, tasdiqlagan = excluded.tasdiqlagan,',
    '  versiya = public.ai_darslar.versiya + (public.ai_darslar.mazmun is distinct from excluded.mazmun)::int,',
    '  yangilangan = case when public.ai_darslar.mazmun is distinct from excluded.mazmun then now() else public.ai_darslar.yangilangan end;',
    'commit;',
    '',
  ].join('\n');
}
