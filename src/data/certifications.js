/* ===================================================================
   ANUPRIYA R | VERIFIED CERTIFICATION FOLDERS & RECORDS
   College Category 05: 2 Dynamic 3D Folder Cards
   1. Industry Certifications (Oracle, Cisco)
   2. Online Certifications & Courses (MongoDB, HP, Infosys Java, NPTEL, ML)
   =================================================================== */

const LOCAL_CERTS = '/documents/certificates';

export const certificationFolders = [
  {
    id: 'folder-01',
    number: '01',
    title: 'Industry Certifications',
    category: 'Oracle & Cisco Accredited',
    description: 'Institutionally verified industry credentials spanning relational database administration, AI foundations, modern networking, and cloud systems.',
    bgGradient: 'radial-gradient(circle at 50% 0%, rgba(226, 35, 26, 0.65) 0%, rgba(144, 22, 37, 0.45) 50%, rgba(10, 13, 20, 0.95) 100%)',
    artNumberColor: 'linear-gradient(135deg, #FF6B6B 0%, #E2231A 50%, #8B0000 100%)',
    badgeBg: 'rgba(24, 29, 42, 0.95)',
    arrowColor: '#E2231A',
    activeBorder: 'rgba(226, 35, 26, 0.75)',
    glowColor: 'rgba(226, 35, 26, 0.35)',
    badgeColor: '#E2231A',
    issuer: 'Oracle University & Cisco',
    certCount: 7,
    certificates: [
      {
        id: "oracle-sql",
        title: "Oracle Certified Associate — SQL Database",
        issuer: "Oracle University",
        year: "2025",
        verified: true,
        category: "Database & SQL",
        badge: "ORACLE",
        badgeColor: "#E2231A",
        documentPath: `${LOCAL_CERTS}/oracle/oracle-sql.pdf`,
        description: "Verified institutional certification in relational database fundamentals, SQL DDL/DML, analytical queries, subqueries, and database constraints."
      },
      {
        id: "oracle-agentic-ai",
        title: "Agentic AI Certified Foundation Associate",
        issuer: "Oracle University",
        year: "2025",
        verified: true,
        category: "Artificial Intelligence",
        badge: "ORACLE",
        badgeColor: "#E2231A",
        documentPath: `${LOCAL_CERTS}/oracle/agentic-ai-certified.pdf`,
        description: "Official credential in Autonomous Agentic AI frameworks, cognitive agent workflows, tool calling, and multi-agent coordination."
      },
      {
        id: "oracle-genai-pro",
        title: "Generative AI Professional",
        issuer: "Oracle University",
        year: "2025",
        verified: true,
        category: "Generative AI",
        badge: "ORACLE",
        badgeColor: "#E2231A",
        documentPath: `${LOCAL_CERTS}/oracle/generative-ai-professional.pdf`,
        description: "Professional certification validating LLM prompting architectures, fine-tuning methodologies, RAG pipelines, and conversational AI engineering."
      },
      {
        id: "oracle-ai-vector",
        title: "AI Vector Search Certification",
        issuer: "Oracle University",
        year: "2025",
        verified: true,
        category: "AI & Vector Embeddings",
        badge: "ORACLE",
        badgeColor: "#E2231A",
        documentPath: `${LOCAL_CERTS}/oracle/ai-vector.pdf`,
        description: "Technical mastery of semantic vector search, high-dimensional vector embeddings, similarity search algorithms, and AI database indexing."
      },
      {
        id: "oracle-cloud-infra",
        title: "Oracle Cloud Infrastructure (OCI) Associate",
        issuer: "Oracle University",
        year: "2025",
        verified: true,
        category: "Cloud Infrastructure",
        badge: "ORACLE",
        badgeColor: "#E2231A",
        documentPath: `${LOCAL_CERTS}/oracle/cloud-infrastructure.pdf`,
        description: "Cloud computing architecture, identity and access management (IAM), compute, virtual cloud networks (VCN), and storage services."
      },
      {
        id: "cisco-modern-ai",
        title: "Introduction to Modern AI",
        issuer: "Cisco Networking Academy",
        year: "2025",
        verified: true,
        category: "Artificial Intelligence",
        badge: "CISCO",
        badgeColor: "#1BA0D7",
        documentPath: `${LOCAL_CERTS}/cisco/cisco-modern-ai.pdf`,
        description: "Cisco-certified foundational credential covering AI concepts, machine learning pipelines, neural networks, and responsible AI deployment principles."
      },
      {
        id: "cisco-os-basics",
        title: "Operating Systems Basics",
        issuer: "Cisco Networking Academy",
        year: "2025",
        verified: true,
        category: "Systems & OS",
        badge: "CISCO",
        badgeColor: "#1BA0D7",
        documentPath: `${LOCAL_CERTS}/cisco/cisco-os-basics.pdf`,
        description: "Cisco-certified credential in operating system fundamentals: process management, file systems, memory management, and command-line interfacing."
      }
    ]
  },
  {
    id: 'folder-02',
    number: '02',
    title: 'Online Certifications & Courses',
    category: 'MongoDB, HP, Java, NPTEL & ML',
    description: 'National curriculum credentials from NPTEL/SWAYAM (IIT), NoSQL database certifications from MongoDB, HP LIFE AI, Java fundamentals, and machine learning.',
    bgGradient: 'radial-gradient(circle at 40% 10%, rgba(255, 107, 53, 0.6) 0%, rgba(142, 68, 173, 0.45) 45%, rgba(10, 13, 20, 0.95) 100%)',
    artNumberColor: 'linear-gradient(135deg, #FFB86C 0%, #FF6B35 50%, #9B51E0 100%)',
    badgeBg: 'rgba(24, 29, 42, 0.95)',
    arrowColor: '#FF6B35',
    activeBorder: 'rgba(255, 107, 53, 0.75)',
    glowColor: 'rgba(255, 107, 53, 0.35)',
    badgeColor: '#FF6B35',
    issuer: 'NPTEL, MongoDB, HP LIFE & Infosys Springboard',
    certCount: 7,
    certificates: [
      {
        id: "online-mongodb",
        title: "MongoDB Database Essentials",
        issuer: "MongoDB Academy",
        year: "2024",
        verified: true,
        category: "NoSQL Database",
        badge: "MONGODB",
        badgeColor: "#13AA52",
        documentPath: `${LOCAL_CERTS}/online certificates/mongoDB.jpeg`,
        description: "Hands-on certification in NoSQL architecture, document modeling, aggregation pipelines, and indexing with MongoDB."
      },
      {
        id: "online-hp-ai",
        title: "AI for Beginners",
        issuer: "HP LIFE",
        year: "2024",
        verified: true,
        category: "Artificial Intelligence",
        badge: "HP LIFE",
        badgeColor: "#0096D6",
        documentPath: `${LOCAL_CERTS}/online certificates/AI FOR BEGINNERS(HP).jpeg`,
        description: "Foundational training in modern artificial intelligence, machine learning principles, and practical business use cases by HP LIFE."
      },
      {
        id: "online-java-fundamentals",
        title: "Java Fundamentals",
        issuer: "Infosys Springboard / Online Learning",
        year: "2024",
        verified: true,
        category: "Programming & OOP",
        badge: "JAVA",
        badgeColor: "#E76F51",
        documentPath: `${LOCAL_CERTS}/online certificates/java fundamentals.pdf`,
        description: "Comprehensive foundation in object-oriented programming, data structures, algorithms, and modular design patterns in Java."
      },
      {
        id: "online-supervised-unsupervised",
        title: "Supervised & Unsupervised Machine Learning",
        issuer: "AI Academy",
        year: "2024",
        verified: true,
        category: "Machine Learning",
        badge: "ML",
        badgeColor: "#8E44AD",
        documentPath: `${LOCAL_CERTS}/online certificates/SUPERVISED AND UNSUPERVISED.pdf`,
        description: "Mastery of regression, classification, clustering, dimensionality reduction, and statistical model evaluation techniques."
      },
      {
        id: "nptel-software-testing",
        title: "Software Testing",
        issuer: "NPTEL / SWAYAM (IIT)",
        year: "2025",
        verified: true,
        category: "Software Quality & Testing",
        badge: "NPTEL",
        badgeColor: "#FF6B35",
        documentPath: `${LOCAL_CERTS}/nptel/Software Testing.pdf`,
        description: "National curriculum certification in test lifecycle, unit/integration testing, black-box & white-box verification, and automation frameworks."
      },
      {
        id: "nptel-soft-skills",
        title: "Developing Soft Skills and Personality",
        issuer: "NPTEL / SWAYAM (IIT)",
        year: "2025",
        verified: true,
        category: "Communication & Leadership",
        badge: "NPTEL",
        badgeColor: "#FF6B35",
        documentPath: `${LOCAL_CERTS}/nptel/softskill.pdf`,
        description: "National curriculum certification in interpersonal communication, team negotiation, active listening, and workplace professional dynamics."
      },
      {
        id: "nptel-mgmt",
        title: "Principles of Management",
        issuer: "NPTEL / SWAYAM (IIT)",
        year: "2025",
        verified: true,
        category: "Management & Operations",
        badge: "NPTEL",
        badgeColor: "#FF6B35",
        documentPath: `${LOCAL_CERTS}/nptel/PRINCIPLES OF MANAGEMENT.pdf`,
        description: "Institutional examination in organizational behavior, project planning, operational leadership, and strategic decision-making frameworks."
      }
    ]
  }
];

export const allCertificates = certificationFolders.flatMap(f => f.certificates);
export const certificationsData = allCertificates;
export const industryCertificationsData = certificationFolders[0].certificates;
export const onlineCertificationsData = certificationFolders[1].certificates;
