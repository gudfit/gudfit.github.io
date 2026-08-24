import { g as getCollection, i as isPublishedEntry, h as getTutorialSlug, j as sortTutorialLessons, b as getLastTouched, p as parseLessonKey } from './dates_Fqn6GpK_.mjs';

function getCourseName(title) {
  const [, rest] = title.split(/:\s*/, 2);
  return rest || title;
}
async function getCourses() {
  const entries = (await getCollection("courses")).filter((entry) => isPublishedEntry(entry));
  const hubs = entries.filter((entry) => !entry.id.includes("/") && entry.data.kind === "overview");
  const courses = hubs.map((hub) => {
    const slug = getTutorialSlug(hub);
    const owned = entries.filter((entry) => entry.id !== hub.id && getTutorialSlug(entry) === slug);
    const lessons = owned.filter((entry) => entry.data.kind === "lesson").sort(sortTutorialLessons);
    const supplements = owned.filter((entry) => entry.data.kind === "supplement");
    const lastTouched = [hub, ...owned].map(getLastTouched).reduce((newest, date) => date > newest ? date : newest, getLastTouched(hub));
    const latestLesson = lessons.reduce(
      (latest, entry) => latest === null || entry.data.date > latest.data.date ? entry : latest,
      null
    );
    return { hub, lessons, supplements, latestLesson, lastTouched };
  });
  return courses.sort((a, b) => b.lastTouched.getTime() - a.lastTouched.getTime());
}
async function getRecentActivity(limit, courses) {
  const list = await getCourses();
  return list.flatMap(
    (course) => [...course.lessons, ...course.supplements].map((entry) => ({
      entry,
      course,
      touched: getLastTouched(entry),
      revised: getLastTouched(entry) > entry.data.date
    }))
  ).sort((a, b) => b.touched.getTime() - a.touched.getTime()).slice(0, limit);
}
const SUPPLEMENT_MARKS = {
  recitations: { mark: "R", order: 0 },
  exercises: { mark: "E", order: 1 },
  homework: { mark: "H", order: 2 }
};
function buildContents(course) {
  const rows = [];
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
      suffix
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
      suffix: ""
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
    revised
  }));
}

export { getCourseName as a, buildContents as b, getRecentActivity as c, getCourses as g };
