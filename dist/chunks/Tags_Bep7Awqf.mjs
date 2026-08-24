import { c as createComponent, r as renderTemplate, a as addAttribute, g as renderHead, b as renderSlot, e as createAstro, m as maybeRenderHead, f as renderScript, d as renderComponent } from './astro/server_Cvp5x7ZJ.mjs';
/* empty css                         */
/* empty css                         */
/* empty css                         */
import { g as getCollection, i as isPublishedEntry, e as isPrimarySectionEntry } from './dates_Fqn6GpK_.mjs';

const $$Astro$2 = createAstro();
const $$SectionLayout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$SectionLayout;
  const { title } = Astro2.props;
  return renderTemplate`<html lang="en"> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width"><meta name="description" content="Gudfit's study blog: maths and physics lecture notes, written up class by class."><meta name="generator"${addAttribute(Astro2.generator, "content")}><link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png"><link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png"><link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png"><link rel="manifest" href="/site.webmanifest"><title>${title}</title>${renderHead()}</head> <body> <div class="h-full m-8 flex flex-col font-mono text-white"> ${renderSlot($$result, $$slots["default"])} </div> </body></html>`;
}, "/home/crow/Documents/gudfitgt/src/layouts/SectionLayout.astro", undefined);

const $$Astro$1 = createAstro();
const $$Filter = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Filter;
  const { tag, type } = Astro2.props;
  const isYearTag = /^Y\d[AB]$/i.test(tag);
  return renderTemplate`${maybeRenderHead()}<button${addAttribute(tag, "data-type")}${addAttribute(isYearTag ? "true" : "false", "data-is-year")} id="Filter"${addAttribute(type, "name")} class="text-white border-2 text-sm px-2 py-1 transition-all duration-200 hover:scale-105">#${tag}</button> ${renderScript($$result, "/home/crow/Documents/gudfitgt/src/components/Filter.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/crow/Documents/gudfitgt/src/components/Filter.astro", undefined);

const $$Astro = createAstro();
const $$Tags = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Tags;
  const { type } = Astro2.props;
  const entries = (await getCollection(type)).filter((entry) => {
    if (!isPublishedEntry(entry)) return false;
    return isPrimarySectionEntry(entry, type);
  });
  const rawTags = entries.map((entry) => entry.data.tags).flat();
  const uniqueTags = [...new Set(rawTags)];
  const tags = uniqueTags.sort((a, b) => {
    const yearPattern = /^Y(\d)([AB])$/i;
    const aMatch = a.match(yearPattern);
    const bMatch = b.match(yearPattern);
    if (aMatch && bMatch) {
      const yearDiff = parseInt(aMatch[1]) - parseInt(bMatch[1]);
      if (yearDiff !== 0) return yearDiff;
      return aMatch[2].toUpperCase().localeCompare(bMatch[2].toUpperCase());
    }
    if (aMatch) return -1;
    if (bMatch) return 1;
    return a.localeCompare(b);
  });
  const yearTags = tags.filter((t) => /^Y\d[AB]$/i.test(t));
  const topicTags = tags.filter((t) => !/^Y\d[AB]$/i.test(t));
  const worthFiltering = entries.length >= 4 && tags.length >= 2;
  return renderTemplate`${maybeRenderHead()}<div${addAttribute(["my-4", !worthFiltering && "hidden"], "class:list")}> ${(type === "notes" || type === "courses") && yearTags.length > 0 && renderTemplate`<div class="mb-3 flex items-center"> <span class="text-xs text-white/50 uppercase tracking-wider w-12">Year</span> <div class="flex flex-wrap gap-2"> ${yearTags.map((tag) => renderTemplate`${renderComponent($$result, "Filter", $$Filter, { "tag": tag, "type": type })}`)} </div> </div>`} ${topicTags.length > 0 && renderTemplate`<div class="flex items-center"> <span class="text-xs text-white/50 uppercase tracking-wider w-12">Topic</span> <div class="flex flex-wrap gap-2"> ${topicTags.map((tag) => renderTemplate`${renderComponent($$result, "Filter", $$Filter, { "tag": tag, "type": type })}`)} </div> </div>`} <div id="tags"${addAttribute(tags, "data-tags")} class="hidden"></div> </div>`;
}, "/home/crow/Documents/gudfitgt/src/components/Tags.astro", undefined);

export { $$Tags as $, $$SectionLayout as a };
