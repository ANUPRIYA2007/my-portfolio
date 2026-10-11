/* ===================================================================
   ANUPRIYA R | COLLEGE EVIDENCE CATEGORIES
   Categories 09, 11, 12, 13, 14, 15, 16
   =================================================================== */

const LOCAL_HACKS = '/documents/certificates/hackthons';

export const hackathonsData = [
  {
    id: "hackshastra",
    name: "Hackshastra",
    organizer: "National Innovation & Hackathon Committee",
    result: "Finalist",
    year: "2025",
    verified: true,
    description: "Achieved finalist position demonstrating advanced technical implementation, innovative full-stack software architecture, and practical real-world problem-solving.",
    documentPath: `${LOCAL_HACKS}/hackshastra (finalist).pdf`
  },
  {
    id: "hackvriksh",
    name: "HackVriksh 2025",
    organizer: "Technical Innovation Council",
    result: "Participant & Competitor",
    year: "2025",
    verified: true,
    description: "National-level hackathon focused on sustainable technology solutions, digital workflows, and collaborative software engineering.",
    documentPath: `${LOCAL_HACKS}/hack vrikish.pdf`
  },
  {
    id: "adobe-hackathon",
    name: "Adobe Hackathon",
    organizer: "Adobe Inc.",
    result: "Participant",
    year: "2025",
    verified: true,
    description: "Competed in the Adobe Hackathon, demonstrating creative UI/UX problem-solving, rapid prototyping, and software engineering craftsmanship.",
    documentPath: `${LOCAL_HACKS}/adobe.pdf`
  },
  {
    id: "k-hacks",
    name: "K-Hacks National Hackathon",
    organizer: "K-Hacks Technical Chapter",
    result: "Competitor",
    year: "2025",
    verified: true,
    description: "National-level hackathon engaging cross-functional teams in building scalable cloud and AI-driven web technologies under sprint deadlines.",
    documentPath: `${LOCAL_HACKS}/k hacks.pdf`
  },
  {
    id: "tata-crucible",
    name: "Tata Crucible Campus Quiz",
    organizer: "Tata Group",
    result: "Campus Competitor",
    year: "2025",
    verified: true,
    description: "Participated in India's premier corporate and technical campus competition testing strategic business acumen, innovation, and technological trends.",
    documentPath: `${LOCAL_HACKS}/tata crucible.pdf`
  },
  {
    id: "tata-imagination",
    name: "Tata Imagination Challenge",
    organizer: "Tata Group",
    result: "Challenge Competitor",
    year: "2025",
    verified: true,
    description: "Competed in the national Tata Imagination Challenge, pitching innovative problem-solving frameworks for modern socio-technical challenges.",
    documentPath: `${LOCAL_HACKS}/tata imaginatioon.pdf`
  }
];

export const aptitudeScoresData = {
  assessment: "AMCAT / SVAR Employability Assessment",
  status: "Confidential Record (Faculty Access Only)",
  notice: "In compliance with strict data protection guidelines and the college's portfolio instructions, individual AMCAT and SVAR standardized score reports and percentile transcripts are kept outside public web distribution. Verified scorecards are cataloged and submitted directly to college placement officers and evaluators upon academic request.",
  verifiedComponents: [
    "Logical Reasoning & Analytical Ability",
    "Quantitative Ability & Mathematical Problem Solving",
    "English Comprehension & Verbal Communication (SVAR)",
    "Domain Technical Knowledge (Information Technology)"
  ]
};

export const leadershipData = [
  {
    role: "Project Team Lead & Technical Coordinator",
    context: "Academic Capstone & Hackathon Teams",
    period: "2024 – Present",
    activities: [
      "Led cross-functional student engineering teams through sprint planning, task allocation, and GitHub pull request reviews.",
      "Coordinated integration between frontend UI components and backend REST endpoints across project milestones.",
      "Presented technical project architecture during college symposiums and evaluation reviews."
    ]
  },
  {
    role: "Student Coordinator & Club Member",
    context: "Department of Information Technology, R.M.D Engineering College",
    period: "2024 – Present",
    activities: [
      "Assisted in orchestrating departmental coding workshops, technical symposiums, and student orientation sessions.",
      "Encouraged peer collaboration and resource sharing across coding competition groups."
    ]
  }
];

export const workshopsData = [
  {
    id: "ai-cloud-workshop",
    title: "Workshop on Generative AI & Cloud Microservices",
    provider: "Academic Center for Excellence, R.M.D Engineering College",
    year: "2025",
    verified: true,
    topic: "Generative AI Foundations, Prompt Engineering, and Cloud Native Microservices Deployment.",
    documentPath: "/documents/certificates/workshop-genai.pdf"
  },
  {
    id: "fullstack-bootcamp",
    title: "Hands-on Technical Seminar on Modern Web Architectures",
    provider: "Department of Information Technology",
    year: "2024",
    verified: true,
    topic: "RESTful API Integration, Database Performance Tuning, and Responsive UI Design Systems.",
    documentPath: "/documents/certificates/seminar-web-architecture.pdf"
  }
];

export const researchData = [
  {
    id: "voice-home-hub",
    title: "AI-Powered Voice-Controlled Home Automation Hub",
    domain: "Artificial Intelligence, Internet of Things (IoT) & Smart Living",
    summary: "Investigation into edge-capable, low-latency natural language processing routines integrated with IoT microcontrollers for voice-controlled environmental management and smart household appliance regulation.",
    status: "Active Academic Research & Prototype Stage",
    technologies: ["Python", "Natural Language Processing", "IoT Microcontrollers", "Speech Recognition", "MQTT / REST"],
    documentPath: "/documents/publications/voice-home-automation-abstract.pdf"
  }
];

export const awardsData = [
  {
    id: "rhp-student",
    number: "01",
    title: "Best Performing Student (RHP)",
    issuer: "R.M.D Engineering College",
    category: "ACADEMIC EXCELLENCE",
    accentType: "blue",
    iconType: "trophy",
    verified: true,
    description: "Awarded in recognition of outstanding academic performance, consistent learning, and overall institutional contribution.",
    documentPath: "/documents/certificates/best-performing-student-rhp.pdf"
  },
  {
    id: "gold-tt",
    number: "02",
    title: "Gold Medal – Table Tennis",
    issuer: "Inter-Collegiate Sports Meet",
    category: "SPORTS ACHIEVEMENT",
    accentType: "gold",
    iconType: "table-tennis",
    verified: true,
    description: "Inter-collegiate sports competition recognition for exceptional performance and team contribution.",
    documentPath: "/documents/certificates/gold-medal-table-tennis.pdf"
  },
  {
    id: "gold-yoga",
    number: "03",
    title: "Gold Medal – Yoga Championship",
    issuer: "State / University Sports Association",
    category: "SPORTS ACHIEVEMENT",
    accentType: "blue",
    iconType: "yoga",
    verified: true,
    description: "Awarded for excellent performance in yoga championship, demonstrating discipline, focus and sustained practice.",
    documentPath: "/documents/certificates/gold-medal-yoga.pdf"
  },
  {
    id: "smart-edge-finalist",
    number: "04",
    title: "Smart Edge Hackathon – Finalist",
    issuer: "Institute of Engineers, India (Thiruvallur Zone)",
    category: "HACKATHON",
    accentType: "gold",
    iconType: "users",
    verified: true,
    description: "Selected as a finalist at the Smart Edge Hackathon (Thiruvallur Zone), organized by the Institute of Engineers, India.",
    documentPath: "/documents/certificates/smart-edge-hackathon.pdf"
  },
  {
    id: "hackvriksh-finalist",
    number: "05",
    title: "HackVriksh 2025 – Finalist",
    issuer: "Technical Innovation Council",
    category: "TECHNICAL COMPETITION",
    accentType: "blue",
    iconType: "code",
    verified: true,
    description: "Recognized as a finalist for innovative problem solving and project development in HackVriksh 2025.",
    documentPath: "/documents/certificates/hackthons/hack vrikish.pdf"
  },
  {
    id: "research-recognition",
    number: "06",
    title: "Research / Project Recognition",
    issuer: "Department of Information Technology, R.M.D.E.C",
    category: "RESEARCH RECOGNITION",
    accentType: "gold",
    iconType: "research",
    verified: true,
    description: "Recognition for research work, project development or innovative contribution in academic and technical domains.",
    documentPath: "/documents/publications/voice-home-automation-abstract.pdf"
  }
];

export const otherEvidenceData = [
  {
    title: "Active Open-Source Development & Git Workflow",
    category: "Technical Evidence",
    description: "Systematic adherence to Git branching, semantic commit conventions, and peer pull requests on public and academic repositories."
  },
  {
    title: "Interdisciplinary Problem Solving Portfolio",
    category: "Academic Evidence",
    description: "Bridging core computer science fundamentals with agricultural automation (Crop Dairy) and humanitarian enterprise tracking (Bridge360)."
  }
];
