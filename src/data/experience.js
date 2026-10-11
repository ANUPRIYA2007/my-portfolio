/* ===================================================================
   ANUPRIYA R | INTERNSHIPS, TRAINING & CODING PROFILES
   Categories 07, 08, 10: Verified Documents & Industry Exposure
   Hosted on Supabase Cloud Storage CDN
   =================================================================== */

const SUPABASE_STORAGE_BASE = 'https://cwkkelasqrqkrfnyvnbs.supabase.co/storage/v1/object/public/portfolio-documents';

export const internshipsData = [
  {
    id: "infosys-internship",
    role: "JAVA Intern",
    organization: "Infosys",
    duration: "November 2025 – February 2026",
    status: "Verified Certificate Attached",
    relatedProject: "Eco Bazaar & Enterprise Java Modules",
    responsibilities: [
      "Engineered object-oriented backend components using Java and JDBC.",
      "Developed modular database access layers and unit test suites.",
      "Collaborated on agile software sprints, code reviews, and debugging exercises.",
      "Applied industry design patterns for maintainable application architecture."
    ],
    documentPath: `${SUPABASE_STORAGE_BASE}/certificates/internship/infosys-internship.pdf`
  },
  {
    id: "servicenow-internship",
    role: "ServiceNow Virtual Intern",
    organization: "AICTE / EduSkills Foundation",
    duration: "May – July 2026",
    status: "Verified Certificate Attached",
    relatedProject: "Bridge360 Case Management System",
    responsibilities: [
      "Configured enterprise workflows, business rules, and UI policies on ServiceNow.",
      "Designed automated notification flows and role-based access control lists.",
      "Implemented humanitarian support tracking logic for immigrant case handling.",
      "Earned official ServiceNow foundational platform micro-credentials."
    ],
    documentPath: `${SUPABASE_STORAGE_BASE}/certificates/internship/servicenow-internship.pdf`
  },
  {
    id: "intern-pe",
    role: "Java Programming Intern",
    organization: "InternPe (CID: IPI#55697)",
    duration: "June 2025",
    status: "Verified Certificate Attached",
    relatedProject: "Java Programming & Modular Object-Oriented Software",
    responsibilities: [
      "Implemented standards-compliant Java software modules and data structure routines.",
      "Completed dedicated programming assignments with verified institutional certificate."
    ],
    documentPath: `${SUPABASE_STORAGE_BASE}/certificates/internship/intern-pe.pdf`
  }
];

export const industrialTrainingData = [
  {
    id: "formal-training-record",
    title: "Curricular Technical & Industrial Exposure",
    organization: "R.M.D Engineering College / Industry Partner Centers",
    period: "2024 – Present",
    status: "Academic Record",
    note: "This dedicated category satisfies college portfolio requirement 08. Specific formal factory visits and corporate training records are cataloged in private academic dossiers pending public file release.",
    scope: "Hands-on immersion in industry standard software development lifecycles, version control protocols, and enterprise software practices."
  }
];

export const codingProfilesData = {
  hackerRank: {
    title: "HackerRank Problem Solving",
    handle: "anupriyarajaram1",
    url: "https://www.hackerrank.com/profile/anupriyarajaram1",
    verified: true,
    badges: ["Java Problem Solving", "SQL Database Queries"],
    highlights: "Consistent practice in object-oriented algorithms, syntax fundamentals, and complex relational SQL joins."
  },
  leetCode: {
    title: "LeetCode Practice",
    handle: "General Directory (Personal Profile In Verification)",
    url: "https://leetcode.com/problemset/",
    verified: false,
    highlights: "Active practice across arrays, linked lists, hash maps, sorting algorithms, and binary trees in Java."
  },
  javaDsaHighlights: [
    "Implementation of custom Linear and Non-Linear Data Structures in pure Java.",
    "Time and space complexity profiling for optimal runtime execution.",
    "Recursion, backtracking, and greedy algorithmic strategies."
  ]
};
