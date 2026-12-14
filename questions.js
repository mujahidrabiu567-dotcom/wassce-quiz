// Each question has:
//   question    - the text shown to the student
//   options     - the four choices (A, B, C, D)
//   answer      - the position of the correct option: 0 = A, 1 = B, 2 = C, 3 = D
//   explanation - shown on the results page if the student got it wrong
//
// These are sample WASSCE-style questions. Replace them with real past questions
// and add more by copying the same format.

const questions = [
  {
    question: "Simplify: 2/3 + 3/4",
    options: ["5/7", "1 1/12", "1 5/12", "6/7"],
    answer: 2,
    explanation: "LCM of 3 and 4 is 12: 8/12 + 9/12 = 17/12 = 1 5/12."
  },
  {
    question: "Solve for x: 3x - 7 = 11",
    options: ["x = 4", "x = 6", "x = 18", "x = 1 1/3"],
    answer: 1,
    explanation: "Add 7 to both sides: 3x = 18, so x = 6."
  },
  {
    question: "Find 15% of GH₵ 240.",
    options: ["GH₵ 24", "GH₵ 30", "GH₵ 36", "GH₵ 40"],
    answer: 2,
    explanation: "15/100 × 240 = 36."
  },
  {
    question: "A rectangle is 8 cm long and 5 cm wide. Find its perimeter.",
    options: ["13 cm", "26 cm", "40 cm", "80 cm"],
    answer: 1,
    explanation: "Perimeter = 2 × (8 + 5) = 26 cm."
  },
  {
    question: "Express 0.00045 in standard form.",
    options: ["4.5 × 10⁻³", "4.5 × 10⁻⁴", "45 × 10⁻⁵", "4.5 × 10⁴"],
    answer: 1,
    explanation: "Move the decimal point 4 places to the right: 4.5 × 10⁻⁴."
  },
  {
    question: "Given that log₁₀ 2 = 0.3010, find log₁₀ 8.",
    options: ["0.6020", "0.9030", "1.2040", "2.4080"],
    answer: 1,
    explanation: "log 8 = log 2³ = 3 × 0.3010 = 0.9030."
  },
  {
    question: "Find the mean of 4, 7, 9, 10 and 5.",
    options: ["6", "7", "8", "9"],
    answer: 1,
    explanation: "Sum = 35, and there are 5 numbers: 35 ÷ 5 = 7."
  },
  {
    question: "A fair die is thrown once. What is the probability of getting an even number?",
    options: ["1/6", "1/3", "1/2", "2/3"],
    answer: 2,
    explanation: "Even numbers are 2, 4 and 6: 3 out of 6 = 1/2."
  },
  {
    question: "Simplify: (x² - 9) / (x - 3)",
    options: ["x - 3", "x + 3", "x² + 3", "x - 9"],
    answer: 1,
    explanation: "x² - 9 = (x - 3)(x + 3). Cancel (x - 3) to get x + 3."
  },
  {
    question: "Two angles of a triangle are 65° and 48°. Find the third angle.",
    options: ["57°", "67°", "77°", "113°"],
    answer: 1,
    explanation: "Angles in a triangle add up to 180°: 180 - 65 - 48 = 67°."
  }
];
