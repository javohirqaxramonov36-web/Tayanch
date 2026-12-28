import type { ExamPrep } from './imtihonlar.ts';

// Independent original Tayanch practice. Official content specifications are referenced only as a topic map.
export const ESAT_EXAM_COURSE: ExamPrep = {
  "id": "esat-math-physics",
  "grantSlug": "ellison-scholars-undergraduate",
  "title": "ESAT Mathematics & Physics",
  "badge": "Three-module practice",
  "description": "Build selected Engineering and Science Admissions Test skills through original lessons, topic checks and a short mixed practice for Mathematics 1, Mathematics 2 and Physics. This is partial, unofficial preparation, not a replica of the complete specification.",
  "officialNote": "For Oxford Engineering Science 2027 entry, the required modules were Mathematics 1, Mathematics 2 and Physics; the 12–16 October 2026 sitting has ended. The January 2027 sitting is not for ordinary Oxford entry (the Foundation Year exception is separate). Ellison undergraduate scholarship applications for 2027 are closed; Oxford admission is a separate process and the ESAT requirement depends on the chosen Oxford course. Later-cycle dates and requirements are not confirmed here. UAT-UK specifies 27 questions and 40 minutes per module, without calculators or dictionaries. Incorrect responses do not lose marks; module results are separately reported on a 1–9 scale, with no pass/fail score. The untimed 12-question mixed practice below is not a full ESAT or score predictor. Check current course requirements and provider fees before booking; UK bursaries are conditional.",
  "sources": [
    {
      "title": "UAT-UK ESAT 2026 specification (PDF): Mathematics 1 pp. 6–12, Physics pp. 33–41, Mathematics 2 pp. 42–46",
      "url": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/03165424/ESAT_Content_Specification.pdf",
      "checked": "2026-12-28"
    },
    {
      "title": "Official UAT-UK ESAT format, scoring and sitting dates",
      "url": "https://esat-tmua.ac.uk/about-the-tests/esat-test/",
      "checked": "2026-12-28"
    },
    {
      "title": "University of Oxford Engineering Science entry and admissions test",
      "url": "https://www.ox.ac.uk/admissions/undergraduate/courses/course-listing/engineering-science",
      "checked": "2026-12-28"
    },
    {
      "title": "EIT Undergraduate Ellison Scholars application timeline",
      "url": "https://eit.org/education-and-scholarships/undergraduate",
      "checked": "2026-12-28"
    },
    {
      "title": "Ellison Scholars programme FAQs",
      "url": "https://eit.org/education-and-scholarships/faqs",
      "checked": "2026-12-28"
    }
  ],
  "groups": [
    {
      "id": "mathematics-1",
      "title": "Mathematics 1",
      "units": [
        {
          "id": "m1-number",
          "title": "Number, units and precision",
          "topics": "Fractions; scientific notation; units; bounds; exact surds",
          "lesson": "Convert to a common unit before arithmetic. A rounded measure to the nearest unit has half-unit bounds. Fractional powers combine a root and integer power; simplify surds by taking square factors outside the root.",
          "worked": {
            "prompt": "Convert 3.6 km in 12 minutes to m/s.",
            "solution": "3600 ÷ 720 = 5 m/s."
          },
          "practice": {
            "prompt": "A timber length is reported as 2.8 m to the nearest 0.1 m. Give its exact error interval.",
            "solution": "2.75 ≤ length < 2.85 m."
          }
        },
        {
          "id": "m1-ratio",
          "title": "Ratios, scaling and percentages",
          "topics": "Ratio sharing; direct and inverse proportion; multiplier; area and volume scaling",
          "lesson": "If a ratio has shares a:b, divide the total by a+b before multiplying. A percentage change uses the old amount as denominator. Similar area and volume scale by the second and third powers of the length factor respectively. Inverse proportion has constant product.",
          "worked": {
            "prompt": "A drawing at 1:200 shows a 7 cm beam. Find its real length.",
            "solution": "7×200 cm = 1400 cm = 14 m."
          },
          "practice": {
            "prompt": "24 workers each work at a constant equal rate without interference and require 10 hours. How long would 30 workers take at that same individual rate?",
            "solution": "24×10=30t, so t=8 hours."
          }
        },
        {
          "id": "m1-algebra",
          "title": "Algebra, equations and graphs",
          "topics": "Linear equations; inequalities; factoring; gradients; simultaneous equations",
          "lesson": "Preserve equality by applying the same operation to both sides. Divide an inequality by a negative number and reverse its sign. Factor a quadratic before solving when convenient. For a straight line the gradient is change in y divided by change in x.",
          "worked": {
            "prompt": "Solve 3(2x−1)=x+12.",
            "solution": "6x−3=x+12, hence 5x=15 and x=3."
          },
          "practice": {
            "prompt": "Find the gradient between (−2,5) and (4,−1).",
            "solution": "(−1−5)/(4−(−2))=−1."
          }
        },
        {
          "id": "m1-geometry-data",
          "title": "Geometry, statistics and chance",
          "topics": "Pythagoras; area; circumference; right-triangle trigonometry; mean; probability",
          "lesson": "A right triangle obeys a²+b²=c². Sine, cosine and tangent relate angles to side ratios. Divide the sum of observations by their number for the mean. For equally likely outcomes, probability is favourable outcomes over all outcomes.",
          "worked": {
            "prompt": "A rectangle is 6 by 8 m. Find the diagonal.",
            "solution": "√(6²+8²)=10 m."
          },
          "practice": {
            "prompt": "Five readings are 4,6,7,8,10. Find the mean.",
            "solution": "35/5=7."
          }
        }
      ]
    },
    {
      "id": "mathematics-2",
      "title": "Mathematics 2",
      "units": [
        {
          "id": "m2-polynomial",
          "title": "Polynomials and inequalities",
          "topics": "Discriminant; completing square; factor and remainder theorems; quadratic inequalities",
          "lesson": "For ax²+bx+c the discriminant b²−4ac determines how many real roots there are. A polynomial has factor x−r exactly when its value at r is zero. Use roots to divide an inequality into intervals and test the sign on each.",
          "worked": {
            "prompt": "Solve x²−8x+15<0.",
            "solution": "(x−3)(x−5)<0; only 3<x<5."
          },
          "practice": {
            "prompt": "Find the remainder when x³−2x+1 is divided by x+2.",
            "solution": "Evaluation at −2 gives −8+4+1=−3."
          }
        },
        {
          "id": "m2-series",
          "title": "Sequences and binomial expansion",
          "topics": "Recurrence; arithmetic and geometric sums; binomial coefficients",
          "lesson": "An arithmetic sequence with start a and common difference d has nth term a+(n−1)d. A geometric sum is a(1−rⁿ)/(1−r) for r≠1. Infinite geometric sums converge when |r|<1. In (a+b)ⁿ the term with bᵏ has coefficient n choose k.",
          "worked": {
            "prompt": "Find the sum of 6+3+1.5+⋯.",
            "solution": "r=1/2, so sum=6/(1−1/2)=12."
          },
          "practice": {
            "prompt": "Find coefficient of x² in (2+x)⁴.",
            "solution": "Choose 2 of 4 factors: 6×2²=24."
          }
        },
        {
          "id": "m2-geometry",
          "title": "Coordinate geometry and trigonometry",
          "topics": "Circle equation; perpendicular lines; trigonometric identities; radians; cosine rule",
          "lesson": "A circle with centre (a,b) and radius r has (x−a)²+(y−b)²=r². Nonvertical perpendicular lines have negative reciprocal gradients. In radians arc length is rθ. For two sides a,b and included angle C, the opposite side squared is a²+b²−2ab cos C.",
          "worked": {
            "prompt": "Find the line through (2,−1) perpendicular to y=2x+4.",
            "solution": "Gradient −1/2. y+1=−(x−2)/2, so y=−x/2."
          },
          "practice": {
            "prompt": "A sector has radius 5 and angle 2 radians. Give its area.",
            "solution": "(1/2)r²θ=25."
          }
        },
        {
          "id": "m2-calculus",
          "title": "Exponentials, logarithms and calculus",
          "topics": "Logarithm laws; gradients; stationary points; polynomial integration",
          "lesson": "For positive arguments, log_b(xy)=log_b x+log_b y. Differentiate powers using d(xⁿ)/dx = nxⁿ⁻¹. A stationary point has zero derivative; use derivative sign or second derivative to classify it. For n≠−1 the antiderivative of xⁿ is xⁿ⁺¹/(n+1)+C.",
          "worked": {
            "prompt": "For y=x²−6x+5 find and classify the stationary point.",
            "solution": "y′=2x−6=0 at x=3; y=−4 and y″=2>0 so minimum."
          },
          "practice": {
            "prompt": "Solve 3^(2x−1)=27.",
            "solution": "27=3³, 2x−1=3, x=2."
          }
        }
      ]
    },
    {
      "id": "physics",
      "title": "Physics",
      "units": [
        {
          "id": "p-mechanics",
          "title": "Motion, forces and momentum",
          "topics": "Speed; acceleration; velocity graph; Newton’s laws; momentum; spring extension",
          "lesson": "For constant acceleration use v²=u²+2as. At any time net force equals mass times acceleration. The gradient of a velocity graph is acceleration; its signed area gives displacement. Total momentum is conserved in an isolated system. A spring within its proportional region obeys F=kx.",
          "worked": {
            "prompt": "A 2 kg trolley accelerates uniformly from 4 to 8 m/s in 2 s. Find the net force along its motion.",
            "solution": "a=(8−4)/2=2 m/s²; F=2×2=4 N."
          },
          "practice": {
            "prompt": "An isolated 1 kg body moving at 6 m/s sticks to a resting 2 kg body. Find final velocity.",
            "solution": "Momentum 6 kg m/s shared by 3 kg gives 2 m/s."
          }
        },
        {
          "id": "p-energy-matter",
          "title": "Energy, heat and matter",
          "topics": "Kinetic and gravitational energy; power; heat capacity; gas pressure; density; pressure",
          "lesson": "Total energy in an isolated system is conserved; kinetic energy is mv²/2 and gravitational potential change is mgΔh. Power is energy per time. Heat without change of state obeys Q=mcΔT. Density is mass/volume and mechanical pressure is force/area. At constant temperature a fixed mass of gas obeys pV=constant.",
          "worked": {
            "prompt": "How much energy raises 3 kg through 4 m? Use g=10 m/s².",
            "solution": "mgh=3×10×4=120 J."
          },
          "practice": {
            "prompt": "A 50 N force acts normally across 0.25 m². Find pressure.",
            "solution": "50/0.25=200 Pa."
          }
        },
        {
          "id": "p-circuits-magnetism",
          "title": "Electricity and magnetism",
          "topics": "Current; Ohm’s law; series and parallel circuits; power; induction; transformers",
          "lesson": "Current is charge per time; voltage equals current times resistance. Series resistances add, while parallel branches share voltage. Electrical power is VI. Induced voltage depends on changing magnetic flux. An ideal AC transformer has equal input and output power and scales voltage by the turns ratio.",
          "worked": {
            "prompt": "A 12 V supply drives two series resistors of 2 Ω and 4 Ω. Find current.",
            "solution": "R=6 Ω and I=12/6=2 A."
          },
          "practice": {
            "prompt": "An ideal transformer supplies 6 V from 24 V with 800 primary turns. Find secondary turns.",
            "solution": "Ns/Np=Vs/Vp=1/4, so Ns=200."
          }
        },
        {
          "id": "p-waves-atomic",
          "title": "Waves, optics and atoms",
          "topics": "Frequency and wavelength; reflection; refraction; spectra; isotopes and half-life",
          "lesson": "Wave speed equals frequency times wavelength. Frequency stays fixed across a stationary boundary but speed and wavelength can change. Reflection angles are measured from the normal. Isotopes have the same proton count but different neutron counts. Each half-life halves the expected undecayed population.",
          "worked": {
            "prompt": "A wave has frequency 12 Hz and wavelength 0.25 m. Find speed.",
            "solution": "v=12×0.25=3 m/s."
          },
          "practice": {
            "prompt": "A radioactive tracer has half-life 4 h. What fraction remains after 12 h?",
            "solution": "Three half-lives give (1/2)³=1/8."
          }
        }
      ]
    }
  ],
  "topicQuestions": [
    {
      "id": "esat-t01",
      "topic": "m1-number",
      "question": "A pump moves 1.8 m³ in 15 minutes. Its average flow in litres per second is:",
      "options": [
        "2",
        "0.2",
        "20",
        "120"
      ],
      "correct": 0,
      "explanation": "1.8 m³=1800 L; 15 min=900 s, so 1800/900=2 L/s.",
      "source": {
        "family": "Number, units and precision",
        "pages": "6–7",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-t02",
      "topic": "m1-number",
      "question": "A measured mass is 7.4 kg rounded to the nearest 0.1 kg. Which is the correct interval?",
      "options": [
        "7.4 ≤ m < 7.5",
        "7.39 ≤ m < 7.41",
        "7.35 ≤ m < 7.45",
        "7.3 ≤ m < 7.5"
      ],
      "correct": 2,
      "explanation": "Half of 0.1 kg is 0.05 kg; subtract and add it around 7.4.",
      "source": {
        "family": "Number, units and precision",
        "pages": "6–7",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-t03",
      "topic": "m1-ratio",
      "question": "A scale model uses length scale 1:20. Its floor area is 30 cm². What is the corresponding real floor area in cm²?",
      "options": [
        "240000",
        "12000",
        "600",
        "6000"
      ],
      "correct": 1,
      "explanation": "Area scales by 20²=400, so 30×400=12000 cm².",
      "source": {
        "family": "Ratios, scaling and percentages",
        "pages": "7–8",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-t04",
      "topic": "m1-ratio",
      "question": "A tank’s contents rise by 25% and then fall by 20% of the new amount. How does the final amount compare with the original?",
      "options": [
        "5% higher",
        "5% lower",
        "4% higher",
        "Unchanged"
      ],
      "correct": 3,
      "explanation": "The combined multiplier is (5/4)(4/5)=1.",
      "source": {
        "family": "Ratios, scaling and percentages",
        "pages": "7–8",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-t05",
      "topic": "m1-algebra",
      "question": "Solve 4−3x>10.",
      "options": [
        "x<2",
        "x>2",
        "x<−2",
        "x>−2"
      ],
      "correct": 2,
      "explanation": "Subtract 4: −3x>6. Divide by −3 and reverse the inequality, yielding x<−2.",
      "source": {
        "family": "Algebra, equations and graphs",
        "pages": "8–9",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-t06",
      "topic": "m1-algebra",
      "question": "Two lines are y=2x−5 and y=−x+7. Find their intersection.",
      "options": [
        "(4,3)",
        "(5,5)",
        "(2,−1)",
        "(3,1)"
      ],
      "correct": 0,
      "explanation": "Equate 2x−5=−x+7, giving 3x=12, x=4, then y=3.",
      "source": {
        "family": "Algebra, equations and graphs",
        "pages": "8–9",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-t07",
      "topic": "m1-geometry-data",
      "question": "A right triangle has hypotenuse 13 m and a leg 5 m. Find the other leg.",
      "options": [
        "8 m",
        "√194 m",
        "18 m",
        "12 m"
      ],
      "correct": 3,
      "explanation": "The unknown leg is √(169−25)=√144=12 m.",
      "source": {
        "family": "Geometry, statistics and chance",
        "pages": "10–12",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-t08",
      "topic": "m1-geometry-data",
      "question": "A bag contains 4 red, 3 blue and 5 green tokens. Two tokens are drawn at random without replacement. What is the probability both are green?",
      "options": [
        "25/144",
        "5/33",
        "10/33",
        "5/12"
      ],
      "correct": 1,
      "explanation": "First green is 5/12; second green given first is 4/11. Product =20/132=5/33.",
      "source": {
        "family": "Geometry, statistics and chance",
        "pages": "10–12",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-t09",
      "topic": "m2-polynomial",
      "question": "For which value of k does x²−10x+k=0 have exactly one real root?",
      "options": [
        "−25",
        "25",
        "100",
        "10"
      ],
      "correct": 1,
      "explanation": "Set discriminant to zero: 100−4k=0, hence k=25.",
      "source": {
        "family": "Polynomials and inequalities",
        "pages": "42",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-t10",
      "topic": "m2-polynomial",
      "question": "When 2x³−x²+5 is divided by x−2, the remainder is:",
      "options": [
        "9",
        "15",
        "0",
        "17"
      ],
      "correct": 3,
      "explanation": "Evaluate at 2: 2×8−4+5=17.",
      "source": {
        "family": "Polynomials and inequalities",
        "pages": "42",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-t11",
      "topic": "m2-series",
      "question": "Find the sum of the first five terms of a geometric sequence with first term 3 and ratio 2.",
      "options": [
        "93",
        "48",
        "96",
        "45"
      ],
      "correct": 0,
      "explanation": "3+6+12+24+48 = 93, equivalently 3(2⁵−1).",
      "source": {
        "family": "Sequences and binomial expansion",
        "pages": "42",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-t12",
      "topic": "m2-series",
      "question": "Find the coefficient of x³ in (1+2x)⁴.",
      "options": [
        "16",
        "4",
        "32",
        "8"
      ],
      "correct": 2,
      "explanation": "Choose 3 of 4 factors: 4×2³=32.",
      "source": {
        "family": "Sequences and binomial expansion",
        "pages": "42",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-t13",
      "topic": "m2-geometry",
      "question": "What is the radius of x²+y²−6x+8y=0?",
      "options": [
        "25",
        "7",
        "√7",
        "5"
      ],
      "correct": 3,
      "explanation": "Complete squares: (x−3)²+(y+4)²=9+16=25, so radius 5.",
      "source": {
        "family": "Coordinate geometry and trigonometry",
        "pages": "43",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-t14",
      "topic": "m2-geometry",
      "question": "Two sides of a triangle are 7 and 8 and their included angle is 60°. Find the square of the third side.",
      "options": [
        "169",
        "57",
        "1",
        "113"
      ],
      "correct": 1,
      "explanation": "cos 60°=1/2, so c²=49+64−2×7×8×1/2=57.",
      "source": {
        "family": "Coordinate geometry and trigonometry",
        "pages": "43",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-t15",
      "topic": "m2-calculus",
      "question": "Find the derivative of y=3x³−5x²+7 at x=2.",
      "options": [
        "20",
        "6",
        "16",
        "10"
      ],
      "correct": 2,
      "explanation": "Derivative is 9x²−10x. At 2 it is 36−20=16.",
      "source": {
        "family": "Exponentials, logarithms and calculus",
        "pages": "44–45",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-t16",
      "topic": "m2-calculus",
      "question": "Evaluate the definite integral of (4x+1) from x=1 to x=3.",
      "options": [
        "18",
        "8",
        "16",
        "17"
      ],
      "correct": 0,
      "explanation": "Antiderivative is 2x²+x. At 3 it is 21; at 1 it is 3. Difference 18.",
      "source": {
        "family": "Exponentials, logarithms and calculus",
        "pages": "44–45",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-t17",
      "topic": "p-mechanics",
      "question": "A cart moving at 3 m/s accelerates uniformly at 2 m/s² in its direction of motion over 10 m. What is its final speed?",
      "options": [
        "49 m/s",
        "7 m/s",
        "23 m/s",
        "5 m/s"
      ],
      "correct": 1,
      "explanation": "v²=3²+2×2×10=49, so v=7 m/s.",
      "source": {
        "family": "Motion, forces and momentum",
        "pages": "35–37",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-t18",
      "topic": "p-mechanics",
      "question": "A 3 kg cart moves at 4 m/s and collides with a resting 1 kg cart. They stick together. Assume no net external impulse during the collision. What speed results?",
      "options": [
        "12 m/s",
        "2 m/s",
        "3 m/s",
        "4 m/s"
      ],
      "correct": 2,
      "explanation": "Conserved total momentum 3×4=12 gives v=12/(3+1)=3 m/s.",
      "source": {
        "family": "Motion, forces and momentum",
        "pages": "35–37",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-t19",
      "topic": "p-energy-matter",
      "question": "A 5 kg block with specific heat capacity 400 J/(kg °C) absorbs 12000 J without changing state. Its temperature rises by:",
      "options": [
        "6 °C",
        "3 °C",
        "4 °C",
        "12 °C"
      ],
      "correct": 0,
      "explanation": "ΔT=Q/(mc)=12000/(5×400)=6 °C.",
      "source": {
        "family": "Energy, heat and matter",
        "pages": "37–38",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-t20",
      "topic": "p-energy-matter",
      "question": "A fixed gas sample has pressure 150 kPa and volume 8 L. At constant temperature it is compressed to 3 L. Find its final pressure.",
      "options": [
        "200 kPa",
        "300 kPa",
        "56.25 kPa",
        "400 kPa"
      ],
      "correct": 3,
      "explanation": "p₁V₁=p₂V₂, so p₂=150×8/3=400 kPa.",
      "source": {
        "family": "Energy, heat and matter",
        "pages": "37–38",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-t21",
      "topic": "p-circuits-magnetism",
      "question": "A 9 V supply drives a 3 Ω resistor. What is its electrical power?",
      "options": [
        "81 W",
        "3 W",
        "27 W",
        "9 W"
      ],
      "correct": 2,
      "explanation": "I=9/3=3 A, P=VI=9×3=27 W.",
      "source": {
        "family": "Electricity and magnetism",
        "pages": "33–35",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-t22",
      "topic": "p-circuits-magnetism",
      "question": "An ideal transformer has 200 primary turns and 500 secondary turns. The primary voltage is 16 V. What is the secondary voltage?",
      "options": [
        "6.4 V",
        "24 V",
        "80 V",
        "40 V"
      ],
      "correct": 3,
      "explanation": "Vs=Vp×Ns/Np=16×500/200=40 V.",
      "source": {
        "family": "Electricity and magnetism",
        "pages": "33–35",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-t23",
      "topic": "p-waves-atomic",
      "question": "A wave crosses into a stationary medium where its speed is half the original. What happens to wavelength?",
      "options": [
        "Stays fixed",
        "Halves",
        "Becomes zero",
        "Doubles"
      ],
      "correct": 1,
      "explanation": "Frequency is fixed at the boundary; λ=v/f so halving v halves λ.",
      "source": {
        "family": "Waves, optics and atoms",
        "pages": "39–41",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-t24",
      "topic": "p-waves-atomic",
      "question": "An isotope sample initially contains 6400 undecayed nuclei on average. Its half-life is 6 hours. How many remain on average after 18 hours?",
      "options": [
        "800",
        "400",
        "3200",
        "1600"
      ],
      "correct": 0,
      "explanation": "Three half-lives yield 6400/2³=800.",
      "source": {
        "family": "Waves, optics and atoms",
        "pages": "39–41",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    }
  ],
  "mockQuestions": [
    {
      "id": "esat-m01",
      "topic": "m1-number",
      "question": "Evaluate 0.06×0.004 in scientific notation.",
      "options": [
        "2.4×10⁻⁵",
        "2.4×10⁻³",
        "2.4×10⁻⁴",
        "24×10⁻²"
      ],
      "correct": 2,
      "explanation": "0.06=6×10⁻² and 0.004=4×10⁻³; product=24×10⁻⁵=2.4×10⁻⁴.",
      "source": {
        "family": "Number, units and precision",
        "pages": "6–7",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-m02",
      "topic": "m2-polynomial",
      "question": "Which interval solves x²−x−6≤0?",
      "options": [
        "[−2,3]",
        "(−2,3)",
        "[−3,2]",
        "(−∞,−2] ∪ [3,∞)"
      ],
      "correct": 0,
      "explanation": "Factor (x−3)(x+2). The upward-opening quadratic is nonpositive between its roots, including endpoints.",
      "source": {
        "family": "Polynomials and inequalities",
        "pages": "42",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-m03",
      "topic": "p-mechanics",
      "question": "Within its proportional range, a spring extends by 0.04 m under a 12 N load. Find the stiffness.",
      "options": [
        "120 N/m",
        "300 N/m",
        "30 N/m",
        "48 N/m"
      ],
      "correct": 1,
      "explanation": "k=F/x=12/0.04=300 N/m.",
      "source": {
        "family": "Motion, forces and momentum",
        "pages": "35–37",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-m04",
      "topic": "m1-ratio",
      "question": "The original width of a beam was reduced by 12.5% to 70 cm. What was its original width?",
      "options": [
        "77.5 cm",
        "80 cm",
        "78 cm",
        "56 cm"
      ],
      "correct": 1,
      "explanation": "12.5%=1/8, so final width is 7/8 of original. Original=70×8/7=80 cm.",
      "source": {
        "family": "Ratios, scaling and percentages",
        "pages": "7–8",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-m05",
      "topic": "m2-series",
      "question": "For a sequence a₁=1 and aₙ₊₁=2aₙ+1, what is a₅?",
      "options": [
        "32",
        "33",
        "15",
        "31"
      ],
      "correct": 3,
      "explanation": "The sequence begins 1,3,7,15,31; the fifth term is 31.",
      "source": {
        "family": "Sequences and binomial expansion",
        "pages": "42",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-m06",
      "topic": "p-energy-matter",
      "question": "A motor raises 20 kg through 5 m at constant speed in 4 s. Ignoring losses and using g=10 m/s², what is its average mechanical power?",
      "options": [
        "250 W",
        "4000 W",
        "100 W",
        "200 W"
      ],
      "correct": 0,
      "explanation": "Work=mgh=20×10×5=1000 J. Divide by 4 s to get 250 W.",
      "source": {
        "family": "Energy, heat and matter",
        "pages": "37–38",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-m07",
      "topic": "m1-algebra",
      "question": "The line through (1,5) and (5,−3) has equation y=mx+c. Find c.",
      "options": [
        "−2",
        "3",
        "7",
        "5"
      ],
      "correct": 2,
      "explanation": "Gradient m=(−3−5)/(5−1)=−2. Substitution gives 5=−2+c, so c=7.",
      "source": {
        "family": "Algebra, equations and graphs",
        "pages": "8–9",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-m08",
      "topic": "m2-geometry",
      "question": "A sector has radius 6 cm and angle π/3 radians. Find its arc length.",
      "options": [
        "6π cm",
        "12π cm",
        "π cm",
        "2π cm"
      ],
      "correct": 3,
      "explanation": "Arc length is rθ=6×π/3=2π cm.",
      "source": {
        "family": "Coordinate geometry and trigonometry",
        "pages": "43",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-m09",
      "topic": "p-circuits-magnetism",
      "question": "A 6 Ω and a 3 Ω resistor are connected in parallel to 6 V. What total current is supplied?",
      "options": [
        "2 A",
        "1 A",
        "9 A",
        "3 A"
      ],
      "correct": 3,
      "explanation": "Branch currents are 6/6=1 A and 6/3=2 A; they add to 3 A.",
      "source": {
        "family": "Electricity and magnetism",
        "pages": "33–35",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-m10",
      "topic": "m1-geometry-data",
      "question": "Six readings are 4, 4, 6, 8, 10, 10. If one 10 is replaced with 16, what is the new mean?",
      "options": [
        "6",
        "8",
        "7",
        "9"
      ],
      "correct": 1,
      "explanation": "The old sum is 42. Replacing 10 with 16 adds 6; 48/6=8.",
      "source": {
        "family": "Geometry, statistics and chance",
        "pages": "10–12",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-m11",
      "topic": "m2-calculus",
      "question": "For y=x²−4x+9, which value of y is at its minimum?",
      "options": [
        "5",
        "4",
        "2",
        "9"
      ],
      "correct": 0,
      "explanation": "Complete the square: y=(x−2)²+5. Its minimum is 5.",
      "source": {
        "family": "Exponentials, logarithms and calculus",
        "pages": "44–45",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    },
    {
      "id": "esat-m12",
      "topic": "p-waves-atomic",
      "question": "An echo takes 0.4 s to return to a source. Sound speed is 330 m/s. What is the distance to the reflecting wall?",
      "options": [
        "825 m",
        "132 m",
        "66 m",
        "82.5 m"
      ],
      "correct": 2,
      "explanation": "The 0.4 s is a round trip; one-way distance =330×0.4/2=66 m.",
      "source": {
        "family": "Waves, optics and atoms",
        "pages": "39–41",
        "scope": "syllabus-overlap",
        "reference": "UAT-UK ESAT 2026 content specification",
        "scopeText": "Selected topic; original independent practice, not an official test item"
      }
    }
  ]
};
