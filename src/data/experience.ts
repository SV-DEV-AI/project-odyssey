import type {
  AchievementStats,
  CertificationItem,
  EducationItem,
  ExperienceItem,
  SkillCategory,
} from "@/types/portfolio";

export const EXPERIENCE_DATA: readonly ExperienceItem[] = [
  {
    id: "itc-limited",
    company: "ITC Limited",
    role: "Trade Marketing & Distribution Intern",
    period: "Dec 2026 – Present",
    location: "Kolkata, West Bengal, India",
    active: true,
    category: "AI Analytics & Data Automation",
    highlights: [
      "Engineering an automated AI-driven KPI scoring and analytics model for the Trade Marketing & Distribution (TM&D) team to evaluate retail execution and sales performance across key distribution metrics.",
      "Designing structured, management-ready Excel reporting pipelines to automate data processing, surface actionable field insights, and accelerate decision-making for senior stakeholders.",
      "Collaborating with cross-functional distribution teams at the Kolkata head office to translate business rules into scalable analytical workflows.",
    ],
    tags: ["AI Analytics", "KPI Scoring", "Data Pipelines", "Excel Automation", "Business Rules"],
  },
  {
    id: "beeskilled",
    company: "BeeSkilled",
    role: "Machine Learning & AI Intern",
    period: "Oct 2026 – Nov 2026",
    location: "Remote",
    category: "Machine Learning & Predictive AI",
    highlights: [
      "Completed a 6-week intensive internship focused on designing, training, and evaluating supervised and unsupervised Machine Learning models.",
      "Built end-to-end AI workflows covering data preprocessing, feature engineering, and model optimization using Python.",
      "Applied core AI concepts to solve real-world predictive analytics problems under industry mentorship.",
    ],
    tags: ["Python", "Supervised ML", "Unsupervised ML", "Feature Engineering", "Predictive Analytics"],
  },
  {
    id: "shineora-intern",
    company: "Shineora Arts and Jewels Pvt Ltd",
    role: "Web Development Intern",
    // Date intentionally held unpublished pending user confirmation:
    // Portfolio lists "Aug 2025 – Dec 2025"; earlier resume lists "Nov 2025 – Jan 2026".
    location: "Lucknow, Uttar Pradesh, India",
    category: "Full-Stack E-Commerce",
    highlights: [
      "Developed, styled, and deployed the full-stack e-commerce web platform for Shineora (shineora.in), handling frontend responsiveness, storefront setup, and backend product management.",
      "Configured catalog workflows, order handling, and customer-facing policies to support live online retail operations.",
      "Optimized frontend structure, SEO metadata, and mobile responsiveness for real users.",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Firebase", "E-Commerce", "SEO"],
  },
];

export const EDUCATION_DATA: readonly EducationItem[] = [
  {
    id: "srmist",
    institution: "SRM Institute of Science & Technology (SRMIST)",
    credential: "Bachelor of Technology (B.Tech), Computer Engineering",
    period: "July 2024 – May 2028",
    status: "3rd Year • Active",
    location: "Chennai / Delhi NCR",
    summary:
      "Pursuing B.Tech in Computer Science & Engineering while shipping production full-stack platforms, AI automation workflows, and enterprise analytics models.",
    coursework: [
      "Artificial Intelligence & ML",
      "Database Engineering & Indexing",
      "Systems Design",
      "Cloud Architecture (AWS)",
      "Data Structures & Algorithms",
    ],
  },
  {
    id: "cms-12",
    institution: "City Montessori School",
    credential: "Class XII (ISC) – Science (PCM with Computer Science)",
    period: "April 2022 – May 2023",
    status: "Completed",
    location: "Lucknow, India",
    summary:
      "Built strong analytical and object-oriented programming foundations in Java and algorithmic problem solving during senior secondary studies.",
    coursework: ["Physics", "Chemistry", "Mathematics", "Computer Science (Java)"],
  },
  {
    id: "cms-10",
    institution: "City Montessori School, Lucknow",
    credential: "Class X (ICSE)",
    period: "November 2009 – July 2022",
    status: "Completed",
    location: "Lucknow, India",
    summary:
      "Developed early curiosity for technology, logic puzzles, and structured problem solving.",
    coursework: ["Foundational Computing", "Mathematics", "Science"],
  },
];

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    description: "Core languages for software engineering, ML pipelines, and database-backed systems.",
    skills: [
      { name: "Python", context: "BeeSkilled, ITC Limited" },
      { name: "Java", context: "DSA & OOP" },
      { name: "TypeScript", context: "Shineora, Portfolio, Elize" },
      { name: "JavaScript", context: "Morphed Studios, Shineora" },
      { name: "SQL", context: "Database Engineering" },
    ],
  },
  {
    id: "ai-ml",
    title: "AI, ML & Data Automation",
    description: "Predictive ML workflows, LLM agents, and automated business KPI pipelines.",
    skills: [
      { name: "Machine Learning", context: "BeeSkilled, ITC Limited" },
      { name: "Predictive Analytics & KPI Scoring", context: "ITC Limited, BeeSkilled" },
      { name: "Feature Engineering", context: "BeeSkilled" },
      { name: "Generative AI & Prompt Engineering", context: "Elize AI" },
      { name: "n8n Workflows", context: "Elize AI" },
      { name: "Excel Data Pipelines", context: "ITC Limited" },
    ],
  },
  {
    id: "backend-db",
    title: "Backend, Databases & Systems",
    description: "Indexed databases, system design, and reliable API integrations.",
    skills: [
      { name: "Database Engineering & Indexing", context: "SRMIST, Shineora" },
      { name: "Systems Design", context: "Architecture" },
      { name: "Firebase & Firestore", context: "Shineora" },
      { name: "REST APIs", context: "Shineora, Elize" },
      { name: "MySQL", context: "Relational Modeling" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    description: "Responsive, accessible, and high-craft user interfaces.",
    skills: [
      { name: "React.js", context: "Shineora, Portfolio" },
      { name: "Next.js (App Router)", context: "Shineora, Portfolio" },
      { name: "Tailwind CSS", context: "Shineora, Portfolio" },
      { name: "HTML5 & CSS3", context: "Morphed Studios, Portfolio" },
    ],
  },
  {
    id: "cloud-tools",
    title: "Cloud, Tools & Deployment",
    description: "Shipping, monitoring, and operating applications across cloud and edge infrastructure.",
    skills: [
      { name: "AWS Data Analytics", context: "AWS" },
      { name: "Git & GitHub", context: "All Projects" },
      { name: "Vercel", context: "Shineora, Portfolio" },
      { name: "Postman", context: "REST APIs" },
      { name: "WordPress", context: "Web" },
    ],
  },
];

// Only certifications with verified issuer and year are published here.
// Four additional entries from the existing portfolio lack issuer/year metadata
// and remain unpublished until confirmed.
export const CERTIFICATIONS_DATA: readonly CertificationItem[] = [
  {
    id: "ibm-prompt-eng",
    title: "Generative AI: Prompt Engineering Basics",
    issuer: "IBM",
    year: "2024",
    track: "AI",
    topics: ["Prompt Design", "LLM Context Windows", "AI Workflows"],
  },
  {
    id: "aws-data-analytics",
    title: "Getting Started with Data Analytics on AWS",
    issuer: "AWS",
    year: "2023",
    track: "Cloud",
    topics: ["Data Pipelines", "Cloud Architecture", "AWS Services"],
  },
  {
    id: "nvidia-networking",
    title: "Introduction to Networking",
    issuer: "NVIDIA",
    year: "2023",
    track: "Networking",
    topics: ["Network Topology", "Protocols", "Edge Computing"],
  },
];

export const ACHIEVEMENTS_DATA: AchievementStats = {
  internshipsCount: 3,
  productsShippedLabel: "128+",
  publishedCertificationsCount: CERTIFICATIONS_DATA.length,
  leetcodeSolvedLabel: "132+",
  leetcodeUrl: "https://leetcode.com/u/sarthakv2005/",
  leetcodeTopics: ["Graphs", "Dynamic Programming", "Trees", "Backtracking", "Greedy"],
};
