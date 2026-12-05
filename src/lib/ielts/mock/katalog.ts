import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export interface MockBolim {
  id: 'reading' | 'listening' | 'writing';
  questions: number;
  parts: number;
  minutes: number;
  partial: boolean;
  review: boolean;
  attemptId?: string;
}
interface Mock {
  slug: string;
  id?: string;
  collection: '01' | '02' | '03' | '04' | '05' | '06';
  title: string;
  number?: number;
  sections: MockBolim[];
  unavailable?: string;
}

const katalogYoli = resolve('public/ielts-mock/katalog.json');
export const mocklar: Mock[] = existsSync(katalogYoli)
  ? JSON.parse(readFileSync(katalogYoli, 'utf8'))
  : [];

export const mockKatalogYoli = '/uz/ielts/mashq/mock/';
