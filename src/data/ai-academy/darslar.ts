// AI Academy bepul darslari (repodagi JSON): src/data/ai-academy/<kurs>/<NN>-<slug>.json.
// Pullik darslar bu yerda yo'q: ular repodan tashqarida va Supabase'da (ADR 007, 8-band; 3-bosqich).
// Har dars build'da darsniTekshir dan o'tadi; xato, takroriy tartib yoki pullik dars bo'lsa build to'xtaydi.
import { darsniTekshir, type AiDars } from '../../lib/ai-academy/darsSxema';

const fayllar = import.meta.glob<{ default: unknown }>('./*/*.json', { eager: true });

export const aiDarslar: AiDars[] = Object.entries(fayllar)
  .map(([fayl, m]) => {
    const r = darsniTekshir(m.default);
    if (!r.ok) throw new Error(`AI Academy darsi ${fayl}:\n${r.xatolar.join('\n')}`);
    const { dars } = r;
    const kutilgan = `./${dars.kurs}/${String(dars.tartib).padStart(2, '0')}-${dars.slug}.json`;
    if (fayl !== kutilgan) throw new Error(`AI Academy darsi ${fayl}: fayl nomi ${kutilgan} bo'lishi kerak`);
    if (!dars.bepul) throw new Error(`AI Academy darsi ${fayl}: pullik dars repoga yozilmaydi (ADR 007)`);
    return dars;
  })
  .sort((a, b) => a.kurs.localeCompare(b.kurs) || a.tartib - b.tartib);

export const kursDarslari = (kurs: string) => aiDarslar.filter((d) => d.kurs === kurs);
export const aiDarsManzili = (d: Pick<AiDars, 'kurs' | 'slug'>) => `/uz/ai-academy/${d.kurs}/${d.slug}/`;
