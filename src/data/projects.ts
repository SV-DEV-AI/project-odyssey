import type { ProjectItem } from "@/types/portfolio";

// Unverified speed/conversion metrics (e.g., "sub-second page loads",
// conversion percentages, and latency numbers) are intentionally omitted
// until verified benchmarks are available.
export const PROJECTS_DATA: readonly ProjectItem[] = [
  {
    id: "shineora",
    slug: "shineora",
    title: "Shineora",
    category: "Case Study 01 • E-Commerce Platform",
    summary:
      "A fashion jewellery e-commerce platform built to streamline product discovery, catalog management, and mobile-first checkout flows.",
    highlights: [
      "Architected responsive storefront with Next.js, TypeScript, and Tailwind CSS.",
      "Integrated Firebase & Firestore product management and catalog workflows.",
      "Configured SEO metadata, dynamic imports, and Vercel Edge CI/CD via GitHub Actions.",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Firebase & Firestore",
      "REST APIs",
      "Vercel Edge",
    ],
    liveUrl: "https://www.shineora.in/",
    repoUrl: "https://github.com/SV-DEV-AI/shineora.in",
    scaleNote: "128+ Products",
  },
  {
    id: "elize-ai",
    slug: "elize-ai",
    title: "Elize AI",
    category: "Case Study 02 • AI Academic Assistant",
    summary:
      "An autonomous conversational academic assistant connecting Telegram, n8n workflow orchestration, and Large Language Models for 24/7 student support.",
    highlights: [
      "Built scalable webhook routing via n8n between Telegram Bot API and LLM providers.",
      "Designed multi-step prompt engineering and stateful response delivery.",
      "Eliminated complex UI friction by meeting students directly inside Telegram and web chat.",
    ],
    stack: [
      "TypeScript",
      "Generative AI",
      "Prompt Engineering",
      "n8n Workflows",
      "Telegram Bot API",
      "Webhooks",
      "REST APIs",
    ],
    liveUrl: "https://elize-remodel.vercel.app/chat",
    architectureFlow: [
      "Telegram API (User Input)",
      "n8n (Orchestration)",
      "LLM (AI Processing)",
      "Response (Output Delivery)",
    ],
  },
  {
    id: "morphed-studios",
    slug: "morphed-studios",
    title: "Morphed Studios",
    category: "Client Project • Creative Portfolio",
    summary:
      "A responsive client portfolio website built to showcase creative agency work with fluid interactions and cross-device compatibility.",
    highlights: [
      "Engineered responsive UI components using semantic HTML5, CSS3, and vanilla JavaScript.",
      "Structured visual hierarchy so client creative deliverables remain the focal point.",
      "Delivered cross-device compatibility without heavy framework overhead.",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
    liveUrl: "https://morphedstudios.co.in",
  },
];
