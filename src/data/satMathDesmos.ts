// "Math and Desmos" qo'llanma sahifasi ma'lumoti (matn inglizcha, SAT qoidasi).
// Rasmiy fakt: manba ID (manbalar.ts) bilan. Tayanch hisobi yoki tavsiyasi: alohida yorliq.
// Muallif tajribasi: `muallif` massivi. Bo'sh bo'lsa sahifada "The author will fill this in." ko'rinadi.
import type { StrategiyaBolim } from './satStrategiya';

export const TEKSHIRILGAN_MATH_DESMOS = '2026-12-10';
export const KEYINGI_TEKSHIRUV_MATH_DESMOS = '2027-01-10';

/** CB05 (2026-11-05): SAT Math to'rt yo'nalish va savollar soni. */
export const MATH_DOMENLAR = [
  { nomi: 'Algebra', savollar: '13–15', izoh: 'Linear equations, inequalities, systems of equations and linear functions.' },
  { nomi: 'Advanced Math', savollar: '13–15', izoh: 'Quadratic, polynomial, exponential, rational and radical equations and functions.' },
  { nomi: 'Problem-Solving and Data Analysis', savollar: '5–7', izoh: 'Ratios, percentages, units, probability and statistics.' },
  { nomi: 'Geometry and Trigonometry', savollar: '5–7', izoh: 'Area, volume, lines, angles, triangles, right-triangle trigonometry and circles.' },
] as const;

export const MATH_DESMOS_BOLIMLAR: StrategiyaBolim[] = [
  {
    id: 'desmos-bluebook',
    sarlavha: 'Desmos calculator in Bluebook™',
    faktlar: [
      {
        turi: 'rasmiy',
        manbalar: ['CB26'],
        matn: "On the SAT®, PSAT-related assessments, and certain AP Exams, you have access to a built-in Desmos calculator inside the testing app.",
      },
      {
        turi: 'tavsiya',
        manbalar: [],
        matn: 'Practise solving equations and plotting functions in the Desmos Graphing Calculator before test day so you do not lose time looking for buttons during Module 1 or Module 2.',
      },
    ],
    muallif: [],
    muallifMavzu: 'Bluebook ichida Desmos grafik va ilmiy kalkulyatorlardan qanday foydalanganingiz',
  },
  {
    id: 'qachon-desmos',
    sarlavha: 'When to graph vs. solve by hand',
    faktlar: [
      {
        turi: 'tavsiya',
        manbalar: [],
        matn: 'Graphing is often faster for systems of equations, finding intersection points, checking the number of solutions, and inspecting vertex or x-intercepts of quadratics.',
      },
      {
        turi: 'tavsiya',
        manbalar: [],
        matn: 'Direct algebra is often faster for one-step linear equations, simple proportions, and questions that ask for an expression such as 2x + 3 rather than x alone.',
      },
    ],
    muallif: [],
    muallifMavzu: 'Qaysi savollarda Desmos vaqt tejashi va qaysilarida qo‘lda yechish tezroq ekani',
  },
  {
    id: 'formulalar-va-darslar',
    sarlavha: 'Formulas and interactive labs',
    faktlar: [
      {
        turi: 'hisob',
        manbalar: ['CB03'],
        matn: 'The Math section has 2 modules of 35 minutes and 44 questions in total (70 minutes, about 95 seconds per question on average).',
      },
      {
        turi: 'tavsiya',
        manbalar: [],
        matn: 'Build intuition for 3D volume, parabolas, the unit circle and standard deviation in the Tayanch Math labs so you recognize patterns without memorizing blindly.',
      },
    ],
    muallif: [],
    muallifMavzu: 'Reference sheet va geometriya/statistika formulalari bilan ishlash odati',
  },
  {
    id: 'tekshirish-spr',
    sarlavha: 'Checking answers and Student-Produced Response',
    faktlar: [
      {
        turi: 'tavsiya',
        manbalar: [],
        matn: 'When you finish a question, plug your answer back into the original equation or plot both sides in Desmos to verify the intersection matches.',
      },
      {
        turi: 'tavsiya',
        manbalar: [],
        matn: 'For Student-Produced Response (grid-in) questions, double-check signs, fractions vs. decimals, and whether the question asks for a specific expression instead of x.',
      },
    ],
    muallif: [],
    muallifMavzu: 'SPR javoblarini kiritishda ko‘p uchraydigan xatolar va tekshirish usuli',
  },
];
