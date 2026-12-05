// Gap-fill: a text input. Case and extra spaces are ignored; more words than `wordLimit` is wrong.
import { RM } from '../../../../data/ielts/readingMatn.ts';
import { boshliqTogri } from '../normallash.ts';
import { qoch, type SavolTuri } from './tur.ts';

export const boshliq: SavolTuri = {
  type: 'gap-fill',
  render({ savol, javob, matnId, til }) {
    const kalit = String(savol.number);
    const limitMatn = savol.allowNumber
      ? `${RM.sozLimit(savol.wordLimit ?? 1)} and/or one number`
      : RM.sozLimit(savol.wordLimit ?? 1);
    const limit = typeof savol.wordLimit === 'number'
      ? `<span class="savol-izoh" lang="en" id="${qoch(matnId)}-izoh">${limitMatn}</span>` : '';
    return `<div class="boshliq"><label class="ekranda-yoq" for="${qoch(matnId)}-javob" lang="en">${qoch(savol.prompt)}</label><input id="${qoch(matnId)}-javob" class="maydon" type="text" data-savol="${qoch(kalit)}" value="${qoch(
      typeof javob === 'string' ? javob : '',
    )}"${
      limit ? ` aria-describedby="${qoch(matnId)}-izoh"` : ''
    } maxlength="80" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${til === 'uz' ? 'Javobingiz' : RM.javobYoz}" />${limit}</div>`;
  },
  normalize(xom) {
    // The raw text is kept as typed (trimmed); comparison rules live in normallash.ts.
    const t = typeof xom === 'string' ? xom.replace(/\s+/g, ' ').trim().slice(0, 80) : '';
    return t === '' ? undefined : t;
  },
  check(savol, javob) {
    return [typeof javob === 'string' && boshliqTogri(javob, savol)];
  },
  berilgan(_savol, javob) {
    return [typeof javob === 'string' && javob.trim() !== ''];
  },
  korsat(savol, _guruh, javob) {
    const togri = [savol.answer, ...(savol.acceptedAnswers ?? [])].filter((x): x is string => typeof x === 'string');
    return { sizning: [typeof javob === 'string' ? javob : ''], togri: [togri.join(' / ')] };
  },
};
