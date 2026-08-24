/* empty css                                 */
import { c as createComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute, d as renderComponent } from '../chunks/astro/server_Cvp5x7ZJ.mjs';
import { $ as $$Tags, a as $$SectionLayout } from '../chunks/Tags_Bep7Awqf.mjs';
import { $ as $$Image } from '../chunks/_astro_assets_b9eA8Ukc.mjs';
import { b as blogsImage } from '../chunks/blogs_D0Df3HlW.mjs';
import { $ as $$SectionList } from '../chunks/SectionList_Bx3DSedJ.mjs';
export { renderers } from '../renderers.mjs';

const $$BlogsAbout = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<div class="flex flex-row"> <a${addAttribute(`/`, "href")} class="rotate-180 font-bold text-2xl">→ </a> <a${addAttribute(`/`, "href")} class="font-bold text-2xl">BACK</a> </div> <div class="flex space-x-2 w-auto h-32 md:h-72 items-end"> ${renderComponent($$result, "Image", $$Image, { "src": blogsImage, "alt": "Blog logo.", "class": "sigil w-32 h-32 border-2 border-white/20 bg-white/[0.04] md:w-72 md:h-72" })} <div class="flex flex-col h-full justify-start"> <h1 class="font-bold text-4xl leading-[0.85em] md:text-9xl md:leading-[0.76em]">
BLOGS
</h1> <div class="overflow-hidden md:m-2 md:mt-auto"> <p class="font-extralight tracking-tighter text-[0.50rem] md:text-lg">
The writing behind the courses: why I'm studying what I'm studying, and
        the route I'm taking through it. Kept apart from the lecture pages, which
        follow the class and stay in the course they belong to.
</p> </div> </div> </div> <hr class="my-3 border-white/15">`;
}, "/home/crow/Documents/gudfitgt/src/components/BlogsAbout.astro", undefined);

const $$Index = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "SectionLayout", $$SectionLayout, { "title": "Blogs" }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "BlogsAbout", $$BlogsAbout, {})} ${renderComponent($$result2, "Tags", $$Tags, { "type": "blogs" })} ${renderComponent($$result2, "SectionList", $$SectionList, { "type": "blogs" })} ` })}`;
}, "/home/crow/Documents/gudfitgt/src/pages/blogs/index.astro", undefined);

const $$file = "/home/crow/Documents/gudfitgt/src/pages/blogs/index.astro";
const $$url = "/blogs";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
