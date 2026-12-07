// AI Academy: prompt-mashq qadamidagi qoidaga asoslangan tekshiruv (brauzerda, AI chaqiruvisiz; ADR 007, 3-band).
// Taxminiy: kalit so'z va naqshlarga qaraydi, ma'noni tushunmaydi. Ekranda "taxminiy" deb aytiladi.
// O'zbek (lotin) va ingliz so'zlarini taniydi. Sof modul (node --test).

export const QOIDA_IDLAR = ['rol', 'kontekst', 'vazifa', 'format', 'cheklov', 'uzunlik'] as const;
export type QoidaId = (typeof QOIDA_IDLAR)[number];

export interface QoidaNatija { id: QoidaId; nomi: string; bajarildi: boolean; maslahat: string }

/** Apostrof turlarini bitta "'" ga keltiradi, kichik harf */
export const normalla = (s: string) => s.replace(/[ʻʼ‘’`´]/g, "'").toLowerCase();
export const sozSoni = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0);

const NAQSH: Record<Exclude<QoidaId, 'uzunlik'>, RegExp> = {
  rol: /sifatida|rolida|rolini|rolda|\bact as\b|\byou are\b|\b(sen|siz)\s+(tajribali|professional|malakali|mutaxassis)/,
  kontekst: /\b(men|mening|meni|menga|mendan|biz|bizning|bizga)\b|\b(i am|i'm|my|we|our)\b|kontekst|vaziyat|maqsadim/,
  vazifa: /\b(yoz|tuz|tushuntir|ber|tayyorla|tahlil|taqqosla|tarjima|qisqartir|tekshir|top|sanab|taklif|yarat|rejala|write|explain|create|list|summari[sz]e|compare|translate|draft|analy[sz]e|suggest|make|plan)\w*/,
  format: /jadval|ro'yxat|\bband|paragraf|abzats|qator|punkt|format|markdown|sarlavha|\btable\b|\blist\b|bullet|json|\d+\s*(ta\b|so'z|gap|band|qator|paragraf|words?|bullets?|points?|sentences?)/,
  cheklov: /ko'pi bilan|kamida|oshmasin|ortiq bo'lmasin|\bfaqat\b|ishlatma|qo'shma|kiritma|\bat most\b|no more than|\bonly\b|\bavoid\b|don't|do not|\d+\s*(so'z|words?)/,
};

const MATN: Record<QoidaId, { nomi: string; maslahat: string }> = {
  rol: { nomi: 'Rol', maslahat: "AI kim sifatida javob berishini yozing: masalan, \"tajribali muharrir sifatida\"." },
  kontekst: { nomi: 'Kontekst', maslahat: "O'zingiz va vaziyat haqida yozing: kim uchun, nima uchun kerak." },
  vazifa: { nomi: 'Aniq vazifa', maslahat: "Nima qilish kerakligini fe'l bilan ayting: \"yozing\", \"tushuntiring\", \"taqqoslang\"." },
  format: { nomi: 'Javob formati', maslahat: "Javob qanday ko'rinishda bo'lsin: ro'yxat, jadval, 3 band, 1 paragraf." },
  cheklov: { nomi: 'Cheklov', maslahat: "Chegara qo'ying: \"ko'pi bilan 100 so'z\", \"faqat oddiy so'zlar bilan\"." },
  uzunlik: { nomi: 'Yetarli tafsilot', maslahat: "Prompt juda qisqa: AI taxmin qilmasligi uchun tafsilot qo'shing." },
};

export const STANDART_MIN_SOZ = 15;

/** Berilgan qoidalar bo'yicha natija (tartib qoidalar ro'yxati bo'yicha) */
export function promptniTekshir(matn: string, qoidalar: readonly QoidaId[], minSoz = STANDART_MIN_SOZ): QoidaNatija[] {
  const n = normalla(matn);
  return qoidalar.map((id) => ({
    id,
    ...MATN[id],
    bajarildi: id === 'uzunlik' ? sozSoni(matn) >= minSoz : NAQSH[id].test(n),
  }));
}

export const hammasiBajarildi = (r: QoidaNatija[]) => r.length > 0 && r.every((x) => x.bajarildi);
