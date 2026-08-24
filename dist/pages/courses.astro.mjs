/* empty css                                 */
import { c as createComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute, d as renderComponent, F as Fragment } from '../chunks/astro/server_Cvp5x7ZJ.mjs';
import { a as $$SectionLayout, $ as $$Tags } from '../chunks/Tags_Bep7Awqf.mjs';
import { $ as $$Image } from '../chunks/_astro_assets_b9eA8Ukc.mjs';
import { c as coursesImage } from '../chunks/projects_C6oMSukc.mjs';
import { g as getSectionTitle } from '../chunks/sections_CcC5TBOB.mjs';
import { g as getCourses, a as getCourseName } from '../chunks/courses_DlxtFJov.mjs';
import { f as formatMachineDate, a as formatShortDate } from '../chunks/dates_Fqn6GpK_.mjs';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

const $$CoursesAbout = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<div class="flex flex-row"> <a${addAttribute(`/`, "href")} class="rotate-180 font-bold text-2xl">→ </a> <a${addAttribute(`/`, "href")} class="font-bold text-2xl">BACK</a> </div> <div class="flex space-x-2 w-auto h-32 md:h-72 items-end"> ${renderComponent($$result, "Image", $$Image, { "src": coursesImage, "alt": "Course sigil.", "class": "sigil w-32 h-32 border-2 border-white/20 bg-white/[0.04] md:w-72 md:h-72" })} <div class="flex flex-col h-full justify-start"> <h1 class="font-bold text-4xl leading-[0.85em] md:text-9xl md:leading-[0.76em]"> ${getSectionTitle("courses").toUpperCase()} </h1> <div class="overflow-hidden md:m-2 md:mt-auto"> <p class="font-extralight tracking-tighter text-[0.50rem] md:text-lg">
One page per lecture. Each course keeps its notes, recitations,
        exercises, and homework in one place.
</p> </div> </div> </div> <p class="mt-6 text-xs leading-relaxed text-white/40 md:text-sm">
A page goes up after the class it covers, never before it. Between classes it
  keeps growing: worked exercises, proof ideas, theorems, and small projects get
  added to the lecture they belong to rather than to a new post.
</p> <hr class="my-3 border-white/15">`;
}, "/home/crow/Documents/gudfitgt/src/components/CoursesAbout.astro", undefined);

const $$CourseIndex = createComponent(async ($$result, $$props, $$slots) => {
  const courses = await getCourses();
  const started = courses.filter((course) => course.latestLesson !== null).length;
  return renderTemplate`${maybeRenderHead()}<div class="course-list my-6" data-astro-cid-vaz76fzx> ${courses.length > 0 ? renderTemplate`<ol class="m-0 list-none p-0" data-astro-cid-vaz76fzx> ${courses.map((course) => {
    const { hub, lessons, latestLesson } = course;
    return renderTemplate`<li${addAttribute(`${hub.data.tags.join(" ")} entry course-row`, "class")} data-astro-cid-vaz76fzx> <a${addAttribute(`/courses/${hub.id}`, "href")} class="group flex flex-col gap-0.5 py-2.5 no-underline md:flex-row md:items-baseline md:gap-3" data-astro-cid-vaz76fzx> <span class="flex min-w-0 items-baseline gap-4" data-astro-cid-vaz76fzx> <span class="w-16 shrink-0 text-[0.78rem] tracking-[0.12em] text-white/40" data-astro-cid-vaz76fzx> ${hub.data.courseCode ?? "--"} </span> <span class="min-w-0 text-[1.02rem] leading-snug text-white/90 transition group-hover:text-projects" data-astro-cid-vaz76fzx> ${getCourseName(hub.data.title)} </span> </span> <span class="course-leader hidden flex-1 md:block" data-astro-cid-vaz76fzx></span> <span class="flex shrink-0 items-baseline gap-3 pl-20 text-[0.76rem] text-white/35 md:pl-0" data-astro-cid-vaz76fzx> ${latestLesson ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "data-astro-cid-vaz76fzx": true }, { "default": ($$result2) => renderTemplate` <span data-astro-cid-vaz76fzx>${`${lessons.length} ${lessons.length === 1 ? "lecture" : "lectures"}`}</span> <time${addAttribute(formatMachineDate(latestLesson.data.date), "datetime")} data-astro-cid-vaz76fzx> ${formatShortDate(latestLesson.data.date)} </time> ` })}` : renderTemplate`<span class="italic" data-astro-cid-vaz76fzx>not started</span>`} </span> </a> </li>`;
  })} </ol>` : renderTemplate`<p class="text-sm italic text-white/50" data-astro-cid-vaz76fzx>No courses published yet.</p>`} ${courses.length > 0 && renderTemplate`<p class="mt-5 text-[0.72rem] text-white/25" data-astro-cid-vaz76fzx> ${`${courses.length} ${courses.length === 1 ? "course" : "courses"} \xB7 ${started} under way`} </p>`} </div> `;
}, "/home/crow/Documents/gudfitgt/src/components/CourseIndex.astro", undefined);

const $$Index = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "SectionLayout", $$SectionLayout, { "title": getSectionTitle("courses") }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "CoursesAbout", $$CoursesAbout, {})} ${renderComponent($$result2, "Tags", $$Tags, { "type": "courses" })} ${renderComponent($$result2, "CourseIndex", $$CourseIndex, {})} ` })}`;
}, "/home/crow/Documents/gudfitgt/src/pages/courses/index.astro", undefined);

const $$file = "/home/crow/Documents/gudfitgt/src/pages/courses/index.astro";
const $$url = "/courses";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
