import { c as createComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute, d as renderComponent, F as Fragment, b as renderSlot, u as unescapeHTML, f as renderScript, e as createAstro } from './astro/server_Cvp5x7ZJ.mjs';
import { i as increment, h as highlightLines, g as check, o as openingGoal, r as renderGoals, j as $$MathBlock } from './RemarkBlock_BB9O04rd.mjs';
/* empty css                        */
/* empty css                                                           */

const $$Astro$6 = createAstro();
const $$LeanExercise = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$6, $$props, $$slots);
  Astro2.self = $$LeanExercise;
  const {
    statement,
    template = "  sorry",
    label,
    number,
    kind = "proof",
    worked = false,
    lesson
  } = Astro2.props;
  const displayNumber = number ?? increment(Astro2.url.pathname);
  const id = worked ? undefined : label ? String(label) : undefined;
  const frozen = statement.replace(/\s+$/, "");
  const offset = frozen.length > 0 ? frozen.split("\n").length : 0;
  const frozenHtml = frozen.length > 0 ? highlightLines(frozen, 0) : "";
  const templateHtml = highlightLines(template, offset);
  const source = frozen.length > 0 ? `${frozen}
${template}` : template;
  if (worked) {
    const result = check(source, { lesson });
    if (!result.ok) {
      const why = result.diagnostics.map((d) => `line ${d.line}: ${d.message}`).join("\n");
      throw new Error(`this worked example does not check:
${source}

${why}`);
    }
  }
  const opening = openingGoal(source);
  const infoHtml = worked ? `<div class="lean-info-block"><span class="lean-info-label">goal</span><span class="lean-done">Goals accomplished.</span></div>` : opening ? `<div class="lean-info-block"><span class="lean-info-label">goal</span>${renderGoals([opening])}</div>` : "";
  const storageKey = `lean:${Astro2.url.pathname}:${worked ? `worked-${displayNumber}` : label ?? displayNumber}`;
  const kindLabel = worked ? "worked" : kind === "computation" ? "computation" : "proof";
  return renderTemplate`${maybeRenderHead()}<section${addAttribute(id, "id")} class="mdx-block thm-definition lean-exercise"${addAttribute(worked ? undefined : true, "data-block")}${addAttribute(worked ? undefined : "Exercise", "data-kind")}${addAttribute(kindLabel, "data-kind-label")}${addAttribute(worked ? undefined : String(displayNumber), "data-number")}${addAttribute(worked ? undefined : true, "data-solvable")}> <p class="mdx-block-heading lean-exercise-heading"> ${worked ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result2) => renderTemplate`Example.` })}` : id ? renderTemplate`<a${addAttribute(`#${id}`, "href")} class="mdx-block-anchor">Exercise ${displayNumber}.</a>` : renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result2) => renderTemplate`Exercise ${displayNumber}.` })}`} </p> <div class="mdx-block-body"> ${renderSlot($$result, $$slots["default"])} <div class="lean-widget not-prose" data-lean-widget${addAttribute(worked ? "ok" : "idle", "data-state")}${addAttribute(frozen, "data-statement")}${addAttribute(template, "data-template")}${addAttribute(String(offset), "data-offset")}${addAttribute(lesson === undefined ? undefined : String(lesson), "data-lesson")}${addAttribute(storageKey, "data-key")}> <div class="lean-caption"> <span class="lean-caption-name">lean</span> <span class="lean-caption-kind">${kindLabel}</span> </div> <div class="lean-code"> ${frozen.length > 0 && renderTemplate`<pre class="lean-frozen">${unescapeHTML(frozenHtml)}</pre>`} <div class="lean-edit"> <pre class="lean-render" data-render aria-hidden="true">${unescapeHTML(templateHtml)}</pre> <textarea class="lean-input" data-input spellcheck="false" autocapitalize="off" autocorrect="off"${addAttribute(`Lean proof for exercise ${displayNumber}`, "aria-label")}>${template}</textarea> </div> </div> <div class="lean-bar"> <button type="button" class="lean-button" data-check>
check <span class="lean-shortcut">⌃↵</span> </button> <button type="button" class="lean-button" data-reset>reset</button> <span class="lean-status" data-status>${worked ? "verified" : ""}</span> </div> <div class="lean-info" data-info>${unescapeHTML(infoHtml)}</div> </div> </div> </section> ${renderScript($$result, "/home/crow/Documents/gudfitgt/src/components/mdx/LeanExercise.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/crow/Documents/gudfitgt/src/components/mdx/LeanExercise.astro", undefined);

const $$Astro$5 = createAstro();
const $$LeanExample = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$5, $$props, $$slots);
  Astro2.self = $$LeanExample;
  const { statement, template, lesson } = Astro2.props;
  return renderTemplate`${renderComponent($$result, "LeanExercise", $$LeanExercise, { "worked": true, "statement": statement, "template": template, "lesson": lesson }, { "default": ($$result2) => renderTemplate` ${renderSlot($$result2, $$slots["default"])} ` })}`;
}, "/home/crow/Documents/gudfitgt/src/components/mdx/LeanExample.astro", undefined);

const $$Astro$4 = createAstro();
const $$CorollaryBlock = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$4, $$props, $$slots);
  Astro2.self = $$CorollaryBlock;
  const { title, label, number } = Astro2.props;
  return renderTemplate`${renderComponent($$result, "MathBlock", $$MathBlock, { "kind": "Corollary", "title": title, "label": label, "number": number, "accent": "rgb(var(--accent))", "style": "plain" }, { "default": ($$result2) => renderTemplate` ${renderSlot($$result2, $$slots["default"])} ` })}`;
}, "/home/crow/Documents/gudfitgt/src/components/mdx/CorollaryBlock.astro", undefined);

const $$Astro$3 = createAstro();
const $$ProofBlock = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$3, $$props, $$slots);
  Astro2.self = $$ProofBlock;
  const { title = "Proof", label, of } = Astro2.props;
  const id = label ? String(label) : undefined;
  const heading = `${title}${of ? ` of ${of}` : ""}.`;
  return renderTemplate`${maybeRenderHead()}<section${addAttribute(id, "id")} class="mdx-block thm-proof"> <p class="mdx-block-heading proof-heading">${heading}</p> <div class="mdx-block-body proof-body"> ${renderSlot($$result, $$slots["default"])} </div> </section>`;
}, "/home/crow/Documents/gudfitgt/src/components/mdx/ProofBlock.astro", undefined);

const $$Astro$2 = createAstro();
const $$Ref = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$Ref;
  const { to, short = false, text, kind, number } = Astro2.props;
  const mode = text ? "text" : short ? "short" : "full";
  const resolved = text ?? (number === undefined ? undefined : short ? number : `${kind ?? ""} ${number}`.trim());
  return renderTemplate`${maybeRenderHead()}<a${addAttribute(`#${to}`, "href")} class="xref"${addAttribute(to, "data-xref")}${addAttribute(mode, "data-xref-mode")} data-astro-cid-mjkndube>${resolved ?? to}</a>  ${renderScript($$result, "/home/crow/Documents/gudfitgt/src/components/mdx/Ref.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/crow/Documents/gudfitgt/src/components/mdx/Ref.astro", undefined);

const $$Astro$1 = createAstro();
const $$DiscussionBlock = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$DiscussionBlock;
  const { title = "Discussion", label, of } = Astro2.props;
  const id = label ? String(label) : undefined;
  const heading = `${title}${of ? ` of ${of}` : ""}.`;
  return renderTemplate`${maybeRenderHead()}<section${addAttribute(id, "id")} class="mdx-block thm-discussion"> <p class="mdx-block-heading proof-heading">${heading}</p> <div class="mdx-block-body text-muted"> ${renderSlot($$result, $$slots["default"])} </div> </section>`;
}, "/home/crow/Documents/gudfitgt/src/components/mdx/DiscussionBlock.astro", undefined);

const $$Astro = createAstro();
const $$TheoremBlock = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$TheoremBlock;
  const { title, label, number } = Astro2.props;
  return renderTemplate`${renderComponent($$result, "MathBlock", $$MathBlock, { "kind": "Theorem", "title": title, "label": label, "number": number, "accent": "rgb(var(--accent))", "style": "plain" }, { "default": ($$result2) => renderTemplate` ${renderSlot($$result2, $$slots["default"])} ` })}`;
}, "/home/crow/Documents/gudfitgt/src/components/mdx/TheoremBlock.astro", undefined);

export { $$Ref as $, $$TheoremBlock as a, $$DiscussionBlock as b, $$ProofBlock as c, $$CorollaryBlock as d, $$LeanExample as e, $$LeanExercise as f };
