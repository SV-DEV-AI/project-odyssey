export type WorldId = "arrival" | "production" | "beyond" | "connect";

export type QualityTier = "high" | "medium" | "low";

export type ExperienceMode = "interactive" | "overview";

export interface JourneyPhase {
  readonly id: string;
  readonly phase: string;
  readonly title: string;
  readonly summary: string;
  readonly lessonsLearned: string;
  readonly milestones: readonly string[];
}

export interface Perspective {
  readonly id: "developer" | "ai-builder" | "entrepreneur";
  readonly label: string;
  readonly subtitle: string;
  readonly summary: string;
  readonly focusAreas: readonly string[];
}

export interface ProfileData {
  readonly name: string;
  readonly title: string;
  readonly roleHeadline: string;
  readonly tagline: string;
  readonly bio: string;
  readonly availability: string;
  readonly locations: readonly string[];
  readonly journey: readonly JourneyPhase[];
  readonly perspectives: readonly Perspective[];
  readonly currentlyBuilding: readonly string[];
}

export interface ProjectItem {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly category: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly stack: readonly string[];
  readonly liveUrl: string;
  readonly repoUrl?: string;
  readonly scaleNote?: string;
  readonly architectureFlow?: readonly string[];
}

export interface ExperienceItem {
  readonly id: string;
  readonly company: string;
  readonly role: string;
  readonly period?: string;
  readonly location: string;
  readonly active?: boolean;
  readonly category: string;
  readonly highlights: readonly string[];
  readonly tags: readonly string[];
}

export interface EducationItem {
  readonly id: string;
  readonly institution: string;
  readonly credential: string;
  readonly period: string;
  readonly status: string;
  readonly location: string;
  readonly summary: string;
  readonly coursework: readonly string[];
}

export interface SkillCategory {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly skills: readonly {
    readonly name: string;
    readonly context: string;
  }[];
}

export interface CertificationItem {
  readonly id: string;
  readonly title: string;
  readonly issuer: string;
  readonly year: string;
  readonly track: string;
  readonly topics: readonly string[];
}

export interface AchievementStats {
  readonly internshipsCount: number;
  readonly productsShippedLabel: string;
  readonly publishedCertificationsCount: number;
  readonly leetcodeSolvedLabel: string;
  readonly leetcodeUrl: string;
  readonly leetcodeTopics: readonly string[];
}

export interface SocialLink {
  readonly id: string;
  readonly label: string;
  readonly handle: string;
  readonly url: string;
}

export interface ContactData {
  readonly availabilityNote: string;
  readonly timezone: string;
  readonly socialLinks: readonly SocialLink[];
}

export interface WorldBlueprint {
  readonly id: WorldId;
  readonly indexLabel: string;
  readonly title: string;
  readonly subtitle: string;
  readonly environment: string;
  readonly interactionMode: string;
  readonly summary: string;
  readonly highlights: readonly string[];
}
