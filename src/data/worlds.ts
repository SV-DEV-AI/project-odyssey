import type { WorldBlueprint } from "@/types/portfolio";

export const WORLDS_BLUEPRINT: readonly WorldBlueprint[] = [
  {
    id: "arrival",
    indexLabel: "WORLD 01",
    title: "Arrival",
    subtitle: "Identity, Origin & Technical Arsenal",
    environment: "Cinematic landscape & monolith plaza",
    interactionMode: "Third-person walk / run / jump + Scroll Autopilot",
    summary:
      "Introduces Sarthak Verma's engineering identity, four-phase origin story, core technical stack, and Builder/AI/Entrepreneur perspectives.",
    highlights: ["Identity Monolith", "4-Phase Origin Path", "Technical Arsenal"],
  },
  {
    id: "production",
    indexLabel: "WORLD 02",
    title: "Production District",
    subtitle: "Flagship Systems & Interactive Garage",
    environment: "Cinematic garage & urban production bay",
    interactionMode: "On-foot exploration + Drivable vehicle controller",
    summary:
      "Showcases Shineora, Elize AI, and Morphed Studios as interactive landmarks with architecture breakdowns and live links.",
    highlights: ["Shineora", "Elize AI", "Morphed Studios"],
  },
  {
    id: "beyond",
    indexLabel: "WORLD 03",
    title: "Beyond",
    subtitle: "Orbital Trajectory & Credentials",
    environment: "Spaceship & orbital station sector",
    interactionMode: "Spaceship flight controller + Orbital beacons",
    summary:
      "Presents internships at ITC Limited, BeeSkilled, and Shineora, SRMIST & CMS education, verified certifications, and algorithmic milestones.",
    highlights: ["3 Internships", "SRMIST B.Tech CSE", "132+ LeetCode"],
  },
  {
    id: "connect",
    indexLabel: "FINAL DESTINATION",
    title: "Connect Station",
    subtitle: "Direct Outreach & Recruiter Handoff",
    environment: "Futuristic orbital docking terminal",
    interactionMode: "Interactive terminal & Recruiter Mode",
    summary:
      "Centralizes verified GitHub, LinkedIn, and LeetCode links alongside live Summer 2027 internship availability.",
    highlights: ["GitHub", "LinkedIn", "Summer 2027 Availability"],
  },
];
