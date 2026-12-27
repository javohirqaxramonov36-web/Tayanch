// Original Tayanch exercises grounded in named problem families in KFUPM PYP course PDFs.
// These supplementary course resources are not SAT Track admission exam papers.
import type { ExamQuestion } from './imtihonlar.ts';

export interface KfupmPdfPractice {
  file: string;
  title: string;
  topic: string;
  questions: readonly ExamQuestion[];
}

export const KFUPM_PDF_BASE = 'https://pyp.kfupm.edu.sa/docs/mathlibraries/secwise/';
export const KFUPM_PDF_PRACTICES: readonly KfupmPdfPractice[] = [
  {
    "file": "p-2-.pdf",
    "title": "Real numbers and properties",
    "topic": "01-real-numbers",
    "questions": [
      {
        "id": "pyp01-01",
        "topic": "01-real-numbers",
        "question": "Evaluate −(5/6−1/4)+(3/2)².",
        "options": [
          "5/3",
          "7/3",
          "11/12",
          "17/12"
        ],
        "correct": 0,
        "explanation": "The brackets equal 7/12; the square is 9/4=27/12. Subtract 7/12 to get 20/12=5/3.",
        "source": {
          "family": "Arithmetic and order of operations",
          "pages": "2–5",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "pyp01-02",
        "topic": "01-real-numbers",
        "question": "Which number is irrational?",
        "options": [
          "√81/3",
          "−0.875",
          "√50/5",
          "π−π"
        ],
        "correct": 2,
        "explanation": "√50/5=√2 is irrational; the others equal 3, −7/8 and 0 respectively.",
        "source": {
          "family": "Rational and irrational values",
          "pages": "6–9",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "pyp01-03",
        "topic": "01-real-numbers",
        "question": "Evaluate |−7+2|−|3−9|.",
        "options": [
          "1",
          "11",
          "−11",
          "−1"
        ],
        "correct": 3,
        "explanation": "The first magnitude is 5 and the second is 6; the difference is −1. An absolute value is nonnegative, not necessarily a difference of two.",
        "source": {
          "family": "Absolute value",
          "pages": "10–15",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "pyp01-04",
        "topic": "01-real-numbers",
        "question": "A=(−4,2], B=[0,5). What is A∩B?",
        "options": [
          "(−4,5)",
          "[0,2]",
          "(0,2)",
          "[0,5)"
        ],
        "correct": 1,
        "explanation": "The common values run from 0 through 2; both endpoints are included. Set operations are a PYP extension.",
        "source": {
          "family": "Set operations and interval notation",
          "pages": "16–20",
          "scope": "supplementary-extension"
        }
      },
      {
        "id": "pyp01-05",
        "topic": "01-real-numbers",
        "question": "Which law justifies 6(2a−3)=12a−18?",
        "options": [
          "Associative addition",
          "Commutative multiplication",
          "Distributive law",
          "Additive inverse"
        ],
        "correct": 2,
        "explanation": "Multiply every term inside the parentheses by 6: the distributive law.",
        "source": {
          "family": "Properties of real numbers",
          "pages": "21–23",
          "scope": "syllabus-overlap"
        }
      }
    ]
  },
  {
    "file": "p-3-.pdf",
    "title": "Integer exponents",
    "topic": "02-integer-exponents",
    "questions": [
      {
        "id": "pyp02-01",
        "topic": "02-integer-exponents",
        "question": "Express (0.000072)(350000) in normalized scientific notation.",
        "options": [
          "2.52×10⁻¹",
          "25.2×10¹",
          "2.52×10⁰",
          "2.52×10¹"
        ],
        "correct": 3,
        "explanation": "7.2×10⁻⁵ ·3.5×10⁵=25.2=2.52×10¹.",
        "source": {
          "family": "Scientific notation",
          "pages": "2–7",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "pyp02-02",
        "topic": "02-integer-exponents",
        "question": "Evaluate (−3)²−3²+4⁻¹.",
        "options": [
          "1/4",
          "18+1/4",
          "−1/4",
          "4"
        ],
        "correct": 0,
        "explanation": "Both squares equal 9 and cancel. A negative exponent denotes the reciprocal, so 4⁻¹=1/4.",
        "source": {
          "family": "Evaluating integer powers",
          "pages": "8–11",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "pyp02-03",
        "topic": "02-integer-exponents",
        "question": "For nonzero a,b simplify (2a⁻³b²)²/(4a⁻¹b⁻¹).",
        "options": [
          "a⁻⁷b³",
          "b⁵/a⁵",
          "a⁵/b³",
          "b³/a⁵"
        ],
        "correct": 1,
        "explanation": "The numerator is 4a⁻⁶b⁴. Subtract exponents in the quotient: a^(−6+1)b^(4+1)=b⁵/a⁵.",
        "source": {
          "family": "Simplifying symbolic powers",
          "pages": "12–14",
          "scope": "syllabus-overlap"
        }
      }
    ]
  },
  {
    "file": "p-5.pdf",
    "title": "Polynomials and products",
    "topic": "03-polynomials",
    "questions": [
      {
        "id": "pyp03-01",
        "topic": "03-polynomials",
        "question": "What is the degree of (3t⁴−2t+1)+(−3t⁴+7t²)?",
        "options": [
          "4",
          "3",
          "2",
          "1"
        ],
        "correct": 2,
        "explanation": "The fourth-degree terms cancel. The resulting 7t²−2t+1 has degree 2.",
        "source": {
          "family": "Polynomial type and degree",
          "pages": "2–5",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "pyp03-02",
        "topic": "03-polynomials",
        "question": "What is the coefficient of x² in (x²−2x)(3x+4)?",
        "options": [
          "2",
          "−2",
          "4",
          "−6"
        ],
        "correct": 1,
        "explanation": "Expand to 3x³+4x²−6x²−8x=3x³−2x²−8x. The coefficient is −2.",
        "source": {
          "family": "Find a coefficient",
          "pages": "6–11",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "pyp03-03",
        "topic": "03-polynomials",
        "question": "Expand (2m−3n)².",
        "options": [
          "4m²−9n²",
          "4m²+12mn+9n²",
          "2m²−6mn+3n²",
          "4m²−12mn+9n²"
        ],
        "correct": 3,
        "explanation": "Square both terms and subtract twice their product: 4m²−12mn+9n².",
        "source": {
          "family": "Expansion and identities",
          "pages": "12–15",
          "scope": "syllabus-overlap"
        }
      }
    ]
  },
  {
    "file": "p-6.pdf",
    "title": "Factoring",
    "topic": "04-factoring",
    "questions": [
      {
        "id": "pyp04-01",
        "topic": "04-factoring",
        "question": "Factor 8r³+27.",
        "options": [
          "(2r+3)(4r²+6r+9)",
          "(2r+3)(4r²−6r+9)",
          "(2r−3)(4r²+6r+9)",
          "(2r+3)³"
        ],
        "correct": 1,
        "explanation": "Use a³+b³=(a+b)(a²−ab+b²) with a=2r and b=3.",
        "source": {
          "family": "Factoring sums and differences of cubes",
          "pages": "2–5",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "pyp04-02",
        "topic": "04-factoring",
        "question": "Factor 6a²−9a+4ab−6b.",
        "options": [
          "(2a+3)(3a−2b)",
          "(2a−3)(3a−2b)",
          "(2a−3)(3a+2b)",
          "(3a−2)(2a+3b)"
        ],
        "correct": 2,
        "explanation": "Group as 3a(2a−3)+2b(2a−3), then extract the common factor.",
        "source": {
          "family": "Factoring by grouping",
          "pages": "6–9",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "pyp04-03",
        "topic": "04-factoring",
        "question": "Which perfect-square form equals z⁴−16z²+64?",
        "options": [
          "(z²−8)²",
          "(z²+8)²",
          "(z²−4)²",
          "(z−8)⁴"
        ],
        "correct": 0,
        "explanation": "Set t=z². Then t²−16t+64=(t−8)², giving (z²−8)².",
        "source": {
          "family": "Perfect squares and quadratic-type factoring",
          "pages": "10–15",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "pyp04-04",
        "topic": "04-factoring",
        "question": "For x>0, factor x^(5/2)−9x^(1/2).",
        "options": [
          "√x(x²+9)",
          "x(x−3)(x+3)",
          "√x(x−9)",
          "√x(x−3)(x+3)"
        ],
        "correct": 3,
        "explanation": "Extract √x, leaving x²−9, then factor the difference of squares.",
        "source": {
          "family": "Factoring fractional powers",
          "pages": "16–21",
          "scope": "syllabus-overlap"
        }
      }
    ]
  },
  {
    "file": "p-7-.pdf",
    "title": "Rational expressions",
    "topic": "05-rational-expressions",
    "questions": [
      {
        "id": "pyp05-01",
        "topic": "05-rational-expressions",
        "question": "Find the real domain of g(x)=√(x+1)/(x−4).",
        "options": [
          "(−1,∞)",
          "[−1,∞)",
          "[−1,4)∪(4,∞)",
          "(−∞,4)∪(4,∞)"
        ],
        "correct": 2,
        "explanation": "Require x+1≥0 and x≠4. Include −1 and exclude 4.",
        "source": {
          "family": "Domain restrictions with radicals and fractions",
          "pages": "2–7",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "pyp05-02",
        "topic": "05-rational-expressions",
        "question": "Simplify [(x²−1)/(x²+3x+2)]·[(x+2)/(2x−2)] for permitted x.",
        "options": [
          "1/2",
          "1",
          "(x+1)/2",
          "1/(2x−2)"
        ],
        "correct": 0,
        "explanation": "Factor (x−1)(x+1), (x+1)(x+2), and 2(x−1); shared factors cancel to 1/2. Original restrictions x≠−2,−1,1 remain.",
        "source": {
          "family": "Multiplying and simplifying rational expressions",
          "pages": "8–15",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "pyp05-03",
        "topic": "05-rational-expressions",
        "question": "For a≠0 simplify (a⁻¹+2a⁻²)/(3a⁻²).",
        "options": [
          "(a+2)/(3a)",
          "(a+2)/3",
          "(1+2a)/3",
          "3/(a+2)"
        ],
        "correct": 1,
        "explanation": "Multiply numerator and denominator by a². The result is (a+2)/3 for a≠0.",
        "source": {
          "family": "Complex fractions and negative powers",
          "pages": "16–24",
          "scope": "syllabus-overlap"
        }
      }
    ]
  },
  {
    "file": "p-4.pdf",
    "title": "Radicals and rational exponents",
    "topic": "06-radicals",
    "questions": [
      {
        "id": "pyp06-01",
        "topic": "06-radicals",
        "question": "Evaluate (81/16)^(−3/4).",
        "options": [
          "27/8",
          "3/2",
          "2/3",
          "8/27"
        ],
        "correct": 3,
        "explanation": "The fourth root of 81/16 is 3/2. Take the reciprocal of its cube to obtain 8/27.",
        "source": {
          "family": "Rational powers",
          "pages": "2–8",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "pyp06-02",
        "topic": "06-radicals",
        "question": "Simplify 2√45+√20−√125.",
        "options": [
          "3√5",
          "13√5",
          "√5",
          "3√10"
        ],
        "correct": 0,
        "explanation": "Extract square factors: 6√5+2√5−5√5=3√5.",
        "source": {
          "family": "Simplifying and combining radicals",
          "pages": "9–15",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "pyp06-03",
        "topic": "06-radicals",
        "question": "If t<0, rewrite √(t²)/(√5+1) with a rational denominator.",
        "options": [
          "t(√5−1)/4",
          "−t(√5−1)/4",
          "−t(√5+1)/6",
          "t/4"
        ],
        "correct": 1,
        "explanation": "The principal square root √(t²)=|t|=−t. Multiply by the conjugate √5−1; the denominator is 5−1=4.",
        "source": {
          "family": "Absolute magnitude and rationalizing",
          "pages": "16–18",
          "scope": "syllabus-overlap"
        }
      }
    ]
  },
  {
    "file": "p-8.pdf",
    "title": "Linear equations and applications",
    "topic": "07-linear-equations",
    "questions": [
      {
        "id": "pyp07-01",
        "topic": "07-linear-equations",
        "question": "Solve 3(2x−1)/4 − (x+5)/2 = 7.",
        "options": [
          "41/4",
          "35/4",
          "41/8",
          "7"
        ],
        "correct": 0,
        "explanation": "Multiply every term by 4: 6x−3−2(x+5)=28. Thus 4x−13=28, so x=41/4.",
        "source": {
          "family": "Linear and rational equations",
          "pages": "2",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "pyp07-02",
        "topic": "07-linear-equations",
        "question": "Compare A: 4(2x−3)+5=8x−7 and B: 5(2x+1)=10x−4. Which describes their real solution sets?",
        "options": [
          "A has no solutions; B has all real solutions",
          "A and B each have exactly one solution",
          "A has all real solutions; B has no solutions",
          "A and B both have all real solutions"
        ],
        "correct": 2,
        "explanation": "A simplifies to 8x−7=8x−7 for every real x. B simplifies to 10x+5=10x−4, or 5=−4, which is impossible.",
        "source": {
          "family": "Identities and no-solution equations",
          "pages": "9",
          "scope": "supplementary-extension"
        }
      },
      {
        "id": "pyp07-03",
        "topic": "07-linear-equations",
        "question": "Solve the real equation ∛(2x−1)=−3.",
        "options": [
          "x=14",
          "x=−13",
          "x=−14",
          "x=−4"
        ],
        "correct": 1,
        "explanation": "Cube both sides: 2x−1=−27, so 2x=−26 and x=−13. The real cube root of −27 is −3.",
        "source": {
          "family": "Powers and radicals in equations",
          "pages": "13",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "pyp07-04",
        "topic": "07-linear-equations",
        "question": "Given T=(a+b)c/(d+1), with c≠0 and d≠−1, express b.",
        "options": [
          "T−a(d+1)/c",
          "Tc/(d+1)−a",
          "T(d+1)−ac",
          "T(d+1)/c−a"
        ],
        "correct": 3,
        "explanation": "Multiply by d+1 and divide by nonzero c to obtain T(d+1)/c=a+b; subtract a.",
        "source": {
          "family": "Rearranging a literal formula",
          "pages": "17",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "pyp07-05",
        "topic": "07-linear-equations",
        "question": "A rectangular reading area has perimeter 56 m. Its length is 4 m more than twice its width. What is its width?",
        "options": [
          "8 m",
          "12 m",
          "16 m",
          "20 m"
        ],
        "correct": 0,
        "explanation": "Let w be width; length=2w+4. Then 2(w+2w+4)=56, giving 6w=48 and w=8. Length 20 m checks the perimeter.",
        "source": {
          "family": "Word problems and geometry",
          "pages": "21",
          "scope": "syllabus-overlap"
        }
      }
    ]
  },
  {
    "file": "1.4.pdf",
    "title": "Quadratic equations",
    "topic": "08-quadratic-equations",
    "questions": [
      {
        "id": "pyp08-01",
        "topic": "08-quadratic-equations",
        "question": "Find both real solutions of 2x²−12x+5=0 by completing the square.",
        "options": [
          "3±√13",
          "−3±√26/2",
          "3±√26/2",
          "6±√5"
        ],
        "correct": 2,
        "explanation": "Divide by 2: x²−6x=−5/2. Add 9: (x−3)²=13/2, giving x=3±√26/2.",
        "source": {
          "family": "Completing the square",
          "pages": "2",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "pyp08-02",
        "topic": "08-quadratic-equations",
        "question": "Let r and s be the roots of 4x²+3x−7=0. What is r²+s²?",
        "options": [
          "65/16",
          "−47/16",
          "9/16",
          "7/4"
        ],
        "correct": 0,
        "explanation": "The root sum is −3/4 and product is −7/4. Then r²+s²=(r+s)²−2rs=9/16+7/2=65/16.",
        "source": {
          "family": "Relationships between quadratic roots",
          "pages": "6",
          "scope": "supplementary-extension"
        }
      },
      {
        "id": "pyp08-03",
        "topic": "08-quadratic-equations",
        "question": "For which real values of k does x²+6x+k=0 have two distinct real roots?",
        "options": [
          "k>9",
          "k≤9",
          "k=9",
          "k<9"
        ],
        "correct": 3,
        "explanation": "The discriminant is 36−4k. Two distinct real roots require it to be positive, hence k<9. Equality gives a repeated root.",
        "source": {
          "family": "Discriminant and number of real solutions",
          "pages": "9",
          "scope": "supplementary-extension"
        }
      },
      {
        "id": "pyp08-04",
        "topic": "08-quadratic-equations",
        "question": "A rectangular noticeboard has area 60 dm² and length 7 dm greater than its width. Find the width.",
        "options": [
          "12 dm",
          "5 dm",
          "−12 dm",
          "7 dm"
        ],
        "correct": 1,
        "explanation": "Let w be width. w(w+7)=60 gives (w+12)(w−5)=0. Only positive w=5 is meaningful; the length is 12 dm.",
        "source": {
          "family": "Solving quadratic equations in applications",
          "pages": "11",
          "scope": "syllabus-overlap"
        }
      }
    ]
  },
  {
    "file": "1.5.pdf",
    "title": "Complex numbers",
    "topic": "09-complex-numbers",
    "questions": [
      {
        "id": "pyp09-01",
        "topic": "09-complex-numbers",
        "question": "Let i²=−1. Evaluate i²³√(−36) using the principal complex square root.",
        "options": [
          "−6",
          "6i",
          "−6i",
          "6"
        ],
        "correct": 3,
        "explanation": "Powers of i repeat every four, so i²³=i³=−i. The principal square root of −36 is 6i. Their product is −6i²=6.",
        "source": {
          "family": "Imaginary radicals and powers of i",
          "pages": "2",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "pyp09-02",
        "topic": "09-complex-numbers",
        "question": "Write (5−2i)/(2+i) in the form a+bi.",
        "options": [
          "(8−9i)/5",
          "(12−9i)/5",
          "(8+9i)/5",
          "(5−2i)/3"
        ],
        "correct": 0,
        "explanation": "Multiply numerator and denominator by 2−i. The denominator is 5; the numerator is 10−5i−4i+2i²=8−9i.",
        "source": {
          "family": "Division and conjugates",
          "pages": "6",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "pyp09-03",
        "topic": "09-complex-numbers",
        "question": "Calculate (2+i)³.",
        "options": [
          "8+i",
          "2+11i",
          "11+2i",
          "2−11i"
        ],
        "correct": 1,
        "explanation": "First square 2+i to get 3+4i. Then (3+4i)(2+i)=6+11i+4i²=2+11i.",
        "source": {
          "family": "Products and powers of complex numbers",
          "pages": "11",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "pyp09-04",
        "topic": "09-complex-numbers",
        "question": "Solve (z−4)²=−49 over the complex numbers.",
        "options": [
          "z=4±7",
          "z=−4±7i",
          "z=4±7i",
          "z=4−49i only"
        ],
        "correct": 2,
        "explanation": "Since (7i)²=−49, z−4=±7i and z=4±7i. Both satisfy the original equation.",
        "source": {
          "family": "Equations with complex solutions",
          "pages": "13",
          "scope": "supplementary-extension"
        }
      }
    ]
  },
  {
    "file": "1.6.pdf",
    "title": "Other equation types",
    "topic": "10-general-equations",
    "questions": [
      {
        "id": "pyp10-01",
        "topic": "10-general-equations",
        "question": "Solve √(3x+7)=x−1 over the real numbers.",
        "options": [
          "x=−1 or 6",
          "x=6 only",
          "x=−1 only",
          "no real solution"
        ],
        "correct": 1,
        "explanation": "The right side requires x≥1. Squaring yields x²−5x−6=0, with roots 6 and −1. Only 6 meets the condition and √25=5=6−1.",
        "source": {
          "family": "Radical equations",
          "pages": "2",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "pyp10-02",
        "topic": "10-general-equations",
        "question": "Solve (x+6)^(1/2)−3(x+6)^(1/4)+2=0 over the reals.",
        "options": [
          "x=−5 or 10",
          "x=1 or 2",
          "x=−7 or −4",
          "x=−2 or 10"
        ],
        "correct": 0,
        "explanation": "Let t=(x+6)^(1/4)≥0. Then t²−3t+2=(t−1)(t−2)=0. Thus x+6=1 or 16, giving x=−5 or 10. Both meet the domain.",
        "source": {
          "family": "Fourth-root expressions in quadratic form",
          "pages": "6",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "pyp10-03",
        "topic": "10-general-equations",
        "question": "Solve (2x+3)^(2/3)=9, interpreting the power using the real cube root.",
        "options": [
          "x=12 only",
          "x=−15 only",
          "x=3 or −6",
          "x=12 or −15"
        ],
        "correct": 3,
        "explanation": "The real cube root of 2x+3 must equal either 3 or −3. Cubing gives 2x+3=27 or −27, yielding x=12 or −15.",
        "source": {
          "family": "Rational-exponent equations",
          "pages": "8",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "pyp10-04",
        "topic": "10-general-equations",
        "question": "Solve (x+1)/(x−4)=5/(x−4).",
        "options": [
          "x=4",
          "all reals except 4",
          "no real solution",
          "x=−4"
        ],
        "correct": 2,
        "explanation": "The original denominators require x≠4. Multiplying by x−4 gives x+1=5, whose only candidate x=4 is excluded. The solution set is empty.",
        "source": {
          "family": "Rational equations and domain restrictions",
          "pages": "11",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "pyp10-05",
        "topic": "10-general-equations",
        "question": "Solve x⁶−9x³+8=0 over the real numbers.",
        "options": [
          "x=1 or 2",
          "x=−2,−1,1,2",
          "x=1 or 8",
          "x=−1 or −2"
        ],
        "correct": 0,
        "explanation": "Set t=x³. Then t²−9t+8=(t−1)(t−8)=0. The real cube roots of 1 and 8 are 1 and 2, respectively; no extra negative root occurs.",
        "source": {
          "family": "Higher-degree equations of quadratic type",
          "pages": "14",
          "scope": "syllabus-overlap"
        }
      }
    ]
  },
  {
    "file": "1.7.pdf",
    "title": "Inequalities",
    "topic": "11-inequalities",
    "questions": [
      {
        "id": "pyp11-01",
        "topic": "11-inequalities",
        "question": "Solve −8≤5−3x<2.",
        "options": [
          "−13/3≤x<−1",
          "1≤x<13/3",
          "1<x≤13/3",
          "x≤1 or x>13/3"
        ],
        "correct": 2,
        "explanation": "Subtract 5: −13≤−3x<−3. Dividing by −3 reverses both comparisons, giving 13/3≥x>1.",
        "source": {
          "family": "Linear and compound inequalities",
          "pages": "2",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "pyp11-02",
        "topic": "11-inequalities",
        "question": "Solve (x+4)(x−1)²(x−3)<0.",
        "options": [
          "(−4,3)",
          "(−∞,−4)∪(3,∞)",
          "[−4,1)∪(1,3]",
          "(−4,1)∪(1,3)"
        ],
        "correct": 3,
        "explanation": "The squared factor is positive except at 1. The other two factors have opposite signs between −4 and 3. Strict inequality excludes all three zeros, including 1.",
        "source": {
          "family": "Polynomial and factored inequalities",
          "pages": "4",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "pyp11-03",
        "topic": "11-inequalities",
        "question": "For which real k does x²+2x+k=0 have two distinct negative real roots?",
        "options": [
          "0<k<1",
          "k>1",
          "k<0",
          "0≤k≤1"
        ],
        "correct": 0,
        "explanation": "Two distinct real roots require 4−4k>0, so k<1. Their product k must be positive; their sum −2 is negative, so both roots are negative when 0<k<1.",
        "source": {
          "family": "Quadratic equations with a parameter",
          "pages": "6",
          "scope": "supplementary-extension"
        }
      },
      {
        "id": "pyp11-04",
        "topic": "11-inequalities",
        "question": "Solve (2x+6)/(x−2)≤0.",
        "options": [
          "(−∞,−3]∪(2,∞)",
          "[−3,2)",
          "(−3,2]",
          "(−3,2)"
        ],
        "correct": 1,
        "explanation": "The numerator is zero at −3 and the denominator is zero at 2. Between them the signs differ. Include −3 and exclude undefined x=2.",
        "source": {
          "family": "Basic rational inequalities",
          "pages": "8",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "pyp11-05",
        "topic": "11-inequalities",
        "question": "Solve [(x−4)(x+1)]/[(x−4)(x+3)]≥0.",
        "options": [
          "(−∞,−3)∪[−1,∞)",
          "(−3,−1]",
          "(−∞,−3)∪[−1,4)∪(4,∞)",
          "(−∞,−3]∪[−1,4)∪(4,∞)"
        ],
        "correct": 2,
        "explanation": "The original excludes −3 and 4. Cancel x−4 only on permitted inputs. The remaining quotient is nonnegative for x<−3 or x≥−1; remove x=4 from the latter interval.",
        "source": {
          "family": "Advanced rational inequalities",
          "pages": "11",
          "scope": "supplementary-extension"
        }
      }
    ]
  },
  {
    "file": "1.8.pdf",
    "title": "Absolute-value equations and inequalities",
    "topic": "12-absolute-value",
    "questions": [
      {
        "id": "pyp12-01",
        "topic": "12-absolute-value",
        "question": "Solve |4x+1|=|x−8| over the real numbers.",
        "options": [
          "x=−3 or 7/5",
          "x=−3 only",
          "x=3 or −7/5",
          "x=7/5 only"
        ],
        "correct": 0,
        "explanation": "Equal magnitudes mean 4x+1=x−8 or 4x+1=−(x−8). These give x=−3 and x=7/5. Both satisfy the original.",
        "source": {
          "family": "Basic absolute-value equations",
          "pages": "2",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "pyp12-02",
        "topic": "12-absolute-value",
        "question": "Solve |x²−10|=6 over the reals.",
        "options": [
          "x=±4 only",
          "x=±2 only",
          "x=±16 or ±4",
          "x=±4 or ±2"
        ],
        "correct": 3,
        "explanation": "Set x²−10=6 or −6. Then x²=16 or 4, so x is −4, −2, 2 or 4. Both sign cases are needed.",
        "source": {
          "family": "Quadratic and higher-degree absolute-value equations",
          "pages": "6",
          "scope": "supplementary-extension"
        }
      },
      {
        "id": "pyp12-03",
        "topic": "12-absolute-value",
        "question": "Solve |2x−7|>9.",
        "options": [
          "−1<x<8",
          "x<−1 or x>8",
          "x≤−1 or x≥8",
          "x>−1"
        ],
        "correct": 1,
        "explanation": "For magnitude greater than 9, write 2x−7<−9 or 2x−7>9. These give x<−1 or x>8; the strict condition excludes endpoints.",
        "source": {
          "family": "Absolute-value inequalities",
          "pages": "10",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "pyp12-04",
        "topic": "12-absolute-value",
        "question": "Find all real x satisfying both |x−2|≤5 and |x+1|>3.",
        "options": [
          "[−3,7]",
          "(−∞,−4)∪(2,∞)",
          "(2,7]",
          "[2,7]"
        ],
        "correct": 2,
        "explanation": "The first condition gives −3≤x≤7. The second gives x<−4 or x>2. Intersect the sets: no x in the first interval is below −4, so only 2<x≤7 remains.",
        "source": {
          "family": "Compound conditions and intersections",
          "pages": "14",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "pyp12-05",
        "topic": "12-absolute-value",
        "question": "For which real x is |x−3|+|x+5| exactly 8?",
        "options": [
          "x=−5 or 3 only",
          "x≤−5 or x≥3",
          "all real x",
          "−5≤x≤3"
        ],
        "correct": 3,
        "explanation": "The expression adds distances from x to 3 and −5. The endpoints are 8 units apart. The total is exactly 8 on the entire closed interval between them and greater than 8 outside.",
        "source": {
          "family": "Special cases and reasoning with distances",
          "pages": "19",
          "scope": "syllabus-overlap"
        }
      }
    ]
  },
  {
    "file": "1.1-.pdf",
    "title": "Coordinate plane, distance and midpoint",
    "topic": "13-coordinates-circles",
    "questions": [
      {
        "id": "coord-quadrants",
        "topic": "13-coordinates-circles",
        "question": "A survey map puts a benchmark 6 units west and 3 units north of the origin. Which quadrant contains the benchmark?",
        "options": [
          "I",
          "II",
          "III",
          "IV"
        ],
        "correct": 1,
        "explanation": "West means x=−6; north means y=3. A negative x and positive y locate the point in quadrant II.",
        "source": {
          "family": "Quadrants and intercepts",
          "pages": "2–3",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "coord-variable-distance",
        "topic": "13-coordinates-circles",
        "question": "Two markers on a drawing differ horizontally by 7t and vertically by 24t, where t>0. What is their straight-line separation?",
        "options": [
          "31t",
          "17t",
          "25t",
          "√31t"
        ],
        "correct": 2,
        "explanation": "Square the differences and add: 49t²+576t²=625t². Its positive square root is 25t.",
        "source": {
          "family": "Distance with a variable scale",
          "pages": "4–6",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "coord-unknown",
        "topic": "13-coordinates-circles",
        "question": "P=(2,−4), Q=(8,k). Their distance is 10 and Q is above P. Find k.",
        "options": [
          "4",
          "−12",
          "6",
          "8"
        ],
        "correct": 0,
        "explanation": "6²+(k+4)²=100, so (k+4)²=64. Q is above P, so k+4=8 and k=4.",
        "source": {
          "family": "Unknown coordinate from distance",
          "pages": "7–9",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "coord-midpoint",
        "topic": "13-coordinates-circles",
        "question": "The midpoint of a surveying baseline is (5,−2). One end is (−1,4). What are the coordinates of the other end?",
        "options": [
          "(4,2)",
          "(6,−6)",
          "(10,−4)",
          "(11,−8)"
        ],
        "correct": 3,
        "explanation": "The coordinate sums are (10,−4). Subtract (−1,4) to obtain (11,−8).",
        "source": {
          "family": "Find a missing endpoint",
          "pages": "10–12",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "coord-mixed",
        "topic": "13-coordinates-circles",
        "question": "A rectangular plot has opposite corners (−3,1) and (5,7). A post stands at the center. How far is it from either corner?",
        "options": [
          "4",
          "5",
          "6",
          "10"
        ],
        "correct": 1,
        "explanation": "The diagonal length is √(8²+6²)=10. Its midpoint is the center and each corner is 5 units away.",
        "source": {
          "family": "Combine midpoint and distance",
          "pages": "13–15",
          "scope": "syllabus-overlap"
        }
      }
    ]
  },
  {
    "file": "1.2-.pdf",
    "title": "Graphs and circles",
    "topic": "13-coordinates-circles",
    "questions": [
      {
        "id": "circle-symmetry",
        "topic": "13-coordinates-circles",
        "question": "For the locus x²+4y²=16, with respect to which coordinate axes is the graph symmetric?",
        "options": [
          "Only across x-axis",
          "Only across y-axis",
          "Across both axes",
          "Neither axis"
        ],
        "correct": 2,
        "explanation": "Both coordinates occur only as squares, so replacing either x or y by its negative preserves the equation. This preparatory graph family is supplementary.",
        "source": {
          "family": "Symmetry and whether a graph exists",
          "pages": "2–4",
          "scope": "supplementary-extension"
        }
      },
      {
        "id": "circle-center",
        "topic": "13-coordinates-circles",
        "question": "Find the center and radius of x²+y²−10x+2y+17=0.",
        "options": [
          "(5,−1), 3",
          "(−5,1), 3",
          "(5,−1), 9",
          "(−5,1), √17"
        ],
        "correct": 0,
        "explanation": "Complete squares: (x−5)²+(y+1)²=25+1−17=9. Center (5,−1), radius 3.",
        "source": {
          "family": "Center and radius from general form",
          "pages": "5–7",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "circle-equation",
        "topic": "13-coordinates-circles",
        "question": "A circle centered at (−2,5) passes through (1,9). Which is its equation?",
        "options": [
          "(x−2)²+(y+5)²=25",
          "(x+2)²+(y−5)²=5",
          "(x+2)²+(y−5)²=25",
          "(x−2)²+(y−5)²=16"
        ],
        "correct": 2,
        "explanation": "The center-to-point vector is (3,4), giving r²=25. Substitute into (x−h)²+(y−k)²=r².",
        "source": {
          "family": "Build a circle equation from a point",
          "pages": "8–10",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "circle-tangent",
        "topic": "13-coordinates-circles",
        "question": "A circle has center (−8,3) and touches the x-axis. What is its radius?",
        "options": [
          "8",
          "3",
          "11",
          "5"
        ],
        "correct": 1,
        "explanation": "The closest point on the x-axis is directly below the center; its vertical distance from y=3 is 3.",
        "source": {
          "family": "Circle tangency to an axis",
          "pages": "11–12",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "circle-condition",
        "topic": "13-coordinates-circles",
        "question": "A circle with center (0,−3) has radius 5. At what x-values does it cross the x-axis?",
        "options": [
          "−5 and 5",
          "−3 and 3",
          "−2 and 2",
          "−4 and 4"
        ],
        "correct": 3,
        "explanation": "At y=0, x²+9=25, so x²=16 and x=±4.",
        "source": {
          "family": "Intercepts and circle conditions",
          "pages": "13–15",
          "scope": "syllabus-overlap"
        }
      }
    ]
  },
  {
    "file": "1.3.pdf",
    "title": "Lines and slopes",
    "topic": "14-lines",
    "questions": [
      {
        "id": "line-slope",
        "topic": "14-lines",
        "question": "A path changes elevation from 18 m to 9 m while the horizontal coordinate changes from 4 m to 16 m. What is its slope?",
        "options": [
          "−3/4",
          "3/4",
          "−4/3",
          "4/3"
        ],
        "correct": 0,
        "explanation": "Slope is change in elevation divided by horizontal change: (9−18)/(16−4)=−9/12=−3/4.",
        "source": {
          "family": "Slope and its meaning",
          "pages": "2–4",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "line-hv",
        "topic": "14-lines",
        "question": "A straight north–south boundary stays 7 units east of the origin. Which equation describes it?",
        "options": [
          "y=7",
          "x=−7",
          "x=7",
          "y=−7"
        ],
        "correct": 2,
        "explanation": "An east–west coordinate of 7 is fixed, while the north–south coordinate can vary. Its vertical line is x=7.",
        "source": {
          "family": "Horizontal and vertical lines",
          "pages": "5–7",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "line-parallel",
        "topic": "14-lines",
        "question": "A line is parallel to 2x−5y=10 and passes through (5,1). Find its equation.",
        "options": [
          "2x+5y=15",
          "2x−5y=5",
          "5x−2y=23",
          "2x−5y=10"
        ],
        "correct": 1,
        "explanation": "Parallel nonvertical lines have the same slope. Keep left side 2x−5y and substitute (5,1): 10−5=5.",
        "source": {
          "family": "Parallel line equation",
          "pages": "8–11",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "line-perpendicular",
        "topic": "14-lines",
        "question": "A line meets y=−4x+2 at a right angle and passes through (−4,7). Which equation describes it?",
        "options": [
          "y=−4x−9",
          "y=−x/4+6",
          "y=4x+23",
          "y=x/4+8"
        ],
        "correct": 3,
        "explanation": "The perpendicular slope is 1/4 because −4×1/4=−1. 7=(−4)/4+b gives b=8.",
        "source": {
          "family": "Perpendicular slope and point",
          "pages": "12–14",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "line-figure",
        "topic": "14-lines",
        "question": "Two straight boundaries are y=3x−5 and y=−x+7. Find their intersection.",
        "options": [
          "(3,4)",
          "(4,3)",
          "(−3,4)",
          "(2,1)"
        ],
        "correct": 0,
        "explanation": "Set equal: 3x−5=−x+7, hence 4x=12 and x=3. Then y=4.",
        "source": {
          "family": "Mixed geometry with lines",
          "pages": "15–17",
          "scope": "syllabus-overlap"
        }
      }
    ]
  },
  {
    "file": "2.1.pdf",
    "title": "Functions, domain and range",
    "topic": "15-functions",
    "questions": [
      {
        "id": "func-difference",
        "topic": "15-functions",
        "question": "For f(x)=3x²+2x, evaluate [f(a+h)−f(a)]/h when h≠0.",
        "options": [
          "6a+2",
          "3a+3h+2",
          "6a+3h+2",
          "6a−3h+2"
        ],
        "correct": 2,
        "explanation": "Expand f(a+h), subtract f(a) to get 6ah+3h²+2h, then divide by h. The difference quotient is a PYP extension; it is not separately listed in the admissions syllabus.",
        "source": {
          "family": "Difference quotient",
          "pages": "2–5",
          "scope": "supplementary-extension"
        }
      },
      {
        "id": "func-domain",
        "topic": "15-functions",
        "question": "Find the domain of f(x)=√(x+6)/(x−2).",
        "options": [
          "[−6,∞)",
          "[−6,2)∪(2,∞)",
          "(−6,2)",
          "[2,∞)"
        ],
        "correct": 1,
        "explanation": "The radicand must be nonnegative (x≥−6) and the denominator must not be zero (x≠2). Both must hold.",
        "source": {
          "family": "Domain combining root and denominator",
          "pages": "6–9",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "func-range",
        "topic": "15-functions",
        "question": "Find the range of f(x)=7−(x+2)² for all real x.",
        "options": [
          "[7,∞)",
          "All real numbers",
          "(−∞,−2]",
          "(−∞,7]"
        ],
        "correct": 3,
        "explanation": "The squared term is always nonnegative, so f≤7, with equality at x=−2. Values can decrease without bound.",
        "source": {
          "family": "Domain and range",
          "pages": "10–11",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "func-evaluation",
        "topic": "15-functions",
        "question": "A function estimates area A(s)=4s²+2s. What is A(3)−A(1)?",
        "options": [
          "36",
          "38",
          "32",
          "40"
        ],
        "correct": 0,
        "explanation": "A(3)=36+6=42 and A(1)=4+2=6. The difference is 36.",
        "source": {
          "family": "Function evaluation and notation",
          "pages": "12–14",
          "scope": "syllabus-overlap"
        }
      }
    ]
  },
  {
    "file": "2.2-2.3.pdf",
    "title": "Graphs of functions",
    "topic": "15-functions",
    "questions": [
      {
        "id": "graph-even",
        "topic": "15-functions",
        "question": "Which description of f(x)=x²−16 is correct?",
        "options": [
          "Odd; no x-intercepts",
          "Even; x-intercepts ±4",
          "Even; x-intercepts ±16",
          "Odd; x-intercepts ±4"
        ],
        "correct": 1,
        "explanation": "f(−x)=f(x), so the function is even. Solving x²−16=0 gives ±4.",
        "source": {
          "family": "Function symmetry and intercepts",
          "pages": "2–3",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "graph-vertical",
        "topic": "15-functions",
        "question": "Which relation cannot define y as a function of x?",
        "options": [
          "{(1,2),(2,2),(3,2)}",
          "y=3x−1",
          "{(4,−2),(4,5),(8,2)}",
          "y=|x|"
        ],
        "correct": 2,
        "explanation": "For x=4 the third relation assigns both −2 and 5, violating the single-output rule.",
        "source": {
          "family": "Recognizing a function",
          "pages": "4–8",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "graph-piece",
        "topic": "15-functions",
        "question": "A fictional parking fee is f(t)=4 for 0≤t≤1 and f(t)=4+3(t−1) for t>1. Find f(4).",
        "options": [
          "9",
          "12",
          "16",
          "13"
        ],
        "correct": 3,
        "explanation": "Since 4>1, use the second expression: 4+3(4−1)=13.",
        "source": {
          "family": "Evaluate a piecewise rule",
          "pages": "9–12",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "graph-monotonic",
        "topic": "15-functions",
        "question": "For f(x)=(x−5)²+2, which open interval gives the decreasing side of the graph, excluding the turning point?",
        "options": [
          "(−∞,5)",
          "(5,∞)",
          "(2,∞)",
          "(−∞,2)"
        ],
        "correct": 0,
        "explanation": "The upward-opening parabola falls as x approaches its vertex at x=5 from the left.",
        "source": {
          "family": "Increasing and decreasing intervals",
          "pages": "13–16",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "graph-range",
        "topic": "15-functions",
        "question": "Find the range of f(x)=2+√(x−7) on its domain.",
        "options": [
          "[7,∞)",
          "[2,∞)",
          "(2,∞)",
          "(−∞,2]"
        ],
        "correct": 1,
        "explanation": "The square root produces nonnegative values, including zero at x=7. Adding 2 sets the minimum to 2.",
        "source": {
          "family": "Range from a transformed root function",
          "pages": "17–19",
          "scope": "syllabus-overlap"
        }
      },
      {
        "id": "graph-floor",
        "topic": "15-functions",
        "question": "Let g(x)=⌊x⌋, the greatest integer no larger than x. Find g(−1.2)+g(3.7).",
        "options": [
          "2",
          "3",
          "1",
          "4"
        ],
        "correct": 2,
        "explanation": "g(−1.2)=−2 and g(3.7)=3, so the sum is 1. This is an additional PYP function family, not named separately in the admissions syllabus.",
        "source": {
          "family": "Greatest-integer function",
          "pages": "20–22",
          "scope": "supplementary-extension"
        }
      }
    ]
  }
];
