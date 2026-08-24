/* empty css                                       */
import { c as createComponent, r as renderTemplate, d as renderComponent, e as createAstro, m as maybeRenderHead, a as addAttribute } from '../../../chunks/astro/server_Cvp5x7ZJ.mjs';
import { r as renderEntry, f as formatMachineDate, a as formatShortDate } from '../../../chunks/dates_Fqn6GpK_.mjs';
import { $ as $$ArticleNavbar, a as $$Layout } from '../../../chunks/Layout_KGvmuqUh.mjs';
import { $ as $$Prose } from '../../../chunks/Prose_sDVOaqQd.mjs';
import { g as getCourses, a as getCourseName } from '../../../chunks/courses_DlxtFJov.mjs';
/* empty css                                      */
export { renderers } from '../../../renderers.mjs';

const $$Astro = createAstro();
async function getStaticPaths() {
  const courses = await getCourses();
  return courses.map((course) => ({
    params: { course: course.hub.id },
    props: { course }
  }));
}
const $$Book = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Book;
  const { course } = Astro2.props;
  const { hub, lessons } = course;
  function supplementsFor(lessonId) {
    return course.supplements.filter((entry) => {
      const stem = lessonId.split("/").pop();
      return entry.id.split("/").pop() === stem;
    });
  }
  async function chapterFor(entry, sub) {
    const { Content, headings } = await renderEntry(entry);
    return {
      entry,
      Content,
      sub,
      // The contents lists sections, not every subsection: the top heading of the
      // lesson and the sections under it, and no deeper.
      // The slugs already carry the chapter prefix: the rehype plugin sets the
      // heading ids and Astro collects those, so nothing needs adjusting here.
      headings: headings.filter((heading) => heading.depth <= 2)
    };
  }
  const chapters = [];
  for (const lesson of lessons) {
    chapters.push(await chapterFor(lesson, false));
    for (const supplement of supplementsFor(lesson.id)) {
      chapters.push(await chapterFor(supplement, true));
    }
  }
  function anchor(id) {
    return `ch-${id.split("/").pop()}`;
  }
  function locator(entry, sub) {
    if (sub) return "Supplement";
    return entry.data.lesson === undefined ? "Lecture" : `Lesson ${entry.data.lesson}`;
  }
  const title = `${hub.data.title} \u2014 the whole course`;
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": title, "data-astro-cid-vlvjbc3p": true }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "ArticleNavbar", $$ArticleNavbar, { "type": "courses", "data-astro-cid-vlvjbc3p": true })} ${renderComponent($$result2, "Prose", $$Prose, { "type": "courses", "data-astro-cid-vlvjbc3p": true }, { "default": ($$result3) => renderTemplate` ${maybeRenderHead()}<header class="not-prose mb-14 border-b border-white/12 pb-10 text-center" data-astro-cid-vlvjbc3p> ${hub.data.courseCode && renderTemplate`<p class="m-0 text-xs uppercase tracking-[0.4em] text-white/40" data-astro-cid-vlvjbc3p>${hub.data.courseCode}</p>`} <h1 class="m-0 mt-5 text-3xl font-bold leading-tight tracking-tight text-white md:text-4xl" data-astro-cid-vlvjbc3p> ${getCourseName(hub.data.title)} </h1> <p class="m-0 mt-5 text-sm text-white/45" data-astro-cid-vlvjbc3p> ${`Every lesson so far, in one document \xB7 ${chapters.length} ${chapters.length === 1 ? "chapter" : "chapters"}`} </p> <p class="m-0 mt-2 text-xs text-white/30" data-astro-cid-vlvjbc3p> <a class="underline decoration-white/20 underline-offset-4 hover:text-accent"${addAttribute(`/courses/${hub.id}`, "href")} data-astro-cid-vlvjbc3p>
back to the contents
</a> </p> </header> ${chapters.length > 0 && renderTemplate`<nav class="not-prose mb-16" data-astro-cid-vlvjbc3p> <h2 class="m-0 border-b border-white/12 pb-2 text-xs uppercase tracking-[0.3em] text-white/50" data-astro-cid-vlvjbc3p>
Contents
</h2> <ol class="m-0 mt-4 list-none p-0" data-astro-cid-vlvjbc3p> ${chapters.map(({ entry, sub, headings }) => renderTemplate`<li class="toc-chapter" data-astro-cid-vlvjbc3p> <a${addAttribute(`#${anchor(entry.id)}`, "href")} class="group flex items-baseline gap-3 py-1 no-underline" data-astro-cid-vlvjbc3p> <span${addAttribute([
    "w-20 shrink-0 text-[0.72rem] uppercase tracking-[0.14em]",
    sub ? "text-white/25" : "text-white/45"
  ], "class:list")} data-astro-cid-vlvjbc3p> ${locator(entry, sub)} </span> <span${addAttribute([
    "min-w-0 leading-snug transition group-hover:text-accent",
    sub ? "text-[0.9rem] text-white/60" : "text-[1rem] font-bold text-white/90"
  ], "class:list")} data-astro-cid-vlvjbc3p> ${entry.data.title} </span> <span class="contents-leader hidden flex-1 md:block" data-astro-cid-vlvjbc3p></span> <time class="shrink-0 text-[0.72rem] tabular-nums text-white/30"${addAttribute(formatMachineDate(entry.data.date), "datetime")} data-astro-cid-vlvjbc3p> ${formatShortDate(entry.data.date)} </time> </a> ${headings.length > 0 && renderTemplate`<ol class="m-0 mb-2 list-none p-0" data-astro-cid-vlvjbc3p> ${headings.map((heading) => renderTemplate`<li data-astro-cid-vlvjbc3p> <a${addAttribute(`#${heading.slug}`, "href")}${addAttribute([
    "block py-[0.1rem] leading-snug no-underline transition hover:text-accent",
    heading.depth === 1 ? "pl-[5.75rem] text-[0.9rem] text-white/65" : "pl-[7.25rem] text-[0.85rem] text-white/45"
  ], "class:list")} data-astro-cid-vlvjbc3p> ${heading.text} </a> </li>`)} </ol>`} </li>`)} </ol> </nav>`}${chapters.length > 0 ? chapters.map(({ entry, Content, sub }) => renderTemplate`<section class="book-chapter"${addAttribute(anchor(entry.id), "id")} data-astro-cid-vlvjbc3p> <header class="not-prose mb-8" data-astro-cid-vlvjbc3p> <p class="m-0 text-xs uppercase tracking-[0.3em] text-white/40" data-astro-cid-vlvjbc3p> ${locator(entry, sub)} </p> <h1 class="m-0 mt-2 text-2xl font-bold leading-tight tracking-tight text-white" data-astro-cid-vlvjbc3p> ${entry.data.title} </h1> <p class="m-0 mt-3 text-xs text-white/30" data-astro-cid-vlvjbc3p> <span data-astro-cid-vlvjbc3p>Taught </span> <time${addAttribute(formatMachineDate(entry.data.date), "datetime")} data-astro-cid-vlvjbc3p> ${formatShortDate(entry.data.date)} </time> </p> </header> ${renderComponent($$result3, "Content", Content, { "data-astro-cid-vlvjbc3p": true })} </section>`) : renderTemplate`<p class="italic text-white/45" data-astro-cid-vlvjbc3p>
Nothing has been taught yet. The book fills up as the lectures go online.
</p>`}` })} ` })} `;
}, "/home/crow/Documents/gudfitgt/src/pages/courses/[course]/book.astro", undefined);

const $$file = "/home/crow/Documents/gudfitgt/src/pages/courses/[course]/book.astro";
const $$url = "/courses/[course]/book";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Book,
  file: $$file,
  getStaticPaths,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
