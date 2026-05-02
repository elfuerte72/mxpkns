export type ProjectCategory = "web" | "ai" | "mobile" | "tool";

export interface Project {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  stack: string[];
  category: ProjectCategory;
  year: number;
  role: string;
  url?: string;
  repo?: string;
  image: string;
}

export type ServiceId = "landing" | "web-app" | "ai-agent" | "consulting";

export interface PriceFactor {
  id: string;
  label: string;
  multiplier: number;
  hint?: string;
}

export interface Service {
  id: ServiceId;
  name: string;
  description: string;
  baseDays: { min: number; max: number };
  basePriceRub: { min: number; max: number };
  factors: PriceFactor[];
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface Bio {
  name: string;
  title: string;
  location: string;
  summary: string;
  longBio: string;
  yearsExperience: number;
  skills: SkillGroup[];
  highlights: string[];
}

export interface SiteLinks {
  telegram: string;
  telegramUrl: string;
  github: string;
  email: string;
  calendly?: string;
  linkedin?: string;
  twitter?: string;
}
