// Original Tayanch practice generated independently from the publicly described topic families.
// This is neither an official exam nor a detailed official syllabus.
import type { ExamPrep } from './imtihonlar.ts';

export const MBZUAI_EXAM_COURSE: ExamPrep = {
  "id": "mbzuai-screening",
  "grantSlug": "mbzuai-undergraduate-scholarship",
  "title": "MBZUAI Undergraduate AI Screening Practice",
  "badge": "Published undergraduate topic families checked",
  "description": "Free, original English practice across mathematics, computational thinking, programming and introductory data/AI reasoning. Study worked examples, topic checks and a 20-question mixed practice set.",
  "officialNote": "MBZUAI publishes four broad topic families for undergraduate screening and directs applicants to its application portal for exam-specific information. For Fall 2027, the online screening is ordinarily required; an exemption may be granted for documented qualifying SAT or ACT results or specified international Olympiad medals. The AED 200 application charge is due after screening. The published fee rules provide a waiver for an overall screening result of at least 75% or an approved screening exemption; reimbursement upon enrollment is separate and is not a guaranteed zero-upfront pathway. Neither the actual exam time limit nor official question count, detailed format, or admission pass score is established here. This is free, original learning practice, not a reproduced official assessment, score prediction or registration service. The MBZUAI undergraduate degree is in Artificial Intelligence, not Civil Engineering.",
  "sources": [
    {
      "title": "MBZUAI undergraduate admissions: published screening topic families and fee rules",
      "url": "https://mbzuai.ac.ae/admissions/undergraduate-admissions/",
      "checked": "2026-12-28"
    },
    {
      "title": "MBZUAI admissions and funding FAQs",
      "url": "https://mbzuai.ac.ae/admissions-aid/",
      "checked": "2026-12-28"
    },
    {
      "title": "MBZUAI Bachelor of Science in Artificial Intelligence — Engineering",
      "url": "https://mbzuai.ac.ae/academics/undergraduate-program/bachelor-in-artificial-intelligence-engineering",
      "checked": "2026-12-28"
    }
  ],
  "groups": [
    {
      "id": "mbz-maths",
      "title": "Mathematics",
      "units": [
        {
          "id": "mbz-algebra",
          "title": "Algebra and equations",
          "topics": "Linear systems, factors and exponents",
          "lesson": "Preserve equality when rearranging equations. For a system, eliminate or substitute a variable; verify the resulting pair in both equations.",
          "worked": {
            "prompt": "Solve 5x−7=18.",
            "solution": "5x=25 and x=5."
          },
          "practice": {
            "prompt": "Solve x+y=9 and x−y=3.",
            "solution": "Adding gives 2x=12; x=6 and y=3."
          }
        },
        {
          "id": "mbz-functions",
          "title": "Functions and graphs",
          "topics": "Function evaluation, composition, domain and intercepts",
          "lesson": "Evaluate the inner function first in a composition. Denominators must be nonzero, and real square roots require nonnegative inputs.",
          "worked": {
            "prompt": "If g(x)=3x−2, find g(4).",
            "solution": "3(4)−2=10."
          },
          "practice": {
            "prompt": "Find the real domain of h(x)=√(x−6).",
            "solution": "x−6≥0, so x≥6."
          }
        },
        {
          "id": "mbz-probability",
          "title": "Probability",
          "topics": "Equally likely outcomes, conditional probability and independence",
          "lesson": "Divide favorable outcomes by possible equally likely outcomes. For independent events multiply probabilities; without replacement, update the remaining counts.",
          "worked": {
            "prompt": "A fair die is rolled. Find P(rolling more than 4).",
            "solution": "Two outcomes out of six: 1/3."
          },
          "practice": {
            "prompt": "Draw twice without replacement from 4 red and 2 blue balls. Find P(two blue).",
            "solution": "(2/6)(1/5)=1/15."
          }
        },
        {
          "id": "mbz-statistics",
          "title": "Statistics",
          "topics": "Mean, median, range and weighted summaries",
          "lesson": "Sort data before taking the median. Sum then divide by count to obtain the mean; weight repeated values by the relevant frequencies.",
          "worked": {
            "prompt": "Calculate the mean of 7, 9, 12 and 20.",
            "solution": "48/4=12."
          },
          "practice": {
            "prompt": "Find the median of 15, 2, 12, 6, 9.",
            "solution": "Sorted: 2, 6, 9, 12, 15. Median 9."
          }
        },
        {
          "id": "mbz-vectors",
          "title": "Matrices and vectors",
          "topics": "Dot products, matrix shapes and linear combinations",
          "lesson": "Multiply matching components then sum for a dot product; a matrix product uses row–column dot products, and inner dimensions must match.",
          "worked": {
            "prompt": "Compute (2, −3, 4)·(5, 1, 2).",
            "solution": "10−3+8=15."
          },
          "practice": {
            "prompt": "Can a 2×4 matrix multiply a 3×2 matrix in that order?",
            "solution": "No; the inner dimensions 4 and 3 differ."
          }
        },
        {
          "id": "mbz-calculus",
          "title": "Introductory calculus",
          "topics": "Rates of change, derivatives, stationary points and simple area",
          "lesson": "For xⁿ, the derivative is nxⁿ⁻¹. A stationary point needs derivative zero, but classify using derivative signs or curvature. Definite integrals give signed area.",
          "worked": {
            "prompt": "Find the gradient of y=3x²+x at x=2.",
            "solution": "Derivative 6x+1; at 2 it is 13."
          },
          "practice": {
            "prompt": "Find the stationary point of y=x²−8x+7.",
            "solution": "2x−8=0 gives x=4; y=−9, a minimum."
          }
        },
        {
          "id": "mbz-discrete",
          "title": "Discrete mathematics",
          "topics": "Sets, combinations, permutations and graph degrees",
          "lesson": "A union collects all distinct elements; intersection means sharing an element. For k distinct selections from n items without replacement, divide the number of ordered selections by k! to count unordered selections.",
          "worked": {
            "prompt": "How many three-person committees from five people?",
            "solution": "5·4·3/(3·2·1)=10."
          },
          "practice": {
            "prompt": "An undirected graph has sum of vertex degrees 18. How many edges?",
            "solution": "Every edge contributes two to degree sum, so 9."
          }
        }
      ]
    },
    {
      "id": "mbz-reasoning",
      "title": "Computational thinking and logic",
      "units": [
        {
          "id": "mbz-logic",
          "title": "Logic and patterns",
          "topics": "Implications, Boolean expressions and explicit sequence rules",
          "lesson": "An implication is false only when its antecedent is true and consequent false. Use stated pattern rules rather than inventing an arbitrary continuation.",
          "worked": {
            "prompt": "What makes P AND Q false?",
            "solution": "At least one of P and Q is false."
          },
          "practice": {
            "prompt": "If the sequence is generated by adding 3 each time, what follows 8, 11, 14?",
            "solution": "17."
          }
        }
      ]
    },
    {
      "id": "mbz-programming",
      "title": "Programming fundamentals",
      "units": [
        {
          "id": "mbz-algorithms",
          "title": "Algorithms and tracing",
          "topics": "Loops, conditionals, search and growth",
          "lesson": "Track each assignment in execution order. Linear search checks items; binary search requires ordered data and reduces the possible interval.",
          "worked": {
            "prompt": "Start count=0. For n in [1, 2, 3, 4] increment count if n is even.",
            "solution": "Only 2 and 4 qualify; count=2."
          },
          "practice": {
            "prompt": "What is the maximum number of comparisons for unsuccessful linear search of six items?",
            "solution": "6."
          }
        },
        {
          "id": "mbz-syntax",
          "title": "Expressions and functions",
          "topics": "Variables, modulo, integer expressions, parameters and return values",
          "lesson": "Assignments replace values; a function returns the result of its own call. Here % denotes the remainder after integer division for nonnegative values.",
          "worked": {
            "prompt": "Define f(x)=x+4. Evaluate f(f(1)).",
            "solution": "f(1)=5, then f(5)=9."
          },
          "practice": {
            "prompt": "Find 23 % 5.",
            "solution": "23=5·4+3, remainder 3."
          }
        },
        {
          "id": "mbz-structures",
          "title": "Basic data structures",
          "topics": "Lists, sets, stacks, queues and indexing",
          "lesson": "A list preserves order, a set stores distinct elements, a stack uses last-in first-out, and a queue uses first-in first-out. Assume zero-based indexing when stated.",
          "worked": {
            "prompt": "A stack contains A, then B, then C at top. Pop twice. What remains?",
            "solution": "A remains."
          },
          "practice": {
            "prompt": "A zero-based list [9, 4, 2, 8] has which item at index 2?",
            "solution": "2."
          }
        }
      ]
    },
    {
      "id": "mbz-data",
      "title": "Data and AI reasoning",
      "units": [
        {
          "id": "mbz-data-ai",
          "title": "Data and introductory machine learning",
          "topics": "Data interpretation, classification, regression, evaluation and data leakage",
          "lesson": "Classification predicts categories, regression predicts numerical quantities. Test on previously unseen examples; comparing only training performance can conceal poor generalization.",
          "worked": {
            "prompt": "A model predicts a temperature in degrees. Is this classification or regression?",
            "solution": "Regression, because the target is numeric."
          },
          "practice": {
            "prompt": "A classifier correctly labels 42 out of 60 held-out inputs. Find accuracy.",
            "solution": "42/60=70%."
          }
        }
      ]
    }
  ],
  "topicQuestions": [
    {
      "id": "mbz-t-01",
      "topic": "mbz-algebra",
      "question": "Solve 4(2x−3)=28.",
      "options": [
        "3",
        "5",
        "7",
        "10"
      ],
      "correct": 1,
      "explanation": "8x−12=28, so 8x=40 and x=5.",
      "source": {
        "family": "Algebra and equations",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-t-02",
      "topic": "mbz-algebra",
      "question": "Solve the system 3u+v=14 and u−v=2. What is u?",
      "options": [
        "3",
        "6",
        "8",
        "4"
      ],
      "correct": 3,
      "explanation": "Add to get 4u=16, so u=4 and v=2.",
      "source": {
        "family": "Algebra and equations",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-t-03",
      "topic": "mbz-functions",
      "question": "Given f(x)=2x+5 and g(x)=x²−1, evaluate f(g(3)).",
      "options": [
        "21",
        "16",
        "17",
        "25"
      ],
      "correct": 0,
      "explanation": "g(3)=8 and f(8)=21.",
      "source": {
        "family": "Functions and graphs",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-t-04",
      "topic": "mbz-functions",
      "question": "Which input is excluded from the real domain of p(x)=6/(x−7)?",
      "options": [
        "−7",
        "0",
        "7",
        "6"
      ],
      "correct": 2,
      "explanation": "The denominator is zero only at x=7.",
      "source": {
        "family": "Functions and graphs",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-t-05",
      "topic": "mbz-probability",
      "question": "A bag holds 3 orange and 5 green counters. Two are drawn without replacement. What is P(both orange)?",
      "options": [
        "9/64",
        "3/8",
        "3/28",
        "5/28"
      ],
      "correct": 2,
      "explanation": "(3/8)(2/7)=6/56=3/28.",
      "source": {
        "family": "Probability",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-t-06",
      "topic": "mbz-probability",
      "question": "A fair coin and a fair six-sided die are used independently. What is P(tails and a roll of 2)?",
      "options": [
        "1/12",
        "1/8",
        "1/3",
        "1/6"
      ],
      "correct": 0,
      "explanation": "Multiply 1/2 by 1/6 to obtain 1/12.",
      "source": {
        "family": "Probability",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-t-07",
      "topic": "mbz-statistics",
      "question": "Find the range of 18, 3, 12, 24, 15.",
      "options": [
        "15",
        "18",
        "24",
        "21"
      ],
      "correct": 3,
      "explanation": "Range is maximum minus minimum: 24−3=21.",
      "source": {
        "family": "Statistics",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-t-08",
      "topic": "mbz-statistics",
      "question": "A quiz has scores 4, 7, 11, 14. What is their mean?",
      "options": [
        "10",
        "9",
        "11",
        "12"
      ],
      "correct": 1,
      "explanation": "(4+7+11+14)/4=36/4=9.",
      "source": {
        "family": "Statistics",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-t-09",
      "topic": "mbz-vectors",
      "question": "Compute (4, −1, 3)·(2, 5, −2).",
      "options": [
        "−3",
        "19",
        "9",
        "−9"
      ],
      "correct": 0,
      "explanation": "4·2+(−1)·5+3·(−2)=8−5−6=−3.",
      "source": {
        "family": "Matrices and vectors",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-t-10",
      "topic": "mbz-vectors",
      "question": "What is the shape of a product of a 5×3 matrix and a 3×2 matrix?",
      "options": [
        "3×3",
        "2×5",
        "5×3",
        "5×2"
      ],
      "correct": 3,
      "explanation": "The inner dimensions match and disappear; the outer dimensions are 5 and 2.",
      "source": {
        "family": "Matrices and vectors",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-t-11",
      "topic": "mbz-calculus",
      "question": "For F(x)=2x³−5x, find F′(2).",
      "options": [
        "14",
        "19",
        "24",
        "11"
      ],
      "correct": 1,
      "explanation": "F′(x)=6x²−5. Thus F′(2)=24−5=19.",
      "source": {
        "family": "Introductory calculus",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-t-12",
      "topic": "mbz-calculus",
      "question": "At which x does y=x²+10x+8 attain its minimum?",
      "options": [
        "5",
        "−10",
        "−5",
        "8"
      ],
      "correct": 2,
      "explanation": "2x+10=0 gives x=−5; positive quadratic coefficient gives a minimum.",
      "source": {
        "family": "Introductory calculus",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-t-13",
      "topic": "mbz-discrete",
      "question": "How many different two-member teams can be chosen from eight students?",
      "options": [
        "56",
        "16",
        "64",
        "28"
      ],
      "correct": 3,
      "explanation": "The order of two members does not matter: 8·7/2=28.",
      "source": {
        "family": "Discrete mathematics",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-t-14",
      "topic": "mbz-discrete",
      "question": "If A={1,3,5} and B={3,5,8}, how many distinct elements are in A∪B?",
      "options": [
        "2",
        "4",
        "5",
        "6"
      ],
      "correct": 1,
      "explanation": "The union is {1,3,5,8}; it contains four elements.",
      "source": {
        "family": "Discrete mathematics",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-t-15",
      "topic": "mbz-logic",
      "question": "Which statement is equivalent to NOT(A OR B)?",
      "options": [
        "A AND B",
        "(NOT A) OR (NOT B)",
        "(NOT A) AND (NOT B)",
        "A OR (NOT B)"
      ],
      "correct": 2,
      "explanation": "By De Morgan’s rule, NOT(A OR B) is true exactly when both A and B are false.",
      "source": {
        "family": "Logic and patterns",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-t-16",
      "topic": "mbz-logic",
      "question": "A sequence obeys a(n+1)=2a(n)+1 and starts at 2. What is the fourth term?",
      "options": [
        "23",
        "11",
        "17",
        "25"
      ],
      "correct": 0,
      "explanation": "The terms are 2, 5, 11, 23.",
      "source": {
        "family": "Logic and patterns",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-t-17",
      "topic": "mbz-algorithms",
      "question": "Initialize s=0. For n in [2, 4, 6], set s=s+n/2. What is s after the loop?",
      "options": [
        "12",
        "3",
        "6",
        "8"
      ],
      "correct": 2,
      "explanation": "Add 1, 2 and 3 to get 6.",
      "source": {
        "family": "Algorithms and tracing",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-t-18",
      "topic": "mbz-algorithms",
      "question": "Search an unsorted list of 15 items from left to right. If the target is absent, how many items are examined?",
      "options": [
        "8",
        "14",
        "1",
        "15"
      ],
      "correct": 3,
      "explanation": "With no ordering or index available, all 15 are examined.",
      "source": {
        "family": "Algorithms and tracing",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-t-19",
      "topic": "mbz-syntax",
      "question": "Let remainder = 34 % 6. What value is stored?",
      "options": [
        "4",
        "5",
        "6",
        "28"
      ],
      "correct": 0,
      "explanation": "34=6·5+4, so the remainder is 4.",
      "source": {
        "family": "Expressions and functions",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-t-20",
      "topic": "mbz-syntax",
      "question": "Define f(x)=3x−1. What is f(2)+f(5)?",
      "options": [
        "21",
        "19",
        "18",
        "20"
      ],
      "correct": 1,
      "explanation": "f(2)=5, f(5)=14; their sum is 19.",
      "source": {
        "family": "Expressions and functions",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-t-21",
      "topic": "mbz-structures",
      "question": "A queue contains P, Q, R in insertion order. Remove one item, then insert S. Which item is now at the front?",
      "options": [
        "P",
        "Q",
        "R",
        "S"
      ],
      "correct": 1,
      "explanation": "FIFO removes P; inserting S at the back leaves Q at the front.",
      "source": {
        "family": "Basic data structures",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-t-22",
      "topic": "mbz-structures",
      "question": "How many distinct values does the set of [2,7,2,9,7,2,4] contain?",
      "options": [
        "4",
        "3",
        "5",
        "7"
      ],
      "correct": 0,
      "explanation": "Distinct values are 2, 7, 9 and 4.",
      "source": {
        "family": "Basic data structures",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-t-23",
      "topic": "mbz-data-ai",
      "question": "A model predicts whether a package is damaged or intact. Which task type fits?",
      "options": [
        "Regression",
        "Sorting by index",
        "Matrix multiplication",
        "Binary classification"
      ],
      "correct": 3,
      "explanation": "The target is one of two categories.",
      "source": {
        "family": "Data and introductory machine learning",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-t-24",
      "topic": "mbz-data-ai",
      "question": "A classifier labels 75 of 100 test images correctly. What is its test accuracy?",
      "options": [
        "25%",
        "1.33%",
        "75%",
        "50%"
      ],
      "correct": 2,
      "explanation": "Accuracy is correct predictions divided by test size: 75/100=75%.",
      "source": {
        "family": "Data and introductory machine learning",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    }
  ],
  "mockQuestions": [
    {
      "id": "mbz-m-01",
      "topic": "mbz-algebra",
      "question": "Factor x²−7x+12.",
      "options": [
        "(x+3)(x+4)",
        "(x−2)(x−6)",
        "(x−3)(x−4)",
        "(x−1)(x−12)"
      ],
      "correct": 2,
      "explanation": "−3−4=−7 and (−3)(−4)=12.",
      "source": {
        "family": "Algebra and equations",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-m-02",
      "topic": "mbz-functions",
      "question": "If r(x)=5−2x, find the x-intercept of its graph.",
      "options": [
        "5/2",
        "−5/2",
        "2/5",
        "5"
      ],
      "correct": 0,
      "explanation": "Set r(x)=0, so 2x=5.",
      "source": {
        "family": "Functions and graphs",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-m-03",
      "topic": "mbz-probability",
      "question": "A box contains 2 black and 6 white marbles. Draw one, replace it, then draw again. What is P(two white)?",
      "options": [
        "15/28",
        "3/4",
        "3/8",
        "9/16"
      ],
      "correct": 3,
      "explanation": "(6/8)²=(3/4)²=9/16.",
      "source": {
        "family": "Probability",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-m-04",
      "topic": "mbz-statistics",
      "question": "A sample has 3 values equal to 5 and 2 values equal to 10. What is the mean?",
      "options": [
        "7.5",
        "7",
        "8",
        "5"
      ],
      "correct": 1,
      "explanation": "Weighted sum is 3·5+2·10=35; divide by five to get 7.",
      "source": {
        "family": "Statistics",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-m-05",
      "topic": "mbz-vectors",
      "question": "For matrix A=[[1, 3],[2, −1]] and vector v=[4,2]ᵀ, find the first component of Av.",
      "options": [
        "6",
        "10",
        "8",
        "4"
      ],
      "correct": 1,
      "explanation": "First row dot product: 1·4+3·2=10.",
      "source": {
        "family": "Matrices and vectors",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-m-06",
      "topic": "mbz-calculus",
      "question": "If h(x)=x⁴−2x², find h′(1).",
      "options": [
        "2",
        "4",
        "−2",
        "0"
      ],
      "correct": 3,
      "explanation": "h′(x)=4x³−4x; at 1, the result is 0.",
      "source": {
        "family": "Introductory calculus",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-m-07",
      "topic": "mbz-discrete",
      "question": "In an undirected graph, vertices have degrees 3, 2, 2, 1. How many edges are there?",
      "options": [
        "4",
        "8",
        "3",
        "5"
      ],
      "correct": 0,
      "explanation": "Degree sum is 8; each edge contributes two, giving 4.",
      "source": {
        "family": "Discrete mathematics",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-m-08",
      "topic": "mbz-logic",
      "question": "An alarm sounds exactly when P is true and Q is false. In which situation does it sound?",
      "options": [
        "P=false, Q=true",
        "P=true, Q=true",
        "P=true, Q=false",
        "P=false, Q=false"
      ],
      "correct": 2,
      "explanation": "P AND (NOT Q) is true exactly when P is true and Q is false.",
      "source": {
        "family": "Logic and patterns",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-m-09",
      "topic": "mbz-algorithms",
      "question": "Start k=1. Repeat the update k=2k exactly four times. What is the final k?",
      "options": [
        "8",
        "4",
        "32",
        "16"
      ],
      "correct": 3,
      "explanation": "The successive values are 2,4,8,16.",
      "source": {
        "family": "Algorithms and tracing",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-m-10",
      "topic": "mbz-syntax",
      "question": "A function m(a,b) returns 2a+b. Find m(4,m(1,3)).",
      "options": [
        "11",
        "13",
        "15",
        "9"
      ],
      "correct": 1,
      "explanation": "m(1,3)=5; then m(4,5)=8+5=13.",
      "source": {
        "family": "Expressions and functions",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-m-11",
      "topic": "mbz-structures",
      "question": "A stack starts empty. Push 6, push 9, pop, push 3. What value is on top?",
      "options": [
        "6",
        "9",
        "3",
        "0"
      ],
      "correct": 2,
      "explanation": "Popping removes 9; pushing 3 puts 3 on top.",
      "source": {
        "family": "Basic data structures",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-m-12",
      "topic": "mbz-data-ai",
      "question": "Which evaluation plan best estimates performance on new data?",
      "options": [
        "Evaluate on a held-out test set not used for fitting or tuning",
        "Evaluate only on examples used for training",
        "Select the highest training score from repeated runs",
        "Include test labels while fitting the model"
      ],
      "correct": 0,
      "explanation": "The held-out set should stay separate from fitting and tuning to assess generalization.",
      "source": {
        "family": "Data and introductory machine learning",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-m-13",
      "topic": "mbz-algebra",
      "question": "If a=3 and b=2, find (a²−b²)/(a−b).",
      "options": [
        "5",
        "1",
        "13",
        "7"
      ],
      "correct": 0,
      "explanation": "Difference of squares gives (a−b)(a+b)/(a−b)=a+b=5.",
      "source": {
        "family": "Algebra and equations",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-m-14",
      "topic": "mbz-functions",
      "question": "For f(x)=√(12−3x), what is its real domain?",
      "options": [
        "x≥4",
        "x<4",
        "x≤4",
        "All real x"
      ],
      "correct": 2,
      "explanation": "12−3x≥0 implies x≤4; x=4 is allowed.",
      "source": {
        "family": "Functions and graphs",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-m-15",
      "topic": "mbz-probability",
      "question": "Among 18 participants, 10 play chess. If one participant is chosen uniformly, what is P(not playing chess)?",
      "options": [
        "5/9",
        "4/9",
        "1/2",
        "8/9"
      ],
      "correct": 1,
      "explanation": "There are 8 nonplayers out of 18, so 8/18=4/9.",
      "source": {
        "family": "Probability",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-m-16",
      "topic": "mbz-statistics",
      "question": "What is the median of the six values 2, 3, 8, 10, 17, 19?",
      "options": [
        "8",
        "10",
        "8.5",
        "9"
      ],
      "correct": 3,
      "explanation": "Average the third and fourth sorted values: (8+10)/2=9.",
      "source": {
        "family": "Statistics",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-m-17",
      "topic": "mbz-vectors",
      "question": "For vector u=(6,8), find its Euclidean length.",
      "options": [
        "14",
        "10",
        "7",
        "100"
      ],
      "correct": 1,
      "explanation": "Length is √(6²+8²)=√100=10.",
      "source": {
        "family": "Matrices and vectors",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-m-18",
      "topic": "mbz-calculus",
      "question": "Find the signed area under y=2x on the interval 0≤x≤3.",
      "options": [
        "9",
        "6",
        "18",
        "3"
      ],
      "correct": 0,
      "explanation": "The area is ∫₀³2x dx=3²−0²=9; equivalently half of 3·6.",
      "source": {
        "family": "Introductory calculus",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-m-19",
      "topic": "mbz-logic",
      "question": "A database accepts an entry exactly when code length is 4 AND the first symbol is A. Which entry is accepted?",
      "options": [
        "B123",
        "A12",
        "A0123",
        "A729"
      ],
      "correct": 3,
      "explanation": "A729 has four symbols and starts with A. Every distractor violates a condition.",
      "source": {
        "family": "Logic and patterns",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    },
    {
      "id": "mbz-m-20",
      "topic": "mbz-data-ai",
      "question": "A dataset contains 40 positive and 60 negative examples. A model predicts 'negative' for all 100. What is its accuracy?",
      "options": [
        "40%",
        "0%",
        "60%",
        "100%"
      ],
      "correct": 2,
      "explanation": "It correctly predicts exactly the 60 negatives, so accuracy is 60%. This can conceal failure on positives.",
      "source": {
        "family": "Data and introductory machine learning",
        "pages": "Undergraduate admissions: screening exam topic list",
        "scope": "supplementary-extension",
        "reference": "MBZUAI public screening topic families",
        "scopeText": "Original related practice, not an official screening item or confirmed detailed syllabus"
      }
    }
  ]
};
