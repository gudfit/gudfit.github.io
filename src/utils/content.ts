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

  return (entry.data as { kind?: string }).kind !== "lesson";
}

export function getTutorialSlug(entry: ProjectEntry): string {
  const [root] = entry.id.split("/");
  return entry.data.kind === "lesson" ? entry.data.tutorial ?? root : root;
}

export function sortByNewest<T extends { data: { date: Date } }>(a: T, b: T): number {
  return b.data.date.getTime() - a.data.date.getTime();
}

export function sortTutorialLessons(a: ProjectEntry, b: ProjectEntry): number {
  const lessonDiff = (a.data.lesson ?? Number.MAX_SAFE_INTEGER) - (b.data.lesson ?? Number.MAX_SAFE_INTEGER);
  if (lessonDiff !== 0) return lessonDiff;
  return a.data.date.getTime() - b.data.date.getTime();
}
