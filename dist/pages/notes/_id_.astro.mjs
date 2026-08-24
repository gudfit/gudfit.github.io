/* empty css                                    */
import { c as createComponent, r as renderTemplate, d as renderComponent, e as createAstro } from '../../chunks/astro/server_Cvp5x7ZJ.mjs';
import { r as renderEntry, g as getCollection, i as isPublishedEntry } from '../../chunks/dates_Fqn6GpK_.mjs';
import { a as $$Layout, $ as $$ArticleNavbar } from '../../chunks/Layout_KGvmuqUh.mjs';
import { $ as $$Prose } from '../../chunks/Prose_sDVOaqQd.mjs';
import { $ as $$ArticleHeader } from '../../chunks/ArticleHeader_YSgCeZrx.mjs';
export { renderers } from '../../renderers.mjs';

const $$Astro = createAstro();
async function getStaticPaths() {
  const availableNotes = (await getCollection("notes")).filter(
    (note) => isPublishedEntry(note)
  );
  return availableNotes.map((note) => {
    return {
      params: { id: note.id },
      props: { note }
    };
  });
}
const $$id = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$id;
  const { note } = Astro2.props;
  const { Content } = await renderEntry(note);
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": note.data.title }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "ArticleNavbar", $$ArticleNavbar, { "type": "notes" })} ${renderComponent($$result2, "Prose", $$Prose, { "type": "notes" }, { "default": ($$result3) => renderTemplate` ${renderComponent($$result3, "ArticleHeader", $$ArticleHeader, { "post": note, "type": "notes" })} ${renderComponent($$result3, "Content", Content, {})} ` })} ` })}`;
}, "/home/crow/Documents/gudfitgt/src/pages/notes/[id].astro", undefined);

const $$file = "/home/crow/Documents/gudfitgt/src/pages/notes/[id].astro";
const $$url = "/notes/[id]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$id,
  file: $$file,
  getStaticPaths,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
