// Hisob yo'llari va sozlanganlik tekshiruvi: supabase-js'ni import qilmaydi, shuning uchun har sahifadagi
// yengil skriptlar (kirish oynasi) ham ishlatsa, og'ir mijoz yuklanmaydi. hisob.ts bularni qayta eksport qiladi.
import { PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY } from 'astro:env/client';
import { yol } from './yol';
import type { HisobSahifaKalit } from '../data/hisobSahifalar';

// Hisob sahifalari 1-qavatda (bir bino, bitta kalit): hamma qavat shu yerga yuboradi. Matn o'zbekcha.
export const hisobYoli = (sahifa: HisobSahifaKalit) => yol(`/uz/hisob/${sahifa}/`);
/** Xatdagi havolalar uchun to'liq manzil (Supabase "Redirect URLs" ro'yxatida bo'lishi kerak). */
export const toliqManzil = (ichki: string) => location.origin + ichki;

/** URL va ochiq kalit build paytida berilganmi (hisob saytda ishlaydimi). Mijoz yaratmaydi. */
export const hisobSozlangan = () => Boolean(PUBLIC_SUPABASE_URL && PUBLIC_SUPABASE_ANON_KEY);

/** "Keyin qayerga" faqat sayt ichidagi yo'l bo'lsa qabul qilinadi (ochiq redirect yo'q). Callback sahifasi qabul qilinmaydi. */
export function xavfsizKeyin(k: string | null | undefined, standart = hisobYoli('profil')): string {
  if (
    k && k.startsWith(yol('/uz/')) && !k.startsWith('//') && !k.includes('\\') && !k.includes('://')
    && !k.startsWith(hisobYoli('callback'))
  ) return k;
  return standart;
}
