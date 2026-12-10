// AI Academy: pullik darsni serverdan olish (Supabase RPC ai_dars_ol, migratsiya 20261207150000_ai_academy.sql).
// Natija: to'liq dars yoki holat ('kirish' | 'obuna' | 'xato'). Javob darsniTekshir dan o'tadi va repodagi
// tanishtiruv bilan solishtiriladi. Matn brauzerda saqlanmaydi (kesh yo'q). Xato tafsiloti logga yozilmaydi.
import { darsniTekshir, type AiDars, type AiDarsTanishtiruv } from './darsSxema.ts';

export type YuklashNatija = { holat: 'ok'; dars: AiDars } | { holat: 'kirish' | 'obuna' | 'xato' };

/** Server xatosi xabaridan holat (RPC: raise exception 'not_authenticated' | 'plan_required' | 'lesson_not_found') */
export function xatoHolati(xabar: string | undefined): 'kirish' | 'obuna' | 'xato' {
  if (!xabar) return 'xato';
  if (xabar.includes('plan_required')) return 'obuna';
  if (xabar.includes('not_authenticated') || xabar.includes('JWT')) return 'kirish';
  return 'xato';
}

/** Serverdan kelgan darsni tekshiradi: sxema, kurs/slug va tanishtiruv repodagi bilan bir xilmi */
export function javobniTekshir(javob: unknown, tanishtiruv: AiDarsTanishtiruv): YuklashNatija {
  const r = darsniTekshir(javob);
  if (!r.ok) return { holat: 'xato' };
  const d = r.dars;
  if (d.kurs !== tanishtiruv.kurs || d.slug !== tanishtiruv.slug || d.bepul) return { holat: 'xato' };
  const qadam = d.qadamlar[0];
  const stub = tanishtiruv.qadamlar[0];
  // Postgres jsonb obyekt kalitlarini qayta tartiblaydi.
  const kalitlar = Object.keys(qadam).sort();
  if (kalitlar.length !== Object.keys(stub).length ||
      JSON.stringify(qadam, kalitlar) !== JSON.stringify(stub, kalitlar)) return { holat: 'xato' };
  return { holat: 'ok', dars: d };
}

/** Dev'dagi soxta dars (?mock=obunali): pullik matn repoda yo'q, shuning uchun tanishtiruv + namuna qadamlar */
export function soxtaDars(t: AiDarsTanishtiruv): AiDars {
  return {
    kurs: t.kurs, slug: t.slug, tartib: t.tartib, nomi: t.nomi, daqiqa: t.daqiqa, bepul: false, maqsad: t.maqsad,
    qadamlar: [
      t.qadamlar[0],
      { id: 'dev-matn', tur: 'matn', sarlavha: 'Dev: serverdan kelgan qadam', matn: ["Bu qadam faqat dev rejimida: haqiqiy matn Supabase'da."] },
      { id: 'dev-tanlov', tur: 'tanlov', sarlavha: 'Dev: savol', savol: 'Qaysi biri to\'g\'ri?', variantlar: ['Bu', 'Anavi'], togri: 0, izoh: 'Dev izohi.' },
    ],
    xulosa: ['Dev: serverdan kelgan xulosa.'],
  };
}

export async function pullikDarsniYukla(t: AiDarsTanishtiruv, mock: string | null): Promise<YuklashNatija> {
  if (mock === 'obunali') return { holat: 'ok', dars: soxtaDars(t) };
  if (mock === 'obunasiz') return { holat: 'obuna' };
  if (mock === 'xato') return { holat: 'xato' };
  try {
    const { hisobMijoz } = await import('../hisob.ts');
    const c = hisobMijoz();
    if (!c) return { holat: 'xato' };
    const { data, error } = await c.rpc('ai_dars_ol', { p_kurs: t.kurs, p_slug: t.slug });
    if (error) return { holat: xatoHolati(error.message) };
    return javobniTekshir(data, t);
  } catch {
    return { holat: 'xato' };
  }
}
