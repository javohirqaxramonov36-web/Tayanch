// Original Tayanch mixed-topic practice, not an official KFUPM examination or score prediction.
export const KFUPM_MOCK_QUESTIONS = [
  {
    "id": "M01",
    "topic": "real numbers",
    "question": "Which number is irrational?",
    "options": [
      "√18",
      "0.125",
      "√49",
      "−3/7"
    ],
    "correct": 0,
    "explanation": "√18=3√2 is irrational; the other numbers are rational."
  },
  {
    "id": "M02",
    "topic": "absolute inequalities",
    "question": "Solve |2x−5|<7.",
    "options": [
      "(−6,1)",
      "(−1,6)",
      "[−1,6]",
      "(−∞,−1)∪(6,∞)"
    ],
    "correct": 1,
    "explanation": "Rewrite as −7<2x−5<7, then −2<2x<12 and −1<x<6. The endpoints are excluded."
  },
  {
    "id": "M03",
    "topic": "scientific notation",
    "question": "Express (6×10⁻⁴)(2.5×10⁷) in scientific notation.",
    "options": [
      "1.5×10⁴",
      "1.5×10³",
      "15×10⁴",
      "1.5×10⁻¹¹"
    ],
    "correct": 0,
    "explanation": "Multiply coefficients to obtain 15 and add exponents to obtain 3. Then 15×10³=1.5×10⁴."
  },
  {
    "id": "M04",
    "topic": "factoring",
    "question": "Which is the complete factorization of x³−125?",
    "options": [
      "(x−5)(x²−5x+25)",
      "(x+5)(x²−5x+25)",
      "(x−5)³",
      "(x−5)(x²+5x+25)"
    ],
    "correct": 3,
    "explanation": "Use the difference of cubes a³−b³=(a−b)(a²+ab+b²), with a=x and b=5."
  },
  {
    "id": "M05",
    "topic": "rational expressions",
    "question": "Simplify (2/x+1/y)/(1/x−1/y), where x,y≠0 and x≠y.",
    "options": [
      "(2y+x)/(x−y)",
      "(2x+y)/(y−x)",
      "(2y+x)/(y−x)",
      "3/(y−x)"
    ],
    "correct": 2,
    "explanation": "Multiply the numerator and denominator by xy to obtain 2y+x and y−x. Retain the given restrictions."
  },
  {
    "id": "M06",
    "topic": "radicals",
    "question": "Rationalize 5/(√6−1).",
    "options": [
      "√6−1",
      "(√6+1)/5",
      "√6+5",
      "√6+1"
    ],
    "correct": 3,
    "explanation": "Multiply by the conjugate √6+1; the denominator becomes 6−1=5, which cancels the numerator's factor 5."
  },
  {
    "id": "M07",
    "topic": "quadratic in form",
    "question": "Solve x⁴−13x²+36=0 over the real numbers.",
    "options": [
      "{2,3}",
      "{−3,−2,2,3}",
      "{−9,−4,4,9}",
      "{−6,6}"
    ],
    "correct": 1,
    "explanation": "Let t=x². Then (t−4)(t−9)=0, so x²=4 or 9 and x=±2 or ±3."
  },
  {
    "id": "M08",
    "topic": "complex numbers",
    "question": "Compute (2+3i)(4−i).",
    "options": [
      "11+10i",
      "5+10i",
      "11+14i",
      "8+10i"
    ],
    "correct": 0,
    "explanation": "Expand 8−2i+12i−3i²=11+10i, because i²=−1."
  },
  {
    "id": "M09",
    "topic": "radical equations",
    "question": "Solve √(x+10)=x−2.",
    "options": [
      "{−1,6}",
      "{−1}",
      "{6}",
      "{4}"
    ],
    "correct": 2,
    "explanation": "Require x≥2, square to get x²−5x−6=0, yielding −1 or 6. Reject −1, and verify √16=4=6−2."
  },
  {
    "id": "M10",
    "topic": "coordinate geometry",
    "question": "The line through (−1,4) and (3,−2) intersects the x-axis at which x-value?",
    "options": [
      "−5/3",
      "5/2",
      "3/2",
      "5/3"
    ],
    "correct": 3,
    "explanation": "The slope is −6/4=−3/2. Its equation is y=−3x/2+5/2. Setting y=0 gives x=5/3."
  },
  {
    "id": "M11",
    "topic": "piecewise functions",
    "question": "f(x)=x²+2 if x<1, and 3x−1 if x≥1. Find f(−2)+f(1).",
    "options": [
      "9",
      "8",
      "6",
      "12"
    ],
    "correct": 1,
    "explanation": "f(−2)=4+2=6 and f(1)=3−1=2. Use the second branch at the boundary x=1. The sum is 8."
  },
  {
    "id": "M12",
    "topic": "rational inequalities",
    "question": "Solve (x−5)/(x+3)≥0.",
    "options": [
      "(−∞,−3]∪[5,∞)",
      "(−3,5]",
      "(−∞,−3)∪[5,∞)",
      "(−∞,−3)∪(5,∞)"
    ],
    "correct": 2,
    "explanation": "The expression is positive outside the critical values −3 and 5; it is zero at 5 and undefined at −3. Include 5 and exclude −3."
  }
] as const;
