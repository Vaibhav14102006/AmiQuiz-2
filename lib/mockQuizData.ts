export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
  marks: number;
  points?: number;
}

export interface Quiz {
  id: string;
  title: string;
  subject: string;
  timeLimit: number; // in minutes
  totalMarks: number;
  questions: Question[];
  instructions: string[];
}

// General Mathematics Quiz
export const mockMathematicsQuiz: Quiz = {
  id: 'mathematics-quiz-2024',
  title: 'Advanced Mathematics Assessment',
  subject: 'Mathematics',
  timeLimit: 60,
  totalMarks: 100,
  instructions: [
    'This test contains 25 questions of Mathematics',
    'Each question carries 4 marks',
    'There is no negative marking',
    'You can mark questions for review',
    'Timer will auto-submit the test when time expires'
  ],
  questions: [
    {
      id: 'q1',
      text: 'What is the derivative of f(x) = x³ + 2x² - 5x + 3?',
      options: [
        '3x² + 4x - 5',
        'x² + 4x - 5',
        '3x² + 2x - 5',
        '3x³ + 4x² - 5x'
      ],
      correctAnswer: 0,
      explanation: 'Using the power rule: d/dx(xⁿ) = nxⁿ⁻¹',
      topic: 'Calculus',
      difficulty: 'medium',
      marks: 4,
      points: 4
    },
    {
      id: 'q2',
      text: 'Find the integral of ∫(2x + 3)dx',
      options: [
        'x² + 3x + C',
        '2x² + 3x + C',
        'x² + 3x',
        '2x + 3x + C'
      ],
      correctAnswer: 0,
      explanation: '∫(2x + 3)dx = ∫2x dx + ∫3 dx = x² + 3x + C',
      topic: 'Calculus',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q3',
      text: 'What is the limit of (sin x)/x as x approaches 0?',
      options: [
        '0',
        '1',
        '∞',
        'undefined'
      ],
      correctAnswer: 1,
      explanation: 'This is a fundamental limit in calculus: lim(x→0) (sin x)/x = 1',
      topic: 'Calculus',
      difficulty: 'medium',
      marks: 4,
      points: 4
    },
    {
      id: 'q4',
      text: 'Solve the quadratic equation: x² - 5x + 6 = 0',
      options: [
        'x = 2, x = 3',
        'x = -2, x = -3',
        'x = 1, x = 6',
        'x = -1, x = -6'
      ],
      correctAnswer: 0,
      explanation: 'Using factoring: x² - 5x + 6 = (x - 2)(x - 3) = 0, so x = 2 or x = 3',
      topic: 'Algebra',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q5',
      text: 'What is the value of log₁₀(1000)?',
      options: [
        '2',
        '3',
        '4',
        '5'
      ],
      correctAnswer: 1,
      explanation: 'log₁₀(1000) = log₁₀(10³) = 3',
      topic: 'Logarithms',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q6',
      text: 'Find the area of a circle with radius 5 units',
      options: [
        '25π square units',
        '50π square units',
        '75π square units',
        '100π square units'
      ],
      correctAnswer: 0,
      explanation: 'Area = πr² = π(5)² = 25π square units',
      topic: 'Geometry',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q7',
      text: 'What is the probability of rolling a 6 on a fair die?',
      options: [
        '1/6',
        '1/3',
        '1/2',
        '1'
      ],
      correctAnswer: 0,
      explanation: 'A fair die has 6 faces, so P(6) = 1/6',
      topic: 'Probability',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q8',
      text: 'What is the sum of the first 10 natural numbers?',
      options: [
        '45',
        '50',
        '55',
        '60'
      ],
      correctAnswer: 2,
      explanation: 'Sum = n(n+1)/2 = 10(11)/2 = 55',
      topic: 'Arithmetic',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q9',
      text: 'What is the value of sin(30°)?',
      options: [
        '0.25',
        '0.5',
        '0.75',
        '1'
      ],
      correctAnswer: 1,
      explanation: 'sin(30°) = 1/2 = 0.5',
      topic: 'Trigonometry',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q10',
      text: 'What is the slope of the line y = 2x + 3?',
      options: [
        '1',
        '2',
        '3',
        '4'
      ],
      correctAnswer: 1,
      explanation: 'In y = mx + b, m is the slope. Here m = 2',
      topic: 'Linear Algebra',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q11',
      text: 'What is the determinant of a 2x2 matrix [[a,b],[c,d]]?',
      options: [
        'ab + cd',
        'ad - bc',
        'ac + bd',
        'ab - cd'
      ],
      correctAnswer: 1,
      explanation: 'For [[a,b],[c,d]], determinant = ad - bc',
      topic: 'Linear Algebra',
      difficulty: 'medium',
      marks: 4,
      points: 4
    },
    {
      id: 'q12',
      text: 'What is the derivative of eˣ?',
      options: [
        'eˣ',
        'xeˣ',
        'eˣ⁻¹',
        'ln(x)'
      ],
      correctAnswer: 0,
      explanation: 'd/dx(eˣ) = eˣ',
      topic: 'Calculus',
      difficulty: 'medium',
      marks: 4,
      points: 4
    },
    {
      id: 'q13',
      text: 'What is the value of π (pi) to two decimal places?',
      options: [
        '3.12',
        '3.14',
        '3.16',
        '3.18'
      ],
      correctAnswer: 1,
      explanation: 'π ≈ 3.14159..., so to 2 decimal places it is 3.14',
      topic: 'Geometry',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q14',
      text: 'What is the square root of 144?',
      options: [
        '10',
        '12',
        '14',
        '16'
      ],
      correctAnswer: 1,
      explanation: '12² = 144, so √144 = 12',
      topic: 'Arithmetic',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q15',
      text: 'What is the value of cos(60°)?',
      options: [
        '0.25',
        '0.5',
        '0.75',
        '1'
      ],
      correctAnswer: 1,
      explanation: 'cos(60°) = 1/2 = 0.5',
      topic: 'Trigonometry',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q16',
      text: 'What is the formula for the volume of a sphere?',
      options: [
        '4πr²',
        '4/3πr³',
        'πr²h',
        '1/3πr²h'
      ],
      correctAnswer: 1,
      explanation: 'Volume of sphere = 4/3πr³',
      topic: 'Geometry',
      difficulty: 'medium',
      marks: 4,
      points: 4
    },
    {
      id: 'q17',
      text: 'What is the value of 2⁵?',
      options: [
        '16',
        '32',
        '64',
        '128'
      ],
      correctAnswer: 1,
      explanation: '2⁵ = 2 × 2 × 2 × 2 × 2 = 32',
      topic: 'Arithmetic',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q18',
      text: 'What is the derivative of ln(x)?',
      options: [
        '1/x',
        'x',
        '1/x²',
        'x²'
      ],
      correctAnswer: 0,
      explanation: 'd/dx(ln(x)) = 1/x',
      topic: 'Calculus',
      difficulty: 'medium',
      marks: 4,
      points: 4
    },
    {
      id: 'q19',
      text: 'What is the value of tan(45°)?',
      options: [
        '0',
        '1',
        '2',
        '∞'
      ],
      correctAnswer: 1,
      explanation: 'tan(45°) = 1',
      topic: 'Trigonometry',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q20',
      text: 'What is the sum of angles in a triangle?',
      options: [
        '90°',
        '180°',
        '270°',
        '360°'
      ],
      correctAnswer: 1,
      explanation: 'The sum of angles in any triangle is 180°',
      topic: 'Geometry',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q21',
      text: 'What is the value of 0! (zero factorial)?',
      options: [
        '0',
        '1',
        'undefined',
        '∞'
      ],
      correctAnswer: 1,
      explanation: 'By definition, 0! = 1',
      topic: 'Combinatorics',
      difficulty: 'medium',
      marks: 4,
      points: 4
    },
    {
      id: 'q22',
      text: 'What is the derivative of sin(x)?',
      options: [
        'cos(x)',
        '-cos(x)',
        'sin(x)',
        '-sin(x)'
      ],
      correctAnswer: 0,
      explanation: 'd/dx(sin(x)) = cos(x)',
      topic: 'Calculus',
      difficulty: 'medium',
      marks: 4,
      points: 4
    },
    {
      id: 'q23',
      text: 'What is the value of √(-1)?',
      options: [
        '0',
        '1',
        'i',
        '-1'
      ],
      correctAnswer: 2,
      explanation: '√(-1) = i, where i is the imaginary unit',
      topic: 'Complex Numbers',
      difficulty: 'medium',
      marks: 4,
      points: 4
    },
    {
      id: 'q24',
      text: 'What is the formula for the area of a triangle?',
      options: [
        'bh',
        '1/2bh',
        'bh²',
        '1/2bh²'
      ],
      correctAnswer: 1,
      explanation: 'Area of triangle = 1/2 × base × height',
      topic: 'Geometry',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q25',
      text: 'What is the value of e (Euler\'s number) to two decimal places?',
      options: [
        '2.69',
        '2.71',
        '2.73',
        '2.75'
      ],
      correctAnswer: 1,
      explanation: 'e ≈ 2.71828..., so to 2 decimal places it is 2.71',
      topic: 'Calculus',
      difficulty: 'medium',
      marks: 4,
      points: 4
    }
  ]
};

// Computer Science Quiz
export const mockComputerScienceQuiz: Quiz = {
  id: 'computer-science-quiz-2024',
  title: 'Computer Science Fundamentals',
  subject: 'Computer Science',
  timeLimit: 60,
  totalMarks: 100,
  instructions: [
    'This test contains 25 questions of Computer Science',
    'Each question carries 4 marks',
    'There is no negative marking',
    'You can mark questions for review',
    'Timer will auto-submit the test when time expires'
  ],
  questions: [
    {
      id: 'q1',
      text: 'What is the time complexity of binary search?',
      options: [
        'O(1)',
        'O(log n)',
        'O(n)',
        'O(n²)'
      ],
      correctAnswer: 1,
      explanation: 'Binary search has O(log n) time complexity',
      topic: 'Algorithms',
      difficulty: 'medium',
      marks: 4,
      points: 4
    },
    {
      id: 'q2',
      text: 'What is a variable in programming?',
      options: [
        'A fixed value that cannot be changed',
        'A container that stores data values',
        'A function that performs calculations',
        'A type of loop structure'
      ],
      correctAnswer: 1,
      explanation: 'A variable is a container that stores data values',
      topic: 'Programming Basics',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q3',
      text: 'What is the primary function of RAM?',
      options: [
        'Long-term storage',
        'Temporary data storage',
        'Processing calculations',
        'Display output'
      ],
      correctAnswer: 1,
      explanation: 'RAM (Random Access Memory) is used for temporary data storage',
      topic: 'Computer Architecture',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q4',
      text: 'What does HTML stand for?',
      options: [
        'HyperText Markup Language',
        'High Tech Modern Language',
        'Home Tool Markup Language',
        'Hyperlink and Text Markup Language'
      ],
      correctAnswer: 0,
      explanation: 'HTML stands for HyperText Markup Language',
      topic: 'Web Development',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q5',
      text: 'What is the purpose of a firewall?',
      options: [
        'To speed up internet connection',
        'To protect against unauthorized access',
        'To store data',
        'To process calculations'
      ],
      correctAnswer: 1,
      explanation: 'A firewall protects against unauthorized access to a network',
      topic: 'Cybersecurity',
      difficulty: 'medium',
      marks: 4,
      points: 4
    },
    {
      id: 'q6',
      text: 'What is an algorithm?',
      options: [
        'A programming language',
        'A step-by-step procedure to solve a problem',
        'A type of computer hardware',
        'A database management system'
      ],
      correctAnswer: 1,
      explanation: 'An algorithm is a step-by-step procedure to solve a problem',
      topic: 'Algorithms',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q7',
      text: 'What is the time complexity of linear search?',
      options: [
        'O(1)',
        'O(log n)',
        'O(n)',
        'O(n²)'
      ],
      correctAnswer: 2,
      explanation: 'Linear search has O(n) time complexity',
      topic: 'Algorithms',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q8',
      text: 'What is a function in programming?',
      options: [
        'A variable that stores data',
        'A reusable block of code',
        'A type of loop',
        'A data structure'
      ],
      correctAnswer: 1,
      explanation: 'A function is a reusable block of code that performs a specific task',
      topic: 'Programming Basics',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q9',
      text: 'What is the primary function of a CPU?',
      options: [
        'To store data',
        'To process instructions',
        'To display output',
        'To connect to the internet'
      ],
      correctAnswer: 1,
      explanation: 'The CPU (Central Processing Unit) processes instructions',
      topic: 'Computer Architecture',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q10',
      text: 'What is a database?',
      options: [
        'A programming language',
        'An organized collection of data',
        'A type of computer hardware',
        'A network protocol'
      ],
      correctAnswer: 1,
      explanation: 'A database is an organized collection of data',
      topic: 'Databases',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q11',
      text: 'What is the purpose of an operating system?',
      options: [
        'To play games',
        'To manage computer hardware and software',
        'To connect to the internet',
        'To store files'
      ],
      correctAnswer: 1,
      explanation: 'An operating system manages computer hardware and software',
      topic: 'Operating Systems',
      difficulty: 'medium',
      marks: 4,
      points: 4
    },
    {
      id: 'q12',
      text: 'What is a loop in programming?',
      options: [
        'A type of variable',
        'A control structure that repeats code',
        'A function',
        'A data type'
      ],
      correctAnswer: 1,
      explanation: 'A loop is a control structure that repeats code',
      topic: 'Programming Basics',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q13',
      text: 'What is the Internet?',
      options: [
        'A computer program',
        'A global network of computers',
        'A type of software',
        'A hardware component'
      ],
      correctAnswer: 1,
      explanation: 'The Internet is a global network of computers',
      topic: 'Networking',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q14',
      text: 'What is a compiler?',
      options: [
        'A type of computer',
        'A program that translates code',
        'A database',
        'A network device'
      ],
      correctAnswer: 1,
      explanation: 'A compiler is a program that translates source code to machine code',
      topic: 'Programming',
      difficulty: 'medium',
      marks: 4,
      points: 4
    },
    {
      id: 'q15',
      text: 'What is the purpose of encryption?',
      options: [
        'To speed up data transfer',
        'To protect data from unauthorized access',
        'To compress data',
        'To organize data'
      ],
      correctAnswer: 1,
      explanation: 'Encryption protects data from unauthorized access',
      topic: 'Cybersecurity',
      difficulty: 'medium',
      marks: 4,
      points: 4
    },
    {
      id: 'q16',
      text: 'What is a data structure?',
      options: [
        'A programming language',
        'A way to organize and store data',
        'A type of computer hardware',
        'A network protocol'
      ],
      correctAnswer: 1,
      explanation: 'A data structure is a way to organize and store data',
      topic: 'Data Structures',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q17',
      text: 'What is the World Wide Web?',
      options: [
        'A computer program',
        'A collection of websites and web pages',
        'A type of hardware',
        'A programming language'
      ],
      correctAnswer: 1,
      explanation: 'The World Wide Web is a collection of websites and web pages',
      topic: 'Web Development',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q18',
      text: 'What is debugging?',
      options: [
        'Writing new code',
        'Finding and fixing errors in code',
        'Compiling code',
        'Running code'
      ],
      correctAnswer: 1,
      explanation: 'Debugging is finding and fixing errors in code',
      topic: 'Programming',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q19',
      text: 'What is cloud computing?',
      options: [
        'A type of computer hardware',
        'Delivering computing services over the internet',
        'A programming language',
        'A database system'
      ],
      correctAnswer: 1,
      explanation: 'Cloud computing delivers computing services over the internet',
      topic: 'Cloud Computing',
      difficulty: 'medium',
      marks: 4,
      points: 4
    },
    {
      id: 'q20',
      text: 'What is artificial intelligence?',
      options: [
        'A type of computer',
        'The simulation of human intelligence by machines',
        'A programming language',
        'A database system'
      ],
      correctAnswer: 1,
      explanation: 'AI is the simulation of human intelligence by machines',
      topic: 'Artificial Intelligence',
      difficulty: 'medium',
      marks: 4,
      points: 4
    },
    {
      id: 'q21',
      text: 'What is a programming language?',
      options: [
        'A type of computer hardware',
        'A set of instructions for computers',
        'A database system',
        'A network protocol'
      ],
      correctAnswer: 1,
      explanation: 'A programming language is a set of instructions for computers',
      topic: 'Programming',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q22',
      text: 'What is the purpose of a backup?',
      options: [
        'To speed up the computer',
        'To protect data from loss',
        'To connect to the internet',
        'To process calculations'
      ],
      correctAnswer: 1,
      explanation: 'A backup protects data from loss',
      topic: 'Data Management',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q23',
      text: 'What is a server?',
      options: [
        'A type of computer program',
        'A computer that provides services to other computers',
        'A database',
        'A network cable'
      ],
      correctAnswer: 1,
      explanation: 'A server is a computer that provides services to other computers',
      topic: 'Networking',
      difficulty: 'medium',
      marks: 4,
      points: 4
    },
    {
      id: 'q24',
      text: 'What is machine learning?',
      options: [
        'A type of computer hardware',
        'A subset of AI that enables computers to learn',
        'A programming language',
        'A database system'
      ],
      correctAnswer: 1,
      explanation: 'Machine learning is a subset of AI that enables computers to learn',
      topic: 'Machine Learning',
      difficulty: 'medium',
      marks: 4,
      points: 4
    },
    {
      id: 'q25',
      text: 'What is the purpose of version control?',
      options: [
        'To speed up development',
        'To track changes in code over time',
        'To connect to databases',
        'To compile code'
      ],
      correctAnswer: 1,
      explanation: 'Version control tracks changes in code over time',
      topic: 'Software Development',
      difficulty: 'medium',
      marks: 4,
      points: 4
    }
  ]
};

// Chemistry Quiz
export const mockChemistryQuiz: Quiz = {
  id: 'chemistry-quiz-2024',
  title: 'Chemistry Fundamentals',
  subject: 'Chemistry',
  timeLimit: 60,
  totalMarks: 100,
  instructions: [
    'This test contains 25 questions of Chemistry',
    'Each question carries 4 marks',
    'There is no negative marking',
    'You can mark questions for review',
    'Timer will auto-submit the test when time expires'
  ],
  questions: [
    {
      id: 'q1',
      text: 'What is the chemical symbol for gold?',
      options: [
        'Au',
        'Ag',
        'Fe',
        'Cu'
      ],
      correctAnswer: 0,
      explanation: 'Au is the chemical symbol for gold (from Latin aurum)',
      topic: 'Periodic Table',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q2',
      text: 'What is the atomic number of carbon?',
      options: [
        '4',
        '6',
        '8',
        '12'
      ],
      correctAnswer: 1,
      explanation: 'Carbon has atomic number 6',
      topic: 'Periodic Table',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q3',
      text: 'What is the chemical formula for water?',
      options: [
        'H₂O',
        'CO₂',
        'O₂',
        'N₂'
      ],
      correctAnswer: 0,
      explanation: 'Water has the chemical formula H₂O',
      topic: 'Chemical Formulas',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q4',
      text: 'What type of bond is formed between sodium and chlorine in NaCl?',
      options: [
        'Covalent bond',
        'Ionic bond',
        'Metallic bond',
        'Hydrogen bond'
      ],
      correctAnswer: 1,
      explanation: 'NaCl forms an ionic bond between sodium and chlorine',
      topic: 'Chemical Bonding',
      difficulty: 'medium',
      marks: 4,
      points: 4
    },
    {
      id: 'q5',
      text: 'What is the pH of a neutral solution?',
      options: [
        '0',
        '7',
        '14',
        '10'
      ],
      correctAnswer: 1,
      explanation: 'A neutral solution has pH = 7',
      topic: 'Acids and Bases',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q6',
      text: 'What is the molecular formula for glucose?',
      options: [
        'C₆H₁₂O₆',
        'C₁₂H₂₂O₁₁',
        'C₆H₁₀O₅',
        'C₆H₁₄O₆'
      ],
      correctAnswer: 0,
      explanation: 'Glucose has the molecular formula C₆H₁₂O₆',
      topic: 'Organic Chemistry',
      difficulty: 'medium',
      marks: 4,
      points: 4
    },
    {
      id: 'q7',
      text: 'What is the charge of an electron?',
      options: [
        'Positive',
        'Negative',
        'Neutral',
        'Variable'
      ],
      correctAnswer: 1,
      explanation: 'Electrons have a negative charge',
      topic: 'Atomic Structure',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q8',
      text: 'What is the chemical symbol for iron?',
      options: [
        'Ir',
        'Fe',
        'In',
        'Fi'
      ],
      correctAnswer: 1,
      explanation: 'Fe is the chemical symbol for iron (from Latin ferrum)',
      topic: 'Periodic Table',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q9',
      text: 'What is the molecular formula for methane?',
      options: [
        'CH₄',
        'C₂H₆',
        'C₃H₈',
        'C₄H₁₀'
      ],
      correctAnswer: 0,
      explanation: 'Methane has the molecular formula CH₄',
      topic: 'Organic Chemistry',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q10',
      text: 'What is the atomic number of oxygen?',
      options: [
        '6',
        '8',
        '10',
        '16'
      ],
      correctAnswer: 1,
      explanation: 'Oxygen has atomic number 8',
      topic: 'Periodic Table',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q11',
      text: 'What is the chemical formula for carbon dioxide?',
      options: [
        'CO',
        'CO₂',
        'C₂O',
        'C₂O₂'
      ],
      correctAnswer: 1,
      explanation: 'Carbon dioxide has the chemical formula CO₂',
      topic: 'Chemical Formulas',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q12',
      text: 'What type of reaction is photosynthesis?',
      options: [
        'Exothermic',
        'Endothermic',
        'Neutral',
        'Catalytic'
      ],
      correctAnswer: 1,
      explanation: 'Photosynthesis is an endothermic reaction',
      topic: 'Chemical Reactions',
      difficulty: 'medium',
      marks: 4,
      points: 4
    },
    {
      id: 'q13',
      text: 'What is the chemical symbol for silver?',
      options: [
        'Si',
        'Ag',
        'Sr',
        'Au'
      ],
      correctAnswer: 1,
      explanation: 'Ag is the chemical symbol for silver (from Latin argentum)',
      topic: 'Periodic Table',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q14',
      text: 'What is the molecular formula for ethanol?',
      options: [
        'C₂H₅OH',
        'C₂H₆O',
        'C₂H₄O',
        'C₂H₇OH'
      ],
      correctAnswer: 0,
      explanation: 'Ethanol has the molecular formula C₂H₅OH',
      topic: 'Organic Chemistry',
      difficulty: 'medium',
      marks: 4,
      points: 4
    },
    {
      id: 'q15',
      text: 'What is the atomic number of hydrogen?',
      options: [
        '0',
        '1',
        '2',
        '3'
      ],
      correctAnswer: 1,
      explanation: 'Hydrogen has atomic number 1',
      topic: 'Periodic Table',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q16',
      text: 'What is the chemical formula for table salt?',
      options: [
        'NaCl',
        'Na₂Cl',
        'NaCl₂',
        'Na₂Cl₂'
      ],
      correctAnswer: 0,
      explanation: 'Table salt (sodium chloride) has the chemical formula NaCl',
      topic: 'Chemical Formulas',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q17',
      text: 'What is the charge of a proton?',
      options: [
        'Positive',
        'Negative',
        'Neutral',
        'Variable'
      ],
      correctAnswer: 0,
      explanation: 'Protons have a positive charge',
      topic: 'Atomic Structure',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q18',
      text: 'What is the chemical symbol for copper?',
      options: [
        'Co',
        'Cu',
        'Cp',
        'Cr'
      ],
      correctAnswer: 1,
      explanation: 'Cu is the chemical symbol for copper (from Latin cuprum)',
      topic: 'Periodic Table',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q19',
      text: 'What is the molecular formula for propane?',
      options: [
        'C₃H₆',
        'C₃H₈',
        'C₃H₁₀',
        'C₃H₁₂'
      ],
      correctAnswer: 1,
      explanation: 'Propane has the molecular formula C₃H₈',
      topic: 'Organic Chemistry',
      difficulty: 'medium',
      marks: 4,
      points: 4
    },
    {
      id: 'q20',
      text: 'What is the atomic number of nitrogen?',
      options: [
        '5',
        '7',
        '9',
        '14'
      ],
      correctAnswer: 1,
      explanation: 'Nitrogen has atomic number 7',
      topic: 'Periodic Table',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q21',
      text: 'What is the chemical formula for ammonia?',
      options: [
        'NH₃',
        'NH₄',
        'N₂H₃',
        'N₂H₄'
      ],
      correctAnswer: 0,
      explanation: 'Ammonia has the chemical formula NH₃',
      topic: 'Chemical Formulas',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q22',
      text: 'What type of bond is formed between two hydrogen atoms in H₂?',
      options: [
        'Ionic bond',
        'Covalent bond',
        'Metallic bond',
        'Hydrogen bond'
      ],
      correctAnswer: 1,
      explanation: 'H₂ forms a covalent bond between the two hydrogen atoms',
      topic: 'Chemical Bonding',
      difficulty: 'medium',
      marks: 4,
      points: 4
    },
    {
      id: 'q23',
      text: 'What is the chemical symbol for lead?',
      options: [
        'Le',
        'Ld',
        'Pb',
        'Pl'
      ],
      correctAnswer: 2,
      explanation: 'Pb is the chemical symbol for lead (from Latin plumbum)',
      topic: 'Periodic Table',
      difficulty: 'easy',
      marks: 4,
      points: 4
    },
    {
      id: 'q24',
      text: 'What is the molecular formula for butane?',
      options: [
        'C₄H₈',
        'C₄H₁₀',
        'C₄H₁₂',
        'C₄H₁₄'
      ],
      correctAnswer: 1,
      explanation: 'Butane has the molecular formula C₄H₁₀',
      topic: 'Organic Chemistry',
      difficulty: 'medium',
      marks: 4,
      points: 4
    },
    {
      id: 'q25',
      text: 'What is the atomic number of carbon?',
      options: [
        '4',
        '6',
        '8',
        '12'
      ],
      correctAnswer: 1,
      explanation: 'Carbon has atomic number 6',
      topic: 'Periodic Table',
      difficulty: 'easy',
      marks: 4,
      points: 4
    }
  ]
};

// Additional quiz data for different subjects/topics
export const mockQuizzes: Quiz[] = [
  mockMathematicsQuiz,
  mockComputerScienceQuiz,
  mockChemistryQuiz
];

// Mock quiz results data for analytics
export const mockQuizResults = [
  {
    id: 'result-1',
    quizId: 'mathematics-quiz-2024',
    studentName: 'John Doe',
    score: 85,
    totalQuestions: 25,
    correctAnswers: 21,
    timeSpent: 2400, // 40 minutes
    completedAt: '2024-01-15T10:30:00.000Z',
    questionStates: Array(25).fill(null).map(() => ({
      answered: true,
      markedForReview: false,
      selectedAnswer: Math.floor(Math.random() * 4),
      timeSpent: Math.floor(Math.random() * 120) + 30
    }))
  },
  {
    id: 'result-2',
    quizId: 'computer-science-quiz-2024',
    studentName: 'Jane Smith',
    score: 92,
    totalQuestions: 25,
    correctAnswers: 23,
    timeSpent: 2800, // 46 minutes
    completedAt: '2024-01-16T14:20:00.000Z',
    questionStates: Array(25).fill(null).map(() => ({
      answered: true,
      markedForReview: false,
      selectedAnswer: Math.floor(Math.random() * 4),
      timeSpent: Math.floor(Math.random() * 120) + 30
    }))
  },
  {
    id: 'result-3',
    quizId: 'chemistry-quiz-2024',
    studentName: 'Mike Johnson',
    score: 76,
    totalQuestions: 25,
    correctAnswers: 19,
    timeSpent: 3200, // 53 minutes
    completedAt: '2024-01-17T09:15:00.000Z',
    questionStates: Array(25).fill(null).map(() => ({
      answered: true,
      markedForReview: false,
      selectedAnswer: Math.floor(Math.random() * 4),
      timeSpent: Math.floor(Math.random() * 120) + 30
    }))
  },
  {
    id: 'result-4',
    quizId: 'mathematics-quiz-2024',
    studentName: 'Sarah Wilson',
    score: 88,
    totalQuestions: 25,
    correctAnswers: 22,
    timeSpent: 2100, // 35 minutes
    completedAt: '2024-01-18T11:45:00.000Z',
    questionStates: Array(25).fill(null).map(() => ({
      answered: true,
      markedForReview: false,
      selectedAnswer: Math.floor(Math.random() * 4),
      timeSpent: Math.floor(Math.random() * 120) + 30
    }))
  },
  {
    id: 'result-5',
    quizId: 'computer-science-quiz-2024',
    studentName: 'David Brown',
    score: 68,
    totalQuestions: 25,
    correctAnswers: 17,
    timeSpent: 3600, // 60 minutes
    completedAt: '2024-01-19T16:30:00.000Z',
    questionStates: Array(25).fill(null).map(() => ({
      answered: true,
      markedForReview: false,
      selectedAnswer: Math.floor(Math.random() * 4),
      timeSpent: Math.floor(Math.random() * 120) + 30
    }))
  }
]; 