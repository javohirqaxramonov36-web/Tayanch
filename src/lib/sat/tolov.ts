// SAT to'lovi: brauzer tomoni. Faqat Edge Function'larni chaqiradi; summa yubormaydi, to'lovni "tasdiqlamaydi".
//   tolov-yaratish  {plan_code, period}  -> {payment_id, checkout_url}
//   inpay-holat     {payment_id}         -> {status: pending | success | failed}
import { TOLOV_KALITI } from '../../data/satTarif';
import { funksiya as umumiyFunksiya, type FunksiyaNatija } from '../funksiya';

export type { FunksiyaNatija };

/** Umumiy chaqiruv (src/lib/funksiya.ts): bu yerda faqat to'lov funksiyalari. */
export const funksiya = <T>(nomi: 'tolov-yaratish' | 'inpay-holat', tana: Record<string, unknown>): Promise<FunksiyaNatija<T>> =>
  umumiyFunksiya<T>(nomi, tana);

/** Xato kodi -> foydalanuvchi matni (o‘zbekcha). Sabab tafsiloti faqat server logida. */
export function tolovXatoMatni(kod: string): string {
  switch (kod) {
    case 'payments_unavailable':
      return 'To‘lov xizmati vaqtincha ishlamayapti. Keyinroq qayta urining.';
    case 'plan_not_available':
    case 'plan_not_found':
    case 'period_not_available':
      return 'Ushbu tarif hozircha sotuvda yo‘q.';
    case 'too_many_payments':
      return 'To‘lov urinishlari juda ko‘p. Bir soatdan keyin qayta urining.';
    case 'network_error':
      return 'Serverga ulanib bo‘lmadi. Internetni tekshirib, qayta urining.';
    case 'server_not_configured':
      return 'To‘lov xizmati hozircha sozlanmagan.';
    default:
      return 'Xato yuz berdi. Qayta urinib ko‘ring.';
  }
}

/** Narxni butun so‘mda chiqaramiz. */
export const narxYozuv = (som: number) => `${new Intl.NumberFormat('uz-UZ').format(som)} so‘m`;

export const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function oxirgiTolov(): string | null {
  try {
    const id = JSON.parse(localStorage.getItem(TOLOV_KALITI) ?? 'null')?.payment_id;
    return typeof id === 'string' && UUID.test(id) ? id : null;
  } catch {
    return null;
  }
}

export function tolovniEsla(paymentId: string): void {
  try {
    localStorage.setItem(TOLOV_KALITI, JSON.stringify({ payment_id: paymentId, vaqt: new Date().toISOString() }));
  } catch {
    // saqlab bo'lmasa ham to'lov ishlaydi: qaytish havolasida ?tolov= bor
  }
}

export function tolovniUnut(): void {
  try {
    localStorage.removeItem(TOLOV_KALITI);
  } catch {
    // e'tiborsiz
  }
}
