import { c as createComponent, r as renderTemplate, e as createAstro, d as renderComponent, b as renderSlot, m as maybeRenderHead, a as addAttribute } from './astro/server_Cvp5x7ZJ.mjs';
import { s as setChapter, j as $$MathBlock } from './RemarkBlock_BB9O04rd.mjs';

const $$Astro$2 = createAstro();
const $$CounterInit = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$CounterInit;
  const { chapter = null } = Astro2.props;
  setChapter(Astro2.url.pathname, chapter === null ? null : String(chapter));
  return renderTemplate``;
}, "/home/crow/Documents/gudfitgt/src/components/mdx/CounterInit.astro", undefined);

const $$Astro$1 = createAstro();
const $$AxiomBlock = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$AxiomBlock;
  const { title, label, number } = Astro2.props;
  return renderTemplate`${renderComponent($$result, "MathBlock", $$MathBlock, { "kind": "Axiom", "title": title, "label": label, "number": number, "accent": "rgb(var(--accent))", "style": "plain" }, { "default": ($$result2) => renderTemplate` ${renderSlot($$result2, $$slots["default"])} ` })}`;
}, "/home/crow/Documents/gudfitgt/src/components/mdx/AxiomBlock.astro", undefined);

const $$Astro = createAstro();
const $$NoteBlock = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$NoteBlock;
  const { title, label } = Astro2.props;
  const id = label ? String(label) : undefined;
  const heading = `Note${title ? ` (${title})` : ""}.`;
  return renderTemplate`${maybeRenderHead()}<section${addAttribute(id, "id")} class="mdx-block thm-remark" data-block data-kind="Note" data-number=""${addAttribute(title, "data-title")}> <p class="mdx-block-heading" style="color: rgb(var(--accent))">${heading}</p> <div class="note-body mdx-block-body"> ${renderSlot($$result, $$slots["default"])} </div> </section>`;
}, "/home/crow/Documents/gudfitgt/src/components/mdx/NoteBlock.astro", undefined);

export { $$AxiomBlock as $ };
