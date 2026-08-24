/* empty css                                 */
import { c as createComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute, d as renderComponent } from '../chunks/astro/server_Cvp5x7ZJ.mjs';
import { $ as $$Tags, a as $$SectionLayout } from '../chunks/Tags_Bep7Awqf.mjs';
import { $ as $$Image } from '../chunks/_astro_assets_b9eA8Ukc.mjs';
import { g as getCollection, i as isPublishedEntry } from '../chunks/dates_Fqn6GpK_.mjs';
import { p as projectsImage } from '../chunks/notes_BHr3RpGZ.mjs';
import { $ as $$SectionList } from '../chunks/SectionList_Bx3DSedJ.mjs';
export { renderers } from '../renderers.mjs';

const $$NotesAbout = createComponent(async ($$result, $$props, $$slots) => {
  const hasNotes = (await getCollection("notes")).some((entry) => isPublishedEntry(entry));
  return renderTemplate`${maybeRenderHead()}<div class="flex flex-row"> <a${addAttribute(`/`, "href")} class="rotate-180 font-bold text-2xl">→ </a> <a${addAttribute(`/`, "href")} class="font-bold text-2xl">BACK</a> </div> <div class="flex space-x-2 w-auto h-32 md:h-72 items-end"> ${renderComponent($$result, "Image", $$Image, { "src": projectsImage, "alt": "Notes logo.", "class": "sigil w-32 h-32 border-2 border-white/20 bg-white/[0.04] md:w-72 md:h-72" })} <div class="flex flex-col h-full justify-start"> <h1 class="font-bold text-4xl leading-[0.85em] md:text-9xl md:leading-[0.76em]">
NOTES
</h1> <div class="overflow-hidden md:m-2 md:mt-auto"> <p class="font-extralight tracking-tighter text-[0.50rem] md:text-lg">
Standalone write-ups that outlive a single class: subject summaries,
        proofs worth keeping, and reference sheets. Anything tied to a specific
        lecture lives with its course instead.
</p> </div> </div> </div> <hr class="my-3 border-white/15"> <!-- Title Format Legend --> <div${addAttribute(["mt-4 p-3 border border-white/20 rounded-lg bg-white/5", !hasNotes && "hidden"], "class:list")}> <div class="flex flex-wrap items-center gap-2 text-xs md:text-sm"> <span class="text-white/50">Format:</span> <code class="px-2 py-0.5 bg-white/10 rounded font-mono text-notes">Y1AAN2</code> <span class="text-white/30">=</span> <span class="text-y1a">Year 1</span> <span class="text-white/30">·</span> <span class="text-white/70">Half A</span> <span class="text-white/30">·</span> <span class="text-white/70">Analysis</span> <span class="text-white/30">·</span> <span class="text-white/70">Note 2</span> </div> <div class="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-[0.65rem] md:text-xs text-white/40"> <span><span class="text-white/60">LG</span> Logic</span> <span><span class="text-white/60">PC</span> PreCalc</span> <span><span class="text-white/60">DS</span> Discrete</span> <span><span class="text-white/60">AN</span> Analysis</span> <span><span class="text-white/60">GT</span> Geometry</span> <span><span class="text-white/60">AL</span> Algebra</span> <span><span class="text-white/60">DY</span> Dynamics</span> </div> </div>`;
}, "/home/crow/Documents/gudfitgt/src/components/NotesAbout.astro", undefined);

const $$Index = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "SectionLayout", $$SectionLayout, { "title": "Notes" }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "NotesAbout", $$NotesAbout, {})} ${renderComponent($$result2, "Tags", $$Tags, { "type": "notes" })} ${renderComponent($$result2, "SectionList", $$SectionList, { "type": "notes" })} ` })}`;
}, "/home/crow/Documents/gudfitgt/src/pages/notes/index.astro", undefined);

const $$file = "/home/crow/Documents/gudfitgt/src/pages/notes/index.astro";
const $$url = "/notes";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
