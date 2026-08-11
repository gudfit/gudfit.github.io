import { getCollection, type CollectionEntry } from "astro:content";
import {
  getLastTouched,
  getTutorialSlug,
  isPublishedEntry,
  parseLessonKey,
  sortTutorialLessons,
} from "./content";

type ProjectEntry = CollectionEntry<"courses">;

/**
 * A course hub carries its code in the title ("MA0A: Differentiation"). Listings
 * show the code in its own column, so the title drops it rather than saying it
 * twice.
 */
export function getCourseName(title: string): string {
  const [, rest] = title.split(/:\s*/, 2);
  return rest || title;
}

export interface Course {
  hub: ProjectEntry;
  lessons: ProjectEntry[];
  supplements: ProjectEntry[];
  /** The furthest lecture posted, which is as far as the professor has taught. */
  latestLesson: ProjectEntry | null;
  /** Newest publication or revision anywhere in the course. */
  lastTouched: Date;
}

/**
 * Course hubs with their lecture pages attached, newest activity first.
 * Drafts, placeholders, and unreleased pages are left out.
 */
export async function getCourses(): Promise<Course[]> {
  const entries = (await getCollection("courses")).filter((entry) => isPublishedEntry(entry));
  const hubs = entries.filter((entry) => !entry.id.includes("/") && entry.data.kind === "overview");

  const courses = hubs.map((hub) => {
    const slug = getTutorialSlug(hub);
    const owned = entries.filter((entry) => entry.id !== hub.id && getTutorialSlug(entry) === slug);
    const lessons = owned.filter((entry) => entry.data.kind === "lesson").sort(sortTutorialLessons);
    const supplements = owned.filter((entry) => entry.data.kind === "supplement");
    const lastTouched = [hub, ...owned]
      .map(getLastTouched)
      .reduce((newest, date) => (date > newest ? date : newest), getLastTouched(hub));

    // How far the course has got is a question about dates, not about numbering:
    // an exam or a catch-up page can carry a lower lesson number than the lecture
    // before it.
    const latestLesson = lessons.reduce<ProjectEntry | null>(
      (latest, entry) => (latest === null || entry.data.date > latest.data.date ? entry : latest),
      null,
    );

    return { hub, lessons, supplements, latestLesson, lastTouched };
  });

  return courses.sort((a, b) => b.lastTouched.getTime() - a.lastTouched.getTime());
}

export interface Activity {
  entry: ProjectEntry;
  course: Course;
  touched: Date;
  revised: boolean;
}

/**
 * A flat feed of the lecture pages last worked on, across every course. A page
 * that gained new exercises or proofs re-enters the feed under its `updated` date.
 */
export async function getRecentActivity(limit: number, courses?: Course[]): Promise<Activity[]> {
  const list = courses ?? (await getCourses());

  return list
    .flatMap((course) =>
      [...course.lessons, ...course.supplements].map((entry) => ({
        entry,
        course,
        touched: getLastTouched(entry),
        revised: getLastTouched(entry) > entry.data.date,
      })),
    )
    .sort((a, b) => b.touched.getTime() - a.touched.getTime())
    .slice(0, limit);
}

/** Supplements are filed by folder rather than by a `lesson` number. */
const SUPPLEMENT_MARKS: Record<string, { mark: string; order: number }> = {
  recitations: { mark: "R", order: 0 },
  exercises: { mark: "E", order: 1 },
  homework: { mark: "H", order: 2 },
};

export interface ContentsRow {
  entry: ProjectEntry;
  /** Book-style locator: "1a", "1b", "1R". */
  label: string;
  /** The lecture group this belongs to, so the contents can rule between groups. */
  chapter: number;
  /** Recitations and problem sheets are indented under the lectures they follow. */
  sub: boolean;
  revised: boolean;
}

interface SortableRow extends ContentsRow {
  rank: number;
  order: number;
  suffix: string;
}

/**
 * The table of contents for a course: lectures as chapters, with each lecture's
 * later sittings and its recitation, exercises, and homework indented beneath it.
 */
export function buildContents(course: Course): ContentsRow[] {
  const rows: SortableRow[] = [];

  for (const entry of course.lessons) {
    const [chapter, suffix] = parseLessonKey(entry.data.lesson);
    rows.push({
      entry,
      label: entry.data.lesson === undefined ? "" : String(entry.data.lesson),
      chapter,
      sub: false,
      revised: getLastTouched(entry) > entry.data.date,
      rank: 0,
      order: 0,
      suffix,
    });
  }

  for (const entry of course.supplements) {
    const segments = entry.id.split("/");
    const folder = segments.length > 1 ? segments[segments.length - 2] : "";
    const { mark, order } = SUPPLEMENT_MARKS[folder] ?? { mark: "S", order: 3 };
    const chapter = Number(entry.id.match(/(\d+)[a-z]*$/i)?.[1] ?? Number.MAX_SAFE_INTEGER);

    rows.push({
      entry,
      label: chapter === Number.MAX_SAFE_INTEGER ? mark : `${chapter}${mark}`,
      chapter,
      sub: true,
      revised: getLastTouched(entry) > entry.data.date,
      rank: 1,
      order,
      suffix: "",
    });
  }

  rows.sort((a, b) => {
    if (a.chapter !== b.chapter) return a.chapter - b.chapter;
    if (a.rank !== b.rank) return a.rank - b.rank;
    if (a.suffix !== b.suffix) return a.suffix.localeCompare(b.suffix);
    if (a.order !== b.order) return a.order - b.order;
    return a.entry.data.date.getTime() - b.entry.data.date.getTime();
  });

  return rows.map(({ entry, label, chapter, sub, revised }) => ({
    entry,
    label,
    chapter,
    sub,
    revised,
  }));
}
