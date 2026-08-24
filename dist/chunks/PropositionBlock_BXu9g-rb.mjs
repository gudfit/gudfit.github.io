import { c as createComponent, r as renderTemplate, d as renderComponent, b as renderSlot, e as createAstro } from './astro/server_Cvp5x7ZJ.mjs';
import { j as $$MathBlock } from './RemarkBlock_BB9O04rd.mjs';

const $$Astro = createAstro();
const $$PropositionBlock = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$PropositionBlock;
  const { title, label, number } = Astro2.props;
  return renderTemplate`${renderComponent($$result, "MathBlock", $$MathBlock, { "kind": "Proposition", "title": title, "label": label, "number": number, "accent": "rgb(var(--accent))", "style": "plain" }, { "default": ($$result2) => renderTemplate` ${renderSlot($$result2, $$slots["default"])} ` })}`;
}, "/home/crow/Documents/gudfitgt/src/components/mdx/PropositionBlock.astro", undefined);

export { $$PropositionBlock as $ };
