// ============================================================
// All programmes, subjects and questions live here.
//
// Structure:
//   PROGRAMMES = list of programmes (Core, General Science, ...)
//     each programme has a list of subjects
//       each subject has a list of questions
//
// Each question has:
//   question    - the text shown to the student
//   options     - the four choices (A, B, C, D)
//   answer      - position of the correct option: 0 = A, 1 = B, 2 = C, 3 = D
//   explanation - shown on the results page if the student got it wrong
//
// These are sample WASSCE-style questions. Replace them with real past
// questions and add more by copying the same format.
// To add a new subject, copy a whole { id, name, icon, questions } block.
// A subject with an empty questions list shows as "Coming soon".
// ============================================================

const PROGRAMMES = [
  {
    id: "core",
    name: "Core Subjects",
    subjects: [
      {
        id: "core-maths",
        name: "Core Mathematics",
        icon: "➗",
        questions: [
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
        ]
      },
      {
        id: "english",
        name: "English Language",
        icon: "📖",
        questions: [
          {
            question: "Choose the word nearest in meaning to the word in capitals: The manager was very DILIGENT in his work.",
            options: ["lazy", "hardworking", "careless", "slow"],
            answer: 1,
            explanation: "Diligent means showing care and effort in your work, so 'hardworking'."
          },
          {
            question: "Choose the word opposite in meaning to the word in capitals: Her answer was VAGUE.",
            options: ["unclear", "clear", "long", "wrong"],
            answer: 1,
            explanation: "Vague means unclear, so its opposite is 'clear'."
          },
          {
            question: "Neither the teacher nor the students ___ present.",
            options: ["was", "were", "is", "has been"],
            answer: 1,
            explanation: "With 'neither...nor', the verb agrees with the nearer subject, 'students' (plural), so 'were'."
          },
          {
            question: "He has been living in Kumasi ___ 2020.",
            options: ["for", "since", "from", "by"],
            answer: 1,
            explanation: "Use 'since' with a point in time (2020) and 'for' with a length of time (six years)."
          }
        ]
      },
      {
        id: "int-science",
        name: "Integrated Science",
        icon: "🔬",
        questions: [
          {
            question: "Which part of a cell controls its activities?",
            options: ["Cell membrane", "Cytoplasm", "Nucleus", "Vacuole"],
            answer: 2,
            explanation: "The nucleus contains the genetic material and controls the cell's activities."
          },
          {
            question: "What is the SI unit of force?",
            options: ["Joule", "Watt", "Newton", "Pascal"],
            answer: 2,
            explanation: "Force is measured in newtons (N)."
          },
          {
            question: "Which gas do green plants take in for photosynthesis?",
            options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
            answer: 2,
            explanation: "Plants use carbon dioxide and water, with light energy, to make glucose and release oxygen."
          },
          {
            question: "What is the pH of pure water at 25 °C?",
            options: ["0", "5", "7", "14"],
            answer: 2,
            explanation: "Pure water is neutral, with a pH of 7."
          }
        ]
      },
      {
        id: "social",
        name: "Social Studies",
        icon: "🌍",
        questions: [
          {
            question: "On what date did Ghana gain independence?",
            options: ["1 July 1960", "6 March 1957", "24 February 1966", "7 January 1993"],
            answer: 1,
            explanation: "Ghana became independent from Britain on 6 March 1957."
          },
          {
            question: "Which arm of government is mainly responsible for making laws?",
            options: ["Executive", "Judiciary", "Legislature", "Civil Service"],
            answer: 2,
            explanation: "The legislature (Parliament) makes laws. The executive carries them out and the judiciary interprets them."
          },
          {
            question: "Ghana's current constitution is commonly called the ___ Constitution.",
            options: ["1957", "1969", "1979", "1992"],
            answer: 3,
            explanation: "The 1992 Constitution was approved by referendum in 1992 and started the Fourth Republic."
          },
          {
            question: "Which of these is a major cause of rural-urban migration?",
            options: ["Search for jobs", "Fertile farmland", "Low cost of living in cities", "Less traffic in cities"],
            answer: 0,
            explanation: "Many people move to towns and cities looking for jobs and better social amenities."
          }
        ]
      }
    ]
  },

  {
    id: "science",
    name: "General Science",
    subjects: [
      {
        id: "physics",
        name: "Physics",
        icon: "⚡",
        questions: [
          {
            question: "A car travels 120 m in 8 s. What is its average speed?",
            options: ["8 m/s", "12 m/s", "15 m/s", "960 m/s"],
            answer: 2,
            explanation: "Speed = distance ÷ time = 120 ÷ 8 = 15 m/s."
          },
          {
            question: "Which of these is a vector quantity?",
            options: ["Mass", "Speed", "Velocity", "Energy"],
            answer: 2,
            explanation: "Velocity has both size and direction, so it is a vector. The others are scalars."
          },
          {
            question: "Resistors of 4 Ω and 6 Ω are connected in series. What is the total resistance?",
            options: ["2.4 Ω", "10 Ω", "24 Ω", "2 Ω"],
            answer: 1,
            explanation: "In series, resistances add: 4 + 6 = 10 Ω."
          }
        ]
      },
      {
        id: "chemistry",
        name: "Chemistry",
        icon: "⚗️",
        questions: [
          {
            question: "What is the atomic number of carbon?",
            options: ["4", "6", "12", "14"],
            answer: 1,
            explanation: "Carbon has 6 protons, so its atomic number is 6. (12 is its mass number.)"
          },
          {
            question: "Which of these is a noble gas?",
            options: ["Nitrogen", "Oxygen", "Argon", "Chlorine"],
            answer: 2,
            explanation: "Argon is in Group 18 (the noble gases)."
          },
          {
            question: "What type of bond holds sodium chloride (NaCl) together?",
            options: ["Covalent", "Ionic", "Metallic", "Hydrogen"],
            answer: 1,
            explanation: "Sodium gives an electron to chlorine, forming Na⁺ and Cl⁻ ions held by an ionic bond."
          }
        ]
      },
      {
        id: "biology",
        name: "Biology",
        icon: "🧬",
        questions: [
          {
            question: "Which organelle releases energy through respiration?",
            options: ["Ribosome", "Mitochondrion", "Chloroplast", "Golgi body"],
            answer: 1,
            explanation: "Mitochondria carry out aerobic respiration and release energy for the cell."
          },
          {
            question: "Which blood cells help the body fight infection?",
            options: ["Red blood cells", "White blood cells", "Platelets", "Plasma"],
            answer: 1,
            explanation: "White blood cells attack germs and make antibodies."
          },
          {
            question: "Malaria is caused by",
            options: ["a virus", "a bacterium", "Plasmodium", "a fungus"],
            answer: 2,
            explanation: "Malaria is caused by Plasmodium, a protozoan spread by the female Anopheles mosquito."
          }
        ]
      },
      {
        id: "elective-maths",
        name: "Elective Mathematics",
        icon: "📐",
        questions: [
          {
            question: "Differentiate y = 3x² with respect to x.",
            options: ["3x", "6x", "6x²", "x³"],
            answer: 1,
            explanation: "d/dx (axⁿ) = naxⁿ⁻¹, so d/dx (3x²) = 6x."
          },
          {
            question: "Find the sum of the first 10 terms of the sequence 2, 4, 6, ...",
            options: ["20", "100", "110", "220"],
            answer: 2,
            explanation: "Sₙ = n/2 [2a + (n - 1)d] = 10/2 [4 + 18] = 5 × 22 = 110."
          },
          {
            question: "Evaluate ⁵C₂.",
            options: ["5", "10", "20", "25"],
            answer: 1,
            explanation: "⁵C₂ = 5! ÷ (2! × 3!) = 120 ÷ 12 = 10."
          }
        ]
      }
    ]
  },

  {
    id: "business",
    name: "Business",
    subjects: [
      {
        id: "accounting",
        name: "Financial Accounting",
        icon: "🧾",
        questions: [
          {
            question: "Which of these is the accounting equation?",
            options: [
              "Assets = Liabilities + Capital",
              "Assets = Capital - Liabilities",
              "Capital = Assets + Liabilities",
              "Liabilities = Assets + Capital"
            ],
            answer: 0,
            explanation: "What a business owns (assets) is financed by what it owes (liabilities) plus the owner's capital."
          },
          {
            question: "Which of these is a current asset?",
            options: ["Building", "Motor vehicle", "Inventory", "Land"],
            answer: 2,
            explanation: "Inventory is expected to be sold within a year, so it is a current asset. The others are non-current."
          },
          {
            question: "In a cash book, cash received is recorded on the",
            options: ["debit side", "credit side", "both sides", "income statement"],
            answer: 0,
            explanation: "Money coming in is debited to the cash account. Money paid out is credited."
          }
        ]
      },
      {
        id: "economics",
        name: "Economics",
        icon: "📈",
        questions: [
          {
            question: "Opportunity cost is best described as",
            options: [
              "the price paid for a good",
              "the next best alternative forgone",
              "the cost of production",
              "money saved"
            ],
            answer: 1,
            explanation: "Opportunity cost is the value of the next best alternative you give up when making a choice."
          },
          {
            question: "According to the law of demand, when price rises, quantity demanded",
            options: ["rises", "falls", "stays the same", "doubles"],
            answer: 1,
            explanation: "Other things being equal, a higher price leads to a lower quantity demanded."
          },
          {
            question: "The Bank of Ghana is Ghana's",
            options: ["commercial bank", "rural bank", "central bank", "development bank"],
            answer: 2,
            explanation: "The Bank of Ghana is the central bank. It issues currency and controls monetary policy."
          }
        ]
      },
      {
        id: "business-mgmt",
        name: "Business Management",
        icon: "💼",
        questions: [
          {
            question: "Which of these is NOT a function of management?",
            options: ["Planning", "Organising", "Controlling", "Borrowing"],
            answer: 3,
            explanation: "The main functions of management are planning, organising, directing (leading) and controlling."
          },
          {
            question: "A business owned and controlled by one person is called a",
            options: ["partnership", "sole proprietorship", "public company", "cooperative"],
            answer: 1,
            explanation: "A sole proprietorship (sole trader) is owned by one person, who takes all the profit and risk."
          },
          {
            question: "In SWOT analysis, the 'O' stands for",
            options: ["Objectives", "Operations", "Opportunities", "Outputs"],
            answer: 2,
            explanation: "SWOT stands for Strengths, Weaknesses, Opportunities and Threats."
          }
        ]
      }
    ]
  },

  {
    id: "arts",
    name: "General Arts",
    subjects: [
      {
        id: "government",
        name: "Government",
        icon: "🏛️",
        questions: [
          {
            question: "The rule of law means that",
            options: [
              "the president is above the law",
              "everyone is equal before the law",
              "only judges make laws",
              "laws apply only to citizens"
            ],
            answer: 1,
            explanation: "Under the rule of law, the law is supreme and applies equally to everyone, including leaders."
          },
          {
            question: "Who was Ghana's first President?",
            options: ["J. B. Danquah", "Kofi Busia", "Kwame Nkrumah", "Hilla Limann"],
            answer: 2,
            explanation: "Kwame Nkrumah became Ghana's first President when Ghana became a republic in 1960."
          },
          {
            question: "A system in which power is shared between a central government and regional governments is called",
            options: ["unitary", "federalism", "monarchy", "confederation"],
            answer: 1,
            explanation: "In federalism, the constitution divides power between the central and regional (state) governments."
          }
        ]
      },
      {
        id: "geography",
        name: "Geography",
        icon: "🗺️",
        questions: [
          {
            question: "Which is the largest man-made lake in Ghana?",
            options: ["Lake Bosomtwe", "Lake Volta", "Weija Lake", "Lake Kpong"],
            answer: 1,
            explanation: "Lake Volta, formed by the Akosombo Dam, is one of the largest man-made lakes in the world by surface area."
          },
          {
            question: "Lines on a map joining places with equal rainfall are called",
            options: ["isobars", "isotherms", "isohyets", "contours"],
            answer: 2,
            explanation: "Isohyets join places of equal rainfall. Isobars = pressure, isotherms = temperature, contours = height."
          },
          {
            question: "The harmattan wind that reaches Ghana blows from the",
            options: ["Atlantic Ocean", "Sahara Desert", "Gulf of Guinea", "Indian Ocean"],
            answer: 1,
            explanation: "The harmattan is a dry, dusty north-east wind that blows from the Sahara."
          }
        ]
      },
      {
        id: "history",
        name: "History",
        icon: "📜",
        questions: [
          {
            question: "The Convention People's Party (CPP) was founded in 1949 by",
            options: ["J. B. Danquah", "Kwame Nkrumah", "K. A. Busia", "Paa Grant"],
            answer: 1,
            explanation: "Kwame Nkrumah founded the CPP in June 1949 after breaking away from the UGCC."
          },
          {
            question: "The Bond of 1844 was signed between the British and the",
            options: ["Asante", "Fante chiefs", "Ga", "Ewe"],
            answer: 1,
            explanation: "Fante (and other coastal) chiefs signed the Bond of 1844 with the British."
          },
          {
            question: "In which year did the Yaa Asantewaa War take place?",
            options: ["1874", "1896", "1900", "1957"],
            answer: 2,
            explanation: "Yaa Asantewaa led the Asante against the British in 1900, in the War of the Golden Stool."
          }
        ]
      }
    ]
  }
];
