/* empty css                                 */
import { c as createComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute, d as renderComponent } from '../chunks/astro/server_Cvp5x7ZJ.mjs';
import { a as $$SectionLayout, $ as $$Tags } from '../chunks/Tags_Bep7Awqf.mjs';
import { $ as $$Image } from '../chunks/_astro_assets_b9eA8Ukc.mjs';
import { p as projectsImage } from '../chunks/notes_BHr3RpGZ.mjs';
import { $ as $$SectionList } from '../chunks/SectionList_Bx3DSedJ.mjs';
import { g as getSectionTitle } from '../chunks/sections_CcC5TBOB.mjs';
export { renderers } from '../renderers.mjs';

const $$ProjectsAbout = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<div class="flex flex-row"> <a${addAttribute(`/`, "href")} class="rotate-180 font-bold text-2xl">→ </a> <a${addAttribute(`/`, "href")} class="font-bold text-2xl">BACK</a> </div> <div class="flex space-x-2 w-auto h-32 md:h-72 items-end"> ${renderComponent($$result, "Image", $$Image, { "src": projectsImage, "alt": "Project sigil.", "class": "sigil w-32 h-32 border-2 border-white/20 bg-white/[0.04] md:w-72 md:h-72" })} <div class="flex flex-col h-full justify-start"> <h1 class="font-bold text-4xl leading-[0.85em] md:text-9xl md:leading-[0.76em]">
PROJECTS
</h1> <div class="overflow-hidden md:m-2 md:mt-auto"> <p class="font-extralight tracking-tighter text-[0.50rem] md:text-lg">
Things I build rather than things I'm taught: finance work, code, and
        whatever the courses turn out to be good for.
</p> </div> </div> </div> <hr class="my-3 border-white/15">`;
}, "/home/crow/Documents/gudfitgt/src/components/ProjectsAbout.astro", undefined);

const $$Index = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "SectionLayout", $$SectionLayout, { "title": getSectionTitle("projects") }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "ProjectsAbout", $$ProjectsAbout, {})} ${renderComponent($$result2, "Tags", $$Tags, { "type": "projects" })} ${renderComponent($$result2, "SectionList", $$SectionList, { "type": "projects" })} ` })}`;
}, "/home/crow/Documents/gudfitgt/src/pages/projects/index.astro", undefined);

const $$file = "/home/crow/Documents/gudfitgt/src/pages/projects/index.astro";
const $$url = "/projects";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
