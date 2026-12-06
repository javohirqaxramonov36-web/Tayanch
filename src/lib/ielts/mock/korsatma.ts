// Mock ko'rsatma matnini (instr) ko'rsatishdan oldin tozalash. Kontent nashr paketida qotirilgan (pages-package.json),
// shuning uchun xatolar ko'rsatishda tuzatiladi. Qoidalar 170 testdagi 1761 ko'rsatma skanidan (2026-12-06).
const KALIT = '(TRUE|FALSE|NOT GIVEN|YES|NO)';
const FEL = '(Choose|Write|Complete|Answer|Use|Label|Match|Classify|NB)';

export function tozalaKorsatma(matn: string): string {
  if (typeof matn !== 'string' || !matn) return matn;
  return matn
    // "Reading Passage 1?, write" → "Reading Passage 1?\nWrite"
    .replace(/\?[ \t]*,[ \t]*write\b/g, '?\nWrite')
    // "below.Choose" → "below.\nChoose"; boshqa yopishgan gaplar orasiga bo'sh joy
    .replace(new RegExp(`([a-z0-9)\\]])\\.${FEL}\\b`, 'g'), '$1.\n$2')
    .replace(/([a-z)\]])\.([A-Z][a-z])/g, '$1. $2')
    // bitta qatorga qo'shilgan TRUE / FALSE / NOT GIVEN (YES / NO) qatorlari
    .replace(new RegExp(`[ \\t]+${KALIT}[ \\t]+(?=if\\b)`, 'g'), '\n$1 ')
    .replace(new RegExp(`(^|\\n)${KALIT}[ \\t]+(?=if\\b)`, 'g'), '$1$2 ')
    // "A–E ." → "A–E."
    .replace(/(\S)[ \t]+([,.;:])(?=\s|$)/g, '$1$2')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

// TRUE / FALSE / NOT GIVEN qatorlarida kalit so'zni qalin qilish (HTML ichida, <br> bilan ajratilgan qatorlar)
export function kalitlarniBelgila(html: string): string {
  return html.replace(new RegExp(`(^|<br>)${KALIT}(?= if\\b)`, 'g'), '$1<b>$2</b>');
}
