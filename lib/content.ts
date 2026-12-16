import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { parse } from "yaml";

export const sections = {
  experience: "Experience",
  projects: "Projects",
  interests: "Interests",
  journal: "Journal",
};
export type Section = keyof typeof sections;
export const mainSections = ["experience", "projects", "interests"] as const;

export type Entry = {
  title: string;
  role?: string;
  summary?: string;
  status?: string;
  logo?: string;
  logoReplacesFirst?: boolean;
  date?: string;
  draft?: boolean;
  order?: number;
  slug: string;
  body: string;
};

const root = path.join(process.cwd(), "content");

function readEntry(folder: Section | "", file: string): Entry {
  const source = readFileSync(path.join(root, folder, file), "utf8").replaceAll("\r\n", "\n");
  const match = /^---\n([\s\S]+?)\n---\n([\s\S]*)$/.exec(source);
  if (!match) throw new Error("Missing Markdown header in " + file);
  const meta = parse(match[1]);
  if (!meta.title) throw new Error("Missing title in " + file);
  return { ...meta, slug: file.slice(0, -3), body: match[2].trim() };
}

export function entries(folder: Section): Entry[] {
  return readdirSync(path.join(root, folder))
    .filter(file => file.endsWith(".md"))
    .map(file => readEntry(folder, file))
    .filter(item => !item.draft)
    .sort((a, b) => folder === "journal"
      ? (b.date ?? "").localeCompare(a.date ?? "")
      : (a.order ?? 100) - (b.order ?? 100));
}

export function about() {
  return readEntry("", "about.md");
}
