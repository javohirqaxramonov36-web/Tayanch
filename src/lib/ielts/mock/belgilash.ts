// IELTS pleyeri, Reading: belgilashlar (Highlight) urinish holatida saqlanadi.
// Joy passage matnidagi belgi o'rni bilan (izohlar kabi): { id, p: qism, s: boshi, e: oxiri (s < e) }.
// Bir qismda oraliqlar ustma-ust tushmaydi: ustma-ust yoki tutash oraliqlar bittaga qo'shiladi.
export interface Belgilash { id: string; p: number; s: number; e: number }

export const BELGILASH_CHEGARA = 300;

const butun = (x: unknown): x is number => typeof x === 'number' && Number.isInteger(x) && x >= 0;

/** Saqlangan qiymatni tekshiradi (eski urinishlarda maydon yo'q → bo'sh ro'yxat). */
export function belgilashlarniOqi(xom: unknown): Belgilash[] {
  if (!Array.isArray(xom)) return [];
  return xom.filter((x): x is Belgilash => !!x && typeof x === 'object'
    && typeof (x as Belgilash).id === 'string' && butun((x as Belgilash).p)
    && butun((x as Belgilash).s) && butun((x as Belgilash).e) && (x as Belgilash).s < (x as Belgilash).e);
}

/** Yangi oraliq qo'shadi; shu qismdagi ustma-ust yoki tutash oraliqlar bilan birlashtiradi. Chegaradan oshsa o'zgarmaydi. */
export function belgilashQosh(royxat: Belgilash[], yangi: Belgilash): Belgilash[] {
  if (!(yangi.s < yangi.e)) return royxat;
  const boshqa = royxat.filter((b) => b.p !== yangi.p);
  const shu = [...royxat.filter((b) => b.p === yangi.p), yangi].sort((a, b) => a.s - b.s);
  const birlashgan: Belgilash[] = [];
  for (const b of shu) {
    const oxirgi = birlashgan[birlashgan.length - 1];
    if (oxirgi && b.s <= oxirgi.e) {
      oxirgi.e = Math.max(oxirgi.e, b.e);
      if (oxirgi.id === yangi.id && b.id !== yangi.id) oxirgi.id = b.id; // birlashganda eski id saqlanadi
    } else birlashgan.push({ ...b });
  }
  const natija = [...boshqa, ...birlashgan].sort((a, b) => a.p - b.p || a.s - b.s);
  return natija.length > BELGILASH_CHEGARA ? royxat : natija;
}

/** Berilgan oraliq bilan kesishgan shu qismdagi oraliqlar bormi */
export function kesishadimi(royxat: Belgilash[], p: number, s: number, e: number): boolean {
  return royxat.some((b) => b.p === p && b.s < e && b.e > s);
}

/** Berilgan oraliq bilan kesishgan butun oraliqlarni olib tashlaydi */
export function kesishganniOlib(royxat: Belgilash[], p: number, s: number, e: number): Belgilash[] {
  return royxat.filter((b) => !(b.p === p && b.s < e && b.e > s));
}

/** id bo'yicha olib tashlaydi */
export function belgilashOlib(royxat: Belgilash[], id: string): Belgilash[] {
  return royxat.filter((b) => b.id !== id);
}
