import type { ProfileData, ContactData } from "@/types/portfolio";

export const PROFILE_DATA: ProfileData = {
  name: "Sarthak Verma",
  title: "Sarthak Verma | Software Engineer & AI Builder",
  roleHeadline: "TM&D Intern @ ITC Limited | AI & ML | Full-Stack & DB Engineering",
  tagline: "I ship production systems, not prototypes.",
  bio: "3rd-year B.Tech CSE @ SRMIST building AI analytics models, full-stack platforms, and data automation pipelines.",
  availability: "Open to internships — Summer 2027 (SWE • AI/ML • Data)",
  locations: [
    "Greater Delhi Area / Kolkata, India (GMT +5:30)",
    "Kolkata, West Bengal, India",
    "Chennai / Delhi NCR",
    "Lucknow, Uttar Pradesh, India",
  ],
  journey: [
    {
      id: "phase-1",
      phase: "Phase I",
      title: "The Fundamentals",
      summary:
        "Focused on building raw, un-frameworked web applications to understand how browsers, layout engines, and state work under the hood.",
      lessonsLearned:
        "Mastered DOM manipulation, vanilla JavaScript, and CSS layouts without relying on abstractions.",
      milestones: [
        "Built a responsive client portfolio for Morphed Studios.",
        "Developed a core algorithmic problem-solving mindset.",
      ],
    },
    {
      id: "phase-2",
      phase: "Phase II",
      title: "Production Engineering",
      summary:
        "Transitioned from building standalone demos to shipping live products focused on clean UX and real business requirements.",
      lessonsLearned:
        "Learned the importance of decoupling state, headless APIs, and edge deployment.",
      milestones: [
        "Deployed Shineora, a Next.js e-commerce storefront.",
        "Built structured catalog and order workflows for live retail operations.",
      ],
    },
    {
      id: "phase-3",
      phase: "Phase III",
      title: "AI & Automation",
      summary:
        "Bridged LLM intelligence with practical user utility through autonomous, stateful workflows that remove repetitive friction.",
      lessonsLearned:
        "Prompt engineering is only the start; orchestrating LLMs into stateful agents is the real challenge.",
      milestones: [
        "Engineered Elize using n8n and Telegram Bot APIs.",
        "Built an autonomous 24/7 academic assistant.",
      ],
    },
    {
      id: "phase-4",
      phase: "Phase IV",
      title: "The Horizon",
      summary:
        "Currently focused on distributed architectures, enterprise analytics pipelines, and the next generation of human-computer interaction.",
      lessonsLearned:
        "Diving into complex data structures, autonomous workflows, and scalable backend design.",
      milestones: [
        "Exploring new paradigms in interactive software architecture.",
        "Building software that solves measurable real-world problems.",
      ],
    },
  ],
  perspectives: [
    {
      id: "developer",
      label: "Developer",
      subtitle: "Code, Architecture, Engineering",
      summary:
        "Engineering robust, scalable systems using modern web architectures—from Next.js App Router frontends to normalized MySQL and Firestore databases.",
      focusAreas: ["Next.js App Router", "TypeScript Strict Mode", "Tailwind Architecture"],
    },
    {
      id: "ai-builder",
      label: "AI Builder",
      subtitle: "Workflows, Automation, Agents",
      summary:
        "Connecting LLM reasoning to real user utility by orchestrating stateful agents via n8n, webhooks, and messaging APIs.",
      focusAreas: ["LLM Orchestration", "n8n Webhooks", "Telegram Bot API"],
    },
    {
      id: "entrepreneur",
      label: "Entrepreneur",
      subtitle: "Products, Impact, Problem Solving",
      summary:
        "Building products around real user friction—from e-commerce discovery in Shineora to accessible academic support in Elize AI.",
      focusAreas: ["Product Management", "UX Engineering", "Business Logic"],
    },
  ],
  currentlyBuilding: [
    "ITC Limited — AI KPI Scoring Model",
    "Elize Platform (Active)",
    "Shineora V2 & AI Assistant",
    "Seeking Summer 2027 SWE / AI-ML / Data Internships",
  ],
};

// Email, downloadable resume link, and production domain are intentionally
// held unpublished until explicitly confirmed by the user.
export const CONTACT_DATA: ContactData = {
  availabilityNote: "Open to internships — Summer 2027 (SWE • AI/ML • Data)",
  timezone: "Greater Delhi Area / Kolkata, India (GMT +5:30)",
  socialLinks: [
    {
      id: "github",
      label: "GitHub",
      handle: "SV-DEV-AI",
      url: "https://github.com/SV-DEV-AI",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "Sarthak Verma",
      url: "https://www.linkedin.com/in/sarthak-verma-1a03a52b5/",
    },
    {
      id: "leetcode",
      label: "LeetCode",
      handle: "sarthakv2005",
      url: "https://leetcode.com/u/sarthakv2005/",
    },
  ],
};
