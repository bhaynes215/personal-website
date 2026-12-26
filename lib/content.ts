import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";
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

/** Reads an image's dimensions so photos keep their shape. Remote images fall back to 3:2. */
export function mediaSize(src: string) {
  if (!src.startsWith("/")) return { width: 1200, height: 800 };
  const { width, height } = imageSize(readFileSync(path.join(process.cwd(), "public", src)));
  return { width, height };
}

/** The first photo in about.md becomes the homepage portrait; the rest stay in the text. */
export function about() {
  const entry = readEntry("", "about.md");
  const photo = /!\[([^\]]*)\]\(([^)\s]+)\) */.exec(entry.body);
  return {
    ...entry,
    body: photo ? entry.body.replace(photo[0], "") : entry.body,
    portrait: photo && { alt: photo[1], src: photo[2], ...mediaSize(photo[2]) },
  };
}
