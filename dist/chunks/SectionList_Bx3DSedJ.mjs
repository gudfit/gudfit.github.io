import { c as createComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute, e as createAstro, d as renderComponent } from './astro/server_Cvp5x7ZJ.mjs';
import { w as wasRevised, f as formatMachineDate, d as formatDate, a as formatShortDate, b as getLastTouched, g as getCollection, i as isPublishedEntry, e as isPrimarySectionEntry, s as sortByNewest } from './dates_Fqn6GpK_.mjs';
import { a as getSectionLabel } from './sections_CcC5TBOB.mjs';

const $$Astro$1 = createAstro();
const $$Entry = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Entry;
  const { post, type } = Astro2.props;
  const color = "hover:text-accent";
  const frontMatter = post.data;
  const tagsArr = frontMatter.tags.join(" ");
  const revised = wasRevised(post);
  return renderTemplate`${maybeRenderHead()}<div${addAttribute(`${tagsArr} entry text-sm md:text-base`, "class")}> <a${addAttribute(`/${type}/${post.id}`, "href")}${addAttribute(`${color} flex flex-wrap items-baseline gap-x-2`, "class")}> <time${addAttribute(formatMachineDate(frontMatter.date), "datetime")}> ${formatDate(frontMatter.date)} </time> <span>${frontMatter.title}</span> ${revised && renderTemplate`<span class="text-xs text-white/35"> ${`revised ${formatShortDate(getLastTouched(post))}`} </span>`} </a> </div>`;
}, "/home/crow/Documents/gudfitgt/src/components/Entry.astro", undefined);

const $$Astro = createAstro();
const $$SectionList = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$SectionList;
  const { type } = Astro2.props;
  const label = getSectionLabel(type);
  const now = /* @__PURE__ */ new Date();
  const entries = (await getCollection(type)).filter((e) => {
    if (!isPublishedEntry(e, now)) return false;
    return isPrimarySectionEntry(e, type);
  });
  const sortedEntries = [...entries].sort(sortByNewest);
  return renderTemplate`${maybeRenderHead()}<div class="flex-col text-white"> <nav> <ol class="max-w-full my-2 space-y-1"> ${sortedEntries.length > 0 ? sortedEntries.map((entry) => {
    return renderTemplate`<li> ${renderComponent($$result, "Entry", $$Entry, { "post": entry, "type": type })} </li>`;
  }) : renderTemplate`<li class="text-sm text-white/50"> ${type === "notes" ? renderTemplate`<span>
Nothing here yet. Lecture material lives under${" "} <a href="/courses" class="text-notes underline underline-offset-4">courses</a>.
</span>` : `No ${label} published yet.`} </li>`} </ol> </nav> </div>`;
}, "/home/crow/Documents/gudfitgt/src/components/SectionList.astro", undefined);

export { $$SectionList as $ };
