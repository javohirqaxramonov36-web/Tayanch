import { jadvalQatorlari as qatorlar } from './satTarif';

export const kvotaNomi: Record<string, string> = {
  sessions: 'Mashq sessiyalari',
  questions: 'Savollar',
  answers: 'Javoblar',
  daily: 'Kun savoli',
  review_sessions: 'Xatolarni takrorlash',
  new_words: 'Yangi so‘zlar',
  plan_rebuilds: 'O‘quv rejani yangilash',
  mock_first: 'Yangi sinov testlari',
  mock_retake: 'Qayta urinishlar',
  ai_messages: 'AI Tutor xabarlari',
  ai_messages_month: 'Oylik AI Tutor xabarlari',
};

export const bayroqNomi: Record<string, string> = {
  analytics_extended: 'Vaqt va qiyinlik bo‘yicha tahlil',
  vocab_my_words: 'O‘z so‘zlarini qo‘shish',
};

export const jadvalQatorlari = qatorlar.map((q) => ({
  ...q,
  nomi: (q.tur === 'kvota' ? kvotaNomi : bayroqNomi)[q.kalit] ?? q.kalit,
}));

export const holatNomi: Record<string, string> = {
  created: 'Yakunlanmagan',
  pending: 'Tasdiq kutilmoqda',
  paid: 'To‘langan',
  failed: 'Bajarilmadi',
  canceled: 'Bekor qilingan',
  refunded: 'Pul qaytarilgan',
};

const katakMatni: Record<string, string> = {
  'No limit': 'Cheklovsiz',
  'Not included': 'Tarifga kirmaydi',
  Included: 'Tarifga kiradi',
  'Coming soon': 'Sotuvda emas',
};

export function tarifQiymati(qiymat: string): string {
  return katakMatni[qiymat] ?? qiymat.replace(/up to ([\d,]+) per (day|month)/gi,
    (_, son: string, davr: string) => `${davr === 'month' ? 'Oyiga' : 'Kuniga'} ${son.replaceAll(',', ' ')} tagacha`);
}

const menyuMatni: Record<string, string> = {
  'Today': 'Bugun',
  'Practice': 'Mashq',
  'Learn': 'O‘rganish',
  'Progress': 'Natijalar',
  'Plan': 'Reja',
  'Account': 'Hisob',
  'Guides': 'Qo‘llanmalar',
  'Math course': 'Matematika kursi',
  'Math lessons': 'Matematika darslari',
  'Reading & Writing lessons': 'O‘qish va yozish darslari',
  'Question bank': 'Savollar banki',
  'Mock test': 'Sinov testi',
  'Short tests': 'Qisqa testlar',
  'Vocabulary': 'Lug‘at',
  'Books': 'Kitoblar',
  'Where to start': 'Qayerdan boshlash',
  'Math and Desmos': 'Matematika va Desmos',
  'Reading & Writing': 'O‘qish va yozish',
  'Strategy': 'Strategiya',
  'Timing and retakes': 'Vaqt va qayta urinishlar',
  'Volume lab': 'Hajm laboratoriyasi',
  'Function graphs': 'Funksiya grafiklari',
  'Unit circle': 'Birlik aylana',
  'Statistics': 'Statistika',
  'Find the error': 'Xatoni toping',
  'Mark the evidence': 'Dalilni belgilang',
  'Transition words': 'O‘tish so‘zlari',
  'Vocabulary in context': 'Kontekstdagi lug‘at',
  'My results': 'Natijalarim',
  'Mistake log: review': 'Xatolarni takrorlash',
  'Test tracker': 'Testlar tarixi',
  'Leaderboard': 'Reyting',
  'Contests': 'Musobaqalar',
  'Study planner': 'O‘quv reja',
  'Goal and test date': 'Maqsad va imtihon sanasi',
  'AI tutor': 'AI Tutor',
  'My SAT profile': 'SAT profilim',
  'Subscription': 'Obuna',
  'Groups': 'Guruhlar',
  'Send feedback': 'Fikr yuborish',
};

export const satSavdoMenyuNomi = (nom: string): string => menyuMatni[nom] ?? nom;
