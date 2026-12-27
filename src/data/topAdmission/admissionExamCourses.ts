// Original Tayanch lessons and exercises based on published official admission and preparation resources.
// Source scope and current exam format are stated separately for each course.
import type { ExamPrep } from './imtihonlar.ts';
export const ADDITIONAL_EXAM_COURSES: readonly ExamPrep[] = [
  {
    "id": "debrecen-math-physics",
    "grantSlug": "stipendium-hungaricum",
    "title": "University of Debrecen Mathematics & Physics",
    "badge": "Official topic list and samples checked",
    "description": "Prepare in English for the Civil Engineering BSc's mathematics and physics entrance examinations. Learn the published non-medical topics with original interactive questions and a balanced mixed practice.",
    "officialNote": "The official Civil Engineering BSc page requires online mathematics and physics entrance examinations and B2 English. The university describes online written tests and oral interviews. The topic list and samples are for non-medical BSc applicants. The current exam invitation governs exact format, timing, pass mark and permitted resources; these are not established by the sample. Scholarship and self-financed procedures differ; this practice makes no funding or application-fee claim.",
    "sources": [
      {
        "title": "Civil Engineering BSc admission requirements",
        "url": "https://edu.unideb.hu/p/civil-engineering-bsc",
        "checked": "2026-12-27"
      },
      {
        "title": "Official non-medical exam topic and sample index",
        "url": "https://edu.unideb.hu/p/exam-topics-and-sample-tests",
        "checked": "2026-12-27"
      },
      {
        "title": "Mathematics entrance topic list",
        "url": "https://edu.unideb.hu/tartalom/downloads/Examtopics/Mathematics/Admission%20Requirements-Mathematics.pdf",
        "checked": "2026-12-27"
      },
      {
        "title": "Non-medical physics topic summary",
        "url": "https://edu.unideb.hu/tartalom/dok/physics-szakirodalom_1_1.pdf",
        "checked": "2026-12-27"
      },
      {
        "title": "Official mathematics sample",
        "url": "https://edu.unideb.hu/tartalom/dok/mathematics_1_1.pdf",
        "checked": "2026-12-27"
      },
      {
        "title": "Official physics sample",
        "url": "https://edu.unideb.hu/tartalom/dok/physics_1_1.pdf",
        "checked": "2026-12-27"
      }
    ],
    "groups": [
      {
        "id": "de-algebra",
        "title": "Mathematics: foundations and equations",
        "units": [
          {
            "id": "de-numbers",
            "title": "Numbers, sets and algebraic fluency",
            "topics": "Sets; equivalent transformations; logarithm properties; number theory; fractions and powers",
            "lesson": "An intersection contains only elements common to both sets. Use a common denominator for fraction addition, reciprocal rules for negative powers, and factor before cancellation. Logarithms invert positive-base exponentiation. The Euclidean algorithm preserves the gcd when subtracting multiples.",
            "worked": {
              "prompt": "Find gcd(42,30) and 3/4−1/6.",
              "solution": "gcd(42,30)=gcd(30,12)=gcd(12,6)=6. For subtraction, 9/12−2/12=7/12."
            },
            "practice": {
              "prompt": "Simplify 3⁻² and log₂(32).",
              "solution": "3⁻²=1/9; log₂(32)=5 since 2⁵=32."
            }
          },
          {
            "id": "de-equations",
            "title": "Equations and inequalities",
            "topics": "Linear/quadratic equations; systems; absolute value; radical/exponential/log equations; inequalities",
            "lesson": "Keep operations equivalent and note restrictions before solving. Factoring a quadratic sets each factor to zero; squaring a radical equation can introduce extra solutions. A log needs positive arguments. Multiplying an inequality by a negative reverses its direction.",
            "worked": {
              "prompt": "Solve √(x+5)=3 and 2x−5≤1.",
              "solution": "The radical equation gives x+5=9, x=4, checked in the original. The inequality gives 2x≤6, x≤3."
            },
            "practice": {
              "prompt": "Solve 2^(x−1)=8 and x²−9x+20=0.",
              "solution": "x−1=3, x=4. Factor (x−4)(x−5), so x=4 or 5."
            }
          },
          {
            "id": "de-graphs",
            "title": "Functions and graphs",
            "topics": "Graphing functions; extrema; domain",
            "lesson": "Locate intercepts by setting a coordinate to zero. In vertex form a(x−h)²+k, the vertex is (h,k); a determines opening. A real square-root function needs a nonnegative radicand.",
            "worked": {
              "prompt": "Describe y=2(x−1)²−8, including intercepts.",
              "solution": "Vertex (1,−8), opens upward. y=0 requires (x−1)²=4, so x=−1,3."
            },
            "practice": {
              "prompt": "Find domain of g(x)=1/(x+7) and its vertical asymptote.",
              "solution": "All real x except −7; vertical asymptote x=−7."
            }
          }
        ]
      },
      {
        "id": "de-geo-discrete",
        "title": "Mathematics: geometry and discrete topics",
        "units": [
          {
            "id": "de-geometry",
            "title": "Geometry, trigonometry and vectors",
            "topics": "Plane geometry; surface area and volume; vectors; coordinate geometry; trig identities",
            "lesson": "Use the relevant perpendicular height for area. Right triangles satisfy Pythagoras and sine/cosine ratios. Vector subtraction gives displacement; coordinates average for midpoint. A circle uses center and squared radius.",
            "worked": {
              "prompt": "Find distance between (1,2) and (5,5), then midpoint.",
              "solution": "Distance √(16+9)=5; midpoint (3,3.5)."
            },
            "practice": {
              "prompt": "A cylinder has radius 2 and height 5. Find its volume.",
              "solution": "V=πr²h=20π cubic units."
            }
          },
          {
            "id": "de-discrete",
            "title": "Sequences, counting and graph theory",
            "topics": "Arithmetic/geometric progressions; induction; combinations; graph theory; permutations",
            "lesson": "Arithmetic sequences add a constant difference; geometric sequences multiply by a constant ratio. Count ordered and unordered choices differently. Induction proves the first case and a step to the next. Vertex degree counts incident edges.",
            "worked": {
              "prompt": "Find the fourth term and sum of 2,5,8,11,… through four terms.",
              "solution": "Fourth term 11; sum 2+5+8+11=26."
            },
            "practice": {
              "prompt": "Choose 2 from 8 different items, order irrelevant.",
              "solution": "C(8,2)=8×7/2=28."
            }
          }
        ]
      },
      {
        "id": "de-physics",
        "title": "Physics: motion, energy and rotation",
        "units": [
          {
            "id": "de-motion",
            "title": "Kinematics and forces",
            "topics": "SI units; motion; vectors; Newton's laws; gravity; friction; tension; circular motion",
            "lesson": "Use a consistent coordinate sign. For constant acceleration, v=v₀+at and s=v₀t+½at². Net force is ma; static friction adjusts up to its maximum, kinetic friction is μkN. Circular acceleration points inward.",
            "worked": {
              "prompt": "On a flat ideal surface a 5 kg object has net force 15 N. From rest, find speed in 4 s.",
              "solution": "a=15/5=3 m/s²; v=0+3×4=12 m/s."
            },
            "practice": {
              "prompt": "A point travels one lap of radius 2 m in 4 s. Find speed.",
              "solution": "v=2πr/T=π m/s."
            }
          },
          {
            "id": "de-energy",
            "title": "Energy, rotation and equilibrium",
            "topics": "Work-energy; spring sample; angular motion; torque; center of mass; inertia",
            "lesson": "Work by a constant force is Fs cosθ. Net work changes kinetic energy. Rotational equivalents include θ=ω₀t+½αt², τ=Iα. A body in ideal static equilibrium has zero net force and torque; use simplified classroom models only.",
            "worked": {
              "prompt": "A frictionless cart of mass 2 kg moves at 3 m/s. A net 7 J of work is done. Find final kinetic energy.",
              "solution": "Initial KE=½×2×9=9 J. Add 7 J to get 16 J."
            },
            "practice": {
              "prompt": "Two point masses 1 kg at x=0 and 3 kg at x=4. Find center of mass.",
              "solution": "(1×0+3×4)/(1+3)=3 m."
            }
          }
        ]
      }
    ],
    "topicQuestions": [
      {
        "id": "de-m01",
        "topic": "de-numbers",
        "question": "A={−3,−1,0,2}, B={−1,1,2,4}. What is A∩B?",
        "options": [
          "{−3,0,1,4}",
          "{−1,2}",
          "{−3,−1,0,1,2,4}",
          "{0,4}"
        ],
        "correct": 1,
        "explanation": "The common members are −1 and 2; this is intersection, not union.",
        "source": {
          "family": "Set theory",
          "pages": "math syllabus p1",
          "scope": "syllabus-overlap",
          "reference": "Debrecen math syllabus p1",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-m02",
        "topic": "de-numbers",
        "question": "Which equation has exactly the same solutions as 2(x−4)=10?",
        "options": [
          "x−4=10",
          "x=7",
          "x−4=5",
          "2x−4=18"
        ],
        "correct": 2,
        "explanation": "Divide both sides by nonzero 2 to obtain x−4=5.",
        "source": {
          "family": "Equivalent transformations",
          "pages": "math syllabus p1",
          "scope": "syllabus-overlap",
          "reference": "Debrecen math syllabus p1",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-m03",
        "topic": "de-numbers",
        "question": "Evaluate log₅(125)−log₅(5).",
        "options": [
          "2",
          "3",
          "4",
          "24"
        ],
        "correct": 0,
        "explanation": "The logarithms are 3 and 1, so the difference is 2.",
        "source": {
          "family": "Logarithm properties",
          "pages": "math syllabus p1",
          "scope": "syllabus-overlap",
          "reference": "Debrecen math syllabus p1",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-m04a",
        "topic": "de-equations",
        "question": "Solve 3(2x−1)=2(x+5).",
        "options": [
          "13/2",
          "7/4",
          "4/13",
          "13/4"
        ],
        "correct": 3,
        "explanation": "Expand 6x−3=2x+10, so 4x=13.",
        "source": {
          "family": "Linear equations",
          "pages": "math syllabus p1",
          "scope": "syllabus-overlap",
          "reference": "Debrecen math syllabus p1",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-m04b",
        "topic": "de-equations",
        "question": "Solve x²−x−12=0.",
        "options": [
          "{−4,3}",
          "{−3,4}",
          "{−12,1}",
          "{3,4}"
        ],
        "correct": 1,
        "explanation": "Factor (x−4)(x+3)=0.",
        "source": {
          "family": "Quadratic equations",
          "pages": "math syllabus p1",
          "scope": "syllabus-overlap",
          "reference": "Debrecen math syllabus p1",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-m04c",
        "topic": "de-equations",
        "question": "Solve 2x+y=11 and x−y=1.",
        "options": [
          "(3,4)",
          "(5,1)",
          "(4,3)",
          "(6,−1)"
        ],
        "correct": 2,
        "explanation": "Add equations: 3x=12, x=4; then y=3.",
        "source": {
          "family": "Systems",
          "pages": "math syllabus p1",
          "scope": "syllabus-overlap",
          "reference": "Debrecen math syllabus p1",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-m05",
        "topic": "de-equations",
        "question": "Solve |3x−2|=7.",
        "options": [
          "{−5/3,3}",
          "{−3,5/3}",
          "{−7/3,3}",
          "{3}"
        ],
        "correct": 0,
        "explanation": "3x−2=±7, giving x=3 or −5/3.",
        "source": {
          "family": "Absolute value",
          "pages": "math syllabus p1",
          "scope": "syllabus-overlap",
          "reference": "Debrecen math syllabus p1",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-m06",
        "topic": "de-equations",
        "question": "Solve √(2x+8)=x over the reals.",
        "options": [
          "{−2,4}",
          "{−2}",
          "{0}",
          "{4}"
        ],
        "correct": 3,
        "explanation": "x≥0. Squaring gives (x−4)(x+2)=0. −2 violates the original RHS sign.",
        "source": {
          "family": "Radical equations",
          "pages": "math syllabus p1",
          "scope": "syllabus-overlap",
          "reference": "Debrecen math syllabus p1",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-m07a",
        "topic": "de-equations",
        "question": "Solve 3^(2x−1)=27.",
        "options": [
          "3",
          "2",
          "1",
          "4"
        ],
        "correct": 1,
        "explanation": "Since 27=3³, 2x−1=3, so x=2.",
        "source": {
          "family": "Exponential equations",
          "pages": "math syllabus p1",
          "scope": "syllabus-overlap",
          "reference": "Debrecen math syllabus p1",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-m07b",
        "topic": "de-equations",
        "question": "Solve log₂(x−1)+log₂(x+1)=3.",
        "options": [
          "{−3,3}",
          "{2}",
          "{3}",
          "{4}"
        ],
        "correct": 2,
        "explanation": "The domain is x>1. Combine logs to log₂(x²−1)=3; x²=9, only 3.",
        "source": {
          "family": "Logarithmic equations",
          "pages": "math syllabus p1",
          "scope": "syllabus-overlap",
          "reference": "Debrecen math syllabus p1",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-m08",
        "topic": "de-equations",
        "question": "Solve −3≤2x+1<7.",
        "options": [
          "[−2,3)",
          "(−2,3]",
          "[−3,7)",
          "(−1,4)"
        ],
        "correct": 0,
        "explanation": "Subtract 1 and divide by positive 2; retain endpoint signs.",
        "source": {
          "family": "Inequalities",
          "pages": "math syllabus p1",
          "scope": "syllabus-overlap",
          "reference": "Debrecen math syllabus p1",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-m09",
        "topic": "de-graphs",
        "question": "For f(x)=−(x+2)²+9, which is the vertex and extremum?",
        "options": [
          "(2,9), minimum",
          "(−2,−9), maximum",
          "(2,−9), minimum",
          "(−2,9), maximum"
        ],
        "correct": 3,
        "explanation": "Vertex (−2,9); negative leading coefficient opens downward.",
        "source": {
          "family": "Graphing functions",
          "pages": "math syllabus p1",
          "scope": "syllabus-overlap",
          "reference": "Debrecen math syllabus p1",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-m10",
        "topic": "de-geometry",
        "question": "A right triangle has perpendicular sides 5 cm and 12 cm. What are its hypotenuse and area?",
        "options": [
          "17cm,30cm²",
          "13cm,60cm²",
          "13cm,30cm²",
          "7cm,17cm²"
        ],
        "correct": 2,
        "explanation": "Pythagoras gives √(25+144)=13; area ½×5×12=30.",
        "source": {
          "family": "Plane geometry",
          "pages": "math syllabus p1",
          "scope": "syllabus-overlap",
          "reference": "Debrecen math syllabus p1",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-m11",
        "topic": "de-geometry",
        "question": "A closed rectangular tank measures 2m×0.8m×1.5m. Find volume and total surface area.",
        "options": [
          "2.4m³,11.6m²",
          "2.4m³,5.8m²",
          "4.8m³,11.6m²",
          "11.6m³,2.4m²"
        ],
        "correct": 0,
        "explanation": "V=lwh=2.4; S=2(lw+lh+wh)=2(1.6+3+1.2)=11.6.",
        "source": {
          "family": "Volume and surface area",
          "pages": "math syllabus p1",
          "scope": "syllabus-overlap",
          "reference": "Debrecen math syllabus p1",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-m12",
        "topic": "de-geometry",
        "question": "For acute θ with sinθ=5/13, find cosθ and tanθ.",
        "options": [
          "5/12,12/13",
          "12/5,13/5",
          "12/13,12/5",
          "12/13,5/12"
        ],
        "correct": 3,
        "explanation": "cosθ=√(1−25/169)=12/13, positive for acute θ. tanθ=5/12.",
        "source": {
          "family": "Trigonometry",
          "pages": "math syllabus p1",
          "scope": "syllabus-overlap",
          "reference": "Debrecen math syllabus p1",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-m13",
        "topic": "de-geometry",
        "question": "A(−2,3), B(4,−5). Find vector AB, midpoint and length.",
        "options": [
          "(−6,8),(1,−1),10",
          "(6,−8),(1,−1),10",
          "(6,−8),(2,−2),14",
          "(2,−2),(1,−1),√8"
        ],
        "correct": 1,
        "explanation": "Subtract B−A for the vector, average coordinates for midpoint and use √(36+64)=10.",
        "source": {
          "family": "Vectors and coordinate geometry",
          "pages": "math syllabus p1",
          "scope": "syllabus-overlap",
          "reference": "Debrecen math syllabus p1",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-m14a",
        "topic": "de-discrete",
        "question": "First term 7, common difference 4. Find the sum of first 8 terms.",
        "options": [
          "35",
          "140",
          "168",
          "176"
        ],
        "correct": 2,
        "explanation": "The eighth term is 35; average endpoints 21 and multiply by 8 to obtain 168.",
        "source": {
          "family": "Arithmetic progression",
          "pages": "math syllabus p1",
          "scope": "syllabus-overlap",
          "reference": "Debrecen math syllabus p1",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-m14b",
        "topic": "de-discrete",
        "question": "Find the sum of first 6 terms of 3,6,12,…",
        "options": [
          "189",
          "96",
          "192",
          "93"
        ],
        "correct": 0,
        "explanation": "Use 3(2⁶−1)/(2−1)=189.",
        "source": {
          "family": "Geometric progression",
          "pages": "math syllabus p1",
          "scope": "syllabus-overlap",
          "reference": "Debrecen math syllabus p1",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-m15",
        "topic": "de-discrete",
        "question": "To prove 1+3+…+(2n−1)=n², assume the statement for n=k. Which step establishes n=k+1?",
        "options": [
          "k²+2k=k²−1",
          "k²+(2k−1)=(k+1)²",
          "k²+1=(k+1)²",
          "k²+(2k+1)=(k+1)²"
        ],
        "correct": 3,
        "explanation": "The next odd term is 2(k+1)−1=2k+1. The base n=1 is true.",
        "source": {
          "family": "Induction",
          "pages": "math syllabus p1",
          "scope": "syllabus-overlap",
          "reference": "Debrecen math syllabus p1",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-m16",
        "topic": "de-discrete",
        "question": "Choose three different equipment labels from seven; order does not matter. How many choices?",
        "options": [
          "210",
          "35",
          "21",
          "343"
        ],
        "correct": 1,
        "explanation": "C(7,3)=7·6·5/(3·2·1)=35.",
        "source": {
          "family": "Combinatorics",
          "pages": "math syllabus p1",
          "scope": "syllabus-overlap",
          "reference": "Debrecen math syllabus p1",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-m17",
        "topic": "de-discrete",
        "question": "A connected undirected graph has edges AB,AC,BC,CD. Which vertices have odd degree?",
        "options": [
          "A and B",
          "A and D",
          "C and D",
          "B and C"
        ],
        "correct": 2,
        "explanation": "Degrees A2, B2, C3, D1; only C,D are odd.",
        "source": {
          "family": "Graph theory",
          "pages": "math syllabus p1",
          "scope": "syllabus-overlap",
          "reference": "Debrecen math syllabus p1",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-m18",
        "topic": "de-numbers",
        "question": "What is gcd(84,126)?",
        "options": [
          "42",
          "21",
          "14",
          "252"
        ],
        "correct": 0,
        "explanation": "126−84=42 and 84 is divisible by 42.",
        "source": {
          "family": "Number theory",
          "pages": "math syllabus p1",
          "scope": "syllabus-overlap",
          "reference": "Debrecen math syllabus p1",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-s01",
        "topic": "de-numbers",
        "question": "Evaluate 5/8+7/12.",
        "options": [
          "29/24",
          "12/20",
          "1/24",
          "23/24"
        ],
        "correct": 0,
        "explanation": "Common denominator 24 gives (15+14)/24=29/24.",
        "source": {
          "family": "Fractions",
          "pages": "math sample p1",
          "scope": "supplementary-extension",
          "reference": "Debrecen math sample p1",
          "scopeText": "Observed sample topic; not a separate requirement"
        }
      },
      {
        "id": "de-s02",
        "topic": "de-numbers",
        "question": "Evaluate 2⁻³+4⁻².",
        "options": [
          "1/4",
          "3/16",
          "3/8",
          "−3/16"
        ],
        "correct": 1,
        "explanation": "The reciprocals are 1/8+1/16=3/16.",
        "source": {
          "family": "Negative powers",
          "pages": "math sample p1",
          "scope": "supplementary-extension",
          "reference": "Debrecen math sample p1",
          "scopeText": "Observed sample topic; not a separate requirement"
        }
      },
      {
        "id": "de-s03",
        "topic": "de-numbers",
        "question": "Simplify (x²−16)/(x−4)−x, with x≠4.",
        "options": [
          "x+4",
          "−4",
          "4",
          "0"
        ],
        "correct": 2,
        "explanation": "Factor numerator (x−4)(x+4), cancel nonzero factor and subtract x. x=4 is excluded.",
        "source": {
          "family": "Rational simplification",
          "pages": "math sample p1",
          "scope": "supplementary-extension",
          "reference": "Debrecen math sample p1",
          "scopeText": "Observed sample topic; not a separate requirement"
        }
      },
      {
        "id": "de-s04",
        "topic": "de-numbers",
        "question": "A fictional order valued 280 currency units is reduced to 224. What is the percentage decrease?",
        "options": [
          "25%",
          "56%",
          "80%",
          "20%"
        ],
        "correct": 3,
        "explanation": "(280−224)/280×100=20% of the original.",
        "source": {
          "family": "Percent",
          "pages": "math sample p2",
          "scope": "supplementary-extension",
          "reference": "Debrecen math sample p2",
          "scopeText": "Observed sample topic; not a separate requirement"
        }
      },
      {
        "id": "de-s05",
        "topic": "de-numbers",
        "question": "Rationalize 6/(√11+√5).",
        "options": [
          "√11−√5",
          "√11+√5",
          "(√11−√5)/6",
          "6√11−6√5"
        ],
        "correct": 0,
        "explanation": "Multiply by conjugate. Denominator 11−5=6 cancels numerator 6.",
        "source": {
          "family": "Rationalization",
          "pages": "math sample p2",
          "scope": "supplementary-extension",
          "reference": "Debrecen math sample p2",
          "scopeText": "Observed sample topic; not a separate requirement"
        }
      },
      {
        "id": "de-s06",
        "topic": "de-equations",
        "question": "Solve x⁴−7x²+12=0 over reals.",
        "options": [
          "{2,√3}",
          "{−2,−√3,√3,2}",
          "{−4,−3,3,4}",
          "{−2,2}"
        ],
        "correct": 1,
        "explanation": "Let t=x², then (t−3)(t−4)=0. Take both square-root signs.",
        "source": {
          "family": "Quadratic in form",
          "pages": "math sample p3",
          "scope": "supplementary-extension",
          "reference": "Debrecen math sample p3",
          "scopeText": "Observed sample topic; not a separate requirement"
        }
      },
      {
        "id": "de-s07",
        "topic": "de-graphs",
        "question": "Find the real domain of f(x)=√(5−x).",
        "options": [
          "(5,∞)",
          "[5,∞)",
          "(−∞,5]",
          "(−∞,5)"
        ],
        "correct": 2,
        "explanation": "Require 5−x≥0, including 5.",
        "source": {
          "family": "Domain",
          "pages": "math sample p3",
          "scope": "supplementary-extension",
          "reference": "Debrecen math sample p3",
          "scopeText": "Observed sample topic; not a separate requirement"
        }
      },
      {
        "id": "de-s08",
        "topic": "de-equations",
        "question": "Solve (x+1)/(x−4)<0.",
        "options": [
          "(−∞,−1)∪(4,∞)",
          "[−1,4)",
          "(−1,4]",
          "(−1,4)"
        ],
        "correct": 3,
        "explanation": "Opposite signs between −1 and 4. Exclude numerator zero and undefined denominator.",
        "source": {
          "family": "Rational inequalities",
          "pages": "math sample p3",
          "scope": "supplementary-extension",
          "reference": "Debrecen math sample p3",
          "scopeText": "Observed sample topic; not a separate requirement"
        }
      },
      {
        "id": "de-s09",
        "topic": "de-geometry",
        "question": "Which circle has center (−3,2), radius 4?",
        "options": [
          "(x+3)²+(y−2)²=16",
          "(x−3)²+(y+2)²=16",
          "(x+3)²+(y−2)²=4",
          "(x+2)²+(y−3)²=16"
        ],
        "correct": 0,
        "explanation": "Center signs opposite; right side is r².",
        "source": {
          "family": "Circle equation",
          "pages": "math sample p4",
          "scope": "supplementary-extension",
          "reference": "Debrecen math sample p4",
          "scopeText": "Observed sample topic; not a separate requirement"
        }
      },
      {
        "id": "de-s10",
        "topic": "de-geometry",
        "question": "A line has slope −2 and passes through (3,1). Which is its equation?",
        "options": [
          "y=−2x+1",
          "y=−2x+7",
          "y=2x−5",
          "y=−2x−7"
        ],
        "correct": 1,
        "explanation": "y−1=−2(x−3); rearrange to y=−2x+7.",
        "source": {
          "family": "Equation of a line",
          "pages": "math sample p4",
          "scope": "supplementary-extension",
          "reference": "Debrecen math sample p4",
          "scopeText": "Observed sample topic; not a separate requirement"
        }
      },
      {
        "id": "de-s11",
        "topic": "de-discrete",
        "question": "A four-symbol code uses six distinct symbols, no repeat. How many codes?",
        "options": [
          "24",
          "15",
          "360",
          "1296"
        ],
        "correct": 2,
        "explanation": "There are 6·5·4·3=360 ordered possibilities.",
        "source": {
          "family": "Permutations",
          "pages": "math sample p5",
          "scope": "supplementary-extension",
          "reference": "Debrecen math sample p5",
          "scopeText": "Observed sample topic; not a separate requirement"
        }
      },
      {
        "id": "de-s12",
        "topic": "de-geometry",
        "question": "For cosθ≠0, simplify (1−sin²θ)/cos²θ.",
        "options": [
          "tan²θ",
          "0",
          "1",
          "cosθ"
        ],
        "correct": 2,
        "explanation": "1−sin²θ=cos²θ, which cancels with the nonzero denominator.",
        "source": {
          "family": "Trigonometric identity",
          "pages": "math sample p4",
          "scope": "supplementary-extension",
          "reference": "Debrecen math sample p4",
          "scopeText": "Observed sample topic; not a separate requirement"
        }
      },
      {
        "id": "de-p01",
        "topic": "de-motion",
        "question": "Convert 2.5 g/cm³ to kg/m³.",
        "options": [
          "25",
          "2500",
          "0.0025",
          "250"
        ],
        "correct": 1,
        "explanation": "1 g=10⁻³kg and 1 cm³=10⁻⁶m³. Multiply by 1000.",
        "source": {
          "family": "SI conversion",
          "pages": "physics topics p5",
          "scope": "syllabus-overlap",
          "reference": "Debrecen physics topics p5",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-p02",
        "topic": "de-motion",
        "question": "A robot moves 3 m east then 4 m north over 5 s. What are its net displacement magnitude and average velocity magnitude?",
        "options": [
          "7m,1.4m/s",
          "4m,0.8m/s",
          "5m,1m/s",
          "5m,1.4m/s"
        ],
        "correct": 2,
        "explanation": "Vector magnitude √(3²+4²)=5. Average velocity magnitude=5/5=1, not distance/time.",
        "source": {
          "family": "Displacement and average velocity",
          "pages": "physics topics p2",
          "scope": "syllabus-overlap",
          "reference": "Debrecen physics topics p2",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-p03",
        "topic": "de-motion",
        "question": "East is positive. Velocity changes from −3 m/s to −9 m/s in 2 s. Average acceleration?",
        "options": [
          "−3m/s²",
          "+3m/s²",
          "−6m/s²",
          "+6m/s²"
        ],
        "correct": 0,
        "explanation": "Δv=−6 m/s; divide by 2 s. Acceleration is westward.",
        "source": {
          "family": "Acceleration sign",
          "pages": "physics topics p2; sample p1",
          "scope": "syllabus-overlap",
          "reference": "Debrecen physics topics p2; sample p1",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-p04",
        "topic": "de-motion",
        "question": "An object is dropped from rest, g=10m/s². How long to fall 20m and what is its speed then, ignoring drag?",
        "options": [
          "4s,40m/s",
          "2s,10m/s",
          "1s,20m/s",
          "2s,20m/s"
        ],
        "correct": 3,
        "explanation": "20=½·10t², t=2. v=gt=20.",
        "source": {
          "family": "Free fall",
          "pages": "physics topics p2; sample p1",
          "scope": "syllabus-overlap",
          "reference": "Debrecen physics topics p2; sample p1",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-p05",
        "topic": "de-motion",
        "question": "A ball starts at the origin with horizontal velocity 3m/s and vertical velocity 4m/s upward. Assume it remains in free flight for 2s, g=10m/s², no drag. Where is it at t=2s?",
        "options": [
          "(6,−12)m",
          "(6,8)m",
          "(−12,6)m",
          "(3,−16)m"
        ],
        "correct": 0,
        "explanation": "x=3×2=6; y=4×2−½×10×4=−12. Negative y means below release level.",
        "source": {
          "family": "Two-dimensional motion",
          "pages": "physics topics p2",
          "scope": "syllabus-overlap",
          "reference": "Debrecen physics topics p2",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-p06",
        "topic": "de-motion",
        "question": "Two frictionless toy carts of masses 2kg and 6kg push on each other through an ideal spring. At one instant, which statement is correct?",
        "options": [
          "Heavier cart force three times larger",
          "Both forces equal in magnitude and opposite; lighter cart acceleration three times larger",
          "Both accelerations equal",
          "Lighter cart force three times larger"
        ],
        "correct": 1,
        "explanation": "Equal and opposite forces are a third-law pair. With the same force, a=F/m gives ratio 6/2=3.",
        "source": {
          "family": "Newton's third law",
          "pages": "physics topics p3",
          "scope": "syllabus-overlap",
          "reference": "Debrecen physics topics p3",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-p07",
        "topic": "de-motion",
        "question": "A 10kg calibration mass is placed in gravity g=1.6m/s². Its mass and weight?",
        "options": [
          "6.25kg,16N",
          "10kg,6.25N",
          "10kg,16N",
          "16kg,10N"
        ],
        "correct": 2,
        "explanation": "Mass is unchanged; weight mg=16N.",
        "source": {
          "family": "Mass and weight",
          "pages": "physics topics p3",
          "scope": "syllabus-overlap",
          "reference": "Debrecen physics topics p3",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-p08",
        "topic": "de-motion",
        "question": "A stationary block has normal force 50N, μs=0.4. A horizontal 12N force is applied. What is static friction magnitude?",
        "options": [
          "20N",
          "8N",
          "0N",
          "12N"
        ],
        "correct": 3,
        "explanation": "Maximum static friction is 20N; actual friction adjusts to oppose 12N.",
        "source": {
          "family": "Static friction",
          "pages": "physics topics p4",
          "scope": "syllabus-overlap",
          "reference": "Debrecen physics topics p4",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-p09",
        "topic": "de-motion",
        "question": "A sliding 8kg object has normal force 80N and μk=0.2. Forward pull 30N. Acceleration along the surface?",
        "options": [
          "1.75m/s²",
          "2m/s²",
          "3.75m/s²",
          "5.75m/s²"
        ],
        "correct": 0,
        "explanation": "Kinetic friction=16N; net=14N; a=14/8=1.75m/s².",
        "source": {
          "family": "Kinetic friction",
          "pages": "physics topics p4",
          "scope": "syllabus-overlap",
          "reference": "Debrecen physics topics p4",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-p10",
        "topic": "de-motion",
        "question": "Two identical vertical cords symmetrically support a stationary body weighing 90N. What is the tension in each cord?",
        "options": [
          "90N",
          "45N",
          "180N",
          "0N"
        ],
        "correct": 1,
        "explanation": "Vertical forces balance. By symmetry 2T=90N, so each is 45N.",
        "source": {
          "family": "Tension and equilibrium",
          "pages": "physics topics p4",
          "scope": "syllabus-overlap",
          "reference": "Debrecen physics topics p4",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-p11",
        "topic": "de-motion",
        "question": "A small 0.4kg marker moves uniformly on a circular platform of radius 0.75m, angular speed 2rad/s. Find speed, centripetal acceleration and inward net force.",
        "options": [
          "1.5m/s,3m/s²,1.2N",
          "3m/s,1.5m/s²,0.6N",
          "1.5m/s,2m/s²,0.8N",
          "0.75m/s,3m/s²,3N"
        ],
        "correct": 0,
        "explanation": "v=rω=1.5, ac=rω²=3, F=mac=1.2 inward.",
        "source": {
          "family": "Uniform circular motion",
          "pages": "physics topics p5",
          "scope": "syllabus-overlap",
          "reference": "Debrecen physics topics p5",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-p12",
        "topic": "de-energy",
        "question": "A constant 40N force acts 60° from a straight 5m displacement. Work by the force?",
        "options": [
          "200J",
          "100J",
          "40J",
          "50J"
        ],
        "correct": 1,
        "explanation": "W=Fs cos60°=40×5×0.5=100J.",
        "source": {
          "family": "Angled work",
          "pages": "physics topics p6; sample p2",
          "scope": "syllabus-overlap",
          "reference": "Debrecen physics topics p6; sample p2",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-p13",
        "topic": "de-energy",
        "question": "A 3kg object speeds from 4 to 8 m/s. What is the net work?",
        "options": [
          "24J",
          "96J",
          "72J",
          "48J"
        ],
        "correct": 2,
        "explanation": "ΔKE=½×3(64−16)=72J.",
        "source": {
          "family": "Work and kinetic energy",
          "pages": "physics topics p6; sample p2",
          "scope": "syllabus-overlap",
          "reference": "Debrecen physics topics p6; sample p2",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-p14",
        "topic": "de-energy",
        "question": "A small object starts from rest and falls 4.5m, no air resistance, g=10m/s². Final speed?",
        "options": [
          "45m/s",
          "9m/s",
          "√45m/s",
          "3√10m/s"
        ],
        "correct": 3,
        "explanation": "mgh=½mv², so v=√(2×10×4.5)=√90=3√10.",
        "source": {
          "family": "Energy conservation",
          "pages": "physics topics p6",
          "scope": "syllabus-overlap",
          "reference": "Debrecen physics topics p6",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-p15",
        "topic": "de-energy",
        "question": "An ideal spring k=250N/m is compressed 0.12m. How much energy is stored?",
        "options": [
          "1.8J",
          "3.6J",
          "15J",
          "30J"
        ],
        "correct": 0,
        "explanation": "E=½kx²=½×250×0.0144=1.8J.",
        "source": {
          "family": "Spring energy",
          "pages": "physics sample p3",
          "scope": "supplementary-extension",
          "reference": "Debrecen physics sample p3",
          "scopeText": "Observed sample topic; not a separate requirement"
        }
      },
      {
        "id": "de-p16",
        "topic": "de-energy",
        "question": "ω₀=2rad/s, constant α=1.5rad/s², time 4s. Final angular velocity and displacement?",
        "options": [
          "6rad/s,16rad",
          "8rad/s,20rad",
          "8rad/s,32rad",
          "2rad/s,12rad"
        ],
        "correct": 1,
        "explanation": "ω=2+1.5×4=8; θ=2×4+½×1.5×16=20.",
        "source": {
          "family": "Angular kinematics",
          "pages": "physics topics p7",
          "scope": "syllabus-overlap",
          "reference": "Debrecen physics topics p7",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-p17",
        "topic": "de-energy",
        "question": "A point 0.4m from the rotation axis turns through 5rad under angular acceleration 3rad/s². Arc length and tangential acceleration magnitude?",
        "options": [
          "0.08m,7.5m/s²",
          "2m,3m/s²",
          "2m,1.2m/s²",
          "5m,0.4m/s²"
        ],
        "correct": 2,
        "explanation": "s=rθ=2m and aₜ=rα=1.2m/s².",
        "source": {
          "family": "Tangential motion",
          "pages": "physics topics p7",
          "scope": "syllabus-overlap",
          "reference": "Debrecen physics topics p7",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-p18",
        "topic": "de-energy",
        "question": "An idealized uniform 6m classroom model bar weighs 60N, supported at both ends. Downward model loads 80N at 1.5m and 40N at 4.5m from the left. What are the upward left and right reactions?",
        "options": [
          "90N,90N",
          "80N,100N",
          "120N,60N",
          "100N,80N"
        ],
        "correct": 3,
        "explanation": "Moments about left: 6Rright=80×1.5+40×4.5+60×3=480, hence right=80N. Total=180N, left=100N. Ideal classroom model only.",
        "source": {
          "family": "Rigid-body equilibrium",
          "pages": "physics topics p8; sample p3",
          "scope": "syllabus-overlap",
          "reference": "Debrecen physics topics p8; sample p3",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-p19",
        "topic": "de-energy",
        "question": "Point masses 2kg at x=0.5m and 3kg at x=2m, in uniform gravity. Center coordinate?",
        "options": [
          "1.4m",
          "1.25m",
          "2.5m",
          "3.5m"
        ],
        "correct": 0,
        "explanation": "Weighted mean (2×0.5+3×2)/5=7/5=1.4m.",
        "source": {
          "family": "Center of gravity",
          "pages": "physics topics p8",
          "scope": "syllabus-overlap",
          "reference": "Debrecen physics topics p8",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-p20",
        "topic": "de-energy",
        "question": "Two point masses 0.5kg at radius 1m and 1.5kg at 2m rotate rigidly about the same axis. Negligible connector mass; net torque 13N·m. Find I and angular acceleration.",
        "options": [
          "3.5kg·m²,3.71rad/s²",
          "6.5kg·m²,2rad/s²",
          "6.5kg·m²,13rad/s²",
          "2kg·m²,6.5rad/s²"
        ],
        "correct": 1,
        "explanation": "I=Σmr²=0.5+1.5×4=6.5. α=τ/I=2.",
        "source": {
          "family": "Inertia and angular acceleration",
          "pages": "physics topics p8",
          "scope": "syllabus-overlap",
          "reference": "Debrecen physics topics p8",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-p21",
        "topic": "de-energy",
        "question": "A force of 30N acts at 30° to a radius of 0.6m from a pivot. Torque magnitude?",
        "options": [
          "18N·m",
          "15N·m",
          "9N·m",
          "0N·m"
        ],
        "correct": 2,
        "explanation": "τ=rF sinθ=0.6×30×0.5=9N·m.",
        "source": {
          "family": "Torque",
          "pages": "physics topics p8",
          "scope": "syllabus-overlap",
          "reference": "Debrecen physics topics p8",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-p22",
        "topic": "de-motion",
        "question": "Initial velocity (2,−1)m/s, final (−1,3)m/s. Which is the change vector and magnitude?",
        "options": [
          "(3,−4),5",
          "(−3,4),5",
          "(1,2),√5",
          "(−3,4),7"
        ],
        "correct": 1,
        "explanation": "Final minus initial=(−3,4); magnitude √(9+16)=5.",
        "source": {
          "family": "Velocity vector change",
          "pages": "physics topics p2; sample p1",
          "scope": "syllabus-overlap",
          "reference": "Debrecen physics topics p2; sample p1",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-p23",
        "topic": "de-motion",
        "question": "Two point masses are fixed; their separation doubles. What is the new gravitational force magnitude relative to original F?",
        "options": [
          "2F",
          "F/2",
          "4F",
          "F/4"
        ],
        "correct": 3,
        "explanation": "F∝1/r², so doubling distance quarters the force.",
        "source": {
          "family": "Universal gravitation",
          "pages": "physics topics p3",
          "scope": "syllabus-overlap",
          "reference": "Debrecen physics topics p3",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-p24",
        "topic": "de-motion",
        "question": "A point moves in a circle of radius 0.5m once every 2s. Speed?",
        "options": [
          "π/2m/s",
          "πm/s",
          "2πm/s",
          "1/πm/s"
        ],
        "correct": 0,
        "explanation": "v=2πr/T=π/2m/s.",
        "source": {
          "family": "Circular motion period",
          "pages": "physics topics p5",
          "scope": "syllabus-overlap",
          "reference": "Debrecen physics topics p5",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-p25",
        "topic": "de-energy",
        "question": "A model cart begins with mechanical energy 50J. Friction does −12J work; no other nonconservative work. Final mechanical energy?",
        "options": [
          "62J",
          "38J",
          "12J",
          "50J"
        ],
        "correct": 1,
        "explanation": "Wnc=Efinal−Einitial, so Efinal=50−12=38J.",
        "source": {
          "family": "Nonconservative work",
          "pages": "physics topics p6",
          "scope": "syllabus-overlap",
          "reference": "Debrecen physics topics p6",
          "scopeText": "Published topic list or summary"
        }
      },
      {
        "id": "de-x01",
        "topic": "de-numbers",
        "question": "A model supply budget is 160 currency units. It increases by 25%, then decreases by 10% of the increased amount. What are the final amount and net percentage change?",
        "options": [
          "180 units; +12.5%",
          "184 units; +15%",
          "176 units; +10%",
          "200 units; +25%"
        ],
        "correct": 0,
        "explanation": "Increase: 160×1.25=200; then 200×0.9=180. Net change 20/160=12.5%; percentages use different bases.",
        "source": {
          "family": "Repeated percentage change",
          "pages": "2",
          "scope": "supplementary-extension",
          "reference": "Debrecen mathematics sample p2",
          "scopeText": "Observed sample topic; not a separate requirement"
        }
      },
      {
        "id": "de-x02",
        "topic": "de-numbers",
        "question": "Given log₁₀(2)≈0.3010, what is log₁₀(200) correct to four decimal places?",
        "options": [
          "0.6020",
          "1.3010",
          "2.3010",
          "3.0100"
        ],
        "correct": 2,
        "explanation": "200=2×100, so log₁₀(200)=log₁₀(2)+log₁₀(100)=0.3010+2.",
        "source": {
          "family": "Log properties",
          "pages": "1",
          "scope": "syllabus-overlap",
          "reference": "Debrecen mathematics topic outline p1",
          "scopeText": "Published topic list or summary; original supplementary practice"
        }
      },
      {
        "id": "de-x03",
        "topic": "de-equations",
        "question": "Solve 1/(x−1)+1/(x+1)=3/4 over the real numbers.",
        "options": [
          "{−3,1/3}",
          "{−1/3,3}",
          "{−1,1}",
          "{3}"
        ],
        "correct": 1,
        "explanation": "Exclude x=±1. Multiply by 4(x²−1): 8x=3x²−3. Factor (3x+1)(x−3)=0; both −1/3 and 3 satisfy the original equation.",
        "source": {
          "family": "Rational equation via equivalent transformations",
          "pages": "1",
          "scope": "syllabus-overlap",
          "reference": "Debrecen mathematics topic outline p1 and sample p1",
          "scopeText": "Published topic list or summary; original supplementary practice"
        }
      },
      {
        "id": "de-x04",
        "topic": "de-equations",
        "question": "Solve |2x−1|=x+2 over the real numbers.",
        "options": [
          "{−3,1/3}",
          "{−1/3,1/2}",
          "{3}",
          "{−1/3,3}"
        ],
        "correct": 3,
        "explanation": "Require x≥−2. On x≥1/2, solve 2x−1=x+2 giving 3. On x<1/2, solve 1−2x=x+2 giving −1/3. Both meet their branch and substitute correctly.",
        "source": {
          "family": "Absolute-value equation with variable right side",
          "pages": "1",
          "scope": "syllabus-overlap",
          "reference": "Debrecen mathematics topic outline p1",
          "scopeText": "Published topic list or summary; original supplementary practice"
        }
      },
      {
        "id": "de-x05",
        "topic": "de-graphs",
        "question": "Find the real domain of g(x)=√(x+3)/(x−1).",
        "options": [
          "[−3,1)∪(1,∞)",
          "(−3,∞)",
          "[−3,∞)",
          "(−∞,1)∪(1,∞)"
        ],
        "correct": 0,
        "explanation": "The square root requires x≥−3, while the denominator excludes x=1. Include −3 and remove 1.",
        "source": {
          "family": "Domain with two restrictions",
          "pages": "1, 3",
          "scope": "syllabus-overlap",
          "reference": "Debrecen mathematics topic outline p1 and sample p3",
          "scopeText": "Published topic list or summary; original supplementary practice"
        }
      },
      {
        "id": "de-x06",
        "topic": "de-graphs",
        "question": "For y=|x−2|+3, which are its vertex and range?",
        "options": [
          "(−2,3) and [3,∞)",
          "(2,−3) and all real numbers",
          "(2,3) and [3,∞)",
          "(3,2) and [2,∞)"
        ],
        "correct": 2,
        "explanation": "|x−2| has its minimum 0 at x=2. Adding 3 shifts the vertex to (2,3); range starts at 3.",
        "source": {
          "family": "Graph transformation",
          "pages": "1",
          "scope": "syllabus-overlap",
          "reference": "Debrecen mathematics topic outline p1",
          "scopeText": "Published topic list or summary; original supplementary practice"
        }
      },
      {
        "id": "de-x07",
        "topic": "de-geometry",
        "question": "If θ is in quadrant II and cosθ=−3/5, find sinθ and tanθ.",
        "options": [
          "−4/5, 4/3",
          "4/5, −4/3",
          "4/5, 4/3",
          "−4/5, −4/3"
        ],
        "correct": 1,
        "explanation": "Sin is positive in quadrant II. sin²θ=1−9/25=16/25 so sinθ=4/5; tanθ=sinθ/cosθ=−4/3.",
        "source": {
          "family": "Trigonometric signs",
          "pages": "1, 4",
          "scope": "syllabus-overlap",
          "reference": "Debrecen mathematics topic outline p1 and sample p4",
          "scopeText": "Published topic list or summary; original supplementary practice"
        }
      },
      {
        "id": "de-x08",
        "topic": "de-geometry",
        "question": "Find the center and radius of x²+y²−4x+10y+13=0.",
        "options": [
          "(−2,5), 4",
          "(2,−5), 16",
          "(−2,5), √13",
          "(2,−5), 4"
        ],
        "correct": 3,
        "explanation": "Complete squares: (x−2)²+(y+5)²=4+25−13=16. Center (2,−5), radius 4.",
        "source": {
          "family": "Circle completion of square",
          "pages": "1, 4",
          "scope": "syllabus-overlap",
          "reference": "Debrecen mathematics topic outline p1 and sample p4",
          "scopeText": "Published topic list or summary; original supplementary practice"
        }
      },
      {
        "id": "de-x09",
        "topic": "de-discrete",
        "question": "A geometric progression has positive common ratio. Its second term is 6 and fifth term is 162. What is the fourth term?",
        "options": [
          "18",
          "54",
          "81",
          "486"
        ],
        "correct": 1,
        "explanation": "a₅/a₂=r³=27, so r=3. Fourth term is a₅/r=162/3=54.",
        "source": {
          "family": "Geometric progression with known terms",
          "pages": "1",
          "scope": "syllabus-overlap",
          "reference": "Debrecen mathematics topic outline p1",
          "scopeText": "Published topic list or summary; original supplementary practice"
        }
      },
      {
        "id": "de-x10",
        "topic": "de-discrete",
        "question": "A graph has undirected edges AB, AC, BD, CD, DE, with each edge length one. Find the shortest distance from A to E and number of distinct shortest paths.",
        "options": [
          "2 edges, 1 path",
          "3 edges, 1 path",
          "4 edges, 2 paths",
          "3 edges, 2 paths"
        ],
        "correct": 3,
        "explanation": "Both A–B–D–E and A–C–D–E have three edges. There is no direct edge A–D or A–E, and E can only be reached via D; hence exactly two shortest paths of length 3.",
        "source": {
          "family": "Shortest paths in an unweighted graph",
          "pages": "1",
          "scope": "syllabus-overlap",
          "reference": "Debrecen mathematics topic outline p1",
          "scopeText": "Published topic list or summary; original supplementary practice"
        }
      },
      {
        "id": "de-x11",
        "topic": "de-motion",
        "question": "An idealized 4 kg laboratory object is lifted by a vertical upward force of 50 N. Use g=10 m/s² and ignore other forces. What is its acceleration?",
        "options": [
          "2.5 m/s² upward",
          "12.5 m/s² upward",
          "2.5 m/s² downward",
          "10 m/s² downward"
        ],
        "correct": 0,
        "explanation": "Weight is 40 N downward; net force 10 N upward. Newton's second law gives a=10/4=2.5 m/s² upward.",
        "source": {
          "family": "Vertical force and weight",
          "pages": "3, 2",
          "scope": "syllabus-overlap",
          "reference": "Debrecen physics topic outline p3 and sample p2",
          "scopeText": "Published topic list or summary; original supplementary practice"
        }
      },
      {
        "id": "de-x12",
        "topic": "de-motion",
        "question": "A small object leaves a horizontal surface with horizontal speed 4 m/s from height 45 m above the ground. Use g=10 m/s² and ignore air resistance. Find time to ground and horizontal distance.",
        "options": [
          "4.5 s, 18 m",
          "3 s, 4 m",
          "3 s, 12 m",
          "9 s, 36 m"
        ],
        "correct": 2,
        "explanation": "Vertical motion starts with zero vertical velocity: 45=½·10 t², t=3 s. Horizontal velocity stays 4 m/s, giving 12 m before reaching the ground.",
        "source": {
          "family": "Two-dimensional motion independently",
          "pages": "2",
          "scope": "syllabus-overlap",
          "reference": "Debrecen physics topic outline p2",
          "scopeText": "Published topic list or summary; original supplementary practice"
        }
      },
      {
        "id": "de-x13",
        "topic": "de-energy",
        "question": "A model cart of mass 4 kg moves at 5 m/s and climbs a frictionless incline until momentarily at rest. Use g=10 m/s². How much higher is it at that point?",
        "options": [
          "2.5 m",
          "1.25 m",
          "5 m",
          "0.5 m"
        ],
        "correct": 1,
        "explanation": "Initial kinetic energy ½·4·5²=50 J becomes gravitational potential energy 4·10·h. Hence h=50/40=1.25 m.",
        "source": {
          "family": "Conservation of mechanical energy",
          "pages": "6",
          "scope": "syllabus-overlap",
          "reference": "Debrecen physics topic outline p6",
          "scopeText": "Published topic list or summary; original supplementary practice"
        }
      },
      {
        "id": "de-x14",
        "topic": "de-energy",
        "question": "An ideal light model bar is pivoted at its center. A downward 12 N force acts 0.2 m to the left of the pivot. What downward force 0.3 m to the right balances its torque?",
        "options": [
          "18 N",
          "12 N",
          "4 N",
          "8 N"
        ],
        "correct": 3,
        "explanation": "Left torque magnitude 12×0.2=2.4 N·m. Opposite right torque must equal it: F×0.3=2.4, so F=8 N. This is a classroom idealized torque exercise, not a real structural design.",
        "source": {
          "family": "Torque equilibrium",
          "pages": "8",
          "scope": "syllabus-overlap",
          "reference": "Debrecen physics topic outline p8",
          "scopeText": "Published topic list or summary; original supplementary practice"
        }
      }
    ],
    "mockQuestions": [
      {
        "id": "de01",
        "topic": "de-numbers",
        "question": "What is the least common multiple of 18 and 24?",
        "options": [
          "6",
          "48",
          "72",
          "432"
        ],
        "correct": 2,
        "explanation": "18=2×3² and 24=2³×3. LCM=2³×3²=72."
      },
      {
        "id": "de02",
        "topic": "de-equations",
        "question": "Solve √(3x+4)=x for real x.",
        "options": [
          "−1 and 4",
          "4 only",
          "−1 only",
          "No solution"
        ],
        "correct": 1,
        "explanation": "x≥0; squaring gives x²−3x−4=0, roots −1 and 4. Only 4 checks."
      },
      {
        "id": "de03",
        "topic": "de-equations",
        "question": "Solve x+2y=13 and 3x−y=4.",
        "options": [
          "(3,5)",
          "(4,4)",
          "(5,4)",
          "(1,6)"
        ],
        "correct": 0,
        "explanation": "From y=3x−4, first equation gives 7x−8=13, x=3 and y=5."
      },
      {
        "id": "de04",
        "topic": "de-graphs",
        "question": "Find the minimum value of f(x)=2(x−4)²−7.",
        "options": [
          "−4",
          "7",
          "4",
          "−7"
        ],
        "correct": 3,
        "explanation": "The squared term is nonnegative and zero at x=4, giving −7."
      },
      {
        "id": "de05",
        "topic": "de-geometry",
        "question": "A cone has radius 3 and height 4. What is its volume?",
        "options": [
          "36π",
          "12π",
          "9π",
          "24π"
        ],
        "correct": 1,
        "explanation": "V=⅓πr²h=⅓π×9×4=12π."
      },
      {
        "id": "de06",
        "topic": "de-discrete",
        "question": "A sequence has first term 12 and common difference −3. What is the sixth term?",
        "options": [
          "−3",
          "−6",
          "3",
          "15"
        ],
        "correct": 0,
        "explanation": "a6=12+5(−3)=−3."
      },
      {
        "id": "de07",
        "topic": "de-discrete",
        "question": "How many different unordered pairs can be selected from ten distinct objects?",
        "options": [
          "90",
          "20",
          "100",
          "45"
        ],
        "correct": 3,
        "explanation": "C(10,2)=10×9/2=45."
      },
      {
        "id": "de08",
        "topic": "de-motion",
        "question": "An object with initial velocity 5 m/s accelerates at 2 m/s² for 3 s. Find its displacement.",
        "options": [
          "11 m",
          "18 m",
          "24 m",
          "33 m"
        ],
        "correct": 2,
        "explanation": "s=5×3+½×2×9=24 m."
      },
      {
        "id": "de09",
        "topic": "de-motion",
        "question": "A 4 kg model cart accelerates at 1.5 m/s². What is the net force?",
        "options": [
          "2.67 N",
          "6 N",
          "4 N",
          "5.5 N"
        ],
        "correct": 1,
        "explanation": "F=ma=4×1.5=6N."
      },
      {
        "id": "de10",
        "topic": "de-energy",
        "question": "A 2 kg object is raised 5 m at constant speed, g=10m/s². Change in gravitational potential energy?",
        "options": [
          "100 J",
          "10 J",
          "25 J",
          "50 J"
        ],
        "correct": 0,
        "explanation": "ΔPE=mgh=2×10×5=100 J."
      },
      {
        "id": "de11",
        "topic": "de-energy",
        "question": "A rigid toy disk has moment of inertia 0.8 kg·m² and net torque 2.4 N·m. Find angular acceleration.",
        "options": [
          "0.333 rad/s²",
          "1.92 rad/s²",
          "2.4 rad/s²",
          "3 rad/s²"
        ],
        "correct": 3,
        "explanation": "α=τ/I=2.4/0.8=3."
      },
      {
        "id": "de12",
        "topic": "de-energy",
        "question": "A 20N force pushes a frictionless model cart 8m in the same direction as its displacement. How much work does the force do?",
        "options": [
          "40J",
          "80J",
          "160J",
          "2.5J"
        ],
        "correct": 2,
        "explanation": "W=Fs cos0°=20×8=160J."
      }
    ]
  },
  {
    "id": "bme-math-physics",
    "grantSlug": "stipendium-hungaricum",
    "title": "BME Mathematics & Physics",
    "badge": "University preparation topics checked",
    "description": "Prepare for the English mathematics and physics admission test for BME Civil Engineering BSc. Practise original questions grounded in the university ALFA mathematics and physics topic outlines.",
    "officialNote": "BME describes an online mathematics and physics admission test in English for Civil Engineering BSc. Its ALFA service lists free preparation after registration, public topic headings and Stipendium Hungaricum physics practice tests. ALFA states its topics are not comprehensive; Tayanch's examples are independently authored, not the official ALFA quizzes or a complete 2027 syllabus. Exact test duration, question count and pass mark are not confirmed here.",
    "sources": [
      {
        "title": "BME Civil Engineering BSc admission requirements",
        "url": "https://xplore.bme.hu/programme/civil-engineer-bsc/",
        "checked": "2026-12-27"
      },
      {
        "title": "BME ALFA preparation information",
        "url": "https://alfa.bme.hu/?lang=en",
        "checked": "2026-12-27"
      },
      {
        "title": "BME ALFA mathematics topic outline",
        "url": "https://alfa.bme.hu/course/view.php?id=3&lang=en",
        "checked": "2026-12-27"
      },
      {
        "title": "BME ALFA physics and scholarship practice outline",
        "url": "https://alfa.bme.hu/course/view.php?id=4&lang=en",
        "checked": "2026-12-27"
      }
    ],
    "groups": [
      {
        "id": "bme-maths",
        "title": "Mathematics",
        "units": [
          {
            "id": "bme-algebra",
            "title": "Algebra, equations and sequences",
            "topics": "Algebra I/II; logarithms; equations and word problems; series; inequalities",
            "lesson": "Factor expressions, respect original restrictions and transform both sides of equations consistently. In a word problem name a variable then check if the result makes sense. Use powers and logarithm properties; for inequalities check signs.",
            "worked": {
              "prompt": "Factor x²+7x+10 and solve x²+7x+10=0.",
              "solution": "(x+5)(x+2); roots −5 and −2."
            },
            "practice": {
              "prompt": "Find the sum of 4,8,16,32.",
              "solution": "S=60."
            }
          },
          {
            "id": "bme-geometry",
            "title": "Geometry, vectors and trigonometry",
            "topics": "Geometry; vectors; lines and circles; trig I/II and equations",
            "lesson": "Use the corresponding height for area, dot product for projections, center/radius for circles, and trig identities or a unit-circle sketch for angles. Check the requested angle interval.",
            "worked": {
              "prompt": "Find slope through (1,−2) and (4,4).",
              "solution": "m=(4−(−2))/(4−1)=2."
            },
            "practice": {
              "prompt": "If acute θ has tanθ=3/4, find sinθ.",
              "solution": "A right triangle with legs 3 and 4 has hypotenuse 5; sinθ=3/5."
            }
          },
          {
            "id": "bme-functions",
            "title": "Functions and transformations",
            "topics": "Function transformations and properties",
            "lesson": "For f(x−h)+k, move points right h and up k. A negative multiplier reflects and scales vertically. A function is even if f(−x)=f(x), odd if f(−x)=−f(x), on symmetric domains.",
            "worked": {
              "prompt": "A point (1,3) belongs to f; locate the corresponding point on y=f(x−2)+4.",
              "solution": "x−2=1, so x=3; y=3+4=7. Point (3,7)."
            },
            "practice": {
              "prompt": "Determine parity of f(x)=2x²+5.",
              "solution": "f(−x)=f(x), so even."
            }
          }
        ]
      },
      {
        "id": "bme-phys",
        "title": "Physics",
        "units": [
          {
            "id": "bme-matter",
            "title": "Mechanics and thermodynamics",
            "topics": "Mechanics and thermodynamics",
            "lesson": "Use net force, acceleration and kinematics for mechanical models. For thermodynamics keep heat/work sign conventions explicit. With Q into and W by a system positive, ΔU=Q−W.",
            "worked": {
              "prompt": "A 10 kg body has net force 20 N. Find acceleration.",
              "solution": "a=20/10=2 m/s²."
            },
            "practice": {
              "prompt": "Gas absorbs 80 J while doing 20 J of work. Find ΔU.",
              "solution": "ΔU=80−20=60 J."
            }
          },
          {
            "id": "bme-physics",
            "title": "Electricity, optics and modern physics",
            "topics": "Electromagnetism; optics; modern physics",
            "lesson": "For ideal resistors use Ohm's law and the appropriate series/parallel combination. For a thin lens use 1/f=1/do+1/di with consistent signs. In a photoelectric model photon energy above work function becomes maximum electron kinetic energy.",
            "worked": {
              "prompt": "A 3 Ω and a 6 Ω resistor are in series with 9 V. Find the current.",
              "solution": "Total resistance 9 Ω; I=9/9=1 A."
            },
            "practice": {
              "prompt": "A metal's work function is 2.5 eV, photon energy 4 eV. Find maximum kinetic energy.",
              "solution": "Kmax=4−2.5=1.5 eV."
            }
          }
        ]
      }
    ],
    "topicQuestions": [
      {
        "id": "bme-m01",
        "topic": "bme-algebra",
        "question": "Factor 6x²+7x−3 completely.",
        "options": [
          "(3x−1)(2x+3)",
          "(3x+1)(2x−3)",
          "(6x−1)(x+3)",
          "(3x−3)(2x+1)"
        ],
        "correct": 0,
        "explanation": "Expanding (3x−1)(2x+3) gives 6x²+9x−2x−3=6x²+7x−3.",
        "source": {
          "family": "Algebra I",
          "pages": "mathematics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA mathematics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-m02",
        "topic": "bme-algebra",
        "question": "Simplify (a⁻²b³)⁻¹/(a³b⁻¹) for nonzero a and b.",
        "options": [
          "ab²",
          "a⁵/b⁴",
          "1/(ab²)",
          "b²/a"
        ],
        "correct": 2,
        "explanation": "The numerator is a²b⁻³. Dividing by a³b⁻¹ subtracts exponents, leaving a⁻¹b⁻²=1/(ab²).",
        "source": {
          "family": "Algebra II",
          "pages": "mathematics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA mathematics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-m03",
        "topic": "bme-algebra",
        "question": "Solve log₃(x−1)+log₃(x+1)=2 over the reals.",
        "options": [
          "x=±√10",
          "x=√10",
          "x=3",
          "x=10"
        ],
        "correct": 1,
        "explanation": "The logarithms require x>1. Combine them: log₃(x²−1)=2, so x²=10. Only positive √10 lies in the domain.",
        "source": {
          "family": "Logarithms",
          "pages": "mathematics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA mathematics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-m04",
        "topic": "bme-geometry",
        "question": "A trapezoid has parallel sides of length 9 cm and 15 cm and perpendicular height 6 cm. What is its area?",
        "options": [
          "54 cm²",
          "144 cm²",
          "90 cm²",
          "72 cm²"
        ],
        "correct": 3,
        "explanation": "The area is the average of the bases times the height: ((9+15)/2)×6=72 cm².",
        "source": {
          "family": "Geometry",
          "pages": "mathematics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA mathematics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-m05",
        "topic": "bme-geometry",
        "question": "Let u=(3,−2) and v=(−1,4). Find their scalar (dot) product.",
        "options": [
          "−11",
          "5",
          "11",
          "−5"
        ],
        "correct": 0,
        "explanation": "Multiply corresponding components and add: 3(−1)+(−2)4=−11.",
        "source": {
          "family": "Vectors",
          "pages": "mathematics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA mathematics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-m06",
        "topic": "bme-geometry",
        "question": "Find the intersection points of the circle x²+y²=25 and the horizontal line y=3.",
        "options": [
          "(±3,4)",
          "(±5,3)",
          "(−4,3) and (4,3)",
          "(0,3) only"
        ],
        "correct": 2,
        "explanation": "Substitute y=3: x²+9=25, so x²=16 and x=±4. Both points have y=3.",
        "source": {
          "family": "Lines and circles",
          "pages": "mathematics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA mathematics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-m07",
        "topic": "bme-algebra",
        "question": "A museum sold 17 tickets for a total of 104 euros. Adult tickets cost 8 euros and student tickets cost 4 euros. How many adult tickets were sold?",
        "options": [
          "9",
          "8",
          "17",
          "6"
        ],
        "correct": 0,
        "explanation": "Let a be adult tickets. 8a+4(17−a)=104, so 4a+68=104 and a=9. Check: 72+32=104.",
        "source": {
          "family": "Word problems",
          "pages": "mathematics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA mathematics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-m08",
        "topic": "bme-algebra",
        "question": "Find the sum of the first five terms of the geometric sequence 3,6,12,….",
        "options": [
          "48",
          "45",
          "96",
          "93"
        ],
        "correct": 3,
        "explanation": "The five terms are 3,6,12,24,48; their sum is 93.",
        "source": {
          "family": "Series",
          "pages": "mathematics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA mathematics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-m09",
        "topic": "bme-algebra",
        "question": "Solve 2/(x−1)>1 over the reals.",
        "options": [
          "x>3",
          "1<x<3",
          "x<1 or x>3",
          "1≤x≤3"
        ],
        "correct": 1,
        "explanation": "Exclude x=1. Subtract 1: (3−x)/(x−1)>0. Both factors have positive sign exactly for 1<x<3; strict inequality excludes x=3.",
        "source": {
          "family": "Equalities and inequalities",
          "pages": "mathematics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA mathematics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-m10",
        "topic": "bme-functions",
        "question": "The point (2,4) lies on the graph of y=f(x). Which corresponding point lies on y=−2f(x+3)+1?",
        "options": [
          "(5,−7)",
          "(−1,9)",
          "(−1,−7)",
          "(2,−8)"
        ],
        "correct": 2,
        "explanation": "Solve x+3=2, giving x=−1. New output −2×4+1=−7.",
        "source": {
          "family": "Transformations of functions",
          "pages": "mathematics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA mathematics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-m11",
        "topic": "bme-functions",
        "question": "For f(x)=x³−4x on the real numbers, which statement is true?",
        "options": [
          "f is even only",
          "f is both even and odd",
          "f is neither even nor odd",
          "f is odd only"
        ],
        "correct": 3,
        "explanation": "f(−x)=−x³+4x=−f(x), so f is odd. It is not even, as f(1)≠f(−1).",
        "source": {
          "family": "Properties of functions",
          "pages": "mathematics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA mathematics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-m12",
        "topic": "bme-geometry",
        "question": "For an acute angle θ with cos θ=5/13, find sin θ.",
        "options": [
          "5/12",
          "12/13",
          "−12/13",
          "13/12"
        ],
        "correct": 1,
        "explanation": "sin²θ=1−25/169=144/169. The sine of an acute angle is positive, 12/13.",
        "source": {
          "family": "Trigonometry I",
          "pages": "mathematics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA mathematics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-m13",
        "topic": "bme-geometry",
        "question": "Angles α and β are acute, with sin α=3/5 and sin β=5/13. Find sin(α+β).",
        "options": [
          "15/65",
          "16/65",
          "56/65",
          "48/65"
        ],
        "correct": 2,
        "explanation": "Cosines are 4/5 and 12/13. sin(α+β)=(3×12+4×5)/65=56/65.",
        "source": {
          "family": "Trigonometry II",
          "pages": "mathematics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA mathematics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-m14",
        "topic": "bme-geometry",
        "question": "Solve 2cos²x−1=0 for 0≤x<2π.",
        "options": [
          "{π/4,3π/4,5π/4,7π/4}",
          "{π/4,7π/4}",
          "{π/2,3π/2}",
          "{0,π}"
        ],
        "correct": 0,
        "explanation": "cos²x=1/2 means cos x=±√2/2. The four angles in range are π/4,3π/4,5π/4,7π/4.",
        "source": {
          "family": "Trigonometric equations",
          "pages": "mathematics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA mathematics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-p01",
        "topic": "bme-matter",
        "question": "A 6 kg cart starts from rest on a horizontal surface. A constant horizontal force of 30 N acts on it while friction is 6 N opposite the motion. What is its speed after 3 s?",
        "options": [
          "15 m/s",
          "4 m/s",
          "18 m/s",
          "12 m/s"
        ],
        "correct": 3,
        "explanation": "Net force is 24 N. Newton's second law gives a=24/6=4 m/s². From rest v=at=12 m/s.",
        "source": {
          "family": "Mechanics",
          "pages": "physics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA physics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-p02",
        "topic": "bme-matter",
        "question": "A closed gas system absorbs 300 J of heat and does 120 J of work on its surroundings. What is the change in its internal energy?",
        "options": [
          "180 J",
          "420 J",
          "−180 J",
          "−420 J"
        ],
        "correct": 0,
        "explanation": "Heat into the system and work done by it are positive. ΔU=Q−W=300−120=180 J.",
        "source": {
          "family": "Thermodynamics",
          "pages": "physics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA physics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-p03",
        "topic": "bme-physics",
        "question": "Two ideal resistors of 2 Ω and 4 Ω are connected in series across an ideal 12 V supply. What is the voltage across the 4 Ω resistor?",
        "options": [
          "4 V",
          "8 V",
          "12 V",
          "2 V"
        ],
        "correct": 1,
        "explanation": "Series resistance 6 Ω, current I=12/6=2 A. Across 4 Ω, V=IR=8 V.",
        "source": {
          "family": "Electromagnetism",
          "pages": "physics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA physics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-p04",
        "topic": "bme-physics",
        "question": "An ideal thin converging lens has focal length 10 cm. A real object is 30 cm in front of it. How far from the lens is the real image?",
        "options": [
          "7.5 cm",
          "20 cm",
          "15 cm",
          "40 cm"
        ],
        "correct": 2,
        "explanation": "1/f=1/dₒ+1/dᵢ. So 1/dᵢ=1/10−1/30=1/15 and dᵢ=15 cm.",
        "source": {
          "family": "Optics",
          "pages": "physics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA physics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-p05",
        "topic": "bme-physics",
        "question": "In a photoelectric-effect experiment, incident photons have energy 3 eV and the metal has work function 2 eV. What is the maximum kinetic energy of emitted electrons?",
        "options": [
          "5 eV",
          "0 eV",
          "1.5 eV",
          "1 eV"
        ],
        "correct": 3,
        "explanation": "Kₘₐₓ=Ephoton−work function=3−2=1 eV.",
        "source": {
          "family": "Modern physics",
          "pages": "physics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA physics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-m15",
        "topic": "bme-algebra",
        "question": "Solve (x+2)/(x−4)≤0 over the reals.",
        "options": [
          "(−∞,−2]∪(4,∞)",
          "[−2,4)",
          "(−2,4]",
          "[−2,4]"
        ],
        "correct": 1,
        "explanation": "Critical values are −2 (numerator zero) and 4 (undefined). The expression is negative between them, equals zero at −2, and is positive outside. Include −2 but exclude 4: [−2,4).",
        "source": {
          "family": "Equalities, inequalities",
          "pages": "mathematics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA mathematics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-m16",
        "topic": "bme-algebra",
        "question": "In an arithmetic sequence, the third term is 11 and the seventh is 27. Find the sum of its first ten terms.",
        "options": [
          "190",
          "230",
          "270",
          "210"
        ],
        "correct": 3,
        "explanation": "The common difference is (27−11)/4=4. First term=11−2×4=3; tenth term=3+9×4=39. Sum=10(3+39)/2=210.",
        "source": {
          "family": "Series",
          "pages": "mathematics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA mathematics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-m17",
        "topic": "bme-algebra",
        "question": "Which set contains exactly the real solutions of √(x+4)=x−2?",
        "options": [
          "{5}",
          "{0}",
          "{0,5}",
          "{−5}"
        ],
        "correct": 0,
        "explanation": "The right side must be nonnegative, so x≥2. Square both sides: x+4=x²−4x+4, hence x(x−5)=0. Candidate 0 violates x≥2; 5 satisfies the original equation.",
        "source": {
          "family": "Equalities, inequalities",
          "pages": "mathematics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA mathematics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-m18",
        "topic": "bme-geometry",
        "question": "For u=(2,5) and v=(3,4), what is the scalar projection of u onto v?",
        "options": [
          "26",
          "5",
          "26/5",
          "13/5"
        ],
        "correct": 2,
        "explanation": "Scalar projection is (u·v)/|v|. The dot product is 6+20=26 and |v|=5, so the scalar projection is 26/5.",
        "source": {
          "family": "Vectors",
          "pages": "mathematics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA mathematics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-m19",
        "topic": "bme-geometry",
        "question": "Which line is tangent to the circle (x−1)²+(y+2)²=25?",
        "options": [
          "x=5",
          "y=3",
          "y=−6",
          "x=7"
        ],
        "correct": 1,
        "explanation": "Its centre is (1,−2), radius 5. Distances from the centre to the listed lines are 4,5,4,6 respectively. Only y=3 is exactly five units away, so it is tangent.",
        "source": {
          "family": "Exercises with lines and circles",
          "pages": "mathematics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA mathematics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-m20",
        "topic": "bme-geometry",
        "question": "Solve 2sin(x)=√3 for 0≤x<2π.",
        "options": [
          "{π/6,5π/6}",
          "{π/3,5π/3}",
          "{2π/3,4π/3}",
          "{π/3,2π/3}"
        ],
        "correct": 3,
        "explanation": "sin(x)=√3/2. The reference angle is π/3; sine is positive in quadrants I and II, giving π/3 and 2π/3.",
        "source": {
          "family": "Trigonometric equations",
          "pages": "mathematics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA mathematics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-m21",
        "topic": "bme-functions",
        "question": "At which point does the graph of g(x)=−|x−4|+3 attain its maximum?",
        "options": [
          "(4,3)",
          "(−4,3)",
          "(4,−3)",
          "(3,4)"
        ],
        "correct": 0,
        "explanation": "The absolute value is smallest at zero, when x−4=0. The negative sign makes g≤3 and g(4)=3, so the maximum occurs at (4,3).",
        "source": {
          "family": "Transformations of functions",
          "pages": "mathematics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA mathematics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-m22",
        "topic": "bme-functions",
        "question": "What is the real domain of f(x)=√(x−1)/(x−4)?",
        "options": [
          "(−∞,4)∪(4,∞)",
          "[1,∞)",
          "[1,4)∪(4,∞)",
          "(1,4)"
        ],
        "correct": 2,
        "explanation": "The square root requires x−1≥0 (x≥1), and the denominator requires x≠4. The domain is [1,4)∪(4,∞).",
        "source": {
          "family": "Properties of functions",
          "pages": "mathematics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA mathematics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-m23",
        "topic": "bme-functions",
        "question": "Find the range of f(x)=2(x+1)²−6 for all real x.",
        "options": [
          "(−∞,−6]",
          "[−6,∞)",
          "[−1,∞)",
          "(−6,∞)"
        ],
        "correct": 1,
        "explanation": "Since a square is nonnegative, f(x)≥−6; equality holds at x=−1. The square can grow without bound, so the range is [−6,∞).",
        "source": {
          "family": "Properties of functions",
          "pages": "mathematics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA mathematics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-p06",
        "topic": "bme-matter",
        "question": "A small object starts from rest and slides down a frictionless track through a vertical height of 3.2 m. Using g=10 m/s², what is its speed at the bottom?",
        "options": [
          "4 m/s",
          "6.4 m/s",
          "32 m/s",
          "8 m/s"
        ],
        "correct": 3,
        "explanation": "Mechanical energy is conserved: mgh=½mv². Cancel mass and solve v=√(2gh)=√(2×10×3.2)=8 m/s.",
        "source": {
          "family": "Mechanics",
          "pages": "physics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA physics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-p07",
        "topic": "bme-matter",
        "question": "On a horizontal low-friction track, a 2 kg cart moving right at 6 m/s collides with a stationary 4 kg cart. They stick together. Neglect external horizontal impulse. Find their common velocity.",
        "options": [
          "2 m/s right",
          "3 m/s right",
          "6 m/s right",
          "2 m/s left"
        ],
        "correct": 0,
        "explanation": "Conserve horizontal momentum: initial momentum=2×6+4×0=12 kg·m/s to the right. Combined mass=6 kg. Common velocity=12/6=2 m/s right.",
        "source": {
          "family": "Mechanics",
          "pages": "physics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA physics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-p08",
        "topic": "bme-matter",
        "question": "A fixed quantity of ideal gas in a rigid container is heated from 300 K to 450 K. Its initial absolute pressure is 100 kPa. Find its final absolute pressure.",
        "options": [
          "66.7 kPa",
          "100 kPa",
          "150 kPa",
          "250 kPa"
        ],
        "correct": 2,
        "explanation": "At fixed volume and amount of ideal gas, P/T is constant. P₂=P₁T₂/T₁=100×450/300=150 kPa.",
        "source": {
          "family": "Thermodynamics",
          "pages": "physics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA physics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-p09",
        "topic": "bme-physics",
        "question": "Two point charges +2 μC and −3 μC are 0.30 m apart in vacuum. Using k=9.0×10⁹ N·m²/C², find the magnitude and nature of the electrostatic force.",
        "options": [
          "0.60 N, repulsive",
          "0.60 N, attractive",
          "0.18 N, attractive",
          "6.0 N, repulsive"
        ],
        "correct": 1,
        "explanation": "Coulomb magnitude=k|q₁q₂|/r²=9.0×10⁹×6×10⁻¹²/(0.30²)=0.60 N. Charges have opposite signs, so the force is attractive.",
        "source": {
          "family": "Electromagnetism",
          "pages": "physics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA physics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-p10",
        "topic": "bme-physics",
        "question": "A light ray enters glass with refractive index 1.50 from air with index 1.00 at 30° to the normal. What is sin(r), where r is the refraction angle to the normal?",
        "options": [
          "1/2",
          "2/3",
          "3/4",
          "1/3"
        ],
        "correct": 3,
        "explanation": "Snell's law gives n₁sin(i)=n₂sin(r). Therefore sin(r)=1.00×sin30°/1.50=0.50/1.50=1/3.",
        "source": {
          "family": "Optics",
          "pages": "physics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA physics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      },
      {
        "id": "bme-p11",
        "topic": "bme-physics",
        "question": "A radioactive isotope has a half-life of 8 hours. Assuming exponential decay, what fraction of the original undecayed nuclei remains after 24 hours?",
        "options": [
          "1/8",
          "1/3",
          "1/4",
          "1/2"
        ],
        "correct": 0,
        "explanation": "24 hours is three half-lives. The remaining fraction is (1/2)³=1/8.",
        "source": {
          "family": "Modern physics",
          "pages": "physics",
          "scope": "supplementary-extension",
          "reference": "BME ALFA physics public outline",
          "scopeText": "University preparation topic; not exhaustive admission syllabus"
        }
      }
    ],
    "mockQuestions": [
      {
        "id": "bm01",
        "topic": "bme-algebra",
        "question": "Simplify x²−25 divided by x−5 for x≠5.",
        "options": [
          "x−5",
          "x+5",
          "x²+5",
          "5"
        ],
        "correct": 1,
        "explanation": "Factor x²−25=(x−5)(x+5), cancel for x≠5."
      },
      {
        "id": "bm02",
        "topic": "bme-algebra",
        "question": "Solve log₂(4x)=5, x>0.",
        "options": [
          "32",
          "2",
          "8",
          "4"
        ],
        "correct": 2,
        "explanation": "4x=2⁵=32, hence x=8."
      },
      {
        "id": "bm03",
        "topic": "bme-algebra",
        "question": "An arithmetic sequence starts at 3 and increases by 7. What is its fifth term?",
        "options": [
          "31",
          "38",
          "24",
          "35"
        ],
        "correct": 0,
        "explanation": "a5=3+4×7=31."
      },
      {
        "id": "bm04",
        "topic": "bme-geometry",
        "question": "Find the distance between (−1,2) and (3,−1).",
        "options": [
          "7",
          "1",
          "√7",
          "5"
        ],
        "correct": 3,
        "explanation": "√(4²+(−3)²)=5."
      },
      {
        "id": "bm05",
        "topic": "bme-geometry",
        "question": "For acute θ with sinθ=8/17, what is cosθ?",
        "options": [
          "8/15",
          "15/17",
          "17/15",
          "−15/17"
        ],
        "correct": 1,
        "explanation": "cos²θ=1−64/289=225/289; positive square root 15/17."
      },
      {
        "id": "bm06",
        "topic": "bme-functions",
        "question": "For y=f(x−4)+2, what is the image of the point (−2,5) on y=f(x)?",
        "options": [
          "(−6,7)",
          "(2,3)",
          "(2,7)",
          "(−2,7)"
        ],
        "correct": 2,
        "explanation": "Shift right 4 and up 2, yielding (2,7)."
      },
      {
        "id": "bm07",
        "topic": "bme-matter",
        "question": "A 3 kg body has a net constant force of 9 N. What is acceleration?",
        "options": [
          "3 m/s²",
          "27 m/s²",
          "1/3 m/s²",
          "6 m/s²"
        ],
        "correct": 0,
        "explanation": "a=F/m=9/3=3."
      },
      {
        "id": "bm08",
        "topic": "bme-matter",
        "question": "A gas releases 60J of heat while 20J of work is done ON it. Find ΔU.",
        "options": [
          "80J",
          "−80J",
          "40J",
          "−40J"
        ],
        "correct": 3,
        "explanation": "Q=−60J, W_by=−20J. ΔU=−60−(−20)=−40J."
      },
      {
        "id": "bm09",
        "topic": "bme-physics",
        "question": "Two 6Ω resistors in parallel are connected to a 9V ideal supply. Total current?",
        "options": [
          "1.5A",
          "3A",
          "0.75A",
          "9A"
        ],
        "correct": 1,
        "explanation": "Equivalent resistance=3Ω, current=9/3=3A."
      },
      {
        "id": "bm10",
        "topic": "bme-physics",
        "question": "A thin converging lens has f=12cm and a real object is 24cm away. Image distance?",
        "options": [
          "12cm",
          "48cm",
          "24cm",
          "8cm"
        ],
        "correct": 2,
        "explanation": "1/di=1/12−1/24=1/24, so di=24cm."
      },
      {
        "id": "bm11",
        "topic": "bme-physics",
        "question": "In an ideal single-photon photoelectric model, incident photons have energy 2 eV and the metal work function is 3 eV. What happens?",
        "options": [
          "No photoelectrons are emitted",
          "Kmax=1eV",
          "Kmax=5eV",
          "Kmax=−1eV"
        ],
        "correct": 0,
        "explanation": "Photon energy is below threshold, so no photoelectron emission."
      },
      {
        "id": "bm12",
        "topic": "bme-geometry",
        "question": "A line is perpendicular to y=2x+1 and passes through (0,−3). What is its equation?",
        "options": [
          "y=2x−3",
          "y=−2x−3",
          "y=x/2−3",
          "y=−x/2−3"
        ],
        "correct": 3,
        "explanation": "Perpendicular slope is −1/2 and y-intercept −3."
      }
    ]
  },
  {
    "id": "turkiye-quantitative",
    "grantSlug": "turkiye-burslari",
    "title": "Türkiye Scholarships Quantitative Practice",
    "badge": "Official sample checked",
    "description": "Prepare for the undergraduate quantitative selection stage with original English logic, mathematics, calculus and geometry practice mapped to the official published sample.",
    "officialNote": "The general Türkiye Scholarships evaluation page describes a 30-question quantitative test with mathematics, geometry and logic before interview, with 60 minutes in the general format. Country-specific formats can differ, and invitations determine the real timing. The published sample includes advanced mathematics such as calculus and determinants. This is original practice based on observed sample families, not the official sample questions or a confirmed 2027 Uzbekistan exam syllabus or pass mark.",
    "sources": [
      {
        "title": "Official scholarship evaluation and selection process",
        "url": "https://www.turkiyeburslari.gov.tr/evaluationandselectionprocess",
        "checked": "2026-12-27"
      },
      {
        "title": "Official quantitative sample test (8 pages)",
        "url": "https://tbbsweb.azureedge.net/tbbsweb/Page/TurkiyeScholarhips/EvaluationAndProcess/Sample-Questions.pdf",
        "checked": "2026-12-27"
      }
    ],
    "groups": [
      {
        "id": "tr-reasoning",
        "title": "Reasoning and algebra",
        "units": [
          {
            "id": "tr-logic",
            "title": "Logic and rule-based reasoning",
            "topics": "Code mappings; operation tables; custom rules; number constraints",
            "lesson": "Keep a separate mapping for each code. In a table read the left operand as row and the right as column. Work from inner operations to outer ones. Translate diagram rules into equations and check positive/integer restrictions.",
            "worked": {
              "prompt": "Values A=7, B=3, C=9. Encode CAB.",
              "solution": "C,A,B is 9,7,3; code 973."
            },
            "practice": {
              "prompt": "Define a◇b=2a−b. Find 4◇(3◇1).",
              "solution": "Inner 3◇1=5. Outer 4◇5=8−5=3."
            }
          },
          {
            "id": "tr-algebra",
            "title": "Algebra and quantitative mathematics",
            "topics": "Ratios; absolute values; exponents/logarithms; surds; finite sums; complex numbers; determinants",
            "lesson": "Start by translating quantities to variables. Set each absolute-value case separately; use positive log domains and a common exponent base. Rationalize a denominator with a conjugate. For a determinant, retain alternating signs.",
            "worked": {
              "prompt": "Solve 2^(x+1)=16 and compute det of rows (3,2),(1,4).",
              "solution": "x+1=4, x=3. Determinant 3×4−2×1=10."
            },
            "practice": {
              "prompt": "Simplify 4/(√6−√2).",
              "solution": "Conjugate gives 4(√6+√2)/(6−2)=√6+√2."
            }
          }
        ]
      },
      {
        "id": "tr-advanced",
        "title": "Calculus and geometry",
        "units": [
          {
            "id": "tr-calculus",
            "title": "Limits, derivatives and integrals",
            "topics": "Factor limits; difference quotients; chain/implicit differentiation; antiderivatives; area",
            "lesson": "Simplify removable discontinuities before taking a limit. Differentiate compositions by multiplying inner and outer derivatives; for implicit equations collect y′ terms. Integrals reverse derivatives and area integrates top minus bottom over intersections.",
            "worked": {
              "prompt": "Find derivative of (2x+3)³.",
              "solution": "By chain rule 3(2x+3)²×2=6(2x+3)²."
            },
            "practice": {
              "prompt": "Evaluate ∫₀²3x² dx.",
              "solution": "Antiderivative x³, so 2³−0³=8."
            }
          },
          {
            "id": "tr-geometry",
            "title": "Plane and coordinate geometry",
            "topics": "Triangle area ratios; quadrilaterals; coordinate polygon areas",
            "lesson": "Triangles sharing an altitude have areas in their base ratio. For perpendicular diagonals area is half their product. In coordinate geometry use area decomposition or ordered-coordinate shoelace.",
            "worked": {
              "prompt": "A triangle has base 10 and perpendicular height 6. Find area.",
              "solution": "½×10×6=30."
            },
            "practice": {
              "prompt": "Find the area of triangle (0,0),(4,0),(0,3).",
              "solution": "It is right-angled with perpendicular sides 4 and 3; area 6."
            }
          }
        ]
      }
    ],
    "topicQuestions": [
      {
        "id": "tr01",
        "topic": "tr-logic",
        "question": "A letter has a single digit throughout a code. RING is 5831 and GRAIN is 15683. What is GAIN?",
        "options": [
          "1863",
          "1683",
          "1638",
          "1583"
        ],
        "correct": 1,
        "explanation": "From RING, R=5, I=8, N=3, G=1. GRAIN adds A=6. Hence GAIN=1683.",
        "source": {
          "family": "Letter–digit coding",
          "pages": "1",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p1",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr02",
        "topic": "tr-logic",
        "question": "Different letters have different digits, and repeated letters keep their digit. PAPA is 2727 and PILE is 2936. What code represents PEAL?",
        "options": [
          "2763",
          "2637",
          "2973",
          "2673"
        ],
        "correct": 3,
        "explanation": "P=2, A=7, I=9, L=3 and E=6. Reading P,E,A,L gives 2673.",
        "source": {
          "family": "Repeated-letter coding",
          "pages": "1",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p1",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr03",
        "topic": "tr-logic",
        "question": "For the operation ★, columns are N,E,S. Row N returns E,S,N; row E returns S,N,E; row S returns N,E,S. What is (N★E)★(E★S)?",
        "options": [
          "E",
          "N",
          "S",
          "Neither N nor E nor S"
        ],
        "correct": 0,
        "explanation": "N★E=S; E★S=E. Then S★E=E.",
        "source": {
          "family": "Operation table",
          "pages": "1",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p1",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr04",
        "topic": "tr-logic",
        "question": "A system combines a row and column to produce a score. Columns are A,B,C; row R has 8,2,5, row S has 6,9,1, and row T has 3,7,4. Which column paired with row S gives 9?",
        "options": [
          "A",
          "C",
          "B",
          "None"
        ],
        "correct": 2,
        "explanation": "Row S scores under A,B,C are 6,9,1, so column B gives 9.",
        "source": {
          "family": "Reverse lookup",
          "pages": "1",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p1",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr05",
        "topic": "tr-logic",
        "question": "For a⊙b, use a+b when a>b and 2b−a otherwise. Find 6⊙(2⊙5).",
        "options": [
          "12",
          "14",
          "10",
          "4"
        ],
        "correct": 2,
        "explanation": "The inner expression is 2(5)−2=8. Since 6≤8, the outer expression is 2(8)−6=10.",
        "source": {
          "family": "Piecewise custom rule",
          "pages": "2",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p2",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr06",
        "topic": "tr-logic",
        "question": "A machine applies g(u)=3u−1, then applies f(u)=u²−2u to that result. What is its final output for input 2?",
        "options": [
          "25",
          "5",
          "−1",
          "15"
        ],
        "correct": 3,
        "explanation": "First g(2)=5. Then f(5)=25−10=15.",
        "source": {
          "family": "Composed operations",
          "pages": "2",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p2",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr07",
        "topic": "tr-logic",
        "question": "A multiplication chart contains two positive unknowns r and s. Its r-by-r entry is 49 and r-by-s entry is 84. Find s.",
        "options": [
          "7",
          "12",
          "21",
          "14"
        ],
        "correct": 1,
        "explanation": "Positivity gives r=7. Then rs=84, so s=12.",
        "source": {
          "family": "Multiplication inference",
          "pages": "2",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p2",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr08",
        "topic": "tr-logic",
        "question": "A two-input machine first computes the sum of its inputs, adds three times the second input, and then subtracts twice the first input. What output does it give for inputs 11 and 7?",
        "options": [
          "17",
          "24",
          "39",
          "−4"
        ],
        "correct": 0,
        "explanation": "Sum 18, plus 21 gives 39. Subtract 22: output 17.",
        "source": {
          "family": "Number machine",
          "pages": "3",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p3",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr09",
        "topic": "tr-logic",
        "question": "For positive integers u and v, a two-output box reports 3u+v=29 and u−v=3. What is the product uv?",
        "options": [
          "24",
          "36",
          "40",
          "48"
        ],
        "correct": 2,
        "explanation": "Add equations: 4u=32, so u=8 and v=5. Product 40.",
        "source": {
          "family": "Simultaneous number constraints",
          "pages": "3",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p3",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr10",
        "topic": "tr-logic",
        "question": "Two positive integers x>y differ by 4 and have product 45. What is their arithmetic mean?",
        "options": [
          "9",
          "14",
          "5",
          "7"
        ],
        "correct": 3,
        "explanation": "x=y+4, so (y−5)(y+9)=0. Positivity gives y=5 and x=9. Mean 7.",
        "source": {
          "family": "Difference and product reasoning",
          "pages": "3",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p3",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr11",
        "topic": "tr-algebra",
        "question": "Evaluate the sum from k=2 through k=5 of 2/[k(k+2)].",
        "options": [
          "11/21",
          "5/6",
          "4/7",
          "1/3"
        ],
        "correct": 0,
        "explanation": "Each term is 1/k−1/(k+2). Cancellation leaves 1/2+1/3−1/6−1/7=11/21.",
        "source": {
          "family": "Telescoping fractions",
          "pages": "3",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p3",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr12",
        "topic": "tr-algebra",
        "question": "Three ticket batches contain numbers of tickets in the ratio 2:3:5, with 80 tickets total. The smallest batch costs $4 per ticket and the largest $9 per ticket. How much more does the largest batch cost than the smallest?",
        "options": [
          "216 dollars",
          "280 dollars",
          "296 dollars",
          "360 dollars"
        ],
        "correct": 2,
        "explanation": "10 ratio units, 8 tickets each. Smallest costs 16×4=64; largest 40×9=360. Difference 296.",
        "source": {
          "family": "Proportional reasoning",
          "pages": "4",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p4",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr13",
        "topic": "tr-algebra",
        "question": "Which set contains every real x for which |x−1|+|x+3|=10?",
        "options": [
          "{−4,6}",
          "{−6,4}",
          "{−3,1}",
          "{−6,−4}"
        ],
        "correct": 1,
        "explanation": "For x≥1 solve 2x+2=10, x=4. For x≤−3 solve −2x−2=10, x=−6. Between −3 and 1 the sum is 4.",
        "source": {
          "family": "Absolute-value equation",
          "pages": "4",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p4",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr14",
        "topic": "tr-algebra",
        "question": "Solve 4^(x+1)=8^(2x−1) for real x.",
        "options": [
          "−5/4",
          "1/2",
          "5/2",
          "5/4"
        ],
        "correct": 3,
        "explanation": "Write both sides with base 2: 2x+2=6x−3, so x=5/4.",
        "source": {
          "family": "Exponential equation",
          "pages": "4",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p4",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr15",
        "topic": "tr-algebra",
        "question": "Which expression equals 5/(√7−√2)?",
        "options": [
          "√7+√2",
          "√7−√2",
          "5(√7+√2)",
          "√9"
        ],
        "correct": 0,
        "explanation": "Multiply by the conjugate √7+√2. The denominator becomes 5 and cancels.",
        "source": {
          "family": "Surd manipulation",
          "pages": "4",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p4",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr16",
        "topic": "tr-algebra",
        "question": "Find the sum of 4−3j for integer j from 1 through 8.",
        "options": [
          "−108",
          "−44",
          "−76",
          "76"
        ],
        "correct": 2,
        "explanation": "8×4−3(1+2+…+8)=32−3×36=−76.",
        "source": {
          "family": "Finite summation",
          "pages": "5",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p5",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr17",
        "topic": "tr-algebra",
        "question": "Let i²=−1, z=2(cos25°+i sin25°), and w=3(cos40°+i sin40°). Find zw.",
        "options": [
          "6(cos15°+i sin15°)",
          "6(cos65°+i sin65°)",
          "5(cos65°+i sin65°)",
          "6(cos25°+i sin40°)"
        ],
        "correct": 1,
        "explanation": "Multiply magnitudes and add angles: 2×3=6, 25°+40°=65°.",
        "source": {
          "family": "Complex numbers in polar form",
          "pages": "5",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p5",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr18",
        "topic": "tr-algebra",
        "question": "For x>0, solve log₃(x)+log₉(x)=6.",
        "options": [
          "27",
          "729",
          "9",
          "81"
        ],
        "correct": 3,
        "explanation": "log₉(x)=½log₃(x). 1.5log₃(x)=6, so log₃(x)=4 and x=81.",
        "source": {
          "family": "Logarithmic equation",
          "pages": "5",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p5",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr19",
        "topic": "tr-algebra",
        "question": "Find det(A) when A has rows (2,1,0), (3,−1,4), and (0,2,5).",
        "options": [
          "−41",
          "−11",
          "41",
          "−26"
        ],
        "correct": 0,
        "explanation": "Expand along row one: 2[(−1)(5)−4(2)]−[3(5)−4(0)]=−26−15=−41.",
        "source": {
          "family": "Determinant",
          "pages": "5",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p5",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr20",
        "topic": "tr-calculus",
        "question": "Evaluate lim as x approaches −5 of (x²+3x−10)/(x+5).",
        "options": [
          "−7",
          "7",
          "0",
          "Does not exist"
        ],
        "correct": 0,
        "explanation": "Factor numerator (x+5)(x−2). For x≠−5 the ratio is x−2. Its limit is −7.",
        "source": {
          "family": "Limit by factoring",
          "pages": "6",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p6",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr21",
        "topic": "tr-calculus",
        "question": "For which real k is lim as x approaches 4 of (x²+k)/(x−4) finite?",
        "options": [
          "16",
          "−4",
          "−16",
          "4"
        ],
        "correct": 2,
        "explanation": "For a finite limit numerator also tends to zero: 16+k=0, so k=−16. Cancel x−4 to get limit 8.",
        "source": {
          "family": "Removable discontinuity",
          "pages": "6",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p6",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr22",
        "topic": "tr-calculus",
        "question": "For f(x)=x³−2x, find lim as h approaches 0 of [f(2+h)−f(2)]/h.",
        "options": [
          "12",
          "10",
          "8",
          "4"
        ],
        "correct": 1,
        "explanation": "Expand difference as 10h+6h²+h³. Divide by h to obtain 10+6h+h². Limit 10.",
        "source": {
          "family": "Derivative from the difference quotient",
          "pages": "6",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p6",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr23",
        "topic": "tr-calculus",
        "question": "If f(x)=(3x−1)^4, what is f′(1)?",
        "options": [
          "32",
          "48",
          "108",
          "96"
        ],
        "correct": 3,
        "explanation": "f′(x)=4(3x−1)³×3. At x=1, 12×2³=96.",
        "source": {
          "family": "Chain rule",
          "pages": "6",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p6",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr24",
        "topic": "tr-calculus",
        "question": "The curve x²+xy+y²=7 passes through (1,2). Find dy/dx there.",
        "options": [
          "−4/5",
          "−5/4",
          "4/5",
          "5/4"
        ],
        "correct": 0,
        "explanation": "Differentiate: 2x+y+xy′+2yy′=0. Then y′=−(2x+y)/(x+2y)=−4/5.",
        "source": {
          "family": "Implicit differentiation",
          "pages": "7",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p7",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr25",
        "topic": "tr-calculus",
        "question": "For x≠−1, find an antiderivative of (3x+2)/(x+1).",
        "options": [
          "3x+ln|x+1|+C",
          "3ln|x+1|+C",
          "3x−ln|x+1|+C",
          "3x−2ln|x+1|+C"
        ],
        "correct": 2,
        "explanation": "Divide to obtain 3−1/(x+1). Antiderivative 3x−ln|x+1|+C, on either interval separated by −1.",
        "source": {
          "family": "Rational antiderivative",
          "pages": "7",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p7",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr26",
        "topic": "tr-calculus",
        "question": "Evaluate the definite integral of x√(1+x²) from 0 to √3.",
        "options": [
          "4/3",
          "7/3",
          "8/3",
          "3"
        ],
        "correct": 1,
        "explanation": "Let u=1+x², du=2x dx. Bounds 1,4. Integral ½∫₁⁴√u du=(8−1)/3=7/3.",
        "source": {
          "family": "Definite integral by substitution",
          "pages": "7",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p7",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr27",
        "topic": "tr-calculus",
        "question": "Find the total area enclosed by y=4 and y=x².",
        "options": [
          "16/3",
          "16",
          "8",
          "32/3"
        ],
        "correct": 3,
        "explanation": "Intersections x=±2. The horizontal line is above the parabola. Integrate 4−x² on [−2,2] to get 32/3.",
        "source": {
          "family": "Area between curves",
          "pages": "7",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p7",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr28",
        "topic": "tr-geometry",
        "question": "In triangle ABC, AB=10 and AC=15. The angle bisector from A meets BC at D. If the area of ABC is 70, what is the area of ABD?",
        "options": [
          "28",
          "35",
          "42",
          "20"
        ],
        "correct": 0,
        "explanation": "BD:DC=AB:AC=2:3. The triangles have the same altitude from A, so area ABD=70×2/5=28.",
        "source": {
          "family": "Angle bisector and area ratios",
          "pages": "8",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p8",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr29",
        "topic": "tr-geometry",
        "question": "A convex quadrilateral has perpendicular diagonals of lengths 12 and 7. What is its area?",
        "options": [
          "84",
          "19",
          "42",
          "24"
        ],
        "correct": 2,
        "explanation": "Sum of the four right-triangle areas is half the product of diagonals, ½×12×7=42.",
        "source": {
          "family": "Quadrilateral area with perpendicular diagonals",
          "pages": "8",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p8",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr30",
        "topic": "tr-geometry",
        "question": "The vertices of a simple polygon in order are (0,0), (6,0), (4,3), and (1,4). What is its area?",
        "options": [
          "17",
          "31/2",
          "31",
          "12"
        ],
        "correct": 1,
        "explanation": "The shoelace method gives forward product sum 34 and backward sum 3. Area ½|34−3|=31/2.",
        "source": {
          "family": "Coordinate polygon area",
          "pages": "8",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p8",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr31",
        "topic": "tr-logic",
        "question": "A substitution code assigns a unique digit to each letter and uses the same digit every time. Which of these records is inconsistent with the other three?",
        "options": [
          "MINT → 6327",
          "TIN → 723",
          "MINI → 6323",
          "TIM → 736"
        ],
        "correct": 1,
        "explanation": "The consistent records give M=6, I=3, N=2, T=7. TIN must be 732, not 723.",
        "source": {
          "family": "Coding consistency",
          "pages": "1",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p1",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr32",
        "topic": "tr-logic",
        "question": "Define a◇b=3a−b when a≥b, and a◇b=a+b when a<b. Find the positive integer n satisfying n◇5=16.",
        "options": [
          "11",
          "3",
          "7",
          "No positive integer"
        ],
        "correct": 2,
        "explanation": "If n≥5, solve 3n−5=16 to get n=7, which satisfies the condition. If n<5, then n+5=16 gives n=11, violating n<5. Thus only n=7 works.",
        "source": {
          "family": "Piecewise rule: reverse reasoning",
          "pages": "2",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p2",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr33",
        "topic": "tr-logic",
        "question": "Three positive integers A, B, C satisfy A+B=11, B+C=13 and A+C=14. What is the ordered triple (A,B,C)?",
        "options": [
          "(6,5,8)",
          "(5,6,8)",
          "(7,4,9)",
          "(8,5,6)"
        ],
        "correct": 0,
        "explanation": "Add the equations: 2(A+B+C)=38, so A+B+C=19. Subtract each pair sum: A=19−13=6, B=19−14=5, C=19−11=8.",
        "source": {
          "family": "Simultaneous number constraints",
          "pages": "3",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p3",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr34",
        "topic": "tr-algebra",
        "question": "For which real value of k is the determinant of the matrix with rows (k,2,1), (1,0,3) and (2,1,0) zero?",
        "options": [
          "2",
          "3",
          "5",
          "13/3"
        ],
        "correct": 3,
        "explanation": "Expand along row 1: k(−3)−2(−6)+1(1)=−3k+13. Set this to zero and solve k=13/3.",
        "source": {
          "family": "Determinant with unknown parameter",
          "pages": "5",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p5",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr35",
        "topic": "tr-algebra",
        "question": "Let z=8(cos20°+i sin20°) and w=2(cos100°+i sin100°), where i²=−1. Find z/w.",
        "options": [
          "4(cos80°+i sin80°)",
          "4(cos(−80°)+i sin(−80°))",
          "16(cos120°+i sin120°)",
          "6(cos80°+i sin80°)"
        ],
        "correct": 1,
        "explanation": "For division in polar form, divide magnitudes and subtract arguments: 8/2=4 and 20°−100°=−80°.",
        "source": {
          "family": "Complex polar division",
          "pages": "5",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p5",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr36",
        "topic": "tr-algebra",
        "question": "Two colours of paint are mixed in the ratio 3:5 by volume. Adding 12 litres of the first colour changes the ratio to 3:4. How many litres were in the original mixture?",
        "options": [
          "96",
          "112",
          "128",
          "140"
        ],
        "correct": 2,
        "explanation": "Original quantities are 3t and 5t. The new ratio gives (3t+12)/(5t)=3/4, so 12t+48=15t and t=16. Original volume is 8t=128 litres.",
        "source": {
          "family": "Ratios after a quantity change",
          "pages": "4",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p4",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr37",
        "topic": "tr-calculus",
        "question": "Evaluate lim as x approaches 4 of (√(x+5)−3)/(x−4).",
        "options": [
          "1/6",
          "1/3",
          "0",
          "6"
        ],
        "correct": 0,
        "explanation": "Multiply by the conjugate √(x+5)+3. For x≠4 the expression becomes 1/[√(x+5)+3]. At the limit, this equals 1/(3+3)=1/6.",
        "source": {
          "family": "Limit by rationalisation",
          "pages": "6",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p6",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr38",
        "topic": "tr-calculus",
        "question": "The curve xy+y³=12 passes through (2,2). Find the slope dy/dx at that point.",
        "options": [
          "7",
          "−7",
          "1/7",
          "−1/7"
        ],
        "correct": 3,
        "explanation": "Differentiate: y+x y′+3y²y′=0. Rearrange to y′=−y/(x+3y²). At (2,2), this is −2/(2+12)=−1/7.",
        "source": {
          "family": "Implicit differentiation",
          "pages": "7",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p7",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr39",
        "topic": "tr-calculus",
        "question": "Evaluate the definite integral of sin(x)cos²(x) from 0 to π/3, with angles in radians.",
        "options": [
          "1/8",
          "7/24",
          "1/3",
          "3/8"
        ],
        "correct": 1,
        "explanation": "Substitute u=cos(x), du=−sin(x)dx. Bounds change from 1 to 1/2, so the integral equals the integral of u² from 1/2 to 1, or (1−1/8)/3=7/24.",
        "source": {
          "family": "Definite integral by substitution",
          "pages": "7",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p7",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr40",
        "topic": "tr-geometry",
        "question": "In triangle ABC, the internal angle bisector from A meets BC at D. BD=10, DC=12 and AB=15. Find the perimeter of ABC.",
        "options": [
          "52",
          "53",
          "55",
          "57"
        ],
        "correct": 2,
        "explanation": "The angle-bisector theorem gives AB/AC=BD/DC=10/12. Hence AC=18. BC=10+12=22, and the perimeter is 15+18+22=55.",
        "source": {
          "family": "Triangle angle bisector and perimeter",
          "pages": "8",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p8",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr41",
        "topic": "tr-geometry",
        "question": "The diagonals of a convex quadrilateral ABCD intersect perpendicularly at O. AO=3, CO=5, BO=4 and its area is 36. How long is DO?",
        "options": [
          "5",
          "4",
          "8",
          "9"
        ],
        "correct": 0,
        "explanation": "AC=3+5=8 and BD=4+DO. For perpendicular diagonals, area=½×AC×BD, so 36=4(4+DO). Thus DO=5.",
        "source": {
          "family": "Perpendicular diagonals with missing length",
          "pages": "8",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p8",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      },
      {
        "id": "tr42",
        "topic": "tr-geometry",
        "question": "A simple polygon has vertices in order (0,0), (8,0), (8,h), (2,4), with h>0. Its area is 31. Find h.",
        "options": [
          "3",
          "7",
          "10",
          "5"
        ],
        "correct": 3,
        "explanation": "The shoelace forward-product sum is 8h+32 and the backward-product sum is 2h. Since h>0, area=½(6h+32)=3h+16. Solve 3h+16=31 to obtain h=5.",
        "source": {
          "family": "Coordinate polygon area: unknown vertex",
          "pages": "8",
          "scope": "supplementary-extension",
          "reference": "Türkiye Scholarships official sample p8",
          "scopeText": "Observed sample topic; 2027 Uzbekistan selection details not confirmed"
        }
      }
    ],
    "mockQuestions": [
      {
        "id": "tm01",
        "topic": "tr-logic",
        "question": "If X=8, Y=1 and Z=6, encode ZYXX.",
        "options": [
          "8166",
          "6188",
          "6811",
          "1688"
        ],
        "correct": 1,
        "explanation": "Read Z,Y,X,X: 6,1,8,8."
      },
      {
        "id": "tm02",
        "topic": "tr-logic",
        "question": "Define a★b=a²−b. Find (4★3)★5.",
        "options": [
          "164",
          "8",
          "169",
          "11"
        ],
        "correct": 0,
        "explanation": "4★3=16−3=13. Then 13★5=169−5=164."
      },
      {
        "id": "tm03",
        "topic": "tr-logic",
        "question": "A box reports u+v=14 and u−v=6. Find u²−v².",
        "options": [
          "20",
          "42",
          "196",
          "84"
        ],
        "correct": 3,
        "explanation": "u²−v²=(u−v)(u+v)=6×14=84."
      },
      {
        "id": "tm04",
        "topic": "tr-algebra",
        "question": "Solve |2x−4|=12.",
        "options": [
          "{−8,4}",
          "{−4,8}",
          "{4,8}",
          "{−4,4}"
        ],
        "correct": 1,
        "explanation": "2x−4=±12, so x=8 or −4."
      },
      {
        "id": "tm05",
        "topic": "tr-algebra",
        "question": "Evaluate det of rows (5,−2),(3,4).",
        "options": [
          "14",
          "−26",
          "26",
          "20"
        ],
        "correct": 2,
        "explanation": "5×4−(−2)×3=26."
      },
      {
        "id": "tm06",
        "topic": "tr-algebra",
        "question": "Find (2+3i)(1−i), where i²=−1.",
        "options": [
          "5+i",
          "−1+i",
          "5−i",
          "2+3i"
        ],
        "correct": 0,
        "explanation": "2−2i+3i−3i²=5+i."
      },
      {
        "id": "tm07",
        "topic": "tr-calculus",
        "question": "Evaluate lim as x approaches 3 of (x²−9)/(x−3).",
        "options": [
          "0",
          "3",
          "9",
          "6"
        ],
        "correct": 3,
        "explanation": "Cancel x−3 for x≠3 to get x+3; limit=6."
      },
      {
        "id": "tm08",
        "topic": "tr-calculus",
        "question": "For f(x)=x⁴−3x, find f′(−1).",
        "options": [
          "1",
          "−7",
          "7",
          "−1"
        ],
        "correct": 1,
        "explanation": "f′(x)=4x³−3. At −1: −4−3=−7."
      },
      {
        "id": "tm09",
        "topic": "tr-calculus",
        "question": "Evaluate ∫₁³2x dx.",
        "options": [
          "6",
          "4",
          "8",
          "9"
        ],
        "correct": 2,
        "explanation": "Antiderivative x²; 9−1=8."
      },
      {
        "id": "tm10",
        "topic": "tr-geometry",
        "question": "A trapezoid has parallel bases 7 and 13 and height 4. Find its area.",
        "options": [
          "40",
          "80",
          "28",
          "52"
        ],
        "correct": 0,
        "explanation": "A=½(7+13)×4=40."
      },
      {
        "id": "tm11",
        "topic": "tr-geometry",
        "question": "A triangle has coordinates (0,0),(5,0),(3,6). What is its area?",
        "options": [
          "30",
          "18",
          "9",
          "15"
        ],
        "correct": 3,
        "explanation": "The horizontal base length is 5 and perpendicular height 6. A=½×5×6=15."
      },
      {
        "id": "tm12",
        "topic": "tr-algebra",
        "question": "Solve log₂(x)+log₂(2x)=7, x>0.",
        "options": [
          "4",
          "8",
          "16",
          "2"
        ],
        "correct": 1,
        "explanation": "Combine: log₂(2x²)=7, 2x²=128, x²=64; positive root 8."
      }
    ]
  }
];

export interface OtherAssessmentRoute {title:string; status:string; summary:string; source:string; support?:string; supportLabel?:string; interview?:boolean;}
export const OTHER_ASSESSMENT_ROUTES: readonly OtherAssessmentRoute[] = [
  {
    "title": "King Saud University · External scholarships",
    "status": "Standardized SAT score",
    "summary": "The current non-resident external scholarship page lists SAT ≥1010. Its separate architecture/planning written test and medicine/dentistry interviews are not general Civil Engineering requirements. Confirm the exact programme and intake.",
    "source": "https://dar.ksu.edu.sa/en/overseas",
    "support": "/uz/sat/",
    "supportLabel": "SAT preparation"
  },
  {
    "title": "Islamic University of Madinah · Scientific programmes",
    "status": "English proof; conditional assessment",
    "summary": "The 1448 undergraduate guide requires accredited English proficiency for applicable external scientific applicants. Test or interview requirements may be announced; Saudi-school applicants are treated under the internal route. A separate current Civil Engineering exam syllabus is not verified.",
    "source": "https://iu.edu.sa/media/%D8%B9%D9%85%D8%A7%D8%AF%D8%A9%20%D8%A7%D9%84%D9%82%D8%A8%D9%88%D9%84%20%D9%88%D8%A7%D9%84%D8%AA%D8%B3%D8%AC%D9%8A%D9%84/Undergraduate%20Admission%20Guide%20-%201448.pdf#page=8",
    "support": "/uz/ielts/",
    "supportLabel": "English proficiency practice"
  },
  {
    "title": "Jouf University · External scholarships",
    "status": "Separate exam unconfirmed",
    "summary": "The international student guide lists academic and documentary conditions. No distinct current Civil Engineering entrance exam or public syllabus is established by this guide.",
    "source": "https://ju.edu.sa/en/international-students-guide"
  },
  {
    "title": "Taibah University · External scholarships",
    "status": "Free vs paid route distinction",
    "summary": "The international admissions page lists SAT and IELTS minimums for the paid external scholarship category. Do not apply those conditions to all free external scholarships. A separate current full-grant Civil Engineering test syllabus is unconfirmed.",
    "source": "https://www.taibahu.edu.sa/en/admission-and-study/admission/international-student-admissions"
  },
  {
    "title": "Brunei Government Scholarship · UTB",
    "status": "Conditional language/interview assessment",
    "summary": "The previous scholarship cycle allowed a possible language proficiency assessment or interview. UTB's Civil Engineering programme lists an interview for a mature-applicant pathway, not all international school graduates. Current academic entrance exam topics are not verified.",
    "source": "https://utb.edu.bn/academics/faculty-of-engineering/undergraduate-programmes/civil-engineering-programme-area/bachelor-of-engineering-honours-in-civil-engineering/"
  },
  {
    "title": "Heydar Aliyev International Education Grant · AzUAC",
    "status": "Institutional assessment may apply",
    "summary": "The prior official 2026/27 call permits academic and language assessment by the institution. AzUAC describes a language interview or applicable certificate exemption. The next call’s subject-test format and syllabus are unconfirmed.",
    "source": "https://studyinazerbaijan.edu.az/H.Aliyev_IEG_CALL_18.04.pdf"
  },
  {
    "title": "Universitas Muhammadiyah Yogyakarta · International admission",
    "status": "Selection interview",
    "summary": "The current international admissions schedule identifies an interview stage. A distinct foreign Civil Engineering written test or subject syllabus is not established. Use the generic interview preparation below, not a claimed official question bank.",
    "source": "https://internationaladmissions.umy.ac.id/",
    "interview": true
  },
  {
    "title": "KMUTT · International Civil Engineering",
    "status": "Programme-specific selection",
    "summary": "The faculty describes document/standardized-result review, attitude/performance and medical suitability. The current non-Thai Civil Engineering subject test or exact sample is not verified. Follow programme-specific invitation instructions.",
    "source": "https://eng.kmutt.ac.th/en/ice/studying-at-kmutt/steps-for-enrollment-at-kmutt/"
  }
];
