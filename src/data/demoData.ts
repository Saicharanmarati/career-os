import {
  AppState,
  CareerAssessment,
  CareerDiscoveryResult,
  CareerProject,
  CareerRoadmap,
  NextBestStep,
  OpportunityItem,
  SkillGapResult,
  StudentProfile,
  WeeklyProgressPoint,
} from '../types';

export const EDUCATION_STREAMS: Record<string, string[]> = {
  'Class 10': ['General / CBSE / ICSE / State Board', 'Foundation STEM', 'Commerce & Arts Exploration'],
  'Intermediate (Class 12)': [
    'MPC (Maths, Physics, Chemistry)',
    'BiPC (Biology, Physics, Chemistry)',
    'MEC (Maths, Economics, Commerce)',
    'CEC / Humanities & Arts',
  ],
  College: [
    'Computer Science & Engineering (CSE)',
    'AI & Data Science',
    'Electronics & Communication (ECE)',
    'Mechanical / Civil Engineering',
    'B.Sc / BCA / Data Analytics',
    'B.Com / BBA / Product & Business',
  ],
};

export const INTEREST_OPTIONS = [
  'Artificial Intelligence',
  'Coding & Software',
  'Problem Solving',
  'Data & Analytics',
  'UI/UX & Visual Design',
  'Robotics & Hardware',
  'Cybersecurity',
  'Cloud & DevOps',
  'Finance & Fintech',
  'Biotech & Healthcare',
  'Entrepreneurship',
  'Research & Writing',
];

export const COMMON_SKILLS = [
  'Python',
  'Basic C',
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Java',
  'C++',
  'SQL',
  'Git & GitHub',
  'Mathematics & Statistics',
  'Data Structures',
  'Machine Learning',
  'Figma / Design',
  'Excel / Data Analysis',
  'Communication',
];

export const CAREER_GOAL_SUGGESTIONS = [
  'AI Engineer',
  'Full Stack Developer',
  'Data Scientist',
  'Machine Learning Engineer',
  'Cloud & DevOps Engineer',
  'Cybersecurity Analyst',
  'Product Designer (UI/UX)',
  'Embedded Systems Engineer',
];

export const RAHUL_PROFILE: StudentProfile = {
  id: 'student-rahul-demo',
  name: 'Rahul',
  educationLevel: 'College',
  yearOrGrade: 'B.Tech 2nd Year',
  stream: 'Computer Science & Engineering (CSE)',
  subjects: ['Data Structures', 'Discrete Mathematics', 'Computer Organization', 'Python Programming'],
  interests: ['Artificial Intelligence', 'Coding & Software', 'Problem Solving'],
  skills: [
    { name: 'Python', level: 55 },
    { name: 'Basic C', level: 45 },
    { name: 'HTML', level: 65 },
  ],
  careerGoal: 'AI Engineer',
  notSureYet: false,
  onboarded: true,
  weeklyHoursTarget: 12,
  createdAt: '2026-11-15T10:00:00.000Z',
};

export const RAHUL_ASSESSMENT: CareerAssessment = {
  hobbies: 'Solving logic puzzles, experimenting with Python scripts, and following AI breakthroughs',
  favouriteSubjects: 'Mathematics, Computer Science, Problem Solving',
  strengths: 'Analytical reasoning, persistence with debugging, quick to learn new coding concepts',
  weaknesses: 'Need stronger linear algebra, statistics, and end-to-end project deployment experience',
  workEnvironment: 'Collaborative product engineering teams solving technical real-world problems',
  technicalVsCreative: '80% Technical & Algorithmic / 20% Product Design',
  ambitions: 'Build impactful AI systems, contribute to open source, and secure an AI/ML internship by 3rd year',
};

export const RAHUL_DISCOVERY: CareerDiscoveryResult = {
  isSampleData: true,
  summary:
    'Based on Rahul’s B.Tech 2nd Year CSE background, strong problem-solving interest, and existing Python + C foundation, AI Engineering and adjacent data-driven software roles are top matches.',
  recommendations: [
    {
      id: 'career-ai-eng',
      title: 'AI Engineer',
      matchPercentage: 95,
      whyItMatches:
        'Combines your Python foundation, mathematical aptitude, and passion for coding and problem solving to build intelligent applications and ML pipelines.',
      requiredQualifications: [
        'B.Tech in CSE / AI / Data Science (ongoing)',
        'Strong Python, Linear Algebra, and Probability',
        'Portfolio of 3+ applied ML/LLM projects on GitHub',
      ],
      expectedSkills: ['Python', 'NumPy & Pandas', 'Machine Learning', 'PyTorch', 'LLMs & Prompt Engineering', 'APIs'],
      futureOpportunities:
        'High-demand roles in Applied AI Labs, SaaS startups, Fintech, Healthcare AI, and Research Engineering internships.',
      alternativeOptions: ['MLOps Engineer', 'Applied LLM Developer'],
      typicalTimeline: '6–12 months to internship readiness',
    },
    {
      id: 'career-ml-eng',
      title: 'Machine Learning Engineer',
      matchPercentage: 90,
      whyItMatches:
        'Ideal if you enjoy optimizing algorithms, training predictive models, and deploying scalable systems using C/Python foundations.',
      requiredQualifications: ['B.Tech CSE coursework', 'DSA mastery', 'Scikit-learn & Deep Learning foundations'],
      expectedSkills: ['Python', 'Statistics', 'Scikit-learn', 'Deep Learning', 'Docker', 'Model Evaluation'],
      futureOpportunities: 'Core ML teams, autonomous systems, recommendation engines, and computer vision startups.',
      alternativeOptions: ['Computer Vision Engineer', 'NLP Engineer'],
      typicalTimeline: '8–14 months',
    },
    {
      id: 'career-data-sci',
      title: 'Data Scientist',
      matchPercentage: 84,
      whyItMatches:
        'Matches your mathematical problem solving and interest in turning raw datasets into clear insights and predictive decisions.',
      requiredQualifications: ['Strong Statistics & SQL', 'Python Data Stack', 'Exploratory Data Analysis portfolio'],
      expectedSkills: ['Python', 'Pandas', 'SQL', 'Data Visualization', 'Hypothesis Testing', 'Regression Models'],
      futureOpportunities: 'Product analytics, e-commerce intelligence, banking risk modeling, and consulting.',
      alternativeOptions: ['Data Analyst', 'Decision Scientist'],
      typicalTimeline: '5–9 months',
    },
    {
      id: 'career-backend-ai',
      title: 'Full Stack AI Developer',
      matchPercentage: 81,
      whyItMatches:
        'Leverages your existing HTML knowledge alongside Python to ship interactive AI-powered web products quickly.',
      requiredQualifications: ['Web fundamentals (HTML/CSS/JS)', 'Backend APIs', 'LLM & Vector DB integration'],
      expectedSkills: ['TypeScript', 'React', 'Node.js / FastAPI', 'PostgreSQL', 'AI SDKs'],
      futureOpportunities: 'Product startups, hackathons, and rapid AI SaaS prototyping roles.',
      alternativeOptions: ['Software Engineer (Backend)', 'Solutions Engineer'],
      typicalTimeline: '5–8 months',
    },
    {
      id: 'career-swe',
      title: 'Software Development Engineer (SDE)',
      matchPercentage: 78,
      whyItMatches:
        'Your Basic C and Python skills give you a head start in core algorithms, systems thinking, and campus placement readiness.',
      requiredQualifications: ['B.Tech CSE', 'Strong DSA & System Design', '2+ full software projects'],
      expectedSkills: ['C++ / Python', 'Data Structures & Algorithms', 'OS & DBMS', 'Git', 'REST APIs'],
      futureOpportunities: 'Product companies, cloud infrastructure teams, and summer SWE internships.',
      alternativeOptions: ['Systems Engineer', 'Platform Engineer'],
      typicalTimeline: '6–10 months',
    },
  ],
};

export const RAHUL_ROADMAP: CareerRoadmap = {
  isSampleData: true,
  careerGoal: 'AI Engineer',
  overview:
    'A structured 6-month roadmap tailored for a B.Tech 2nd Year CSE student with Python, Basic C, and HTML fundamentals—moving smoothly from Python data mastery to Machine Learning, real AI projects, hackathons, and internship readiness.',
  estimatedDuration: '6 Months (24 Weeks)',
  milestones: [
    {
      id: 'ms-1',
      title: 'Python Mastery & Data Stack',
      description:
        'Bridge from basic Python syntax into clean object-oriented code, NumPy vectorization, and Pandas data manipulation.',
      level: 'Beginner',
      timeframe: 'Month 1 · Weeks 1–4',
      weeklyTarget: '8–10 hrs/week · Complete 15 Python problems & 1 mini data notebook',
      skillsUnlocked: ['Python OOP', 'NumPy', 'Pandas', 'Data Cleaning'],
      tasks: [
        { id: 't-1-1', title: 'Master Python functions, dictionaries, and list comprehensions', estimatedHours: 5, completed: true },
        { id: 't-1-2', title: 'Learn NumPy arrays, broadcasting, and matrix operations', estimatedHours: 6, completed: true },
        { id: 't-1-3', title: 'Explore Pandas DataFrames for CSV analysis and cleaning', estimatedHours: 7, completed: false },
        { id: 't-1-4', title: 'Build Student Marks Analysis notebook with Matplotlib charts', estimatedHours: 6, completed: false },
      ],
    },
    {
      id: 'ms-2',
      title: 'Mathematics for AI & Core DSA',
      description:
        'Build intuition for vectors, gradients, probability, and core Data Structures needed for both ML models and technical interviews.',
      level: 'Beginner',
      timeframe: 'Month 2 · Weeks 5–8',
      weeklyTarget: '10 hrs/week · 2 math modules + 10 DSA array/tree problems',
      skillsUnlocked: ['Linear Algebra', 'Probability & Stats', 'Time Complexity', 'Trees & Graphs'],
      tasks: [
        { id: 't-2-1', title: 'Linear algebra intuition: dot products, matrices, eigenvalues', estimatedHours: 7, completed: false },
        { id: 't-2-2', title: 'Probability, Bayes rule, and gradient descent calculus basics', estimatedHours: 7, completed: false },
        { id: 't-2-3', title: 'Practice Arrays, HashMaps, Recursion, and Trees in Python', estimatedHours: 10, completed: false },
      ],
    },
    {
      id: 'ms-3',
      title: 'Classical Machine Learning Foundations',
      description:
        'Train, evaluate, and tune supervised and unsupervised ML models using Scikit-learn on real tabular datasets.',
      level: 'Intermediate',
      timeframe: 'Month 3 · Weeks 9–12',
      weeklyTarget: '10–12 hrs/week · Train 3 end-to-end Scikit-learn pipelines',
      skillsUnlocked: ['Scikit-learn', 'Feature Engineering', 'Model Evaluation', 'Cross-Validation'],
      tasks: [
        { id: 't-3-1', title: 'Implement Linear & Logistic Regression from scratch and Scikit-learn', estimatedHours: 8, completed: false },
        { id: 't-3-2', title: 'Master Decision Trees, Random Forests, and XGBoost basics', estimatedHours: 8, completed: false },
        { id: 't-3-3', title: 'Learn Precision/Recall, ROC-AUC, and hyperparameter tuning', estimatedHours: 6, completed: false },
      ],
    },
    {
      id: 'ms-4',
      title: 'Neural Networks, PyTorch & Applied LLMs',
      description:
        'Step into deep learning with PyTorch and build practical generative AI applications using embeddings and APIs.',
      level: 'Intermediate',
      timeframe: 'Month 4 · Weeks 13–16',
      weeklyTarget: '12 hrs/week · Build 1 neural classifier + 1 RAG prototype',
      skillsUnlocked: ['PyTorch', 'Neural Networks', 'Embeddings', 'LLM APIs'],
      tasks: [
        { id: 't-4-1', title: 'Build and train a multi-layer neural network in PyTorch', estimatedHours: 9, completed: false },
        { id: 't-4-2', title: 'Understand Transformers, tokenization, and semantic embeddings', estimatedHours: 7, completed: false },
        { id: 't-4-3', title: 'Create a FastAPI backend serving an AI study assistant', estimatedHours: 8, completed: false },
      ],
    },
    {
      id: 'ms-5',
      title: 'GitHub Portfolio & Hackathon Sprint',
      description:
        'Package your strongest projects with clean READMEs, live demos, and compete in a 48-hour AI hackathon.',
      level: 'Advanced',
      timeframe: 'Month 5 · Weeks 17–20',
      weeklyTarget: '10 hrs/week · Ship 2 polished repos + 1 hackathon submission',
      skillsUnlocked: ['Git Workflows', 'FastAPI Deployment', 'System Demoing', 'Team Collaboration'],
      tasks: [
        { id: 't-5-1', title: 'Structure 3 GitHub repositories with architecture diagrams & tests', estimatedHours: 6, completed: false },
        { id: 't-5-2', title: 'Deploy an interactive AI web app using Python + HTML/React', estimatedHours: 8, completed: false },
        { id: 't-5-3', title: 'Participate in a weekend AI Buildathon or Kaggle competition', estimatedHours: 12, completed: false },
      ],
    },
    {
      id: 'ms-6',
      title: 'Internship Applications & Interview Prep',
      description:
        'Refine your resume for B.Tech summer AI/ML internships, practice ML system explanations, and sharpen coding rounds.',
      level: 'Advanced',
      timeframe: 'Month 6 · Weeks 21–24',
      weeklyTarget: '10 hrs/week · 15 DSA medium problems + 5 tailored applications/week',
      skillsUnlocked: ['Technical Storytelling', 'ML Interview Prep', 'Resume Optimization'],
      tasks: [
        { id: 't-6-1', title: 'Craft a quantified 1-page technical resume highlighting AI projects', estimatedHours: 4, completed: false },
        { id: 't-6-2', title: 'Complete 25 curated DSA + Python ML coding interview questions', estimatedHours: 12, completed: false },
        { id: 't-6-3', title: 'Apply to 15 summer research & AI engineering internships', estimatedHours: 6, completed: false },
      ],
    },
  ],
  alternativePathways: [
    {
      title: 'Research-First AI Pathway',
      description: 'Focus deeper on PyTorch paper implementations, math proofs, and working under a college CS professor.',
      whenToChoose: 'Choose this if you plan to pursue an MS/PhD or research fellowships.',
    },
    {
      title: 'Full Stack AI Product Pathway',
      description: 'Combine TypeScript/React with LLM APIs, vector search, and FastAPI to build consumer AI apps fast.',
      whenToChoose: 'Choose this if you enjoy frontend UI and startup hackathons alongside AI.',
    },
  ],
};

export const RAHUL_SKILL_GAP: SkillGapResult = {
  isSampleData: true,
  summary:
    'You already have a solid start in Python (55%) and HTML (65%). Your highest-leverage gaps for AI Engineer internships are Pandas/NumPy data fluency, Mathematics for ML, and Scikit-learn/PyTorch.',
  nextSkillFocus: 'NumPy & Pandas Data Analysis',
  skillGaps: [
    {
      skill: 'Python & OOP',
      currentLevel: 55,
      targetLevel: 85,
      priority: 'High',
      recommendation: 'Level up list comprehensions, OOP classes, and NumPy vector operations.',
    },
    {
      skill: 'NumPy & Pandas',
      currentLevel: 15,
      targetLevel: 80,
      priority: 'High',
      recommendation: 'Complete Kaggle Pandas micro-course and analyze a student dataset.',
    },
    {
      skill: 'Math for AI (Linear Algebra & Stats)',
      currentLevel: 30,
      targetLevel: 75,
      priority: 'High',
      recommendation: 'Cover vectors, matrix multiplication, probability, and gradient descent visually.',
    },
    {
      skill: 'Machine Learning (Scikit-learn)',
      currentLevel: 0,
      targetLevel: 75,
      priority: 'Medium',
      recommendation: 'Start after completing the Student Marks Analysis Python project.',
    },
    {
      skill: 'Data Structures & Algorithms',
      currentLevel: 35,
      targetLevel: 75,
      priority: 'Medium',
      recommendation: 'Solve 3–4 array/string/tree problems weekly alongside your 2nd-year coursework.',
    },
    {
      skill: 'Git & GitHub',
      currentLevel: 20,
      targetLevel: 75,
      priority: 'Low',
      recommendation: 'Push every mini-project to GitHub with clear commit history and READMEs.',
    },
  ],
  resources: [
    {
      id: 'res-1',
      title: 'Kaggle Learn: Pandas & Intro to Machine Learning',
      provider: 'Kaggle',
      category: 'Free Course',
      skillCovered: 'NumPy & Pandas',
      difficulty: 'Beginner',
      duration: '4 hours',
      url: 'https://www.kaggle.com/learn',
      whyRecommended: 'Hands-on browser notebooks directly targeting your biggest immediate skill gap.',
    },
    {
      id: 'res-2',
      title: 'Essence of Linear Algebra (Visual Series)',
      provider: '3Blue1Brown (YouTube)',
      category: 'YouTube',
      skillCovered: 'Math for AI',
      difficulty: 'Beginner',
      duration: '3 hours',
      url: 'https://www.3blue1brown.com/topics/linear-algebra',
      whyRecommended: 'Builds crystal-clear geometric intuition for vectors and matrices used in ML.',
    },
    {
      id: 'res-3',
      title: 'Python Official Tutorial & Standard Library',
      provider: 'Python.org',
      category: 'Documentation',
      skillCovered: 'Python & OOP',
      difficulty: 'Beginner',
      duration: 'Self-paced',
      url: 'https://docs.python.org/3/tutorial/',
      whyRecommended: 'Authoritative reference for data structures, modules, and clean Python idioms.',
    },
    {
      id: 'res-4',
      title: 'CS50’s Introduction to Programming with Python',
      provider: 'Harvard CS50',
      category: 'Certification',
      skillCovered: 'Python & OOP',
      difficulty: 'Beginner',
      duration: 'Self-paced',
      url: 'https://cs50.harvard.edu/python/',
      whyRecommended: 'Reinforces problem solving, unit testing, and object-oriented Python.',
    },
    {
      id: 'res-5',
      title: 'PyTorch Official Beginner Tutorials',
      provider: 'PyTorch',
      category: 'Documentation',
      skillCovered: 'Deep Learning',
      difficulty: 'Intermediate',
      duration: '6 hours',
      url: 'https://pytorch.org/tutorials/',
      whyRecommended: 'Best official stepping stone once your Scikit-learn foundations are complete.',
    },
    {
      id: 'res-6',
      title: 'NeetCode & LeetCode Blind 75 Practice',
      provider: 'LeetCode',
      category: 'Coding Challenge',
      skillCovered: 'Data Structures & Algorithms',
      difficulty: 'Beginner to Medium',
      duration: '30 mins/day',
      url: 'https://leetcode.com/problemset/',
      whyRecommended: 'Builds coding speed in Python/C for B.Tech internship online assessments.',
    },
  ],
};

export const RAHUL_PROJECTS: CareerProject[] = [
  {
    id: 'proj-1',
    title: 'Student Marks & Performance Analysis Engine',
    description:
      'Analyze multi-semester student grades using Python, NumPy, and Pandas to uncover weak subjects, predict GPA trends, and generate visual performance reports.',
    difficulty: 'Beginner',
    technologies: ['Python', 'NumPy', 'Pandas', 'Matplotlib'],
    skillsGained: ['Data Cleaning', 'Statistical Summaries', 'Data Visualization', 'GitHub'],
    estimatedWeeks: 2,
    status: 'In Progress',
    milestones: [
      { id: 'pm-1-1', title: 'Generate or load a clean CSV dataset of 500 student records', completed: true },
      { id: 'pm-1-2', title: 'Compute subject averages, percentiles, and correlation matrices with Pandas', completed: false },
      { id: 'pm-1-3', title: 'Plot distribution & trend charts and export a summary report', completed: false },
      { id: 'pm-1-4', title: 'Publish notebook and README to GitHub', completed: false },
    ],
  },
  {
    id: 'proj-2',
    title: 'Campus Placement & Internship Readiness Predictor',
    description:
      'Train a Scikit-learn classification & regression pipeline that estimates internship readiness from coding practice hours, GPA, and project count with feature importance explanations.',
    difficulty: 'Intermediate',
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'FastAPI', 'HTML'],
    skillsGained: ['Feature Engineering', 'Random Forests', 'Model Evaluation', 'REST APIs'],
    estimatedWeeks: 3,
    status: 'Not Started',
    milestones: [
      { id: 'pm-2-1', title: 'Prepare features and perform train/test split with cross-validation', completed: false },
      { id: 'pm-2-2', title: 'Compare Logistic Regression, Random Forest, and Gradient Boosting accuracy', completed: false },
      { id: 'pm-2-3', title: 'Wrap trained model in a FastAPI endpoint with simple HTML frontend', completed: false },
    ],
  },
  {
    id: 'proj-3',
    title: 'Smart Lecture Notes Q&A Assistant (RAG)',
    description:
      'Build an AI study companion that indexes B.Tech PDF lecture slides using embeddings and answers exam questions with cited page snippets.',
    difficulty: 'Advanced',
    technologies: ['Python', 'PyTorch / Embeddings', 'FastAPI', 'Vector Search', 'HTML/CSS'],
    skillsGained: ['Semantic Search', 'Chunking Strategies', 'Prompt Engineering', 'Full-Stack AI'],
    estimatedWeeks: 4,
    status: 'Not Started',
    milestones: [
      { id: 'pm-3-1', title: 'Extract and chunk text cleanly from PDF lecture notes', completed: false },
      { id: 'pm-3-2', title: 'Generate vector embeddings and implement cosine similarity retrieval', completed: false },
      { id: 'pm-3-3', title: 'Connect LLM answer synthesis with source citation display', completed: false },
      { id: 'pm-3-4', title: 'Deploy live demo and record a 2-minute walkthrough video', completed: false },
    ],
  },
];

export const SAMPLE_OPPORTUNITIES: OpportunityItem[] = [
  {
    id: 'opp-1',
    title: 'Campus AI Innovators Buildathon (Sample)',
    organizer: 'National Student Tech Collective',
    category: 'Buildathon',
    eligibility: 'B.Tech / Undergraduate Students (All Years)',
    deadline: '2026-12-28',
    mode: 'Online',
    description:
      '48-hour student buildathon focused on practical AI tools for education, sustainability, and productivity. Great beginner-friendly team format.',
    skillsMatched: ['Python', 'AI / LLMs', 'HTML'],
    targetEducation: ['College', 'Intermediate (Class 12)'],
    url: 'https://devpost.com/hackathons',
    isSampleListing: true,
    saved: true,
  },
  {
    id: 'opp-2',
    title: 'Kaggle Getting Started ML Playground',
    organizer: 'Kaggle Community',
    category: 'Coding Competition',
    eligibility: 'Open to Class 10, Class 12 & College Students',
    deadline: 'Rolling / Always Open',
    mode: 'Online',
    description:
      'Beginner-friendly tabular machine learning challenges (Titanic, House Prices) ideal for practicing Pandas and Scikit-learn.',
    skillsMatched: ['Python', 'Pandas', 'Scikit-learn'],
    targetEducation: ['Class 10', 'Intermediate (Class 12)', 'College'],
    url: 'https://www.kaggle.com/competitions',
    isSampleListing: false,
    saved: false,
  },
  {
    id: 'opp-3',
    title: 'Summer AI & Data Engineering Intern Track (Sample)',
    organizer: 'Applied Intelligence Labs',
    category: 'Internship',
    eligibility: 'B.Tech 2nd & 3rd Year CSE / AI Students',
    deadline: '2027-01-20',
    mode: 'Hybrid',
    description:
      '10-week mentorship-driven summer internship working on data preprocessing pipelines, model evaluation, and internal AI dashboards.',
    skillsMatched: ['Python', 'Data Analysis', 'Git'],
    targetEducation: ['College'],
    url: 'https://internshala.com/internships/',
    isSampleListing: true,
    saved: true,
  },
  {
    id: 'opp-4',
    title: 'Future STEM Builders Scholarship (Sample)',
    organizer: 'Horizon Education Foundation',
    category: 'Scholarship',
    eligibility: 'Class 10, Class 12 & 1st–2nd Year Engineering Students',
    deadline: '2027-02-10',
    mode: 'Online',
    description:
      'Merit-and-project scholarship supporting young technologists pursuing Computer Science, AI, or Applied Mathematics.',
    skillsMatched: ['Problem Solving', 'Python'],
    targetEducation: ['Class 10', 'Intermediate (Class 12)', 'College'],
    url: 'https://scholarships.gov.in/',
    isSampleListing: true,
    saved: false,
  },
  {
    id: 'opp-5',
    title: 'Hands-On PyTorch & Neural Networks Workshop (Sample)',
    organizer: 'OpenML Campus Chapter',
    category: 'Workshop',
    eligibility: 'Intermediate & College Students knowing Python basics',
    deadline: '2026-12-18',
    mode: 'Online',
    description:
      'Live weekend coding workshop walking through tensors, backpropagation, and training your first image classifier.',
    skillsMatched: ['Python', 'NumPy'],
    targetEducation: ['Intermediate (Class 12)', 'College'],
    url: 'https://pytorch.org/events',
    isSampleListing: true,
    saved: false,
  },
  {
    id: 'opp-6',
    title: 'Junior CodeSprint Algorithmic Contest (Sample)',
    organizer: 'University Coding Guild',
    category: 'Hackathon',
    eligibility: 'Class 10, Class 12 & 1st–2nd Year College Students',
    deadline: '2026-12-22',
    mode: 'Online',
    description:
      '3-hour algorithmic problem-solving sprint plus mini-project showcase for students building early competitive coding confidence.',
    skillsMatched: ['Basic C', 'Python', 'Problem Solving'],
    targetEducation: ['Class 10', 'Intermediate (Class 12)', 'College'],
    url: 'https://www.hackerearth.com/challenges/',
    isSampleListing: true,
    saved: false,
  },
];

export const RAHUL_NEXT_BEST_STEP: NextBestStep = {
  isSampleData: true,
  headline:
    'You have completed Python basics and NumPy operations. Your next best step is to finish the Student Marks Analysis project using Pandas before starting Machine Learning.',
  rationale:
    'Right now your Python is at 55%, while NumPy & Pandas sit at 15%. Building one clean data analysis project cements dataframe skills and makes Scikit-learn dramatically easier in Month 3.',
  actionLabel: 'Continue Project Milestone',
  targetTab: 'projects',
  estimatedTime: '6 hours this week',
  prioritySkill: 'NumPy & Pandas',
  weeklyPlan: [
    {
      day: 'Day 1–2',
      task: 'Complete Kaggle Pandas micro-lessons on DataFrames, filtering, and groupby()',
      duration: '2 hrs',
      outcome: 'Confident loading & cleaning real CSV datasets',
    },
    {
      day: 'Day 3',
      task: 'Compute subject averages & GPA correlations in Student Marks Analysis',
      duration: '2 hrs',
      outcome: 'Core analysis notebook working end-to-end',
    },
    {
      day: 'Day 4',
      task: 'Plot clear grade distribution charts with Matplotlib & write insights',
      duration: '1.5 hrs',
      outcome: 'Portfolio-ready visual report',
    },
    {
      day: 'Day 5',
      task: 'Push project to GitHub with README + solve 3 Python array problems',
      duration: '1.5 hrs',
      outcome: 'First public AI/Data repository live',
    },
  ],
};

export const INITIAL_WEEKLY_PROGRESS: WeeklyProgressPoint[] = [
  { week: 'Wk 1', hours: 5.5, tasksCompleted: 2 },
  { week: 'Wk 2', hours: 7.0, tasksCompleted: 3 },
  { week: 'Wk 3', hours: 8.5, tasksCompleted: 3 },
  { week: 'Wk 4', hours: 10.2, tasksCompleted: 4 },
];

export function createRahulDemoState(): AppState {
  return {
    profile: structuredClone(RAHUL_PROFILE),
    assessment: structuredClone(RAHUL_ASSESSMENT),
    discoveryResult: structuredClone(RAHUL_DISCOVERY),
    roadmap: structuredClone(RAHUL_ROADMAP),
    skillGap: structuredClone(RAHUL_SKILL_GAP),
    projects: structuredClone(RAHUL_PROJECTS),
    opportunities: structuredClone(SAMPLE_OPPORTUNITIES),
    nextBestStep: structuredClone(RAHUL_NEXT_BEST_STEP),
    mentorHistory: [
      {
        id: 'msg-welcome',
        role: 'assistant',
        content:
          "Hi Rahul! I've reviewed your B.Tech 2nd Year CSE profile — you already have a great start with Python (55%), Basic C (45%), and HTML (65%). Since your goal is becoming an AI Engineer, let's build your Pandas & data-analysis muscle with the Student Marks Analysis project before diving into Machine Learning. What would you like to tackle today?",
        timestamp: new Date().toISOString(),
        suggestedActions: [
          { label: 'View My Roadmap', targetTab: 'roadmap' },
          { label: 'Open Student Marks Project', targetTab: 'projects' },
          { label: 'Check Skill Gaps', targetTab: 'learn' },
        ],
      },
    ],
    weeklyProgress: structuredClone(INITIAL_WEEKLY_PROGRESS),
    completedResourceIds: [],
  };
}

export function createBlankState(): AppState {
  return {
    profile: {
      id: `student-${Date.now()}`,
      name: '',
      educationLevel: 'College',
      yearOrGrade: 'B.Tech 2nd Year',
      stream: 'Computer Science & Engineering (CSE)',
      subjects: [],
      interests: [],
      skills: [],
      careerGoal: '',
      notSureYet: false,
      onboarded: false,
      weeklyHoursTarget: 10,
      createdAt: new Date().toISOString(),
    },
    assessment: {
      hobbies: '',
      favouriteSubjects: '',
      strengths: '',
      weaknesses: '',
      workEnvironment: 'Collaborative product engineering team',
      technicalVsCreative: 'Balanced technical & creative',
      ambitions: '',
    },
    discoveryResult: null,
    roadmap: null,
    skillGap: null,
    projects: [],
    opportunities: structuredClone(SAMPLE_OPPORTUNITIES),
    nextBestStep: null,
    mentorHistory: [],
    weeklyProgress: [
      { week: 'Wk 1', hours: 0, tasksCompleted: 0 },
      { week: 'Wk 2', hours: 0, tasksCompleted: 0 },
      { week: 'Wk 3', hours: 0, tasksCompleted: 0 },
      { week: 'Wk 4', hours: 0, tasksCompleted: 0 },
    ],
    completedResourceIds: [],
  };
}
