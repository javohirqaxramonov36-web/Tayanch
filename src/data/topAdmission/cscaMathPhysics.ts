// Original Tayanch CSCA preparation content; no official sample questions reproduced.
import type { ExamPrep } from './imtihonlar.ts';
export const CSCA_EXAM_COURSE: ExamPrep = {
  "id": "csca-math-physics",
  "grantSlug": "chinese-government-scholarship",
  "title": "CSCA Mathematics & Physics",
  "badge": "Official assessment format and topic families checked",
  "description": "Study mathematics and physics in English for relevant international undergraduate programmes in China. Work through original lessons, topic exercises and a short balanced mixed practice set.",
  "officialNote": "The 2027 NPU guide states Mathematics and Physics each have 48 objective multiple-choice questions in 60 minutes, with scores from 0 to 100. Fundamental subjects may be taken in Chinese or English according to the target programme. Hebei University of Technology's 2027 programme table requires Mathematics and Physics in English for its English-taught Civil Engineering route. Programmes choose required subjects; some require Chemistry or Professional Chinese. Check the official programme and CSCA instructions. The NPU guide lists RMB 450 for one subject and RMB 700 for two or more. Tayanch practice is free and does not register or pay for the test. The 24-question mixed practice is not a full official exam or an admissions-score prediction.",
  "sources": [
    {
      "title": "Official CSCA preparation resources (syllabus and samples)",
      "url": "https://csca.cn/testprep/examsv",
      "checked": "2026-12-28"
    },
    {
      "title": "2027 NPU CSCA preparation guide and test format",
      "url": "https://studyat.nwpu.edu.cn/info/1135/11251.htm",
      "checked": "2026-12-28"
    },
    {
      "title": "2027 Hebei University of Technology undergraduate prospectus",
      "url": "https://eweb.hebut.edu.cn/admission/InternationalStudents/prospectus/d8c8c8690a9941499252df3e506a0934.htm",
      "checked": "2026-12-28"
    },
    {
      "title": "2027 HEBUT CSCA subjects by programme and exam language",
      "url": "https://sie.hebut.edu.cn/xzzx/1b030dd5b36d454e949a68345736978d.htm",
      "checked": "2026-12-28"
    },
    {
      "title": "GDUFS university-published CSCA topic overview",
      "url": "https://iie-en.gdufs.edu.cn/info/1167/2621.htm",
      "checked": "2026-12-28"
    }
  ],
  "groups": [
    {
      "id": "csca-math",
      "title": "Mathematics",
      "units": [
        {
          "id": "cm-sets",
          "title": "Sets and inequalities",
          "topics": "Sets, intersection, union, quadratic and rational inequalities",
          "lesson": "Intersection keeps shared members; union keeps all members without repeats. Factor inequalities and check signs between critical points. A zero denominator is never allowed.",
          "worked": {
            "prompt": "Solve (x−4)(x+1)<0.",
            "solution": "−1<x<4; the factors have opposite signs between the roots."
          },
          "practice": {
            "prompt": "Solve (x+2)/(x−5)≤0.",
            "solution": "[−2,5); include the numerator zero, exclude the denominator zero."
          }
        },
        {
          "id": "cm-graphs",
          "title": "Function properties and graphs",
          "topics": "Domain, range, monotonicity, symmetry",
          "lesson": "A domain contains permitted inputs. A square-root argument must be nonnegative, and a denominator cannot vanish. On symmetric domains, even functions mirror across the y-axis; odd functions have origin symmetry.",
          "worked": {
            "prompt": "Find the domain of √(7−x).",
            "solution": "x≤7."
          },
          "practice": {
            "prompt": "Find the range of f(x)=(x−4)²+2.",
            "solution": "[2,∞); the minimum occurs at x=4."
          }
        },
        {
          "id": "cm-powers",
          "title": "Powers, logarithms and trigonometry",
          "topics": "Elementary functions, exponentials, logarithms, quadrant signs",
          "lesson": "A logarithm inverts an exponential. A product of positive arguments becomes a sum of logarithms. Use sin²θ+cos²θ=1 and preserve quadrant signs.",
          "worked": {
            "prompt": "Solve 3^(x−1)=27.",
            "solution": "x−1=3, so x=4."
          },
          "practice": {
            "prompt": "If sinθ=5/13 and θ lies in quadrant II, find cosθ.",
            "solution": "−12/13; cosine is negative in quadrant II."
          }
        },
        {
          "id": "cm-sequences",
          "title": "Arithmetic and geometric sequences",
          "topics": "Terms, finite sums, common differences and ratios",
          "lesson": "For arithmetic sequences, aₙ=a₁+(n−1)d and Sₙ=n(a₁+aₙ)/2. For geometric sequences, aₙ=a₁r^(n−1); when r≠1, Sₙ=a₁(1−rⁿ)/(1−r).",
          "worked": {
            "prompt": "An arithmetic sequence has a₁=8 and d=3. Find a₅.",
            "solution": "8+4×3=20."
          },
          "practice": {
            "prompt": "Find the sum of the first five terms of 3,6,12,24,48,…",
            "solution": "3+6+12+24+48=93."
          }
        },
        {
          "id": "cm-calculus",
          "title": "Derivatives and tangent slopes",
          "topics": "Basic derivatives, instantaneous rate and extrema",
          "lesson": "The derivative is an instantaneous rate of change. For a power xⁿ, the derivative is nx^(n−1). Evaluate at the required point; for a quadratic extremum solve f′=0 and inspect the curve.",
          "worked": {
            "prompt": "Find the slope of f(x)=3x²−4x at x=2.",
            "solution": "f′=6x−4, so the slope is 8."
          },
          "practice": {
            "prompt": "Find the maximum of y=−2x²+12x+1.",
            "solution": "At x=3, y=19; the parabola opens downward."
          }
        },
        {
          "id": "cm-conics",
          "title": "Coordinate geometry and conics",
          "topics": "Lines, circles, ellipses, hyperbolas and parabolas",
          "lesson": "Read center and axis lengths from standardized squared forms. An ellipse combines positive squared terms, whereas a hyperbola subtracts them. Complete the square for a circle.",
          "worked": {
            "prompt": "Find the center and radius of x²+y²−6x+4y−12=0.",
            "solution": "(x−3)²+(y+2)²=25. Center (3,−2), radius 5."
          },
          "practice": {
            "prompt": "Find the major-axis vertices of x²/16+y²/9=1.",
            "solution": "(−4,0) and (4,0)."
          }
        },
        {
          "id": "cm-vectors",
          "title": "Vectors, complex numbers and space",
          "topics": "Vector operations, complex arithmetic, 3D coordinates and solids",
          "lesson": "Add corresponding components. The dot product sums their pairwise products. Use i²=−1 for complex arithmetic and all three coordinate differences for distance. A cuboid volume is the product of edge lengths.",
          "worked": {
            "prompt": "Compute (2,−3)·(4,5).",
            "solution": "8−15=−7."
          },
          "practice": {
            "prompt": "Find the distance between (1,2,3) and (4,6,3).",
            "solution": "√(9+16)=5."
          }
        },
        {
          "id": "cm-stat",
          "title": "Probability and statistics",
          "topics": "Classical probability, mean, variance and normal distribution",
          "lesson": "For equally likely outcomes, probability equals favorable outcomes divided by total outcomes. Population variance is the average squared deviation from the mean. A normal distribution is symmetric around its mean.",
          "worked": {
            "prompt": "A bag contains 2 green and 3 blue tokens. Find P(green).",
            "solution": "2/5."
          },
          "practice": {
            "prompt": "Find the population variance of 1,3,5.",
            "solution": "Mean 3; (4+0+4)/3=8/3."
          }
        }
      ]
    },
    {
      "id": "csca-physics",
      "title": "Physics",
      "units": [
        {
          "id": "cp-motion",
          "title": "Motion and forces",
          "topics": "Kinematics, acceleration, free fall and Newton's laws",
          "lesson": "For constant acceleration, v=u+at and s=ut+½at². Keep directions consistent. Net force gives a=F_net/m; balanced forces imply constant velocity.",
          "worked": {
            "prompt": "A toy cart starts at 2 m/s and accelerates at 3 m/s² for 4 s. Find v.",
            "solution": "2+3×4=14 m/s."
          },
          "practice": {
            "prompt": "A 6 kg cart experiences a net force of 12 N to the right. Find acceleration.",
            "solution": "12/6=2 m/s² right."
          }
        },
        {
          "id": "cp-energy",
          "title": "Momentum, impulse and energy",
          "topics": "Momentum conservation, work and energy",
          "lesson": "Momentum p=mv is directional, and impulse equals its change. Total momentum is conserved in an isolated system. Kinetic energy is ½mv²; account for losses when using energy conservation.",
          "worked": {
            "prompt": "A net force of 6 N acts for 3 s. Find impulse magnitude.",
            "solution": "6×3=18 N·s."
          },
          "practice": {
            "prompt": "A 2 kg cart at 6 m/s stops on a frictionless rise. Use g=10 m/s². Find height gained.",
            "solution": "½mv²=mgh, so h=36/20=1.8 m."
          }
        },
        {
          "id": "cp-waves",
          "title": "Circular motion, gravitation and oscillations",
          "topics": "Centripetal acceleration, inverse-square gravity, oscillation and waves",
          "lesson": "Circular acceleration v²/r points toward the center. Gravitational force varies as 1/r² for ideal point masses. Frequency f=1/T and wave speed v=fλ.",
          "worked": {
            "prompt": "A platform marker moves at 4 m/s in a circle of radius 2 m. Find acceleration magnitude.",
            "solution": "16/2=8 m/s² toward the center."
          },
          "practice": {
            "prompt": "A wave has frequency 5 Hz and wavelength 0.8 m. Find speed.",
            "solution": "5×0.8=4 m/s."
          }
        },
        {
          "id": "cp-electric",
          "title": "Electric charges and direct-current circuits",
          "topics": "Coulomb force, field/potential, Ohm's law and ideal circuits",
          "lesson": "Electric field is force per unit positive test charge; potential is energy per charge. Resistances add in series and reciprocals add in parallel. Use V=IR for an ideal resistor.",
          "worked": {
            "prompt": "A 6 Ω resistor is connected across 12 V. Find current.",
            "solution": "12/6=2 A."
          },
          "practice": {
            "prompt": "Find the equivalent resistance of 6 Ω and 3 Ω in parallel.",
            "solution": "1/R=1/6+1/3=1/2, R=2 Ω."
          }
        },
        {
          "id": "cp-magnet",
          "title": "Magnetic fields and induction",
          "topics": "Magnetic force, flux change, Faraday and Lenz laws",
          "lesson": "A charge moving perpendicular to B experiences force magnitude |q|vB; a wire perpendicular to B experiences F=BIL. Changing magnetic flux produces emf; induction opposes the change in flux.",
          "worked": {
            "prompt": "A 0.5 m wire carries 2 A perpendicular to a 0.3 T field. Find force.",
            "solution": "0.3×2×0.5=0.3 N."
          },
          "practice": {
            "prompt": "Flux through a single laboratory coil changes by 0.04 Wb over 0.2 s. Find mean emf magnitude.",
            "solution": "0.04/0.2=0.2 V."
          }
        },
        {
          "id": "cp-thermal",
          "title": "Gases and thermodynamics",
          "topics": "Kinetic model, ideal gas and first law",
          "lesson": "Use kelvin for absolute temperature. A fixed amount of ideal gas obeys pV=nRT. Internal energy changes by heat added minus work done by the gas, ΔU=Q−W.",
          "worked": {
            "prompt": "A sealed ideal gas at constant volume warms from 300 to 450 K. Find pressure ratio.",
            "solution": "450/300=1.5."
          },
          "practice": {
            "prompt": "Gas receives 80 J heat and does 30 J work. Find ΔU.",
            "solution": "80−30=50 J."
          }
        },
        {
          "id": "cp-optics",
          "title": "Reflection, refraction and waves of light",
          "topics": "Reflection, refraction, interference and diffraction",
          "lesson": "Measure reflection and incidence angles from the normal. Refraction obeys n₁sinθ₁=n₂sinθ₂. Coherent in-phase waves interfere constructively at an integer-wavelength path difference; diffraction increases when the aperture approaches the wavelength.",
          "worked": {
            "prompt": "A light ray is incident at 35° from the normal. Find reflection angle.",
            "solution": "35°, also measured from the normal."
          },
          "practice": {
            "prompt": "Light enters material n=1.5 from air n=1 with sinθ₁=0.6. Find sinθ₂.",
            "solution": "1×0.6/1.5=0.4."
          }
        },
        {
          "id": "cp-modern",
          "title": "Photons and atomic structure",
          "topics": "Photoelectric effect, atoms and basic isotope concepts",
          "lesson": "Photon energy E=hf. In ordinary one-photon photoemission, energy must reach the work function. Atomic number counts protons, mass number counts nucleons; isotopes share proton count but can differ in neutron count.",
          "worked": {
            "prompt": "Photon energy is 4 eV and work function 2.5 eV. Find maximum emitted electron kinetic energy.",
            "solution": "4−2.5=1.5 eV."
          },
          "practice": {
            "prompt": "A neutral atom has atomic number 8 and mass number 18. Find protons, neutrons and electrons.",
            "solution": "8 protons, 10 neutrons, 8 electrons."
          }
        }
      ]
    }
  ],
  "topicQuestions": [
    {
      "id": "cm-s1",
      "topic": "cm-sets",
      "question": "Which is {2,4,6,8}∩{1,4,7,8}?",
      "options": [
        "{1,2,4,6,7,8}",
        "{4,8}",
        "{2,6}",
        "{1,7}"
      ],
      "correct": 1,
      "explanation": "4 and 8 occur in both sets.",
      "source": {
        "family": "CSCA Mathematics · Sets and inequalities",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "cm-s2",
      "topic": "cm-sets",
      "question": "Solve x²−7x+10≥0.",
      "options": [
        "(2,5)",
        "[2,5]",
        "(−∞,2]∪[5,∞)",
        "(−∞,2)∪(5,∞)"
      ],
      "correct": 2,
      "explanation": "Factor (x−2)(x−5); the product is nonnegative outside the roots, including both roots.",
      "source": {
        "family": "CSCA Mathematics · Sets and inequalities",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "cm-g1",
      "topic": "cm-graphs",
      "question": "What is the domain of √(2x+6)/(x−2)?",
      "options": [
        "[−3,2)∪(2,∞)",
        "(−3,∞)",
        "[−3,∞)",
        "(−∞,2)∪(2,∞)"
      ],
      "correct": 0,
      "explanation": "Require 2x+6≥0 and x≠2.",
      "source": {
        "family": "CSCA Mathematics · Function properties and graphs",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "cm-g2",
      "topic": "cm-graphs",
      "question": "Which function is odd on the real numbers?",
      "options": [
        "x²+1",
        "|x|",
        "x³+2",
        "x³−4x"
      ],
      "correct": 3,
      "explanation": "For x³−4x, f(−x)=−f(x).",
      "source": {
        "family": "CSCA Mathematics · Function properties and graphs",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "cm-p1",
      "topic": "cm-powers",
      "question": "Solve log₂(x−1)+log₂4=5.",
      "options": [
        "7",
        "9",
        "8",
        "17"
      ],
      "correct": 1,
      "explanation": "4(x−1)=32, so x=9, which is in the domain.",
      "source": {
        "family": "CSCA Mathematics · Powers, logarithms and trigonometry",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "cm-p2",
      "topic": "cm-powers",
      "question": "θ lies in quadrant IV and cosθ=8/17. Find sinθ.",
      "options": [
        "15/17",
        "−8/17",
        "−15/17",
        "17/15"
      ],
      "correct": 2,
      "explanation": "Sine is negative in quadrant IV, with magnitude √(1−64/289)=15/17.",
      "source": {
        "family": "CSCA Mathematics · Powers, logarithms and trigonometry",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "cm-q1",
      "topic": "cm-sequences",
      "question": "Rows of shelves have 5,9,13,… compartments. Find the total for the first six rows.",
      "options": [
        "90",
        "84",
        "75",
        "105"
      ],
      "correct": 0,
      "explanation": "The sixth row has 25; sum 6(5+25)/2=90.",
      "source": {
        "family": "CSCA Mathematics · Arithmetic and geometric sequences",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "cm-q2",
      "topic": "cm-sequences",
      "question": "A geometric sequence starts at 2 with ratio 3. Find the sum of the first four terms.",
      "options": [
        "27",
        "54",
        "78",
        "80"
      ],
      "correct": 3,
      "explanation": "2+6+18+54=80.",
      "source": {
        "family": "CSCA Mathematics · Arithmetic and geometric sequences",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "cm-c1",
      "topic": "cm-calculus",
      "question": "Find the tangent slope of y=x³−2x at x=−2.",
      "options": [
        "−10",
        "10",
        "12",
        "−14"
      ],
      "correct": 1,
      "explanation": "Derivative 3x²−2; at x=−2, 3×4−2=10.",
      "source": {
        "family": "CSCA Mathematics · Derivatives and tangent slopes",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "cm-c2",
      "topic": "cm-calculus",
      "question": "For f(x)=x²−8x+9, where does the minimum occur?",
      "options": [
        "x=−4",
        "x=8",
        "x=4",
        "x=−8"
      ],
      "correct": 2,
      "explanation": "f′=2x−8=0 gives x=4. The parabola opens upward.",
      "source": {
        "family": "CSCA Mathematics · Derivatives and tangent slopes",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "cm-geo1",
      "topic": "cm-conics",
      "question": "What is the slope of the line 3x+2y=10?",
      "options": [
        "−3/2",
        "3/2",
        "−2/3",
        "5"
      ],
      "correct": 0,
      "explanation": "Isolate y=−3x/2+5.",
      "source": {
        "family": "CSCA Mathematics · Coordinate geometry and conics",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "cm-geo2",
      "topic": "cm-conics",
      "question": "Which equation represents a hyperbola?",
      "options": [
        "x²+y²=9",
        "x²/9+y²/4=1",
        "y=x²−1",
        "x²/9−y²/4=1"
      ],
      "correct": 3,
      "explanation": "The standardized squared terms have opposite signs.",
      "source": {
        "family": "CSCA Mathematics · Coordinate geometry and conics",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "cm-v1",
      "topic": "cm-vectors",
      "question": "Simplify (3+2i)(2−i).",
      "options": [
        "4+i",
        "8+i",
        "6−i",
        "8+7i"
      ],
      "correct": 1,
      "explanation": "6−3i+4i−2i²=8+i.",
      "source": {
        "family": "CSCA Mathematics · Vectors, complex numbers and space",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "cm-v2",
      "topic": "cm-vectors",
      "question": "Find the volume of a cuboid with sides 3, 4 and 7 cm.",
      "options": [
        "14 cm³",
        "42 cm³",
        "84 cm³",
        "96 cm³"
      ],
      "correct": 2,
      "explanation": "3×4×7=84 cubic centimeters.",
      "source": {
        "family": "CSCA Mathematics · Vectors, complex numbers and space",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "cm-st1",
      "topic": "cm-stat",
      "question": "Two fair coins are tossed. Find the probability of exactly one head.",
      "options": [
        "1/2",
        "1/4",
        "3/4",
        "1"
      ],
      "correct": 0,
      "explanation": "HT and TH are two of four equally likely outcomes.",
      "source": {
        "family": "CSCA Mathematics · Probability and statistics",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "cm-st2",
      "topic": "cm-stat",
      "question": "A normal distribution has mean 40. What fraction lies strictly below 40?",
      "options": [
        "0",
        "1/4",
        "1",
        "1/2"
      ],
      "correct": 3,
      "explanation": "Symmetry and continuity give one half.",
      "source": {
        "family": "CSCA Mathematics · Probability and statistics",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "cp-mo1",
      "topic": "cp-motion",
      "question": "A lift starts from rest with upward acceleration 1.5 m/s² for 4 s. Find its displacement.",
      "options": [
        "6 m upward",
        "12 m upward",
        "24 m upward",
        "3 m upward"
      ],
      "correct": 1,
      "explanation": "½×1.5×4²=12 m upward.",
      "source": {
        "family": "CSCA Physics · Motion and forces",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "cp-mo2",
      "topic": "cp-motion",
      "question": "A 5 kg cart has horizontal forces 19 N right and 4 N left. Find its acceleration.",
      "options": [
        "4.6 m/s² right",
        "15 m/s² right",
        "3 m/s² right",
        "3 m/s² left"
      ],
      "correct": 2,
      "explanation": "Net force is 15 N right; 15/5=3 m/s².",
      "source": {
        "family": "CSCA Physics · Motion and forces",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "cp-en1",
      "topic": "cp-energy",
      "question": "A 3 kg trolley moving at 4 m/s couples to a stationary 1 kg trolley with negligible external horizontal impulse. Find the common speed.",
      "options": [
        "3 m/s",
        "4 m/s",
        "12 m/s",
        "1 m/s"
      ],
      "correct": 0,
      "explanation": "Conserved momentum 12 kg·m/s divided by total mass 4 kg gives 3 m/s.",
      "source": {
        "family": "CSCA Physics · Momentum, impulse and energy",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "cp-en2",
      "topic": "cp-energy",
      "question": "A constant force of 10 N acts along motion over 2.5 m. Find the work.",
      "options": [
        "4 J",
        "12.5 J",
        "250 J",
        "25 J"
      ],
      "correct": 3,
      "explanation": "W=Fs=10×2.5=25 J.",
      "source": {
        "family": "CSCA Physics · Momentum, impulse and energy",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "cp-wa1",
      "topic": "cp-waves",
      "question": "If the separation of two ideal point masses doubles, their gravitational force becomes:",
      "options": [
        "2F",
        "F/4",
        "F/2",
        "4F"
      ],
      "correct": 1,
      "explanation": "The inverse-square relationship gives F/(2²)=F/4.",
      "source": {
        "family": "CSCA Physics · Circular motion, gravitation and oscillations",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "cp-wa2",
      "topic": "cp-waves",
      "question": "A vibrating string has period 0.2 s and wavelength 0.6 m. Find wave speed.",
      "options": [
        "0.12 m/s",
        "1.2 m/s",
        "3 m/s",
        "5 m/s"
      ],
      "correct": 2,
      "explanation": "Frequency is 1/0.2=5 Hz; speed is 5×0.6=3 m/s.",
      "source": {
        "family": "CSCA Physics · Circular motion, gravitation and oscillations",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "cp-el1",
      "topic": "cp-electric",
      "question": "A positive 2 μC test charge feels an 8 μN force east. Find the electric field.",
      "options": [
        "4 N/C east",
        "16 N/C east",
        "4 N/C west",
        "0.25 N/C east"
      ],
      "correct": 0,
      "explanation": "E=F/q=8/2=4 N/C east for a positive test charge.",
      "source": {
        "family": "CSCA Physics · Electric charges and direct-current circuits",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "cp-el2",
      "topic": "cp-electric",
      "question": "An ideal series circuit contains 4 Ω and 8 Ω resistors connected to 24 V. Find current.",
      "options": [
        "6 A",
        "3 A",
        "12 A",
        "2 A"
      ],
      "correct": 3,
      "explanation": "Total resistance 12 Ω, current 24/12=2 A.",
      "source": {
        "family": "CSCA Physics · Electric charges and direct-current circuits",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "cp-ma1",
      "topic": "cp-magnet",
      "question": "A short current-carrying wire lies parallel to a uniform magnetic field. Find the magnetic force magnitude.",
      "options": [
        "BIL",
        "0",
        "BI/L",
        "IL/B"
      ],
      "correct": 1,
      "explanation": "F=BIL sin(0)=0.",
      "source": {
        "family": "CSCA Physics · Magnetic fields and induction",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "cp-ma2",
      "topic": "cp-magnet",
      "question": "Magnetic flux through each turn of a 20-turn teaching coil decreases by 0.01 Wb in 0.5 s. Find the mean emf magnitude.",
      "options": [
        "0.02 V",
        "0.2 V",
        "0.4 V",
        "1 V"
      ],
      "correct": 2,
      "explanation": "N|ΔΦ|/Δt=20×0.01/0.5=0.4 V.",
      "source": {
        "family": "CSCA Physics · Magnetic fields and induction",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "cp-th1",
      "topic": "cp-thermal",
      "question": "A fixed amount of ideal gas at constant temperature has volume 2 L and pressure 120 kPa. Volume doubles. Find final pressure.",
      "options": [
        "60 kPa",
        "120 kPa",
        "240 kPa",
        "30 kPa"
      ],
      "correct": 0,
      "explanation": "pV is constant, so pressure is halved.",
      "source": {
        "family": "CSCA Physics · Gases and thermodynamics",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "cp-th2",
      "topic": "cp-thermal",
      "question": "Gas releases 15 J of heat while 45 J of work is done on it. Find ΔU.",
      "options": [
        "−60 J",
        "−30 J",
        "60 J",
        "30 J"
      ],
      "correct": 3,
      "explanation": "Q=−15 J, W by gas=−45 J, so ΔU=30 J.",
      "source": {
        "family": "CSCA Physics · Gases and thermodynamics",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "cp-op1",
      "topic": "cp-optics",
      "question": "A ray strikes a plane mirror at 25° to the mirror surface. Find reflection angle measured from the normal.",
      "options": [
        "25°",
        "65°",
        "50°",
        "90°"
      ],
      "correct": 1,
      "explanation": "90°−25°=65° from the normal, equal to incidence.",
      "source": {
        "family": "CSCA Physics · Reflection, refraction and waves of light",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "cp-op2",
      "topic": "cp-optics",
      "question": "Two coherent in-phase light waves arrive at a point with path difference 2λ. What happens?",
      "options": [
        "Destructive interference",
        "No interference",
        "Constructive interference",
        "Refraction only"
      ],
      "correct": 2,
      "explanation": "A whole number of wavelengths gives constructive interference.",
      "source": {
        "family": "CSCA Physics · Reflection, refraction and waves of light",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "cp-mod1",
      "topic": "cp-modern",
      "question": "A metal has work function 3 eV. Can 2 eV photons eject electrons through ordinary one-photon photoemission?",
      "options": [
        "No",
        "Yes, with 1 eV kinetic energy",
        "Yes, with 5 eV kinetic energy",
        "Yes, with zero kinetic energy"
      ],
      "correct": 0,
      "explanation": "Each photon has less energy than the work function.",
      "source": {
        "family": "CSCA Physics · Photons and atomic structure",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "cp-mod2",
      "topic": "cp-modern",
      "question": "Two isotopes of one element must have the same number of:",
      "options": [
        "Neutrons",
        "Nucleons",
        "Mass number",
        "Protons"
      ],
      "correct": 3,
      "explanation": "The element is determined by proton number.",
      "source": {
        "family": "CSCA Physics · Photons and atomic structure",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    }
  ],
  "mockQuestions": [
    {
      "id": "csm01",
      "topic": "cm-sets",
      "question": "Let A={1,3,5,7} and B={3,6,7,9}. How many elements are in A∪B?",
      "options": [
        "6",
        "8",
        "2",
        "4"
      ],
      "correct": 0,
      "explanation": "Shared elements 3 and 7 counted once: 4+4−2=6.",
      "source": {
        "family": "CSCA Mathematics · Sets and inequalities",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "csm02",
      "topic": "cm-sets",
      "question": "Solve (x−3)/(x+4)>0.",
      "options": [
        "(−4,3)",
        "(−∞,−4)∪(3,∞)",
        "(−∞,−4]∪[3,∞)",
        "(−4,∞)"
      ],
      "correct": 1,
      "explanation": "Numerator and denominator have the same sign outside −4 and 3. Both critical points are excluded.",
      "source": {
        "family": "CSCA Mathematics · Sets and inequalities",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "csm03",
      "topic": "cm-graphs",
      "question": "Find the range of f(x)=5−(x+1)².",
      "options": [
        "[5,∞)",
        "All real numbers",
        "(−∞,5]",
        "(−∞,−1]"
      ],
      "correct": 2,
      "explanation": "A square is nonnegative, so f≤5. Equality occurs at x=−1.",
      "source": {
        "family": "CSCA Mathematics · Function properties and graphs",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "csm04",
      "topic": "cm-powers",
      "question": "Solve 4^x=32.",
      "options": [
        "2",
        "3",
        "4",
        "5/2"
      ],
      "correct": 3,
      "explanation": "4=2² and 32=2⁵, so 2x=5.",
      "source": {
        "family": "CSCA Mathematics · Powers, logarithms and trigonometry",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "csm05",
      "topic": "cm-powers",
      "question": "Evaluate log₃27−log₃3.",
      "options": [
        "2",
        "3",
        "6",
        "8"
      ],
      "correct": 0,
      "explanation": "The logarithms are 3 and 1; subtract to get 2.",
      "source": {
        "family": "CSCA Mathematics · Powers, logarithms and trigonometry",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "csm06",
      "topic": "cm-sequences",
      "question": "An arithmetic sequence has first term 11 and fifth term 27. Find its eighth term.",
      "options": [
        "35",
        "39",
        "43",
        "31"
      ],
      "correct": 1,
      "explanation": "Difference (27−11)/4=4; a₈=11+7×4=39.",
      "source": {
        "family": "CSCA Mathematics · Arithmetic and geometric sequences",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "csm07",
      "topic": "cm-calculus",
      "question": "For h(x)=2x³−5x+1, find h′(1).",
      "options": [
        "−2",
        "6",
        "1",
        "7"
      ],
      "correct": 2,
      "explanation": "h′(x)=6x²−5, so h′(1)=1.",
      "source": {
        "family": "CSCA Mathematics · Derivatives and tangent slopes",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "csm08",
      "topic": "cm-conics",
      "question": "Find the radius of (x+4)²+(y−6)²=49.",
      "options": [
        "49",
        "4",
        "6",
        "7"
      ],
      "correct": 3,
      "explanation": "The right side is the radius squared, so r=7.",
      "source": {
        "family": "CSCA Mathematics · Coordinate geometry and conics",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "csm09",
      "topic": "cm-conics",
      "question": "For the ellipse x²/25+y²/9=1, what are the semi-axis lengths in x and y?",
      "options": [
        "5, 3",
        "25, 9",
        "3, 5",
        "4, 3"
      ],
      "correct": 0,
      "explanation": "The positive denominators are squares of the semi-axis lengths.",
      "source": {
        "family": "CSCA Mathematics · Coordinate geometry and conics",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "csm10",
      "topic": "cm-vectors",
      "question": "Compute (−1,5,2)·(3,2,4).",
      "options": [
        "9",
        "15",
        "−15",
        "21"
      ],
      "correct": 1,
      "explanation": "Multiply matching components and sum: −3+10+8=15.",
      "source": {
        "family": "CSCA Mathematics · Vectors, complex numbers and space",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "csm11",
      "topic": "cm-vectors",
      "question": "What is (5−i)/(2+i)?",
      "options": [
        "(11+3i)/5",
        "(9+7i)/5",
        "(9−7i)/5",
        "(11−7i)/5"
      ],
      "correct": 2,
      "explanation": "Multiply by (2−i)/(2−i). The numerator is 9−7i and the denominator is 5.",
      "source": {
        "family": "CSCA Mathematics · Vectors, complex numbers and space",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "csm12",
      "topic": "cm-stat",
      "question": "For the data 2,4,6,8, find population variance.",
      "options": [
        "2",
        "4",
        "20",
        "5"
      ],
      "correct": 3,
      "explanation": "Mean 5; squared deviations 9,1,1,9 have average 5.",
      "source": {
        "family": "CSCA Mathematics · Probability and statistics",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "csp01",
      "topic": "cp-motion",
      "question": "A cyclist travels 30 m east then 10 m west over 8 s. Find average velocity.",
      "options": [
        "2.5 m/s east",
        "5 m/s east",
        "2.5 m/s west",
        "3.75 m/s east"
      ],
      "correct": 0,
      "explanation": "Net displacement 20 m east divided by 8 s.",
      "source": {
        "family": "CSCA Physics · Motion and forces",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "csp02",
      "topic": "cp-motion",
      "question": "A stone dropped from rest falls freely for 2.5 s. Use g=10 m/s². Find speed at that time.",
      "options": [
        "12.5 m/s",
        "25 m/s",
        "31.25 m/s",
        "5 m/s"
      ],
      "correct": 1,
      "explanation": "v=gt=25 m/s; 31.25 m is distance, not speed.",
      "source": {
        "family": "CSCA Physics · Motion and forces",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "csp03",
      "topic": "cp-energy",
      "question": "A stationary ideal 2 kg cart receives an impulse of 10 N·s east. Find final velocity.",
      "options": [
        "20 m/s east",
        "10 m/s east",
        "5 m/s east",
        "5 m/s west"
      ],
      "correct": 2,
      "explanation": "Change in momentum is 10 kg·m/s east; divide by 2 kg.",
      "source": {
        "family": "CSCA Physics · Momentum, impulse and energy",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "csp04",
      "topic": "cp-energy",
      "question": "A 3 kg object is raised vertically by 2 m at constant speed. Use g=10 m/s². Find its increase in gravitational potential energy.",
      "options": [
        "6 J",
        "30 J",
        "15 J",
        "60 J"
      ],
      "correct": 3,
      "explanation": "mgh=3×10×2=60 J; constant speed does not change kinetic energy.",
      "source": {
        "family": "CSCA Physics · Momentum, impulse and energy",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "csp05",
      "topic": "cp-waves",
      "question": "A point moves at 6 m/s on a circle of radius 3 m. Find the centripetal acceleration magnitude.",
      "options": [
        "12 m/s²",
        "2 m/s²",
        "18 m/s²",
        "3 m/s²"
      ],
      "correct": 0,
      "explanation": "v²/r=36/3=12 m/s².",
      "source": {
        "family": "CSCA Physics · Circular motion, gravitation and oscillations",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "csp06",
      "topic": "cp-waves",
      "question": "A repeating wave has speed 18 m/s and frequency 6 Hz. Find its wavelength.",
      "options": [
        "108 m",
        "3 m",
        "12 m",
        "1/3 m"
      ],
      "correct": 1,
      "explanation": "λ=v/f=18/6=3 m.",
      "source": {
        "family": "CSCA Physics · Circular motion, gravitation and oscillations",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "csp07",
      "topic": "cp-electric",
      "question": "An ideal circuit contains two 4 Ω resistors in parallel across 8 V. Find total current.",
      "options": [
        "1 A",
        "2 A",
        "4 A",
        "8 A"
      ],
      "correct": 2,
      "explanation": "Equivalent resistance 2 Ω; total current 8/2=4 A.",
      "source": {
        "family": "CSCA Physics · Electric charges and direct-current circuits",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "csp08",
      "topic": "cp-magnet",
      "question": "A single stationary classroom coil has constant magnetic flux through it. Find the induced emf magnitude.",
      "options": [
        "Flux divided by area",
        "Equal to flux",
        "Always 1 V",
        "0 V"
      ],
      "correct": 3,
      "explanation": "Induced emf depends on the change in flux, not flux itself.",
      "source": {
        "family": "CSCA Physics · Magnetic fields and induction",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "csp09",
      "topic": "cp-thermal",
      "question": "A sealed ideal gas at constant volume has pressure 80 kPa at 240 K. Find pressure at 360 K.",
      "options": [
        "120 kPa",
        "53.3 kPa",
        "80 kPa",
        "200 kPa"
      ],
      "correct": 0,
      "explanation": "p/T is constant; p₂=80×360/240=120 kPa.",
      "source": {
        "family": "CSCA Physics · Gases and thermodynamics",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "csp10",
      "topic": "cp-optics",
      "question": "A beam goes from material n=1.5 into material n=1.0 at an angle whose sine is 0.4. Find the sine of the refraction angle.",
      "options": [
        "0.267",
        "0.6",
        "0.4",
        "1.5"
      ],
      "correct": 1,
      "explanation": "Snell's law: 1.5×0.4/1.0=0.6.",
      "source": {
        "family": "CSCA Physics · Reflection, refraction and waves of light",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "csp11",
      "topic": "cp-modern",
      "question": "A metal has work function 2 eV. Incident photon energy is 5 eV. Find maximum emitted electron kinetic energy.",
      "options": [
        "7 eV",
        "2.5 eV",
        "3 eV",
        "10 eV"
      ],
      "correct": 2,
      "explanation": "KE_max=photon energy−work function=3 eV.",
      "source": {
        "family": "CSCA Physics · Photons and atomic structure",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    },
    {
      "id": "csp12",
      "topic": "cp-modern",
      "question": "A neutral atom has 12 protons and 13 neutrons. How many electrons and what mass number?",
      "options": [
        "13, 25",
        "12, 13",
        "25, 12",
        "12, 25"
      ],
      "correct": 3,
      "explanation": "A neutral atom has 12 electrons. Its mass number is 12+13=25.",
      "source": {
        "family": "CSCA Physics · Photons and atomic structure",
        "pages": "Published topic-family overview (web)",
        "scope": "syllabus-overlap",
        "reference": "CSCA official preparation index; original Tayanch question",
        "scopeText": "Original practice, not an official test item"
      }
    }
  ]
};
