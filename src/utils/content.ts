import type { CollectionEntry } from "astro:content";
import type { Section } from "./sections";

type SiteEntry = CollectionEntry<Section>;
type ProjectEntry = CollectionEntry<"courses">;

export function isPublishedEntry(entry: SiteEntry, now: Date = new Date()): boolean {
  if (entry.data.draft) return false;

  const released = (entry.data as { released?: string[] }).released;
  if (released?.includes("Y") && entry.data.date > now) return false;

  return true;
}

export function isPrimarySectionEntry(entry: SiteEntry, type: Section): boolean {
  if (type !== "courses") return true;

  // Tutorial hubs live at the top level. Nested entries are lesson pages.
  if (entry.id.includes("/")) return false;

  const kind = (entry.data as { kind?: string }).kind;
  return kind !== "lesson" && kind !== "supplement";
}

/**
 * The course a page belongs to. A page filed under a course folder belongs to
 * that folder, so renaming a course cannot orphan its chapters or leave them
 * pointing at a slug that no longer exists. `tutorial` is the escape hatch for a
 * page that sits outside the folder it belongs to.
 */
export function getTutorialSlug(entry: ProjectEntry): string {
  const [root] = entry.id.split("/");
  if (entry.id.includes("/")) return root;
  return entry.data.tutorial ?? root;
}

export function sortByNewest<T extends { data: { date: Date } }>(a: T, b: T): number {
  return b.data.date.getTime() - a.data.date.getTime();
}

type TouchableEntry = { data: { date: Date; updated?: Date } };

/** Publication date, or the revision date once a post has been added to. */
export function getLastTouched(entry: TouchableEntry): Date {
  const { date, updated } = entry.data;
  return updated && updated > date ? updated : date;
}

export function wasRevised(entry: TouchableEntry): boolean {
  return getLastTouched(entry) > entry.data.date;
}

export function sortByLastTouched<T extends TouchableEntry>(a: T, b: T): number {
  return getLastTouched(b).getTime() - getLastTouched(a).getTime();
}

export function getRevisions(entry: ProjectEntry) {
  return [...(entry.data.revisions ?? [])].sort(
    (a, b) => b.date.getTime() - a.date.getTime(),
  );
}

export function parseLessonKey(v: number | string | undefined): [number, string] {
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
