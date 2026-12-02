import { defaultContent } from "../app/data/default-site";
import type {
  Profile,
  Project,
  ProjectTag,
  SiteContent,
  Sticker,
  TagTone,
} from "../app/data/types";

const tagTones = new Set<TagTone>(["yellow", "red", "blue", "green", "orange", "purple"]);

function copyDefaultSite(): SiteContent {
  return structuredClone(defaultContent);
}

function readString(value: unknown, fallback = "") {
  return typeof value === "string" ? value : fallback;
}

function readStringList(value: unknown, fallback: string[]) {
  if (!Array.isArray(value)) return fallback;
  return value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim())
    .filter(Boolean);
}

function readCount(value: unknown, fallback: number) {
  const count = Number(value ?? fallback);
  return Number.isFinite(count) ? count : fallback;
}

function cleanTag(tag: unknown): ProjectTag | null {
  if (typeof tag === "string") {
    const label = tag.trim();
    return label || null;
  }
  if (!tag || typeof tag !== "object") return null;

  const record = tag as { label?: unknown; tone?: unknown };
  const label = readString(record.label).trim();
  if (!label) return null;
  if (typeof record.tone === "string" && tagTones.has(record.tone as TagTone)) {
    return { label, tone: record.tone as TagTone };
  }
  return label;
}

function cleanProject(value: unknown, index: number): Project | null {
  if (!value || typeof value !== "object") return null;
  const record = value as Partial<Project>;
  const title = readString(record.title).trim();
  if (!title) return null;

  const description = readStringList(record.description, []);
  return {
    id: readString(record.id).trim() || `p-${index + 1}`,
    title,
    subtitle: readString(record.subtitle),
    description: description.length ? description : [""],
    stack: readStringList(record.stack, []),
    tags: Array.isArray(record.tags)
      ? record.tags.map(cleanTag).filter((tag): tag is ProjectTag => tag !== null)
      : [],
    github: readString(record.github),
    live: readString(record.live),
    status: readString(record.status, "live"),
    images: readStringList(record.images, []),
    accent: readString(record.accent, "#facc15"),
    panel: readString(record.panel, "#fef3c7"),
  };
}

function cleanSticker(value: unknown, index: number): Sticker | null {
  if (!value || typeof value !== "object") return null;
  const record = value as Partial<Sticker>;
  const label = readString(record.label).trim();
  if (!label) return null;
  return {
    id: readString(record.id).trim() || `s${index + 1}`,
    label,
    emoji: readString(record.emoji, "✦"),
    rot: typeof record.rot === "number" ? record.rot : 0,
    x: typeof record.x === "number" ? record.x : 10,
    y: typeof record.y === "number" ? record.y : 10,
    color: readString(record.color, "#facc15"),
  };
}

function cleanProfile(saved: Partial<Profile> | undefined, fallback: Profile): Profile {
  const profile = { ...fallback, ...(saved ?? {}) };
  profile.education = { ...fallback.education, ...(saved?.education ?? {}) };
  profile.leetcode = {
    ...fallback.leetcode,
    ...(saved?.leetcode ?? {}),
    solved: readCount(saved?.leetcode?.solved, fallback.leetcode.solved),
    easy: readCount(saved?.leetcode?.easy, fallback.leetcode.easy),
    medium: readCount(saved?.leetcode?.medium, fallback.leetcode.medium),
    hard: readCount(saved?.leetcode?.hard, fallback.leetcode.hard),
  };
  profile.bio = readStringList(saved?.bio, fallback.bio);
  profile.skills = readStringList(saved?.skills, fallback.skills);
  profile.tools = readStringList(saved?.tools, fallback.tools);
  profile.schooling = Array.isArray(saved?.schooling)
    ? saved.schooling
        .filter((item) => item && typeof item.school === "string")
        .map((item) => ({
          exam: readString(item.exam),
          school: item.school,
          period: readString(item.period),
          result: readString(item.result),
          resultMax: readString(item.resultMax, "5.00"),
          resultLabel: readString(item.resultLabel, "GPA"),
        }))
    : fallback.schooling;
  profile.traits = Array.isArray(saved?.traits)
    ? saved.traits
        .filter((item) => item && typeof item.label === "string")
        .map((item) => ({ label: item.label, note: readString(item.note) }))
    : fallback.traits;
  return profile;
}

export function cleanSiteContent(input: unknown): SiteContent {
  const fallback = copyDefaultSite();
  if (!input || typeof input !== "object") return fallback;

  const saved = input as Partial<SiteContent>;
  const projects = Array.isArray(saved.projects)
    ? saved.projects
        .map((project, index) => cleanProject(project, index))
        .filter((project): project is Project => project !== null)
    : fallback.projects;
  const stickers = Array.isArray(saved.stickers)
    ? saved.stickers
        .map((sticker, index) => cleanSticker(sticker, index))
        .filter((sticker): sticker is Sticker => sticker !== null)
    : fallback.stickers;

  return {
    profile: cleanProfile(saved.profile, fallback.profile),
    projects,
    stickers,
  };
}

export function copyDefaultContent() {
  return copyDefaultSite();
}
