/* ===================================================================
   ANUPRIYA R | MANDATORY COLLEGE PROJECTS
   Category 06: Verified Project Implementations & Briefs
   =================================================================== */

export const projectsData = [
  {
    id: "crop-dairy",
    code: "PROJECT A",
    title: "Crop Dairy — Smart Farmer Procurement Platform",
    tagline: "Digital Procurement Platform for Agricultural Supply Chains",
    problemStatement: "Traditional agricultural procurement suffers from long physical queues, erratic transport scheduling, lack of transparent token allocation, and payment delays for rural dairy and crop producers.",
    solution: "A centralized web platform incorporating digital slot booking, dynamic token generation, live queue tracking, and role-based workflows for farmers, procurement agents, and administrative review.",
    role: "Full-Stack Developer & Database Architect",
    technologies: ["Java", "SQL", "HTML5", "CSS3", "REST API"],
    plannedFeatures: ["AI-assisted multilingual voice assistant for regional farmer accessibility"],
    implementedFeatures: [
      "Farmer registration and produce categorization",
      "Automated time-slot booking and token dispatch",
      "Live procurement queue status dashboard",
      "Transparent payment voucher verification"
    ],
    evidenceType: "Architecture Diagram, Schema Documentation & Project Report",
    documentPath: "/documents/projects/crop-dairy-report.pdf"
  },
  {
    id: "cooperative-gig",
    code: "PROJECT B",
    title: "Cooperative Gig Service Platform",
    tagline: "Cooperative Marketplace Connecting Customers with Skilled Labor",
    problemStatement: "Informal gig workers frequently encounter commission exploitation, absence of identity verification, and unstable service request distribution in local communities.",
    solution: "A cooperative-owned gig marketplace prioritizing worker identity verification, transparent fee structures, location-based service matching, and end-to-end service lifecycle tracking.",
    role: "Backend & Database Developer",
    technologies: ["JavaScript", "Node.js", "Express", "MySQL", "Bootstrap"],
    plannedFeatures: ["AI-driven skill-matching recommendations and dynamic workload balancer"],
    implementedFeatures: [
      "Worker onboarding and credential verification workflow",
      "Customer service catalog and booking interface",
      "Lifecycle state machine: Requested → Dispatched → In-Progress → Completed",
      "Rating, feedback, and grievance escalation mechanism"
    ],
    evidenceType: "Functional Workflow Specification & Source Code Repository",
    documentPath: "/documents/projects/cooperative-gig-report.pdf"
  },
  {
    id: "assignment-test-system",
    code: "PROJECT C",
    title: "API-Based Online Assignment & Test Management System",
    tagline: "Secure Assessment & Performance Telemetry Architecture",
    problemStatement: "Educational evaluation requires structured question bank curation, automated assessment submission pipelines, anti-plagiarism verification, and instant performance metrics.",
    solution: "An API-driven evaluation portal handling faculty assignment creation, timed online examinations, secure student submissions, and automated scoring analytics.",
    role: "API Engineer & UI Developer",
    technologies: ["Java", "Spring Boot / REST APIs", "SQL", "Postman", "HTML5/CSS3"],
    implementedFeatures: [
      "RESTful endpoints for assignment creation and submission ingestion",
      "Timed test execution with automatic session submission",
      "Student gradebook and individual topic performance analytics",
      "Comprehensive Postman API collection and test validation suites"
    ],
    evidenceType: "API Endpoints Documentation & System Test Execution Report",
    documentPath: "/documents/projects/assignment-system-report.pdf"
  },
  {
    id: "eco-bazaar",
    code: "PROJECT D",
    title: "Eco Bazaar",
    tagline: "Sustainable E-Commerce Connecting Local Farmers & Eco-Vendors",
    problemStatement: "Eco-friendly artisans and organic producers struggle to reach conscious consumers due to high intermediary fees and lack of organic integrity verification.",
    solution: "A specialized green e-commerce web platform connecting verified eco-friendly vendors and organic farmers directly with urban consumers.",
    role: "Frontend & Integration Developer (Internship Project)",
    technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "MySQL"],
    implementedFeatures: [
      "Sustainable product catalog with environmental impact badges",
      "Secure user authentication and cart management",
      "Vendor order dispatch dashboard",
      "Integrated customer checkout and delivery scheduling"
    ],
    evidenceType: "UI Walkthrough Screenshots & Internship Project Certificate",
    documentPath: "/documents/projects/eco-bazaar-report.pdf"
  },
  {
    id: "bridge360",
    code: "PROJECT E",
    title: "Bridge360",
    tagline: "ServiceNow-Based Humanitarian & Immigrant Case Management",
    problemStatement: "Humanitarian organizations face severe logistical delays and fragmented records when managing family intake, legal referrals, language aid, and medical appointments for refugees.",
    solution: "An enterprise workflow application built on ServiceNow to streamline family intake registration, automated case progression, referral routing, and inter-agency appointment coordination.",
    role: "ServiceNow Developer (AICTE Virtual Internship)",
    technologies: ["ServiceNow Platform", "Flow Designer", "Business Rules", "Client Scripts", "UI Policies"],
    implementedFeatures: [
      "Centralized family intake registration forms with data confidentiality",
      "Automated case triage and agency referral routing via Flow Designer",
      "Appointment scheduling and task reminders for case workers",
      "Custom analytics dashboard tracking pending vs. resolved humanitarian requests"
    ],
    evidenceType: "ServiceNow Flow Schema, Form Mockups & AICTE Program Evidence",
    documentPath: "/documents/projects/bridge360-report.pdf"
  }
];
