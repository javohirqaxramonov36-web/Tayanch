import { MEXT_EXAM_COURSE } from './mextAcademic.ts';
import { MBZUAI_EXAM_COURSE } from './mbzuaiScreening.ts';
import { ESAT_EXAM_COURSE } from './esatMathPhysics.ts';
import { KFUPM_UNITS, KFUPM_TOPIC_QUESTIONS } from './kfupmMath.ts';
import { KFUPM_MOCK_QUESTIONS } from './kfupmMock.ts';
import { ADDITIONAL_EXAM_COURSES } from './admissionExamCourses.ts';
import { CSCA_EXAM_COURSE } from './cscaMathPhysics.ts';

export interface ExamQuestion {
  id: string;
  topic: string;
  question: string;
  options: readonly string[];
  correct: number;
  explanation: string;
  source?: { family: string; pages: string; scope: 'syllabus-overlap' | 'supplementary-extension'; reference?: string; scopeText?: string };
}
export interface ExamUnit {
  id: string;
  title: string;
  topics: string;
  lesson: string;
  worked: { prompt: string; solution: string };
  practice: { prompt: string; solution: string };
}
export interface ExamGroup {
  id: string;
  title: string;
  units: readonly ExamUnit[];
}
export interface ExamPrep {
  id: string;
  universitySlug?: string;
  grantSlug: string;
  title: string;
  badge?: string;
  description: string;
  officialNote: string;
  sources: readonly { title: string; url: string; checked: string }[];
  groups: readonly ExamGroup[];
  topicQuestions: readonly ExamQuestion[];
  mockQuestions: readonly ExamQuestion[];
}

const UNIT_GROUPS = [
  { id: 'foundations', title: 'Number and algebra foundations', ids: ['01-real-numbers','02-integer-exponents','03-polynomials'] },
  { id: 'expressions', title: 'Factoring, fractions and radicals', ids: ['04-factoring','05-rational-expressions','06-radicals'] },
  { id: 'equations', title: 'Equations and complex numbers', ids: ['07-linear-equations','08-quadratic-equations','09-complex-numbers','10-general-equations'] },
  { id: 'inequalities', title: 'Inequalities and absolute value', ids: ['11-inequalities','12-absolute-value'] },
  { id: 'coordinate-functions', title: 'Coordinate geometry and functions', ids: ['13-coordinates-circles','14-lines','15-functions'] },
] as const;

const groups: ExamGroup[] = UNIT_GROUPS.map(group => ({
  id: group.id, title: group.title,
  units: group.ids.map(id => {
    const unit = KFUPM_UNITS.find(unit => unit.id === id);
    if (!unit) throw new Error('Missing KFUPM unit: ' + id);
    return unit;
  }),
}));

export const EXAM_PREP: readonly ExamPrep[] = [{
  id: 'kfupm-math',
  universitySlug: 'kfupm',
  grantSlug: 'kfupm-sat',
  title: 'KFUPM Mathematics',
  description: 'Prepare for the university mathematics test required for qualified SAT Track applicants. Study the published syllabus with original worked examples, topic checks and a mixed practice mock.',
  officialNote: 'For the 2027 SAT Track, KFUPM lists a minimum SAT score of 1350 to apply and a mathematics test for qualified applicants. The published registration window is 1–11 February 2027. Admission is competitive. The actual mathematics test date, duration, question count and required score are not established here; check official instructions.',
  sources: [
    { title: 'Official KFUPM mathematics syllabus (PDF)', url: 'https://admissions.kfupm.edu.sa/docs/default-source/default-document-library/math-test-syllabus.pdf', checked: '2026-12-27' },
    { title: 'Official KFUPM SAT Track requirements', url: 'https://admissions.kfupm.edu.sa/en/important-dates/track-detail/sat-track', checked: '2026-12-27' },
  ],
  groups,
  topicQuestions: KFUPM_TOPIC_QUESTIONS,
  mockQuestions: KFUPM_MOCK_QUESTIONS,
}, ...ADDITIONAL_EXAM_COURSES, CSCA_EXAM_COURSE, MEXT_EXAM_COURSE, MBZUAI_EXAM_COURSE, ESAT_EXAM_COURSE];

export const examPrepPath = (id: string) => '/uz/top-admission/imtihonlar/' + id + '/';
export const examForUniversity = (slug: string) => EXAM_PREP.find(exam => exam.universitySlug === slug);
export const examForGrant = (slug: string) => EXAM_PREP.find(exam => exam.grantSlug === slug);

export const examsForGrant = (slug: string) => EXAM_PREP.filter(exam => exam.grantSlug === slug);
