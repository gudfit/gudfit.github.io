/* empty css                                    */
import { c as createComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute, b as renderSlot, e as createAstro, d as renderComponent, F as Fragment } from '../../chunks/astro/server_Cvp5x7ZJ.mjs';
import { a as formatShortDate, f as formatMachineDate, w as wasRevised, b as getLastTouched, c as getRevisions, r as renderEntry, g as getCollection, i as isPublishedEntry } from '../../chunks/dates_Fqn6GpK_.mjs';
import { $ as $$ArticleNavbar, a as $$Layout } from '../../chunks/Layout_KGvmuqUh.mjs';
import { $ as $$Prose } from '../../chunks/Prose_sDVOaqQd.mjs';
import { b as buildContents, g as getCourses } from '../../chunks/courses_DlxtFJov.mjs';
/* empty css                                   */
export { renderers } from '../../renderers.mjs';

const $$Astro$4 = createAstro();
const $$CourseBook = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$4, $$props, $$slots);
  Astro2.self = $$CourseBook;
  const { course } = Astro2.props;
  const { hub, lessons, latestLesson } = course;
  const contents = buildContents(course);
  const preface = hub.data.overview?.text || hub.data.description;
  const prerequisites = hub.data.prerequisites?.items ?? [];
  const resources = hub.data.resources ?? [];
  return renderTemplate`${maybeRenderHead()}<div class="not-prose mx-auto w-full max-w-[46rem]" data-astro-cid-uincjaqt> <header class="border-y border-white/12 py-12 text-center" data-astro-cid-uincjaqt> ${hub.data.courseCode && renderTemplate`<p class="m-0 text-xs uppercase tracking-[0.4em] text-white/40" data-astro-cid-uincjaqt>${hub.data.courseCode}</p>`} <h1 class="m-0 mt-5 text-3xl font-bold leading-tight tracking-tight text-white md:text-4xl" data-astro-cid-uincjaqt> ${hub.data.title} </h1> <p class="m-0 mt-5 text-sm text-white/45" data-astro-cid-uincjaqt> ${[hub.data.term, hub.data.meetingPattern].filter(Boolean).join(" \xB7 ")} </p> </header> <section class="mt-10" data-astro-cid-uincjaqt> <p class="m-0 text-[0.98rem] leading-[1.7] text-white/75" data-astro-cid-uincjaqt>${preface}</p> ${prerequisites.length > 0 && renderTemplate`<p class="m-0 mt-4 text-sm italic leading-[1.6] text-white/45" data-astro-cid-uincjaqt> ${prerequisites.join(" ")} </p>`} </section> <section class="mt-12" data-astro-cid-uincjaqt> <div class="flex items-baseline gap-4 border-b border-white/12 pb-2" data-astro-cid-uincjaqt> <h2 class="m-0 text-xs uppercase tracking-[0.3em] text-white/50" data-astro-cid-uincjaqt>Contents</h2> ${latestLesson && renderTemplate`<p class="m-0 ml-auto text-xs text-white/35" data-astro-cid-uincjaqt> ${`taught through ${formatShortDate(latestLesson.data.date)}`} </p>`} </div> ${contents.length > 0 ? renderTemplate`<ol class="m-0 mt-4 list-none space-y-0 p-0" data-astro-cid-uincjaqt> ${contents.map((row, index) => renderTemplate`<li${addAttribute([
    "contents-row",
    row.sub && "pl-6 md:pl-10",
    index > 0 && contents[index - 1].chapter !== row.chapter && "contents-group"
  ], "class:list")} data-astro-cid-uincjaqt> <a${addAttribute(`/courses/${row.entry.id}`, "href")} class="group flex flex-col gap-0 py-1 no-underline md:flex-row md:items-baseline md:gap-3" data-astro-cid-uincjaqt> <span class="flex min-w-0 items-baseline gap-3" data-astro-cid-uincjaqt> <span${addAttribute([
    "w-6 shrink-0 text-left text-[0.78rem] tabular-nums",
    row.sub ? "text-white/25" : "text-white/45"
  ], "class:list")} data-astro-cid-uincjaqt> ${row.label} </span> <span${addAttribute([
    "min-w-0 leading-snug transition group-hover:text-projects",
    row.sub ? "text-[0.85rem] text-white/50" : "text-[0.94rem] text-white/90"
  ], "class:list")} data-astro-cid-uincjaqt> ${row.entry.data.title} </span> </span> <span class="contents-leader hidden flex-1 md:block" data-astro-cid-uincjaqt></span> <span class="flex shrink-0 items-baseline gap-2 pl-10 text-[0.72rem] text-white/30 md:pl-0" data-astro-cid-uincjaqt> ${row.revised && renderTemplate`<span class="italic text-white/40" data-astro-cid-uincjaqt>revised</span>`} <time${addAttribute(formatMachineDate(row.entry.data.date), "datetime")} data-astro-cid-uincjaqt> ${formatShortDate(row.entry.data.date)} </time> </span> </a> </li>`)} </ol>` : renderTemplate`<p class="m-0 mt-4 text-sm italic text-white/45" data-astro-cid-uincjaqt>
Nothing has been taught yet. The first lecture goes up after the first class.
</p>`} <p class="m-0 mt-5 text-xs text-white/30" data-astro-cid-uincjaqt> ${`${lessons.length} ${lessons.length === 1 ? "lecture" : "lectures"} so far. Pages are added after the class they cover, and earlier ones keep growing.`} </p> ${lessons.length > 0 && renderTemplate`<p class="m-0 mt-5" data-astro-cid-uincjaqt> <a${addAttribute(`/courses/${hub.id}/book`, "href")} class="read-as-book" data-astro-cid-uincjaqt>
Read as one book →
</a> </p>`} </section> ${resources.length > 0 && renderTemplate`<section class="mt-12" data-astro-cid-uincjaqt> <h2 class="m-0 border-b border-white/12 pb-2 text-xs uppercase tracking-[0.3em] text-white/50" data-astro-cid-uincjaqt>
Further reading
</h2> <ul class="m-0 mt-4 list-none space-y-3 p-0" data-astro-cid-uincjaqt> ${resources.map((resource) => renderTemplate`<li class="flex flex-col gap-0.5" data-astro-cid-uincjaqt> <a${addAttribute(resource.url, "href")} class="text-[0.95rem] leading-snug text-white/80 underline decoration-white/20 underline-offset-4 transition hover:text-projects hover:decoration-projects" data-astro-cid-uincjaqt> ${resource.label} </a> <span class="text-xs text-white/35" data-astro-cid-uincjaqt> ${resource.kind?.trim() || "reference"} ${resource.description ? ` \xB7 ${resource.description}` : ""} </span> </li>`)} </ul> </section>`} <div class="course-book-body mt-12" data-astro-cid-uincjaqt> ${renderSlot($$result, $$slots["default"])} </div> </div> `;
}, "/home/crow/Documents/gudfitgt/src/components/CourseBook.astro", undefined);

const $$Astro$3 = createAstro();
const $$ChapterHead = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$3, $$props, $$slots);
  Astro2.self = $$ChapterHead;
  const { lesson, overview } = Astro2.props;
  const SUPPLEMENT_NAMES = {
    recitations: "Recitation",
    exercises: "Exercises",
    homework: "Homework"
  };
  function locator() {
    if (lesson.data.kind === "supplement") {
      const segments = lesson.id.split("/");
      const folder = segments.length > 1 ? segments[segments.length - 2] : "";
      return SUPPLEMENT_NAMES[folder] ?? "Supplement";
    }
    return lesson.data.lesson === undefined ? "Lecture" : `Lesson ${lesson.data.lesson}`;
  }
  function runningHead() {
    if (!overview) return "";
    const code = overview.data.courseCode;
    const [, name] = overview.data.title.split(/:\s*/, 2);
    return [code, name || overview.data.title].filter(Boolean).join(" \xB7 ");
  }
  const revised = wasRevised(lesson);
  const video = lesson.data.video;
  const resources = lesson.data.resources ?? [];
  const videoEmbed = video?.embed || null;
  const materials = [
    ...video?.url && !videoEmbed ? [{ label: video.title || "Lecture video", url: video.url, kind: "video" }] : [],
    ...video?.alternateUrl ? [{ label: video.alternateTitle || "Alternate video", url: video.alternateUrl, kind: "video" }] : [],
    ...resources.map((resource) => ({
      label: resource.label,
      url: resource.url,
      kind: resource.kind?.trim() || "link"
    }))
  ];
  return renderTemplate`${maybeRenderHead()}<header class="not-prose mb-10"> ${overview && renderTemplate`<a${addAttribute(`/courses/${overview.id}`, "href")} class="block text-[0.7rem] uppercase tracking-[0.3em] text-white/35 no-underline transition hover:text-projects"> ${`\u2190 ${runningHead()}`} </a>`} <div class="mt-5 border-t border-white/12 pt-5"> <p class="m-0 text-xs uppercase tracking-[0.3em] text-white/40">${locator()}</p> <h1 class="m-0 mt-3 text-3xl font-bold leading-tight tracking-tight text-white"> ${lesson.data.title} </h1> ${lesson.data.description && renderTemplate`<p class="m-0 mt-3 text-[0.95rem] italic leading-[1.6] text-white/50"> ${lesson.data.description} </p>`} <p class="m-0 mt-4 text-xs text-white/30"> <span>Taught </span> <time${addAttribute(formatMachineDate(lesson.data.date), "datetime")}> ${formatShortDate(lesson.data.date)} </time> ${revised && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result2) => renderTemplate` <span> · revised </span> <time${addAttribute(formatMachineDate(getLastTouched(lesson)), "datetime")}> ${formatShortDate(getLastTouched(lesson))} </time> ` })}`} </p> </div> ${materials.length > 0 && renderTemplate`<p class="m-0 mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-xs text-white/40"> ${materials.map((item) => renderTemplate`<a${addAttribute(item.url, "href")} class="text-white/60 underline decoration-white/20 underline-offset-4 transition hover:text-projects hover:decoration-projects"> ${`${item.label} (${item.kind})`} </a>`)} </p>`} ${videoEmbed && renderTemplate`<figure class="m-0 mt-5"> <div class="aspect-video w-full border border-white/12"> <iframe class="h-full w-full"${addAttribute(videoEmbed, "src")}${addAttribute(video?.title || lesson.data.title, "title")} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe> </div> <figcaption class="mt-2 text-xs text-white/35"> ${video?.title ? `Lecture video \xB7 ${video.title}` : "Lecture video"} </figcaption> </figure>`} </header>`;
}, "/home/crow/Documents/gudfitgt/src/components/ChapterHead.astro", undefined);

const $$Astro$2 = createAstro();
const $$ChapterRevisions = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$ChapterRevisions;
  const { lesson } = Astro2.props;
  const revisions = getRevisions(lesson);
  return renderTemplate`${revisions.length > 0 && renderTemplate`${maybeRenderHead()}<section class="not-prose mt-12 border-t border-white/12 pt-6"><h2 class="m-0 text-xs uppercase tracking-[0.3em] text-white/50">Added since the lecture</h2><ol class="m-0 mt-4 list-none space-y-2 p-0">${revisions.map((revision) => renderTemplate`<li class="flex flex-col gap-0.5 md:flex-row md:items-baseline md:gap-4"><time class="shrink-0 text-xs tabular-nums text-white/30"${addAttribute(formatMachineDate(revision.date), "datetime")}>${formatShortDate(revision.date)}</time><p class="m-0 text-sm leading-snug text-white/65">${revision.note}</p></li>`)}</ol></section>`}`;
}, "/home/crow/Documents/gudfitgt/src/components/ChapterRevisions.astro", undefined);

const $$Astro$1 = createAstro();
const $$TutorialPager = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$TutorialPager;
  const { previousLesson, nextLesson } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<nav class="not-prose mt-12 grid gap-4 border-t border-white/12 pt-6 md:grid-cols-2"> ${previousLesson ? renderTemplate`<a${addAttribute(`/courses/${previousLesson.id}`, "href")} class="group no-underline" aria-label="Previous lesson"> <span class="block text-[0.7rem] uppercase tracking-[0.3em] text-white/30">← Previous</span> <span class="mt-1 block text-sm leading-snug text-white/70 transition group-hover:text-projects"> ${previousLesson.data.title} </span> </a>` : renderTemplate`<div></div>`} ${nextLesson ? renderTemplate`<a${addAttribute(`/courses/${nextLesson.id}`, "href")} class="group no-underline md:text-right" aria-label="Next lesson"> <span class="block text-[0.7rem] uppercase tracking-[0.3em] text-white/30">Next →</span> <span class="mt-1 block text-sm leading-snug text-white/70 transition group-hover:text-projects"> ${nextLesson.data.title} </span> </a>` : renderTemplate`<div></div>`} </nav>`;
}, "/home/crow/Documents/gudfitgt/src/components/TutorialPager.astro", undefined);

const $$Astro = createAstro();
async function getStaticPaths() {
  const projects = (await getCollection("courses")).filter((p) => isPublishedEntry(p));
  return projects.map((project) => {
    return {
      params: { id: project.id },
      props: { project }
    };
  });
}
const $$ = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$;
  const { project } = Astro2.props;
  const courses = await getCourses();
  const course = courses.find(
    (candidate) => candidate.hub.id === project.id || candidate.lessons.some((lesson) => lesson.id === project.id) || candidate.supplements.some((supplement) => supplement.id === project.id)
  ) ?? null;
  const overview = course?.hub ?? null;
  const lessons = course?.lessons ?? [];
  const currentLessonIndex = project.data.kind === "lesson" ? lessons.findIndex((entry) => entry.id === project.id) : -1;
  const previousLesson = currentLessonIndex > 0 ? lessons[currentLessonIndex - 1] : null;
  const nextLesson = currentLessonIndex >= 0 && currentLessonIndex < lessons.length - 1 ? lessons[currentLessonIndex + 1] : null;
  const { Content } = await renderEntry(project);
  const isChapter = project.data.kind === "lesson" || project.data.kind === "supplement";
  const pageTitle = isChapter && overview ? `${project.data.title} | ${overview.data.title}` : project.data.title;
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": pageTitle }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "ArticleNavbar", $$ArticleNavbar, { "type": "courses" })} ${renderComponent($$result2, "Prose", $$Prose, { "type": "courses" }, { "default": ($$result3) => renderTemplate`${isChapter ? renderTemplate`${renderComponent($$result3, "Fragment", Fragment, {}, { "default": ($$result4) => renderTemplate` ${renderComponent($$result4, "ChapterHead", $$ChapterHead, { "lesson": project, "overview": overview })} ${renderComponent($$result4, "Content", Content, {})} ${renderComponent($$result4, "ChapterRevisions", $$ChapterRevisions, { "lesson": project })} ${project.data.kind === "lesson" && renderTemplate`${renderComponent($$result4, "TutorialPager", $$TutorialPager, { "previousLesson": previousLesson, "nextLesson": nextLesson })}`}` })}` : course ? renderTemplate`${renderComponent($$result3, "CourseBook", $$CourseBook, { "course": course }, { "default": ($$result4) => renderTemplate` ${renderComponent($$result4, "Content", Content, {})} ` })}` : renderTemplate`${renderComponent($$result3, "Content", Content, {})}`}` })} ` })}`;
}, "/home/crow/Documents/gudfitgt/src/pages/courses/[...id].astro", undefined);

const $$file = "/home/crow/Documents/gudfitgt/src/pages/courses/[...id].astro";
const $$url = "/courses/[...id]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$,
  file: $$file,
  getStaticPaths,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
