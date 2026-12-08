// AI Academy darslari (repodagi JSON): src/data/ai-academy/<kurs>/<NN>-<slug>.json.
// Bepul dars: to'liq. Pullik dars: faqat tanishtiruv (meta, maqsad, 1-qadam, qadamSoni); qolgani Supabase'da
// (ADR 007, 8-band; import: scripts/ai-dars-import.mjs). Har fayl build'da tekshiriladi: pullik darsning
// to'liq matni repoga tushsa, fayl nomi yoki tartib noto'g'ri bo'lsa build to'xtaydi.
import { darsniTekshir, type AiDarsYoki } from '../../lib/ai-academy/darsSxema';

const fayllar = import.meta.glob<{ default: Record<string, unknown> }>('./*/*.json', { eager: true });

export const aiDarslar: AiDarsYoki[] = Object.entries(fayllar)
  .map(([fayl, m]) => {
    const r = darsniTekshir(m.default, m.default?.bepul === false ? 'tanishtiruv' : 'toliq');
    if (!r.ok) throw new Error(`AI Academy darsi ${fayl}:\n${r.xatolar.join('\n')}`);
    const { dars } = r;
    const kutilgan = `./${dars.kurs}/${String(dars.tartib).padStart(2, '0')}-${dars.slug}.json`;
    if (fayl !== kutilgan) throw new Error(`AI Academy darsi ${fayl}: fayl nomi ${kutilgan} bo'lishi kerak`);
    return dars;
  })
  .sort((a, b) => a.kurs.localeCompare(b.kurs) || a.tartib - b.tartib);

export const kursDarslari = (kurs: string) => aiDarslar.filter((d) => d.kurs === kurs);
export const aiDarsManzili = (d: Pick<AiDarsYoki, 'kurs' | 'slug'>) => `/uz/ai-academy/${d.kurs}/${d.slug}/`;
export const qadamSoni = (d: AiDarsYoki) => ('qadamSoni' in d ? d.qadamSoni : d.qadamlar.length);
