
const express = require("express");
const http = require("http");
const path = require("path");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;
const QUESTION_TIME = 30;
const POINTS_PER_CORRECT = 10;
const BONUS_POINTS_FIRST_CORRECT = 5;
const INTRO_QUESTION_LIMIT = 12;

const TEAM_NAMES = [
  "Team 1 — Dubai Islamic Bank",
  "Team 2 — Martin Dow Limited A",
  "Team 3 — Martin Dow Limited B",
  "Team 4 — Habib Metro Bank",
  "Team 5 — Lucky Core Industries",
  "Team 6 — Brookes Pharma",
  "Team 7 — Mobilink Bank",
  "Team 8 — Hoechst Pakistan",
  "Team 9 — KE Team A",
  "Team 10 — KE Team B",
  "Team 11 — EFU Team A",
  "Team 12 — EFU Team B",
  "Team 13 — HUBCO",
  "Team 14 — Jazz Team A",
  "Team 15 — Jazz Team B",
  "Team 16 — Servis",
  "Team 17 — Pakistan Cables",
  "Team 18 — Artistic Milliners",
  "Team 19 — Jubilee Life Insurance Team A",
  "Team 20 — Jubilee Life Insurance Team B",
  "Team 21 — PharmEvo",
  "Team 22 — TMC",
  "Team 23 — Meezan Bank Team A",
  "Team 24 — Meezan Bank Team B",
  "Team 25 — Siemens",
  "Team 26 — HBL",
  "Team 27 — Lucky Cement",
  "Team 28 — Young’s Private Limited",
  "Team 29 — Tapal",
  "Team 30 — Easy Paisa Bank",
  "Team 31 — JS Bank",
  "Team 32 — Engro Corp",
  "Team 33 — Faysal Bank Team A",
  "Team 34 — Faysal Bank Team B",
  "Team 35 — AGP Limited",
];

const ROUNDS = [
  {
    title: "Section 1 • Role of HRM in the Organization",
    icon: "①",
    rules: [
      "The game will consist of 5 rounds.",
      "Each question will have a time limit of 30 seconds.",
      "Every round will begin with scenario-based questions.",
      "Each correct answer will earn 10 points.",
      "A mini case study will then be presented.",
      "This will be followed by case-study-based questions.",
      "For each case-study question, a correct answer submitted within the first 15 seconds will earn an additional 5 bonus points.",
    ],
    introQuestions: [
      {
        question:
          "A manufacturing company introduces a new business strategy focused on innovation, but HR continues hiring based on cost efficiency and short-term contracts. What is the main issue here?",
        options: [
          "A. Lack of employee engagement",
          "B. Poor external communication",
          "C. Misalignment between HRM and business strategy",
          "D. Over-reliance on training",
        ],
        answerIndex: 2,
      },
      {
        question:
          "In a firm, line managers are responsible for implementing HR strategy and managing employee performance directly. This is characteristic of:",
        options: [
          "A. Traditional personnel management",
          "B. Outsourced HR model",
          "C. HRM approach",
          "D. Industrial relations model",
        ],
        answerIndex: 2,
      },
      {
        question:
          "A firm introduces teamworking, training, and performance-related pay together and sees improved productivity. What does this demonstrate?",
        options: [
          "A. Importance of individual HR practices only",
          "B. Ineffectiveness of HRM",
          "C. Impact of bundled HR practices on performance",
          "D. Role of unions in productivity",
        ],
        answerIndex: 2,
      },
      {
        question:
          "A telecom company introduces a fast-track leadership program. Data shows fewer women apply despite equal eligibility. Interviews reveal concerns about relocation, late hours, and social perceptions of women in leadership roles. What is the most comprehensive explanation?",
        options: [
          "A. Self-selection driven by individual career anchors",
          "B. Internalized gender norms interacting with organizational design constraints",
          "C. Lack of human capital investment among female employees",
          "D. Organizational justice perceptions discouraging participation",
        ],
        answerIndex: 1,
      },
      {
        question:
          "Line managers are responsible for HR implementation but lack training. What is the outcome?",
        options: [
          "A. Strong HR delivery",
          "B. Inconsistent HR practices",
          "C. Better engagement",
          "D. Lower costs",
        ],
        answerIndex: 1,
      },
      {
        question:
          "Managers spend most of their time on administrative HR tasks. What is the impact?",
        options: [
          "A. Improved strategy execution",
          "B. Reduced strategic HR contribution",
          "C. Higher engagement",
          "D. Better performance",
        ],
        answerIndex: 1,
      },
    ],
    scenario: {
      title: "Mini Case Study • Pak Tech Solutions",
      text: "Pak Tech Solutions is a mid-sized technology company experiencing rapid growth due to increased demand for its AI-based products. The CEO has announced a new strategy focused on innovation, speed to market, and global expansion.\n\nHowever, the HR function still operates in a largely traditional way:\n• Recruitment focuses on hiring quickly and cheaply rather than strategically\n• Training is minimal and mostly compliance-based\n• Performance management is inconsistent across departments\n• Line managers are not actively involved in HR processes\n• Employee turnover has increased, especially among high performers\n• The company promotes a message of “people are our greatest asset,” but employees report high workload and low engagement\n\nAdditionally:\n• In its new overseas offices, Pak Tech is struggling to balance headquarters policies with local practices\n• Senior leadership is divided: some advocate cost control, while others push for investment in people",
    },
    scenarioQuestions: [
      {
        question:
          "To what extent is Pak Tech’s HR approach aligned with its business strategy?",
        options: [
          "A. Fully aligned",
          "B. Partially aligned",
          "C. Misaligned",
          "D. Too early to assess",
        ],
        answerIndex: 2,
      },
      {
        question: "Which HRM model best describes Pak Tech’s current approach?",
        options: [
          "A. Soft HRM",
          "B. Hard HRM",
          "C. Traditional personnel management",
          "D. Best practice HRM",
        ],
        answerIndex: 2,
      },
      {
        question:
          "What is the MOST likely impact of Pak Tech’s current HR practices on performance?",
        options: [
          "A. Increased innovation and retention",
          "B. Stable long-term growth",
          "C. Reduced employee commitment and higher turnover",
          "D. Improved global integration",
        ],
        answerIndex: 2,
      },
      {
        question:
          "What is the key issue Pak Tech faces in its international operations?",
        options: [
          "A. Lack of financial resources",
          "B. Balancing global consistency with local responsiveness",
          "C. Excessive employee empowerment",
          "D. Overuse of training programs",
        ],
        answerIndex: 1,
      },
    ],
  },
  {
    title: "Section 2 • Recruitment and Selection",
    icon: "②",
    rules: [
      "8 scenario-based questions first.",
      "Then one mini case study screen will appear.",
      "Then 4 case-based questions will follow.",
      "Each correct answer gives 10 points.",
      "First team with the first correct answer gets 1 bonus point.",
      "Each question runs for 30 seconds.",
    ],
    introQuestions: [
      {
        question:
          "A company launches a hiring drive but uses outdated job descriptions. New hires struggle to meet expectations. What is the core issue?",
        options: [
          "A. Poor compensation",
          "B. Weak job analysis",
          "C. Lack of training",
          "D. Excessive recruitment",
        ],
        answerIndex: 1,
      },
      {
        question:
          "HR collects job data using interviews, observation, and questionnaires before redesigning roles. This reflects:",
        options: [
          "A. Informal hiring",
          "B. Structured job analysis methods",
          "C. Cost reduction strategy",
          "D. Performance appraisal",
        ],
        answerIndex: 1,
      },
      {
        question:
          "A company redesigns jobs to improve productivity and employee satisfaction. This aligns with:",
        options: [
          "A. Compliance HR",
          "B. Hard HRM",
          "C. Work Design for performance management",
          "D. Union strategy",
        ],
        answerIndex: 2,
      },
      {
        question:
          "An organization hires quickly without structured selection tools and sees high turnover. What is missing?",
        options: [
          "A. High wages",
          "B. Performance pay",
          "C. Training programs",
          "D. Professional Selection practices",
        ],
        answerIndex: 3,
      },
      {
        question:
          "A company uses structured interviews and testing aligned with job specifications. This demonstrates:",
        options: [
          "A. Strategic recruitment alignment",
          "B. Informal HRM",
          "C. Cost minimization",
          "D. Decentralization",
        ],
        answerIndex: 0,
      },
      {
        question:
          "An organization prioritizes cultural fit over skills and faces performance gaps. What is the imbalance?",
        options: [
          "A. Overemphasis on job analysis",
          "B. Misalignment between person and job requirements",
          "C. Too much training",
          "D. Weak compensation",
        ],
        answerIndex: 1,
      },
      {
        question:
          "A company implements HR recruitment practices individually rather than as a system. What is the likely limitation?",
        options: [
          "A. Higher cost",
          "B. Lack of synergy and reduced impact",
          "C. More flexibility",
          "D. Increased engagement",
        ],
        answerIndex: 1,
      },
      {
        question:
          "In a commercial bank, female relationship managers are disproportionately assigned to retail clients, while male counterparts are more often given high-value corporate portfolios, justified by “client comfort and expectations.” Which concept best explains this allocation pattern?",
        options: [
          "A. Statistical discrimination based on perceived client preferences",
          "B. Horizontal occupational segregation driven by skill specialization",
          "C. Gendered task allocation reflecting implicit bias and revenue assumptions",
          "D. Equity theory applied to role distribution",
        ],
        answerIndex: 2,
      },
    ],
    scenario: {
      title: "Mini Case Study • Talent Services Hiring Challenge",
      text: "Talent Services Inc., a mid-sized services company, is experiencing rapid growth and needs to hire 50 new employees within two months.\n\nTo speed up hiring:\n• Job descriptions were copied from old templates without proper review\n• Recruiters rely heavily on unstructured interviews\n• Selection decisions are often based on “gut feeling” and cultural fit\n• Little use of testing or structured assessment methods\n• Different hiring managers apply different criteria\n• Job specifications are vague and inconsistent\n• Hiring decisions by managers are based on personal likes and dislikes\n\nEmerging issues within six months:\n• New hires struggle to meet performance expectations\n• Turnover in the first 60 days has increased significantly\n• Teams report mismatches between job requirements and employee capabilities\n• Some high-potential candidates were rejected early in the process\n• Hiring managers disagree on what “good candidates” look like\n• Customers are dissatisfied with the services",
    },
    scenarioQuestions: [
      {
        question: "What is the root cause of TalentServices’s hiring problems?",
        options: [
          "A. Low compensation",
          "B. Weak job analysis and unclear job specifications",
          "C. Lack of training",
          "D. Excessive hiring",
        ],
        answerIndex: 1,
      },
      {
        question:
          "What is the main weakness in TalentServices’s interview process?",
        options: [
          "A. Too many interviews",
          "B. Over-reliance on structured methods",
          "C. Lack of consistency and objectivity",
          "D. Excessive testing",
        ],
        answerIndex: 2,
      },
      {
        question: "Why are high-potential candidates being rejected?",
        options: [
          "A. High salary expectations",
          "B. Poor employer branding",
          "C. Too many applicants",
          "D. Lack of standardized selection criteria",
        ],
        answerIndex: 3,
      },
      {
        question:
          "Which improvement would MOST strengthen TalentServices’s hiring process?",
        options: [
          "A. Increase hiring speed",
          "B. Introduce structured interviews aligned with job requirements",
          "C. Reduce number of applicants",
          "D. Increase salaries above the market",
        ],
        answerIndex: 1,
      },
    ],
  },
  {
    title: "Section 3 • Training & Development",
    icon: "③",
    rules: [
      "10 scenario-based questions first.",
      "Then one mini case study screen will appear.",
      "Then 4 case-based questions will follow.",
      "Each correct answer gives 10 points.",
      "First team with the first correct answer gets 1 bonus point.",
      "Each question runs for 30 seconds.",
    ],
    introQuestions: [
      {
        question:
          "A company launches training without identifying performance gaps. Employees find it irrelevant. What went wrong?",
        options: [
          "A. Evaluation phase failed",
          "B. Needs assessment was skipped",
          "C. Training delivery was poor",
          "D. Feedback was missing",
        ],
        answerIndex: 1,
      },
      {
        question:
          "A trainer writes the objective: “Improve communication skills.” What is the issue?",
        options: [
          "A. Not measurable or specific",
          "B. Too technical",
          "C. Too costly",
          "D. Not aligned with evaluation",
        ],
        answerIndex: 0,
      },
      {
        question:
          "A training program is implemented but never evaluated. What is the major risk?",
        options: [
          "A. Increased employee turnover",
          "B. Inability to measure effectiveness",
          "C. High training costs",
          "D. Poor trainer performance",
        ],
        answerIndex: 1,
      },
      {
        question:
          "Training is developed without identifying KSAs. What is the consequence?",
        options: [
          "A. Faster training",
          "B. Better results",
          "C. Lower motivation",
          "D. Misaligned training content",
        ],
        answerIndex: 3,
      },
      {
        question:
          "Needs assessment includes only managers’ opinions. Main limitation?",
        options: [
          "A. Too costly",
          "B. Biased and incomplete data",
          "C. Too technical",
          "D. Lack of evaluation",
        ],
        answerIndex: 1,
      },
      {
        question:
          "Training is conducted without identifying performance gaps. Outcome?",
        options: [
          "A. Wasted resources",
          "B. Delayed performance appraisal",
          "C. Communication gap between employee and supervisor",
          "D. Inadequate KSAs for the training",
        ],
        answerIndex: 0,
      },
      {
        question:
          "Employees are unwilling to participate in training. Missing factor?",
        options: [
          "A. Task analysis",
          "B. Motivation to learn",
          "C. Evaluation method",
          "D. Technology",
        ],
        answerIndex: 1,
      },
      {
        question: "Training content does not match job tasks. What failed?",
        options: [
          "A. Evaluation phase",
          "B. Feedback process",
          "C. Instructional design",
          "D. Reinforcement",
        ],
        answerIndex: 2,
      },
      {
        question:
          "Test scores improve but job performance does not. Interpretation?",
        options: [
          "A. Training ineffective",
          "B. Poor transfer of learning",
          "C. Poor evaluation",
          "D. Low motivation",
        ],
        answerIndex: 1,
      },
      {
        question:
          "A company uses classroom training for hands-on technical skills. Better alternative?",
        options: [
          "A. On-the-job training",
          "B. Lecture method",
          "C. Reading materials",
          "D. Audio learning",
        ],
        answerIndex: 0,
      },
    ],
    scenario: {
      title: "Mini Case Study • AlphaTech Solutions",
      text: "AlphaTech Solutions, a mid-sized technology firm, recently introduced a new customer relationship management (CRM) system to improve client service. To support this change, the HR department quickly rolled out a training program for all customer service representatives.\n\nHowever, within two months, several problems emerged:\n• Customer complaints increased by 30%\n• Employees reported confusion while using the system\n• Some employees adapted quickly, while others struggled significantly\n• The training consisted of a one-day lecture with slides and no hands-on practice\n• No formal needs assessment was conducted before training\n• Training objectives were vaguely defined\n• No evaluation was conducted after training\n\nFurther investigation revealed:\n• Employees had varying levels of technical expertise\n• The training content did not match actual job tasks\n• Supervisors were not involved in the training process\n• Management assumed training success without collecting data",
    },
    scenarioQuestions: [
      {
        question:
          "What was the primary failure in AlphaTech’s training process?",
        options: [
          "A. Lack of needs assessment",
          "B. Poor training location",
          "C. High training cost",
          "D. Too many trainers",
        ],
        answerIndex: 0,
      },
      {
        question:
          "The variation in employee performance after training suggests that AlphaTech failed to conduct:",
        options: [
          "A. Task analysis",
          "B. Organizational analysis",
          "C. Person analysis",
          "D. Cost-benefit analysis",
        ],
        answerIndex: 2,
      },
      {
        question:
          "The use of only lectures without hands-on practice indicates a failure in:",
        options: [
          "A. Needs assessment",
          "B. Instructional design and learning environment",
          "C. Organizational strategy",
          "D. Budget allocation",
        ],
        answerIndex: 1,
      },
      {
        question:
          "Which of the following best explains why the training failed to improve job performance?",
        options: [
          "A. Employees were unwilling to learn",
          "B. Trainers were inexperienced",
          "C. Training duration was too long",
          "D. Training was not aligned with job tasks and KSAs",
        ],
        answerIndex: 3,
      },
    ],
  },
  {
    title: "Section 4 • Performance Management, Careers",
    icon: "④",
    rules: [
      "9 scenario-based questions first.",
      "Then one mini case study screen will appear.",
      "Then 4 case-based questions will follow.",
      "Each correct answer gives 10 points.",
      "First team with the first correct answer gets 1 bonus point.",
      "Each question runs for 30 seconds.",
    ],
    introQuestions: [
      {
        question:
          "A supervisor rates all employees as “average” to avoid conflict. What appraisal problem is this?",
        options: [
          "A. Halo effect",
          "B. Central tendency",
          "C. Recency effect",
          "D. Bias",
        ],
        answerIndex: 1,
      },
      {
        question:
          "A supervisor rates an employee highly in all areas because of one strong trait.",
        options: [
          "A. Bias",
          "B. Halo effect",
          "C. Central tendency",
          "D. Forced distribution",
        ],
        answerIndex: 1,
      },
      {
        question:
          "A firm forces managers to rate 10% of employees as low performers.",
        options: [
          "A. BARS",
          "B. Narrative",
          "C. MBO",
          "D. Forced distribution",
        ],
        answerIndex: 3,
      },
      {
        question:
          "An employee receives feedback from peers, subordinates, and supervisors.",
        options: [
          "A. Self-rating",
          "B. 360-degree feedback",
          "C. Ranking",
          "D. Narrative",
        ],
        answerIndex: 1,
      },
      {
        question:
          "An employee reacts defensively during appraisal feedback. Best action?",
        options: [
          "A. Ignore",
          "B. Provide constructive feedback",
          "C. Punish",
          "D. Delay feedback till the next day",
        ],
        answerIndex: 1,
      },
      {
        question: "A Manager aligns employee goals with company strategy.",
        options: [
          "A. Traditional appraisal",
          "B. Corporate bias",
          "C. Manager bias",
          "D. Performance management",
        ],
        answerIndex: 3,
      },
      {
        question:
          "A firm offers career development programs to retain employees.",
        options: [
          "A. Downsizing",
          "B. Retention strategy",
          "C. Dismissal",
          "D. Bias",
        ],
        answerIndex: 1,
      },
      {
        question:
          "At a large textile firm in Karachi, two candidates—Sana and Kamran—are shortlisted for Plant Manager. Both have comparable KPIs. During deliberation, senior leadership expresses concern that Sana “may face resistance from male line supervisors on the factory floor.” What is the most accurate interpretation of this reasoning?",
        options: [
          "A. It reflects realistic job preview considerations about workplace culture",
          "B. It indicates role congruity bias reinforced by anticipated subordinate reactions",
          "C. It represents a structural barrier unrelated to gender perceptions",
          "D. It is an example of merit-based differentiation under uncertainty",
        ],
        answerIndex: 2,
      },
      {
        question:
          "At an FMCG company, a female brand manager receives feedback that she needs to “build stronger relationships and be less transactional,” whereas a male peer with similar behaviors is praised for being “focused and results-driven.” Which framework best captures this evaluation discrepancy?",
        options: [
          "A. Implicit leadership theory shaped by gender prototypes",
          "B. Double bind reinforced through gendered expectations of warmth and competence",
          "C. Attribution bias favoring in-group members",
          "D. Expectancy theory influencing managerial judgments",
        ],
        answerIndex: 1,
      },
    ],
    scenario: {
      title: "Mini Case Study • Performance & Retention Issues at Orion Tech",
      text: "Orion Tech recently noticed declining employee performance and increasing turnover. Managers rely heavily on subjective appraisals, often rating employees inconsistently. Some supervisors give overly generous ratings, while others are too harsh. Employees also complain that appraisals focus only on recent work.\n\nAdditionally, many high-performing employees are leaving due to lack of career growth opportunities. The company has no structured mentoring or career development program.",
    },
    scenarioQuestions: [
      {
        question: "The inconsistent ratings by supervisors indicate:",
        options: [
          "A. Bias and rating errors",
          "B. MBO",
          "C. Quick promotions",
          "D. Inequitable compensation",
        ],
        answerIndex: 0,
      },
      {
        question: "Focusing only on recent work reflects:",
        options: [
          "A. Halo effect",
          "B. Recency effect",
          "C. Central tendency",
          "D. Bias",
        ],
        answerIndex: 1,
      },
      {
        question: "Employees leaving due to lack of growth shows failure in:",
        options: [
          "A. Performance management",
          "B. Career management",
          "C. Selection",
          "D. Recruitment",
          "E. All of the above",
        ],
        answerIndex: 1,
      },
      {
        question: "Best solution for improving both performance and retention:",
        options: [
          "A. Downsizing + promotions",
          "B. Implement structured performance management + career development",
          "C. Increase workload + rightsizing",
          "D. Reduce feedback + facilitation",
        ],
        answerIndex: 1,
      },
    ],
  },
  {
    title: "Section 5 • Compensation",
    icon: "⑤",
    rules: [
      "12 scenario-based questions first.",
      "Then one mini case study screen will appear.",
      "Then 4 case-based questions will follow.",
      "Each correct answer gives 10 points.",
      "First team with the first correct answer gets 1 bonus point.",
      "Each question runs for 30 seconds.",
    ],
    introQuestions: [
      {
        question:
          "A company sets salaries based on job worth using job evaluation and sizes jobs.",
        options: [
          "A. Market pricing",
          "B. Job evaluation",
          "C. Incentive pay",
          "D. Broadbanding",
        ],
        answerIndex: 1,
      },
      {
        question:
          "A firm compares its pay rates with competitors to stay competitive.",
        options: [
          "A. Job ranking",
          "B. Merit pay",
          "C. Incentive plan",
          "D. Market pricing",
        ],
        answerIndex: 3,
      },
      {
        question: "A company groups multiple jobs into fewer pay grades.",
        options: [
          "A. Job evaluation",
          "B. Broadbanding",
          "C. Ranking",
          "D. Piecework",
        ],
        answerIndex: 1,
      },
      {
        question:
          "A firm ensures fairness between jobs within the organization.",
        options: [
          "A. External equity",
          "B. Benefits",
          "C. Incentives",
          "D. Internal equity",
        ],
        answerIndex: 3,
      },
      {
        question: "A company aligns pay policies with business strategy.",
        options: [
          "A. Strategic compensation",
          "B. Incentive pay",
          "C. Benefits plan",
          "D. Ranking",
        ],
        answerIndex: 0,
      },
      {
        question: "Employees complain their pay is lower than competitors.",
        options: [
          "A. Internal equity issue",
          "B. External equity issue",
          "C. Bias",
          "D. Incentive issue",
        ],
        answerIndex: 1,
      },
      {
        question: "Workers are paid per unit produced.",
        options: [
          "A. Merit pay",
          "B. Piecework",
          "C. Bonus",
          "D. Promotion pay",
        ],
        answerIndex: 1,
      },
      {
        question: "Employees are rewarded for meeting specific targets.",
        options: [
          "A. Incentive plan",
          "B. Salary",
          "C. Benefits",
          "D. Joining bonus",
        ],
        answerIndex: 0,
      },
      {
        question: "Employees complain incentives are unfairly distributed.",
        options: [
          "A. Equity issue",
          "B. Benefit issue",
          "C. Ranking issue",
          "D. Bias",
        ],
        answerIndex: 0,
      },
      {
        question: "Employees receive childcare support services.",
        options: [
          "A. Incentive",
          "B. Employee service",
          "C. Salary",
          "D. Bonus",
        ],
        answerIndex: 1,
      },
      {
        question: "Employees receive medical and wellness programs.",
        options: ["A. Incentive", "B. Benefit", "C. Salary", "D. Ranking"],
        answerIndex: 1,
      },
      {
        question:
          "A manufacturing firm introduces paternity leave to promote inclusion. However, uptake among male employees is extremely low. Informal feedback suggests fear of being labeled “less committed” or “not serious about career growth.” What does this scenario most strongly illustrate?",
        options: [
          "A. Symbolic policy implementation without structural change",
          "B. Gender norm enforcement through informal organizational culture",
          "C. Reverse gender discrimination against men",
          "D. Ineffective communication of HR policies",
        ],
        answerIndex: 1,
      },
    ],
    scenario: {
      title: "Mini Case Study • Compensation Challenges at Ahmed Brothers",
      text: "Ahmed Brothers is facing employee dissatisfaction regarding pay and benefits. Employees believe their salaries are lower than industry standards, and high performers feel that rewards are not linked to performance. The company currently uses a traditional pay structure with limited incentives and minimal benefits.\n\nTo address these issues, management is considering introducing performance-based incentives, revising salary structures using job evaluation, and expanding benefits such as flexible work schedules and wellness programs.",
    },
    scenarioQuestions: [
      {
        question: "Employees comparing pay with other companies reflects:",
        options: [
          "A. Internal equity",
          "B. External equity",
          "C. Incentives and commissions",
          "D. Benefit and employee services",
        ],
        answerIndex: 1,
      },
      {
        question: "Lack of rewards for high performers indicates absence of:",
        options: [
          "A. Benefits",
          "B. Bonuses",
          "C. Job evaluation",
          "D. Pay-for-performance",
        ],
        answerIndex: 3,
      },
      {
        question: "Using job evaluation + salary survey will help:",
        options: [
          "A. External equity + internal equity",
          "B. Promotion increments + higher salaries",
          "C. Incentives + bonus",
          "D. Benefits + services",
        ],
        answerIndex: 0,
      },
      {
        question: "Best overall solution for Ahmed Brothers:",
        options: [
          "A. Reduce salaries",
          "B. Implement strategic compensation system",
          "C. Reduce benefits",
          "D. Avoid incentives",
          "E. Implement recognition plans",
          "F. Conduct salary survey",
          "G. All of the above",
        ],
        answerIndex: 1,
      },
    ],
  },
];

const STARTUP_RULES = [
  "Each question runs for 30 seconds.",
  "Each correct answer gives 10 points.",
  "Each section begins with scenario-based questions.",
  "A mini case study screen appears before the case-study questions.",
  "For case-study questions only, a correct answer within the first 15 seconds gets 5 bonus points.",
];
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (_req, res) => {
  res.redirect("/moderator");
});

app.get("/moderator", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "moderator.html"));
});

app.get("/player", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "player.html"));
});

function makeEmptyTeams() {
  const teams = {};
  for (const name of TEAM_NAMES) {
    teams[name] = {
      name,
      score: 0,
      connected: false,
      answers: {},
      updatedAt: Date.now(),
    };
  }
  return teams;
}

let teams = makeEmptyTeams();
let timerHandle = null;

let gameState = {
  currentScreen: "round-menu",
  roundIndex: 0,
  phase: "intro",
  questionIndex: 0,
  timer: QUESTION_TIME,
  timerRunning: false,
  questionOpen: false,
  answeredTeams: [],
  lastAction: "Waiting for moderator",
};

function getCurrentRound() {
  return ROUNDS[gameState.roundIndex] || null;
}

function getCurrentQuestionList() {
  const round = getCurrentRound();
  if (!round) return [];
  return gameState.phase === "scenario"
    ? round.scenarioQuestions
    : round.introQuestions.slice(
        0,
        Math.min(INTRO_QUESTION_LIMIT, round.introQuestions.length),
      );
}

function getCurrentQuestion() {
  const questions = getCurrentQuestionList();
  return questions[gameState.questionIndex] || null;
}

function getQuestionKey(
  roundIndex = gameState.roundIndex,
  phase = gameState.phase,
  questionIndex = gameState.questionIndex,
) {
  return `r${roundIndex + 1}_${phase}_q${questionIndex + 1}`;
}

function getPublicQuestion() {
  const q = getCurrentQuestion();
  if (!q) return null;
  return {
    question: q.question,
    options: q.options,
  };
}

function getLeaderboard() {
  return Object.values(teams)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.name.localeCompare(b.name);
    })
    .map((team, index) => ({
      rank: index + 1,
      name: team.name,
      score: team.score,
      connected: team.connected,
    }));
}

function getRoundScore(team, roundIndex) {
  return Object.values(team.answers || {}).reduce((total, answer) => {
    if (!answer || answer.roundIndex !== roundIndex || !answer.isCorrect) {
      return total;
    }

    return (
      total +
      POINTS_PER_CORRECT +
      (answer.bonusAwarded ? BONUS_POINTS_FIRST_CORRECT : 0)
    );
  }, 0);
}

function getRoundLeaderboard(roundIndex = gameState.roundIndex) {
  return Object.values(teams)
    .map((team) => ({
      name: team.name,
      score: getRoundScore(team, roundIndex),
      connected: team.connected,
    }))
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.name.localeCompare(b.name);
    })
    .map((team, index) => ({
      rank: index + 1,
      name: team.name,
      score: team.score,
      connected: team.connected,
    }));
}

function getRoundSummary() {
  const round = getCurrentRound();
  return round
    ? {
        title: round.title,
        icon: round.icon,
        rules: round.rules,
        scenario: round.scenario,
        introCount: Math.min(INTRO_QUESTION_LIMIT, round.introQuestions.length),
        scenarioCount: round.scenarioQuestions.length,
        totalQuestions:
          Math.min(INTRO_QUESTION_LIMIT, round.introQuestions.length) +
          round.scenarioQuestions.length,
      }
    : null;
}

function payloadFor(socket = null) {  
  const teamName = socket?.data?.teamName || null;
  return {
    teamNames: TEAM_NAMES,
    rounds: ROUNDS.map((round, roundIndex) => ({
      title: round.title,
      icon: round.icon,
      rules: round.rules,
      introCount: Math.min(INTRO_QUESTION_LIMIT, round.introQuestions.length),
      scenarioCount: round.scenarioQuestions.length,
      totalQuestions:
        Math.min(INTRO_QUESTION_LIMIT, round.introQuestions.length) +
        round.scenarioQuestions.length,
      roundNumber: roundIndex + 1,
    })),
    gameState,
    currentRound: getRoundSummary(),
    question: getPublicQuestion(),
    leaderboard: getLeaderboard(),
    startupRules:
  gameState.currentScreen === "rules" && gameState.lastAction === "Startup rules opened"
    ? STARTUP_RULES
    : null,
    roundLeaderboard: getRoundLeaderboard(),
    myTeam: teamName ? teams[teamName] : null,
  };
}

function broadcastState() {
  io.emit("game:update", payloadFor());
  io.to("moderators").emit("moderator:update", payloadFor());
}

function stopTimer() {
  if (timerHandle) {
    clearInterval(timerHandle);
    timerHandle = null;
  }
  gameState.timerRunning = false;
}

function startTimer() {
  stopTimer();
  gameState.timerRunning = true;
  gameState.questionOpen = true;
  gameState.lastAction = "Timer started";

  timerHandle = setInterval(() => {
    if (gameState.timer > 0) {
      gameState.timer -= 1;
      broadcastState();
      return;
    }

    stopTimer();
    gameState.questionOpen = false;
    gameState.lastAction = "Time ended";
    broadcastState();
  }, 1000);
}

function prepareQuestion(roundIndex, phase, questionIndex) {
  stopTimer();
  gameState.roundIndex = roundIndex;
  gameState.phase = phase;
  gameState.questionIndex = questionIndex;
  gameState.currentScreen = "question";
  gameState.timer = QUESTION_TIME;
  gameState.questionOpen = false;
  gameState.answeredTeams = [];
  gameState.lastAction = `${ROUNDS[roundIndex].title} ${phase === "scenario" ? "case" : "question"} ${questionIndex + 1} loaded`;
}

function openRound(roundIndex) {
  if (!ROUNDS[roundIndex]) return;
  prepareQuestion(roundIndex, "intro", 0);
}

function openScenarioScreen() {
  stopTimer();
  gameState.currentScreen = "scenario";
  gameState.phase = "scenario";
  gameState.questionIndex = 0;
  gameState.timer = QUESTION_TIME;
  gameState.questionOpen = false;
  gameState.answeredTeams = [];
  gameState.lastAction = `${getCurrentRound()?.title || "Round"} case study opened`;
}

function showRoundMenu() {
  stopTimer();
  gameState.currentScreen = "round-menu";
  gameState.questionOpen = false;
  gameState.timer = QUESTION_TIME;
  gameState.answeredTeams = [];
  gameState.lastAction = "Round menu opened";
}

function showResult() {
  stopTimer();
  gameState.currentScreen = "result";
  gameState.questionOpen = false;
  gameState.timer = QUESTION_TIME;
  gameState.answeredTeams = [];
  gameState.lastAction = `${getCurrentRound()?.title || "Round"} result opened`;
}


function showStartupRules() {
  stopTimer();
  gameState.currentScreen = "rules";
  gameState.questionOpen = false;
  gameState.timer = QUESTION_TIME;
  gameState.answeredTeams = [];
  gameState.lastAction = "Startup rules opened";
}

function showFinal() {
  stopTimer();
  gameState.currentScreen = "final";
  gameState.questionOpen = false;
  gameState.timer = QUESTION_TIME;
  gameState.answeredTeams = [];
  gameState.lastAction = "Final leaderboard opened";
}

function resetGame() {
  stopTimer();
  teams = makeEmptyTeams();
  gameState = {
    currentScreen: "round-menu",
    roundIndex: 0,
    phase: "intro",
    questionIndex: 0,
    timer: QUESTION_TIME,
    timerRunning: false,
    questionOpen: false,
    answeredTeams: [],
    lastAction: "Game has been reset",
  };
}

function goNext() {
  const round = getCurrentRound();
  if (!round) return;

  if (gameState.currentScreen === "rules") {
    prepareQuestion(gameState.roundIndex, "intro", 0);
    return;
  }

  if (gameState.currentScreen === "scenario") {
    prepareQuestion(gameState.roundIndex, "scenario", 0);
    return;
  }

  if (gameState.currentScreen !== "question") return;

  const questions = getCurrentQuestionList();
  if (gameState.questionIndex < questions.length - 1) {
    prepareQuestion(
      gameState.roundIndex,
      gameState.phase,
      gameState.questionIndex + 1,
    );
    return;
  }

  if (gameState.phase === "intro") {
    openScenarioScreen();
    return;
  }

  showResult();
}

function goPrevious() {
  const round = getCurrentRound();
  if (!round) return;

  if (gameState.currentScreen === "question") {
    if (gameState.questionIndex > 0) {
      prepareQuestion(
        gameState.roundIndex,
        gameState.phase,
        gameState.questionIndex - 1,
      );
      return;
    }

    if (gameState.phase === "scenario") {
      openScenarioScreen();
      return;
    }

    showRoundMenu();
    return;
  }

  if (gameState.currentScreen === "scenario") {
    const lastIntroIndex =
      Math.min(INTRO_QUESTION_LIMIT, round.introQuestions.length) - 1;
    prepareQuestion(gameState.roundIndex, "intro", lastIntroIndex);
    return;
  }

  if (gameState.currentScreen === "result") {
    prepareQuestion(
      gameState.roundIndex,
      "scenario",
      round.scenarioQuestions.length - 1,
    );
  }
}

io.on("connection", (socket) => {
  socket.emit("game:update", payloadFor(socket));

  socket.on("moderator:join", () => {
    socket.join("moderators");
    socket.data.role = "moderator";
    socket.emit("moderator:update", payloadFor(socket));
  });

  socket.on("moderator:open-round", ({ roundIndex }) => {
    if (typeof roundIndex !== "number") return;
    openRound(roundIndex);
    broadcastState();
  });

  socket.on("moderator:action", ({ type }) => {
    switch (type) {
      case "show-round-menu":
        showRoundMenu();
        break;
      case "start-round":
        if (gameState.currentScreen === "rules") {
          prepareQuestion(gameState.roundIndex, "intro", 0);
        }
        break;
      case "start-scenario":
        if (gameState.currentScreen === "scenario") {
          prepareQuestion(gameState.roundIndex, "scenario", 0);
        }
        break;
      case "start-timer":
        if (gameState.currentScreen === "question") {
          startTimer();
        }
        break;
      case "pause-timer":
        stopTimer();
        gameState.lastAction = "Timer paused";
        break;
      case "reset-timer":
        stopTimer();
        gameState.timer = QUESTION_TIME;
        gameState.questionOpen = false;
        gameState.lastAction = "Timer reset";
        break;
      case "next-step":
        goNext();
        break;
      case "prev-step":
        goPrevious();
        break;
      case "show-final":
        showFinal();
        break;
      case "reset-game":
        resetGame();
        break;
        case "show-startup-rules":
  showStartupRules();
  break;
      default:
        break;
    }
    broadcastState();
  });

  socket.on("player:join", ({ teamName }) => {
    if (!TEAM_NAMES.includes(teamName)) return;

    socket.data.teamName = teamName;
    socket.data.role = "player";

    if (teams[teamName]) {
      teams[teamName].connected = true;
      teams[teamName].updatedAt = Date.now();
    }

    socket.emit("player:joined", { teamName, team: teams[teamName] });
    broadcastState();
  });

  socket.on("player:answer", ({ optionIndex }) => {
    const teamName = socket.data.teamName;
    const team = teamName ? teams[teamName] : null;
    const currentQuestion = getCurrentQuestion();
    const questionKey = getQuestionKey();

    if (!team || !currentQuestion) return;
    if (gameState.currentScreen !== "question") return;
    if (!gameState.questionOpen) return;
    if (typeof optionIndex !== "number") return;
    if (optionIndex < 0 || optionIndex >= currentQuestion.options.length)
      return;
    if (team.answers[questionKey] !== undefined) return;

    const isCorrect = optionIndex === currentQuestion.answerIndex;
    const isCaseStudyQuestion = gameState.phase === "scenario";

    // Since timer starts at 30 and counts down,
    // "within first 15 seconds" means timer is still 15 or more.
    const withinFirst15Seconds = gameState.timer >= 15;

    const bonusAwarded =
      isCorrect && isCaseStudyQuestion && withinFirst15Seconds;

    team.answers[questionKey] = {
      selectedIndex: optionIndex,
      isCorrect,
      bonusAwarded,
      answeredAt: Date.now(),
      phase: gameState.phase,
      roundIndex: gameState.roundIndex,
      questionIndex: gameState.questionIndex,
    };
    team.updatedAt = Date.now();

    if (isCorrect) {
      team.score += POINTS_PER_CORRECT;
      if (bonusAwarded) {
        team.score += BONUS_POINTS_FIRST_CORRECT;
      }
    }

    gameState.answeredTeams = Object.values(teams)
      .filter((item) => item.answers[questionKey] !== undefined)
      .map((item) => item.name);

    socket.emit("player:answer:ack", {
      ok: true,
      score: team.score,
      bonusAwarded,
    });

    broadcastState();
  });

  socket.on("disconnect", () => {
    const teamName = socket.data.teamName;
    if (teamName && teams[teamName]) {
      teams[teamName].connected = false;
      teams[teamName].updatedAt = Date.now();
      broadcastState();
    }
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Quiz game running on http://localhost:${PORT}`);
});
