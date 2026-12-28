// Original Tayanch study material based on the published KFUPM mathematics syllabus, not official exam questions.
export const KFUPM_UNITS = [
  {
    "id": "01-real-numbers",
    "title": "Real numbers and their properties",
    "topics": "Number sets; real-number properties; number line; inequalities; absolute value; distance",
    "lesson": "Integers, rational numbers and irrational numbers are subsets of the real numbers. A negative integer is rational. Numbers farther right on a number line are greater. Absolute value measures distance from zero; the distance between a and b is |a−b|. Commutative laws exchange order, associative laws regroup, and distributive laws expand a product over a sum. An additive inverse sums to zero; a nonzero number and its multiplicative inverse multiply to one.",
    "worked": {
      "prompt": "Classify −√49 and √7. Find the distance between −8 and 3.",
      "solution": "−√49=−7, an integer and a rational number. √7 is irrational because 7 is not a perfect square. Distance = |−8−3|=11."
    },
    "practice": {
      "prompt": "Order −√16, −3/2, 0 and √5. Find the distance between −2.5 and 4.",
      "solution": "−4<−1.5<0<√5. Distance = |−2.5−4|=6.5."
    }
  },
  {
    "id": "02-integer-exponents",
    "title": "Integer exponents and scientific notation",
    "topics": "Exponent laws; simplification; scientific notation",
    "lesson": "For nonzero a, a^m×a^n=a^(m+n), a^m/a^n=a^(m−n), (a^m)^n=a^(mn), a^0=1 and a^(−n)=1/a^n. In scientific notation, the coefficient has magnitude at least 1 and less than 10. A negative exponent does not make the quantity negative.",
    "worked": {
      "prompt": "Simplify (3×10⁻⁴)(2×10⁶).",
      "solution": "Multiply the coefficients and add the exponents: 6×10²."
    },
    "practice": {
      "prompt": "Simplify (8×10⁵)/(2×10⁻²) and (−2x³y⁻²)² for y≠0.",
      "solution": "The first result is 4×10⁷. The second is 4x⁶/y⁴. Subtract exponents in a quotient and multiply them when taking powers."
    }
  },
  {
    "id": "03-polynomials",
    "title": "Polynomials and special products",
    "topics": "Addition; subtraction; multiplication; special products",
    "lesson": "Combine like terms and distribute every term. (a±b)²=a²±2ab+b² and (a+b)(a−b)=a²−b². The middle term does not disappear when squaring a sum.",
    "worked": {
      "prompt": "Expand (2x−3)(x+4)+(x−1)².",
      "solution": "2x²+5x−12+x²−2x+1=3x²+3x−11."
    },
    "practice": {
      "prompt": "Simplify (4x²−2x+5)−(x²+3x−7) and (3x+2)(3x−2).",
      "solution": "Distribute the minus sign: 3x²−5x+12. The difference of squares gives 9x²−4."
    }
  },
  {
    "id": "04-factoring",
    "title": "Factoring polynomials",
    "topics": "Greatest common factor; monic and perfect-square trinomials; difference of squares; sum and difference of cubes; grouping",
    "lesson": "Factor the greatest common factor first. For x²+bx+c seek two numbers with product c and sum b. Use a²−b²=(a−b)(a+b), a³−b³=(a−b)(a²+ab+b²) and a³+b³=(a+b)(a²−ab+b²). Group terms when useful and check by expanding.",
    "worked": {
      "prompt": "Factor 2x³−18x completely.",
      "solution": "2x(x²−9)=2x(x−3)(x+3)."
    },
    "practice": {
      "prompt": "Factor x³+2x²−9x−18; x²+10x+25; x³−64; x³+27; and x²−3x−28.",
      "solution": "(x+2)(x−3)(x+3); (x+5)²; (x−4)(x²+4x+16); (x+3)(x²−3x+9); (x−7)(x+4). Use grouping, identities, and the product −28 and sum −3 for the last expression."
    }
  },
  {
    "id": "05-rational-expressions",
    "title": "Rational expressions",
    "topics": "Simplify; multiply and divide; add and subtract; complex fractions",
    "lesson": "Rational expressions are quotients of polynomials. Factor before canceling and cancel only common nonzero factors. Use a common denominator for addition and subtraction, and a reciprocal for division by a nonzero expression. Retain all original restrictions.",
    "worked": {
      "prompt": "Simplify (x²−9)/(x²−x−6).",
      "solution": "Factor to obtain [(x−3)(x+3)]/[(x−3)(x+2)]=(x+3)/(x+2), with x≠3,−2."
    },
    "practice": {
      "prompt": "Simplify (1/x+1/3)/(1/x−1/3); 2/x+3/(x+1); and (x²−4)/(x−2)÷[(x+2)/3].",
      "solution": "(x+3)/(3−x), x≠0,3; (5x+2)/(x(x+1)), x≠0,−1; and 3, x≠2,−2. Keep the original exclusions even if the final expression looks simpler."
    }
  },
  {
    "id": "06-radicals",
    "title": "Rational exponents and radicals",
    "topics": "Square and nth roots; simplification; rational powers; conjugates",
    "lesson": "The principal square root is nonnegative. Even roots of negative inputs are not real; odd roots preserve the sign. For positive a, a^(m/n)=(nth root of a)^m. Multiply by a conjugate to eliminate a radical from a denominator.",
    "worked": {
      "prompt": "Simplify √72−√18 and 27^(2/3).",
      "solution": "6√2−3√2=3√2. Cube root 27 is 3, so 27^(2/3)=9."
    },
    "practice": {
      "prompt": "Rationalize 3/(√5−2). Evaluate ∛−64 and 16^(−3/4).",
      "solution": "Multiply by the conjugate to obtain 3√5+6. The cube root is −4. The fourth root of 16 is 2, so 16^(−3/4)=1/8."
    }
  },
  {
    "id": "07-linear-equations",
    "title": "Linear equations and formulas",
    "topics": "Equivalent equations; one variable; literal formulas; applications",
    "lesson": "Apply the same operation to both sides. Divide only by a nonzero number. Expand, collect terms containing the target variable and treat other symbols as known.",
    "worked": {
      "prompt": "Solve 5(2x−3)=3(x+4)+1.",
      "solution": "10x−15=3x+13, then 7x=28, so x=4."
    },
    "practice": {
      "prompt": "Isolate w in P=2l+2w and evaluate at P=34, l=9. Solve 18+4n=66.",
      "solution": "w=(P−2l)/2=8; n=12."
    }
  },
  {
    "id": "08-quadratic-equations",
    "title": "Quadratic equations",
    "topics": "Factoring; square-root method; completing the square; formula; applications",
    "lesson": "A quadratic equation has form ax²+bx+c=0, a≠0. Use the zero-product property, both square roots of a positive number, completing the square or the quadratic formula x=(−b±√(b²−4ac))/(2a). Normalize the leading coefficient before completing the square, and check contextual restrictions.",
    "worked": {
      "prompt": "Solve x²−6x+2=0 by completing the square.",
      "solution": "x²−6x=−2. Add 9 to both sides: (x−3)²=7, so x=3±√7."
    },
    "practice": {
      "prompt": "Solve 2x²+3x−2=0 and (x+4)²=25. Find positive a and a+3 if a(a+3)=40.",
      "solution": "(2x−1)(x+2)=0, so x=1/2 or −2; x=1 or −9; a=5 and the other side is 8, rejecting the negative root −8."
    }
  },
  {
    "id": "09-complex-numbers",
    "title": "Complex numbers",
    "topics": "i²=−1; real and imaginary parts; operations; conjugates",
    "lesson": "Add corresponding real and imaginary parts, distribute products and replace i² with −1. (a+bi)(a−bi)=a²+b². A complex divisor cannot be zero. Powers of i repeat every four.",
    "worked": {
      "prompt": "Compute (3+2i)(1−4i).",
      "solution": "3−12i+2i−8i²=11−10i."
    },
    "practice": {
      "prompt": "Simplify (2+i)/(1−i) and (4−i)+(2+3i).",
      "solution": "Multiply by the conjugate to obtain (1+3i)/2. The sum is 6+2i."
    }
  },
  {
    "id": "10-general-equations",
    "title": "General equations",
    "topics": "Rational, radical, rational-exponent and quadratic-in-form equations",
    "lesson": "Exclude inputs that make an original denominator zero. Check the real domain of radicals and verify candidates obtained by squaring. A real cube root squared can give both signs when solving. For equations quadratic in x², substitute t=x²≥0.",
    "worked": {
      "prompt": "Solve (x+1)/(x−2)=2.",
      "solution": "Require x≠2. Multiply by x−2: x+1=2x−4, so x=5. Check 6/3=2."
    },
    "practice": {
      "prompt": "Solve √(x+6)=x; x^(2/3)=4 using the real cube root; and x⁴−5x²+4=0.",
      "solution": "The first gives x=3 or −2 after squaring, but reject −2. The second gives x=±8. For the third, let t=x²: (t−1)(t−4)=0, so x=±1 or ±2."
    }
  },
  {
    "id": "11-inequalities",
    "title": "Inequalities",
    "topics": "Linear and nonlinear inequalities; compound inequalities",
    "lesson": "Add or subtract the same amount on both sides. Multiplying or dividing by a negative reverses the inequality. Factor products, test signs on intervals, and include endpoints only when the inequality permits equality.",
    "worked": {
      "prompt": "Solve (x−2)(x+3)≥0.",
      "solution": "The product is nonnegative outside the two zeros and is zero at them: x≤−3 or x≥2."
    },
    "practice": {
      "prompt": "Solve −2<3x+1≤10 and −2x+5>11.",
      "solution": "−1<x≤3. For the second, −2x>6, so x<−3 after reversing the sign."
    }
  },
  {
    "id": "12-absolute-value",
    "title": "Absolute value equations and inequalities",
    "topics": "Absolute-value equations and inequalities; distance",
    "lesson": "|u| is distance from zero. For c>0, |u|=c gives u=±c; |u|≤c means the closed interval including both endpoints, and |u|>c means points strictly outside it. An absolute value cannot equal a negative number.",
    "worked": {
      "prompt": "Solve |2x−3|≤7.",
      "solution": "−7≤2x−3≤7, giving −2≤x≤5."
    },
    "practice": {
      "prompt": "Solve |3x+2|=8. Express and solve the condition that x is more than 2 units from 4.",
      "solution": "x=2 or −10/3. The distance condition is |x−4|>2, so x<2 or x>6."
    }
  },
  {
    "id": "13-coordinates-circles",
    "title": "Coordinates and circles",
    "topics": "Ordered pairs; distance; midpoint; circles",
    "lesson": "A midpoint averages the two coordinates. Distance is √[(Δx)²+(Δy)²]. A circle with centre (h,k) and radius r>0 has equation (x−h)²+(y−k)²=r². The signs inside the brackets are opposite to the centre coordinates.",
    "worked": {
      "prompt": "Find the midpoint and distance between (−3,4) and (5,−2).",
      "solution": "Midpoint: (1,1). Distance: √(8²+(−6)²)=10."
    },
    "practice": {
      "prompt": "Write the equation of a circle with centre (−2,3) and radius 5. Does (1,7) lie on it?",
      "solution": "(x+2)²+(y−3)²=25. Yes: 3²+4²=25."
    }
  },
  {
    "id": "14-lines",
    "title": "Lines",
    "topics": "Slope; point-slope and slope-intercept forms",
    "lesson": "Slope m=Δy/Δx, with vertical-line slope undefined. Point-slope form is y−y₁=m(x−x₁), and slope-intercept form is y=mx+b. Positive slope increases, negative slope decreases and zero slope is horizontal. Use the same subtraction order for each difference.",
    "worked": {
      "prompt": "Find a line through (−2,5) and (4,−1).",
      "solution": "m=−1, y−5=−(x+2), so y=−x+3."
    },
    "practice": {
      "prompt": "Find the line with slope 2 through (2,−1) and state whether it increases or decreases.",
      "solution": "y+1=2(x−2), so y=2x−5. It increases."
    }
  },
  {
    "id": "15-functions",
    "title": "Functions and graph forms",
    "topics": "Notation; domain and range; increasing and decreasing; even and odd; linear, quadratic, rational, square-root, cube-root and piecewise forms",
    "lesson": "A function has one output per permitted input. The domain is the set of inputs and the range is the set of outputs. On a symmetric domain, even functions satisfy f(−x)=f(x) and odd functions satisfy f(−x)=−f(x). Linear functions have constant slope; quadratic graphs are parabolas; rational functions exclude zero denominators; square roots need nonnegative inputs, cube roots permit all real inputs, and piecewise functions choose a formula by condition. Constant functions have one output.",
    "worked": {
      "prompt": "For f(x)=(x+2)/(x−3), find its domain, range and monotonicity.",
      "solution": "Rewrite as 1+5/(x−3). Domain x≠3 and range y≠1, since x=(3y+2)/(y−1). It decreases separately on (−∞,3) and (3,∞)."
    },
    "practice": {
      "prompt": "Let f(x)=x+2 for x<0, and x² otherwise. Evaluate f(−3), f(0), f(2), and find the domain and range. Determine parity of x²−1 and x³−2x. Give domain and range for √(x−4) and ∛(x+1).",
      "solution": "The values are −1,0,4. The domain and range are all real numbers: the branches have ranges (−∞,2) and [0,∞). x²−1 is even and x³−2x is odd. √(x−4) has domain [4,∞) and range [0,∞); ∛(x+1) has domain and range all real numbers."
    }
  }
] as const;

export const KFUPM_TOPIC_QUESTIONS = [
  {
    "id": "q-real-01",
    "topic": "01-real-numbers",
    "question": "What is the distance between −6 and 2 on a number line?",
    "options": [
      "4",
      "−8",
      "8",
      "6"
    ],
    "correct": 2,
    "explanation": "Distance is |−6−2|=8. Subtracting without taking the absolute value gives −8, which cannot be a distance."
  },
  {
    "id": "q-powers-01",
    "topic": "02-integer-exponents",
    "question": "Write (2×10⁻³)² in scientific notation.",
    "options": [
      "4×10⁻⁶",
      "2×10⁻⁶",
      "4×10⁻³",
      "4×10⁶"
    ],
    "correct": 0,
    "explanation": "Square 2 and multiply exponent −3 by 2, obtaining 4×10⁻⁶. Squaring only the coefficient or changing the sign of the exponent is incorrect."
  },
  {
    "id": "q-poly-01",
    "topic": "03-polynomials",
    "question": "Simplify (x+5)²−(x−1)².",
    "options": [
      "12x+26",
      "8x+24",
      "2x²+8x+24",
      "12x+24"
    ],
    "correct": 3,
    "explanation": "Expand: x²+10x+25−(x²−2x+1)=12x+24. Distribute the minus sign to every term in the second polynomial."
  },
  {
    "id": "q-factor-01",
    "topic": "04-factoring",
    "question": "Which is the complete factorization of x³+4x²−x−4?",
    "options": [
      "(x+4)(x²+1)",
      "(x+4)(x−1)(x+1)",
      "(x−4)(x−1)(x+1)",
      "x(x+4)(x−1)"
    ],
    "correct": 1,
    "explanation": "Group x²(x+4)−1(x+4)=(x+4)(x²−1); factor difference of squares. Adding instead of subtracting the second group changes the polynomial."
  },
  {
    "id": "q-rational-01",
    "topic": "05-rational-expressions",
    "question": "Simplify 1/(x+2)−1/(x−2), retaining original exclusions.",
    "options": [
      "4/(x²−4), x≠±2",
      "−4/(x²−4), x≠±2",
      "−4/(x²+4), all real x",
      "0, x≠±2"
    ],
    "correct": 1,
    "explanation": "Common denominator (x+2)(x−2); numerator (x−2)−(x+2)=−4. Original denominators exclude both ±2."
  },
  {
    "id": "q-radical-01",
    "topic": "06-radicals",
    "question": "Rationalize 2/(√3+1).",
    "options": [
      "√3+1",
      "2√3−2",
      "1/√3",
      "√3−1"
    ],
    "correct": 3,
    "explanation": "Multiply by (√3−1)/(√3−1): the denominator 3−1=2 cancels the numerator factor 2. Multiplying only numerator changes the expression."
  },
  {
    "id": "q-linear-01",
    "topic": "07-linear-equations",
    "question": "Solve 3(2x−1)=4x+9.",
    "options": [
      "6",
      "3",
      "4",
      "9"
    ],
    "correct": 0,
    "explanation": "Expand 6x−3=4x+9; collect 2x=12, giving x=6. Forgetting to distribute 3 to −1 gives the wrong constant."
  },
  {
    "id": "q-quad-01",
    "topic": "08-quadratic-equations",
    "question": "Find both roots of 3x²−5x−2=0.",
    "options": [
      "−2 and 1/3",
      "2 and 1/3",
      "2 and −1/3",
      "3 and −2"
    ],
    "correct": 2,
    "explanation": "Factor (3x+1)(x−2)=0. The signs must produce middle coefficient−5 and constant−2."
  },
  {
    "id": "q-complex-01",
    "topic": "09-complex-numbers",
    "question": "Simplify (1−3i)².",
    "options": [
      "10−6i",
      "−8+6i",
      "1−9i",
      "−8−6i"
    ],
    "correct": 3,
    "explanation": "Expansion: 1−6i+9i²=−8−6i because i²=−1. Do not treat i² as+1."
  },
  {
    "id": "q-general-01",
    "topic": "10-general-equations",
    "question": "Solve √(2x+3)=x+1 over the real numbers.",
    "options": [
      "−√2 only",
      "±√2",
      "√2 only",
      "no real solution"
    ],
    "correct": 2,
    "explanation": "Squaring gives x²=2. The right side must be nonnegative, so −√2 is extraneous; +√2 satisfies the original equation."
  },
  {
    "id": "q-ineq-01",
    "topic": "11-inequalities",
    "question": "Solve x(x−4)<0.",
    "options": [
      "0<x<4",
      "x<0 or x>4",
      "0≤x≤4",
      "x>4 only"
    ],
    "correct": 0,
    "explanation": "The factors have opposite signs between 0 and 4. Strict inequality excludes both zeros."
  },
  {
    "id": "q-absolute-01",
    "topic": "12-absolute-value",
    "question": "Solve |x+5|≥3.",
    "options": [
      "−8≤x≤−2",
      "x≤−8 or x≥−2",
      "x≥−8 only",
      "x≤−2"
    ],
    "correct": 1,
    "explanation": "Distance from −5 is at least 3: x+5≤−3 or x+5≥3. The inside interval is for an 'at most' condition, not 'at least'."
  },
  {
    "id": "q-circle-01",
    "topic": "13-coordinates-circles",
    "question": "The endpoints of a circle's diameter are (2,−1) and (8,7). Which is its equation?",
    "options": [
      "(x−5)²+(y−3)²=100",
      "(x+5)²+(y+3)²=25",
      "(x−5)²+(y−3)²=25",
      "(x−3)²+(y−5)²=25"
    ],
    "correct": 2,
    "explanation": "Center is midpoint (5,3), diameter √(6²+8²)=10, radius 5. Use radius squared 25, not diameter squared 100."
  },
  {
    "id": "q-lines-01",
    "topic": "14-lines",
    "question": "Find slope-intercept form through (3,4) and (−1,2).",
    "options": [
      "y=x/2+5/2",
      "y=2x−2",
      "y=x/2−5/2",
      "y=−x/2+5/2"
    ],
    "correct": 0,
    "explanation": "Slope=(4−2)/(3−(−1))=1/2; 4=3/2+b gives b=5/2. Keep same subtraction order in both differences."
  },
  {
    "id": "q-functions-01",
    "topic": "15-functions",
    "question": "What are domain and range of f(x)=√(9−x²)?",
    "options": [
      "Domain all reals, range[0,3]",
      "Domain[−3,3], range[0,3]",
      "Domain[−3,3], range[−3,3]",
      "Domain[0,3], range[−3,3]"
    ],
    "correct": 1,
    "explanation": "Require 9−x²≥0, so −3≤x≤3. Principal square root is nonnegative and maximum 3 at x=0. A negative output is impossible."
  },
  {
    "id": "q-syllabus-01",
    "topic": "02-integer-exponents",
    "question": "Express (7.2×10⁻⁵)+(8.9×10⁻⁴) in normalized scientific notation.",
    "options": [
      "1.61×10⁻⁴",
      "9.62×10⁻⁴",
      "9.62×10⁻⁵",
      "16.1×10⁻⁴"
    ],
    "correct": 1,
    "explanation": "Rewrite 7.2×10⁻⁵ as 0.72×10⁻⁴. Then add coefficients: (0.72+8.9)×10⁻⁴=9.62×10⁻⁴.",
    "source": {
      "family": "Scientific notation",
      "pages": "1",
      "scope": "syllabus-overlap",
      "reference": "KFUPM SAT Track mathematics syllabus p1",
      "scopeText": "Published admissions syllabus; original practice"
    }
  },
  {
    "id": "q-syllabus-02",
    "topic": "03-polynomials",
    "question": "If the coefficient of x in (2x+1)(x−k)+4x is −3, what is k?",
    "options": [
      "3",
      "5",
      "6",
      "4"
    ],
    "correct": 3,
    "explanation": "Expand: (2x+1)(x−k)+4x=2x²+(5−2k)x−k. Set 5−2k=−3 and solve k=4.",
    "source": {
      "family": "Polynomial multiplication and coefficients",
      "pages": "1",
      "scope": "syllabus-overlap",
      "reference": "KFUPM SAT Track mathematics syllabus p1",
      "scopeText": "Published admissions syllabus; original practice"
    }
  },
  {
    "id": "q-syllabus-03",
    "topic": "05-rational-expressions",
    "question": "Simplify [(x²−4x+3)/(x²−1)]÷[(x−3)/(x+1)] and retain all original exclusions.",
    "options": [
      "1, x≠−1,1,3",
      "1, x≠−1,1",
      "1, x≠−1,3",
      "x+1, x≠−1,1,3"
    ],
    "correct": 0,
    "explanation": "Factor x²−4x+3=(x−1)(x−3), and x²−1=(x−1)(x+1). Both fractions simplify to the same expression (x−3)/(x+1), so the quotient is 1 where defined. Original denominators exclude x=−1,1 and the divisor must not equal zero, so x=3 is also excluded.",
    "source": {
      "family": "Rational expression division and exclusions",
      "pages": "1",
      "scope": "syllabus-overlap",
      "reference": "KFUPM SAT Track mathematics syllabus p1",
      "scopeText": "Published admissions syllabus; original practice"
    }
  },
  {
    "id": "q-syllabus-04",
    "topic": "06-radicals",
    "question": "Evaluate 32^(2/5) × 8^(−1/3).",
    "options": [
      "4",
      "8",
      "2",
      "1/2"
    ],
    "correct": 2,
    "explanation": "The fifth root of 32 is 2, so 32^(2/5)=2²=4. Also 8^(−1/3)=1/2. Their product is 4×1/2=2.",
    "source": {
      "family": "Rational exponents and roots",
      "pages": "1",
      "scope": "syllabus-overlap",
      "reference": "KFUPM SAT Track mathematics syllabus p1",
      "scopeText": "Published admissions syllabus; original practice"
    }
  },
  {
    "id": "q-syllabus-05",
    "topic": "07-linear-equations",
    "question": "A print shop charges $24 setup plus $6 per item. A second charges $54 setup plus $3 per item. For how many items do the total prices agree?",
    "options": [
      "5",
      "10",
      "15",
      "30"
    ],
    "correct": 1,
    "explanation": "Equate the totals: 24+6n=54+3n. Subtract 24 and 3n to get 3n=30, so n=10.",
    "source": {
      "family": "Linear application",
      "pages": "1",
      "scope": "syllabus-overlap",
      "reference": "KFUPM SAT Track mathematics syllabus p1",
      "scopeText": "Published admissions syllabus; original practice"
    }
  },
  {
    "id": "q-syllabus-06",
    "topic": "08-quadratic-equations",
    "question": "A rectangular floor is 5 m longer than it is wide. The diagonal is 25 m. What is the width?",
    "options": [
      "5 m",
      "10 m",
      "20 m",
      "15 m"
    ],
    "correct": 3,
    "explanation": "Let width w>0. Pythagoras gives w²+(w+5)²=625, so w²+5w−300=0. Factor (w−15)(w+20)=0. Only the positive root w=15 m is physically possible.",
    "source": {
      "family": "Quadratic application",
      "pages": "1",
      "scope": "syllabus-overlap",
      "reference": "KFUPM SAT Track mathematics syllabus p1",
      "scopeText": "Published admissions syllabus; original practice"
    }
  },
  {
    "id": "q-syllabus-07",
    "topic": "09-complex-numbers",
    "question": "If a is real and (a+2i)(3−i)=14+2i, where i²=−1, find a.",
    "options": [
      "4",
      "2",
      "6",
      "8"
    ],
    "correct": 0,
    "explanation": "Expand (a+2i)(3−i)=3a+2+(6−a)i. Match real parts 3a+2=14, so a=4. The imaginary part becomes 6−4=2, confirming the equality.",
    "source": {
      "family": "Complex number operations",
      "pages": "1",
      "scope": "syllabus-overlap",
      "reference": "KFUPM SAT Track mathematics syllabus p1",
      "scopeText": "Published admissions syllabus; original practice"
    }
  },
  {
    "id": "q-syllabus-08",
    "topic": "10-general-equations",
    "question": "Solve 3/(x−2)+2/(x+1)=5/[(x−2)(x+1)] over the reals.",
    "options": [
      "1",
      "5/6",
      "6/5",
      "−6/5"
    ],
    "correct": 2,
    "explanation": "Original denominators require x≠2,−1. Multiply by (x−2)(x+1): 3(x+1)+2(x−2)=5. Simplify to 5x−1=5, giving x=6/5; it is permitted.",
    "source": {
      "family": "Rational equation",
      "pages": "1",
      "scope": "syllabus-overlap",
      "reference": "KFUPM SAT Track mathematics syllabus p1",
      "scopeText": "Published admissions syllabus; original practice"
    }
  },
  {
    "id": "q-syllabus-09",
    "topic": "11-inequalities",
    "question": "Find all real x satisfying x²−5x+6≤0 and x>5/2.",
    "options": [
      "[2,3]",
      "(5/2,3]",
      "[5/2,3]",
      "(3,∞)"
    ],
    "correct": 1,
    "explanation": "Factor (x−2)(x−3)≤0, so x belongs to [2,3]. Intersect this with x>5/2 to get (5/2,3].",
    "source": {
      "family": "Nonlinear and compound inequalities",
      "pages": "1",
      "scope": "syllabus-overlap",
      "reference": "KFUPM SAT Track mathematics syllabus p1",
      "scopeText": "Published admissions syllabus; original practice"
    }
  },
  {
    "id": "q-syllabus-10",
    "topic": "12-absolute-value",
    "question": "A sensor reading T is accepted if its distance from 22.4°C is at most 1.5°C. Which is the full interval of accepted temperatures?",
    "options": [
      "(20.9,23.9)",
      "[21.4,23.4]",
      "[20.9,22.4]",
      "[20.9,23.9]"
    ],
    "correct": 3,
    "explanation": "Represent the condition as |T−22.4|≤1.5. Subtract and add the maximum distance: 22.4−1.5=20.9 and 22.4+1.5=23.9. Endpoints are included because the distance may equal 1.5.",
    "source": {
      "family": "Absolute-value distance model",
      "pages": "1",
      "scope": "syllabus-overlap",
      "reference": "KFUPM SAT Track mathematics syllabus p1",
      "scopeText": "Published admissions syllabus; original practice"
    }
  },
  {
    "id": "q-syllabus-11",
    "topic": "13-coordinates-circles",
    "question": "A circle passes through (0,0) and (6,0), and its centre has y-coordinate 4. Find its radius.",
    "options": [
      "5",
      "4",
      "3",
      "√52"
    ],
    "correct": 0,
    "explanation": "Equal distances to the two given points imply the centre lies on their perpendicular bisector x=3. Thus the centre is (3,4); radius=√(3²+4²)=5.",
    "source": {
      "family": "Circles and distance",
      "pages": "1",
      "scope": "syllabus-overlap",
      "reference": "KFUPM SAT Track mathematics syllabus p1",
      "scopeText": "Published admissions syllabus; original practice"
    }
  },
  {
    "id": "q-syllabus-12",
    "topic": "15-functions",
    "question": "Let g(x)=∛(x−5)+2. For which real x is g(x)=−1?",
    "options": [
      "−2",
      "32",
      "−22",
      "2"
    ],
    "correct": 2,
    "explanation": "Subtract 2: ∛(x−5)=−3. Cube both sides: x−5=−27. Thus x=−22, and substitution confirms g(−22)=−1.",
    "source": {
      "family": "Cube-root function",
      "pages": "1",
      "scope": "syllabus-overlap",
      "reference": "KFUPM SAT Track mathematics syllabus p1",
      "scopeText": "Published admissions syllabus; original practice"
    }
  },
  {
    "id": "q-syllabus-13",
    "topic": "01-real-numbers",
    "question": "Which property justifies (−7+12)+5=−7+(12+5)?",
    "options": [
      "Commutative",
      "Associative",
      "Distributive",
      "Additive inverse"
    ],
    "correct": 1,
    "explanation": "The associative property changes grouping while keeping the terms in the same order.",
    "source": {
      "family": "Associative property",
      "pages": "1",
      "scope": "syllabus-overlap",
      "reference": "KFUPM SAT Track mathematics syllabus p1",
      "scopeText": "Published admissions syllabus; original practice"
    }
  },
  {
    "id": "q-syllabus-14",
    "topic": "01-real-numbers",
    "question": "Which pair gives the additive and multiplicative inverses, respectively, of −4/9?",
    "options": [
      "4/9, 9/4",
      "−9/4, 4/9",
      "4/9, −9/4",
      "−4/9, 9/4"
    ],
    "correct": 2,
    "explanation": "The additive inverse 4/9 adds to zero. The multiplicative inverse −9/4 multiplies with −4/9 to give one.",
    "source": {
      "family": "Additive and multiplicative inverses",
      "pages": "1",
      "scope": "syllabus-overlap",
      "reference": "KFUPM SAT Track mathematics syllabus p1",
      "scopeText": "Published admissions syllabus; original practice"
    }
  },
  {
    "id": "q-syllabus-15",
    "topic": "15-functions",
    "question": "Which function, with its natural real domain, is odd?",
    "options": [
      "x/(x²+4)",
      "x²/(x²+4)",
      "x³+1",
      "√(x+4)"
    ],
    "correct": 0,
    "explanation": "For x/(x²+4), the domain is all real numbers and substituting −x gives −x/(x²+4)=−f(x).",
    "source": {
      "family": "Odd function",
      "pages": "1",
      "scope": "syllabus-overlap",
      "reference": "KFUPM SAT Track mathematics syllabus p1",
      "scopeText": "Published admissions syllabus; original practice"
    }
  },
  {
    "id": "q-syllabus-16",
    "topic": "15-functions",
    "question": "Let h(x)=x² with domain [−2,5]. Which statement is true?",
    "options": [
      "Even",
      "Odd",
      "Both even and odd",
      "Neither even nor odd"
    ],
    "correct": 3,
    "explanation": "The restricted domain is not symmetric about zero: 5 is allowed, but −5 is not. Therefore the restricted function is neither even nor odd.",
    "source": {
      "family": "Restricted-domain parity",
      "pages": "1",
      "scope": "syllabus-overlap",
      "reference": "KFUPM SAT Track mathematics syllabus p1",
      "scopeText": "Published admissions syllabus; original practice"
    }
  },
  {
    "id": "q-syllabus-17",
    "topic": "15-functions",
    "question": "Where is r(x)=2−6/(x+1) increasing?",
    "options": [
      "Only (−∞,−1)",
      "On (−∞,−1) and (−1,∞), separately",
      "Only (−1,∞)",
      "All real numbers including −1"
    ],
    "correct": 1,
    "explanation": "For a<b on the same branch, r(b)−r(a)=6(b−a)/[(a+1)(b+1)]>0. At −1 the function is undefined.",
    "source": {
      "family": "Monotonicity of rational functions",
      "pages": "1",
      "scope": "syllabus-overlap",
      "reference": "KFUPM SAT Track mathematics syllabus p1",
      "scopeText": "Published admissions syllabus; original practice"
    }
  },
  {
    "id": "q-syllabus-18",
    "topic": "15-functions",
    "question": "Let p(x)=4−x for x<1, and p(x)=2x−6 for 1≤x≤3. Find its range.",
    "options": [
      "[−4,0]∪[3,∞)",
      "[−4,∞)",
      "[−4,0]∪(3,∞)",
      "(−4,0]∪(3,∞)"
    ],
    "correct": 2,
    "explanation": "The first branch produces all values strictly greater than 3. The second branch is increasing from −4 to 0, including both endpoints. The union is [−4,0]∪(3,∞).",
    "source": {
      "family": "Piecewise range endpoints",
      "pages": "1",
      "scope": "syllabus-overlap",
      "reference": "KFUPM SAT Track mathematics syllabus p1",
      "scopeText": "Published admissions syllabus; original practice"
    }
  }
] as const;
