/** `core` is the curated default view; `all` lists every skill. */
export const SKILL_FILTERS = [
  "core",
  "all",
  "lang",
  "devops",
  "db",
  "frameworks",
  "tools",
  "os",
] as const;
export type SkillFilter = (typeof SKILL_FILTERS)[number];
export type SkillCategory = Exclude<SkillFilter, "core" | "all">;

export const PROJECT_FILTERS = ["all", "web", "mobile", "tools"] as const;
export type ProjectFilter = (typeof PROJECT_FILTERS)[number];
export type ProjectCategory = Exclude<ProjectFilter, "all">;

export interface Owner {
  name: string;
  title: string;
  available: boolean;
  email: string;
  social: { github: string; linkedin: string };
}

/** `id` doubles as the i18n key: `skills.items.<id>.sub`. */
export interface Skill {
  id: string;
  icon: string;
  name: string;
  level: SkillLevel;
  cat: SkillCategory;
}

/** Ordered from highest to lowest; keys of `skills.level.<key>.*`. */
export const SKILL_LEVELS = ["expert", "advanced", "working", "learning"] as const;
export type SkillLevel = (typeof SKILL_LEVELS)[number];

export type CertStatus = "active" | "in-progress" | "planned";

export interface Cert {
  name: string;
  org: string;
  status: CertStatus;
  validUntil?: string;
  icon: string;
  link?: string;
}

/** `id` doubles as the i18n key: `journey.<id>.*`. */
export interface JourneyItem {
  id: string;
  /** Picks the org icon: briefcase, presentation or graduation cap. */
  kind: "work" | "teaching" | "education";
  /** ISO 8601 start date, used for `<time datetime>`. */
  start: string;
  /** Ongoing role: gets the accent dot and filled period pill. */
  current?: boolean;
  /** Technologies named in the description, shown as tags. */
  tags?: string[];
  /** Related article or material. */
  link?: string;
  /** Set when the entry has no `journey.<id>.desc` paragraph. */
  noDesc?: boolean;
}

/** `id` doubles as the i18n key: `projects.items.<id>.desc`. */
export interface Project {
  id: string;
  title: string;
  tags: string[];
  cat: ProjectCategory[];
  thumb: string;
  /** Path to a decorative SVG under `public/art/`. */
  art: string;
  link: string;
  /** No longer maintained: shows an "Archived" tag on the card. */
  archived?: boolean;
}

/** `id` doubles as the i18n key: `articles.items.<id>.*`. */
export interface Article {
  id: string;
  meta: string;
  thumb: string;
  /** Path to a decorative SVG under `public/art/`. */
  art: string;
  link: string;
}
