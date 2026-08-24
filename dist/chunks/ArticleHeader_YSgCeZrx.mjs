import { c as createComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute, e as createAstro } from './astro/server_Cvp5x7ZJ.mjs';
import { w as wasRevised, f as formatMachineDate, d as formatDate, a as formatShortDate, b as getLastTouched } from './dates_Fqn6GpK_.mjs';

const $$Astro = createAstro();
const $$ArticleHeader = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$ArticleHeader;
  const { post, type } = Astro2.props;
  const color = type === "blogs" ? "text-blogs" : type === "notes" ? "text-notes" : "text-projects";
  const { date, tags } = post.data;
  const revised = wasRevised(post);
  return renderTemplate`${maybeRenderHead()}<div${addAttribute(["flex flex-wrap items-baseline justify-between gap-2", color], "class:list")}> <p class="m-0 space-x-2"> <time${addAttribute(formatMachineDate(date), "datetime")}>${formatDate(date)}</time> ${revised && renderTemplate`<span class="text-xs text-white/35"> ${`revised ${formatShortDate(getLastTouched(post))}`} </span>`} </p> <div class="space-x-2">${tags.map((tag) => renderTemplate`<span>#${tag}</span>`)}</div> </div>`;
}, "/home/crow/Documents/gudfitgt/src/components/ArticleHeader.astro", undefined);

export { $$ArticleHeader as $ };
