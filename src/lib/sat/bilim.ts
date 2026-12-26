import { tavsiyalar, type SkillQator } from './analitika.ts';
import { analitikaSozlama } from '../../data/satAnalitika.ts';
import { bankRef, skillBolimi, type Topshiriq } from './reja.ts';
import type { MockTarixBand } from './mock.ts';

type Sinov = Pick<MockTarixBand, 'finished_at' | 'status'> & { scores: { total: number } | null };

export function taxmin(history: readonly Sinov[]) {
  const last = history
    .filter(
      (h) =>
        h.status === 'finished' && h.finished_at && h.scores && h.scores.total >= 400 && h.scores.total <= 1600,
    )
    .sort((a, b) => b.finished_at!.localeCompare(a.finished_at!))
    .slice(0, 3);
  if (!last.length) return null;
  return {
    count: last.length,
    score: 10 * Math.round(last.reduce((sum, h) => sum + h.scores!.total, 0) / last.length / 10),
  };
}

export function bilim(skills: readonly SkillQator[]) {
  const focus = tavsiyalar(skills).filter((s) => skillBolimi(s.skill) === s.section);
  const choices = focus.map((s) => ({
    label: s.skill + ' · ' + s.correct + ' of ' + s.attempts + ' correct',
    skill: s.skill,
    ref: bankRef({ section: skillBolimi(s.skill)!, skills: [s.skill], hajm: 10, rejim: 'practice' }),
  }));
  if (!choices.length) {
    const enough = skills.some((s) => s.attempts >= analitikaSozlama.minUrinish);
    choices.push({
      label: enough ? 'Check your skills on a full mock' : 'Start a diagnostic mock',
      skill: '',
      ref: '/uz/sat/mashq/mock/',
    });
  }
  return choices;
}

// Change only the live view. The saved plan and its completion markers remain intact.
export function mosVazifa(t: Topshiriq, skills: readonly string[], index: number, day: string) {
  if (
    t.tur !== 'bank' ||
    t.bajarildi ||
    t.kun < day ||
    t.bosqich === 'final' ||
    t.bosqich === 'diagnostic' ||
    !skills.length
  )
    return null;
  const params = new URLSearchParams(t.ref.split('?')[1]);
  if (params.has('retry')) return null;
  const skill = skills[index % skills.length];
  const section = skillBolimi(skill);
  if (!section) return null;
  const hajm = params.get('size') === '20' ? 20 : 10;
  const rejim = params.get('mode') === 'timed' ? 'timed' : 'practice';
  return {
    nom: 'Adaptive · ' + skill + ' · ' + hajm + ' questions (' + rejim + ')',
    ref: bankRef({ section, skills: [skill], hajm, rejim }),
  };
}
