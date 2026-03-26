import type { CollectionEntry } from "astro:content";
import type { Section } from "./sections";

type SiteEntry = CollectionEntry<Section>;
type ProjectEntry = CollectionEntry<"projects">;

export function isPublishedEntry(entry: SiteEntry, now: Date = new Date()): boolean {
  if (entry.data.draft) return false;

  const released = (entry.data as { released?: string[] }).released;
  if (released?.includes("Y") && entry.data.date > now) return false;

  return true;
}

export function isPrimarySectionEntry(entry: SiteEntry, type: Section): boolean {
  if (type !== "projects") return true;

  // Tutorial hubs live at the top level. Nested entries are lesson pages.
  if (entry.id.includes("/")) return false;

  const kind = (entry.data as { kind?: string }).kind;
  return kind !== "lesson" && kind !== "supplement";
}

export function getTutorialSlug(entry: ProjectEntry): string {
  const [root] = entry.id.split("/");
  return entry.data.kind === "lesson" || entry.data.kind === "supplement"
    ? entry.data.tutorial ?? root
    : root;
}

export function sortByNewest<T extends { data: { date: Date } }>(a: T, b: T): number {
  return b.data.date.getTime() - a.data.date.getTime();
}

function parseLessonKey(v: number | string | undefined): [number, string] {
  if (v == null) return [Number.MAX_SAFE_INTEGER, ""];
  const s = String(v);
  const m = s.match(/^(\d+)(.*)$/);
  if (!m) return [Number.MAX_SAFE_INTEGER, s];
  return [parseInt(m[1], 10), m[2]];
}

export function sortTutorialLessons(a: ProjectEntry, b: ProjectEntry): number {
  const [aNum, aSuf] = parseLessonKey(a.data.lesson);
  const [bNum, bSuf] = parseLessonKey(b.data.lesson);
  if (aNum !== bNum) return aNum - bNum;
  if (aSuf !== bSuf) return aSuf.localeCompare(bSuf);
  return a.data.date.getTime() - b.data.date.getTime();
}
