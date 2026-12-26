// Fixed gateways to already-existing learning tools. This is navigation, not a
// progress model: no task counts, records, personal details or persistence.
import { MAQSADLAR, type Maqsad } from '../../data/navigatorSahifalar.ts';

export interface ActionGateway {
  id: Maqsad | 'ravon-nutq' | 'portfolio';
  title: string;
  description: string;
  action: string;
  path: string;
  nofollow?: true;
}

export const ACTION_GATEWAYS: readonly ActionGateway[] = [
  { id: 'top-admission', title: 'Universitet va grantlar', description: 'Rasmiy talablar, grant katalogi va arizalar rejangizni shu bo‘limda tekshiring.', action: 'Grant va arizalar bo‘limini ochish', path: '/uz/top-admission/' },
  { id: 'sat', title: 'SAT', description: 'Imtihongacha bo‘lgan mashq rejangizni oching yoki yangisini tuzing.', action: 'SAT rejasini ochish', path: '/uz/sat/vosita/reja/' },
  { id: 'ielts', title: 'IELTS', description: 'Keyingi mashq yoki saqlangan urinish bo‘lsa, IELTS bo‘limining o‘zi ko‘rsatadi.', action: 'IELTS keyingi vazifasini ochish', path: '/uz/ielts/#keyingi-h' },
  { id: 'eyuf', title: 'El-Yurt Umidi', description: 'Tayyorgarlik va amaliy vazifalarni mavjud reja vositasida ko‘ring.', action: 'EYUF rejasini ochish', path: '/uz/eyuf/reja/' },
  { id: 'ravon-nutq', title: 'Ravon nutq', description: 'Bugungi nutq mashqlaridan o‘zingiz tanlaganini bajaring.', action: 'Bugungi nutq mashqini ochish', path: '/uz/ravon-nutq/#bugun' },
  { id: 'portfolio', title: 'Loyiha portfelim', description: 'Amaliy loyiha va dalillarni o‘zingiz yozing. Faqat shu brauzerda saqlanadi, avtomatik ulashilmaydi; sertifikat emas.', action: 'Shaxsiy loyiha portfelini ochish', path: '/uz/loyiha-portfeli/', nofollow: true },
];

/** Only a valid, explicitly selected primary goal gets a label; no inference. */
export function selectedGateway(profile: unknown): Maqsad | null {
  if (!profile || typeof profile !== 'object' || Array.isArray(profile)) return null;
  const p = profile as Record<string, unknown>;
  if (p.skipped !== false || !Array.isArray(p.goals) || typeof p.primaryGoal !== 'string') return null;
  if (!MAQSADLAR.includes(p.primaryGoal as Maqsad) || !p.goals.includes(p.primaryGoal)) return null;
  return p.primaryGoal as Maqsad;
}
