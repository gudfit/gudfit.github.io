import { c as createComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute, b as renderSlot, e as createAstro } from './astro/server_Cvp5x7ZJ.mjs';
/* empty css                        */

const $$Astro = createAstro();
const $$Prose = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Prose;
  const { type } = Astro2.props;
  const color = type === "blogs" ? "prose-h1:text-blogs" : type == "notes" ? "prose-h1:text-notes" : "";
  const wrapper = type === "courses" ? "mx-auto w-full max-w-[54rem] px-4 md:px-8" : "mx-auto w-full max-w-[70ch] px-4 md:px-0";
  const typography = type === "courses" ? "prose-p:my-3 prose-pre:my-4 prose-h1:mb-4 prose-h1:leading-tight prose-h2:mt-10 prose-h2:mb-3 prose-h2:leading-tight prose-h3:mt-6 prose-h3:mb-2 prose-h3:leading-tight" : "prose-lg";
  return renderTemplate`${maybeRenderHead()}<div${addAttribute(["flex justify-center h-full mt-28 md:mt-0 w-full min-w-0 font-mono", wrapper], "class:list")} data-astro-cid-apjhz64k> <article${addAttribute([
    type === "courses" && "prose-book",
    "prose justify-center max-w-none prose-invert w-full min-w-0 prose-h1:break-words prose-h1:tracking-tight prose-strong:text-white",
    typography,
    color
  ], "class:list")} data-astro-cid-apjhz64k> ${renderSlot($$result, $$slots["default"])} </article> </div> `;
}, "/home/crow/Documents/gudfitgt/src/components/Prose.astro", undefined);

export { $$Prose as $ };
