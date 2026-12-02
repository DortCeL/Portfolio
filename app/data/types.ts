export type TagTone = "yellow" | "red" | "blue" | "green" | "orange" | "purple";

export type ProjectTag = string | { label: string; tone: TagTone };

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  description: string[];
  stack: string[];
  tags: ProjectTag[];
  github?: string;
  live?: string;
  status?: string;
  images?: string[];
  accent: string;
  panel: string;
};

export type Education = {
  degree: string;
  school: string;
  schoolShort: string;
  period: string;
  status: string;
  cgpa: string;
};

export type LeetCodeStats = {
  url: string;
  handle: string;
  solved: number;
  easy: number;
  medium: number;
  hard: number;
};

export type TenureStat = { years: string; label: string };
export type Trait = { label: string; note: string };

export type Profile = {
  name: string;
  firstName: string;
  lastName: string;
  nickname: string;
  fullName: string;
  role: string;
  tagline: string;
  email: string;
  github: string;
  facebook: string;
  linkedin: string;
  youtube: string;
  resume: string;
  location: string;
  photo: string;
  bio: string[];
  education: Education;
  leetcode: LeetCodeStats;
  tenure: TenureStat[];
  skills: string[];
  tools: string[];
  traits: Trait[];
};

export type Sticker = {
  id: string;
  label: string;
  emoji: string;
  rot: number;
  x: number;
  y: number;
  color: string;
};

export type SiteContent = {
  profile: Profile;
  projects: Project[];
  stickers: Sticker[];
};

export function tagLabel(tag: ProjectTag) {
  return typeof tag === "string" ? tag : tag.label;
}

export function tagTone(tag: ProjectTag): TagTone | undefined {
  return typeof tag === "string" ? undefined : tag.tone;
}
