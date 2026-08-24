/* empty css                                    */
import { c as createComponent, r as renderTemplate, d as renderComponent, e as createAstro, m as maybeRenderHead, a as addAttribute } from '../../chunks/astro/server_Cvp5x7ZJ.mjs';
import { r as renderEntry, g as getCollection, i as isPublishedEntry } from '../../chunks/dates_Fqn6GpK_.mjs';
import { a as $$Layout, $ as $$ArticleNavbar } from '../../chunks/Layout_KGvmuqUh.mjs';
import { $ as $$Prose } from '../../chunks/Prose_sDVOaqQd.mjs';
import { $ as $$ArticleHeader } from '../../chunks/ArticleHeader_YSgCeZrx.mjs';
export { renderers } from '../../renderers.mjs';

const $$Astro = createAstro();
async function getStaticPaths() {
  const projects = (await getCollection("projects")).filter(
    (project) => isPublishedEntry(project)
  );
  return projects.map((project) => {
    return {
      params: { id: project.id },
      props: { project }
    };
  });
}
const $$id = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$id;
  const { project } = Astro2.props;
  const { Content } = await renderEntry(project);
  const { repo, url, status, stack } = project.data;
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": project.data.title }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "ArticleNavbar", $$ArticleNavbar, { "type": "projects" })} ${renderComponent($$result2, "Prose", $$Prose, { "type": "projects" }, { "default": ($$result3) => renderTemplate` ${renderComponent($$result3, "ArticleHeader", $$ArticleHeader, { "post": project, "type": "projects" })} ${(repo || url || status || stack.length > 0) && renderTemplate`${maybeRenderHead()}<p class="not-prose m-0 mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-xs text-white/40"> ${status && renderTemplate`<span class="italic">${status}</span>`} ${stack.length > 0 && renderTemplate`<span>${stack.join(" \xB7 ")}</span>`} ${repo && renderTemplate`<a${addAttribute(repo, "href")} class="text-white/60 underline decoration-white/20 underline-offset-4 transition hover:text-accent">
source
</a>`} ${url && renderTemplate`<a${addAttribute(url, "href")} class="text-white/60 underline decoration-white/20 underline-offset-4 transition hover:text-accent">
live
</a>`} </p>`}${renderComponent($$result3, "Content", Content, {})} ` })} ` })}`;
}, "/home/crow/Documents/gudfitgt/src/pages/projects/[id].astro", undefined);

const $$file = "/home/crow/Documents/gudfitgt/src/pages/projects/[id].astro";
const $$url = "/projects/[id]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$id,
  file: $$file,
  getStaticPaths,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
