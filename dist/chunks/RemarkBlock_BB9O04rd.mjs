import { c as createComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute, b as renderSlot, u as unescapeHTML, f as renderScript, e as createAstro, d as renderComponent, F as Fragment } from './astro/server_Cvp5x7ZJ.mjs';
import katex from 'katex';
/* empty css                          */
/* empty css                        */

const katexMacros = {
  "\\RR": "\\mathbb{R}",
  "\\NN": "\\mathbb{N}",
  "\\QQ": "\\mathbb{Q}",
  "\\ZZ": "\\mathbb{Z}",
  "\\CC": "\\mathbb{C}",
  "\\EE": "\\mathbb{E}",
  "\\Var": "\\operatorname{Var}",
  "\\argmax": "\\mathop{\\mathrm{arg\\,max}}\\limits",
  "\\argmin": "\\mathop{\\mathrm{arg\\,min}}\\limits",
  "\\vect": "\\mathbf{#1}",
  "\\abs": "\\left\\lvert #1 \\right\\rvert",
  "\\norm": "\\left\\lVert #1 \\right\\rVert",
  "\\inner": "\\left\\langle #1, #2 \\right\\rangle",
  "\\set": "\\left\\{ #1 \\right\\}",
  "\\defeq": "\\mathrel{\\overset{\\mathrm{def}}{=}}",
  "\\chapter": "\\text{Chapter\\;#1}",
  "\\section": "\\text{Section\\;#1}",
  "\\subsection": "\\text{Subsection\\;#1}",
};

class FormulaError extends Error {
}
const SYMBOL = {
  not: "¬",
  and: "∧",
  or: "∨",
  xor: "⊕",
  imp: "→",
  iff: "↔"
};
const bin = (op) => ({ kind: "bin", op });
const constant = (value) => ({ kind: "const", value });
const PUNCTUATION = [
  ["<->", bin("iff")],
  ["<=>", bin("iff")],
  ["↔", bin("iff")],
  ["⟷", bin("iff")],
  ["->", bin("imp")],
  ["=>", bin("imp")],
  ["→", bin("imp")],
  ["⇒", bin("imp")],
  ["⟶", bin("imp")],
  ["/\\", bin("and")],
  ["&&", bin("and")],
  ["&", bin("and")],
  ["∧", bin("and")],
  ["\\/", bin("or")],
  ["||", bin("or")],
  ["|", bin("or")],
  ["∨", bin("or")],
  ["⊕", bin("xor")],
  ["^", bin("xor")],
  ["¬", { kind: "not" }],
  ["~", { kind: "not" }],
  ["!", { kind: "not" }],
  ["⊤", constant(true)],
  ["⊥", constant(false)],
  ["1", constant(true)],
  ["0", constant(false)],
  ["(", { kind: "open" }],
  [")", { kind: "close" }],
  ["[", { kind: "open" }],
  ["]", { kind: "close" }]
];
PUNCTUATION.sort((a, b) => b[0].length - a[0].length);
const WORDS = {
  and: bin("and"),
  or: bin("or"),
  xor: bin("xor"),
  iff: bin("iff"),
  implies: bin("imp"),
  not: { kind: "not" },
  true: constant(true),
  false: constant(false),
  T: constant(true),
  F: constant(false)
};
const IDENTIFIER = /^[A-Za-z_][A-Za-z0-9_']*/;
function list(names) {
  if (names.length <= 1) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}
function tokenize$1(source, vars) {
  const known = new Set(vars);
  const tokens = [];
  let i = 0;
  while (i < source.length) {
    const char = source[i];
    if (/\s/.test(char)) {
      i += 1;
      continue;
    }
    const word = IDENTIFIER.exec(source.slice(i))?.[0];
    if (word) {
      i += word.length;
      if (known.has(word)) tokens.push({ kind: "var", name: word });
      else if (word in WORDS) tokens.push(WORDS[word]);
      else {
        throw new FormulaError(
          `this exercise is written in ${list(vars)}; “${word}” is not one of them`
        );
      }
      continue;
    }
    const punctuation = PUNCTUATION.find(([text]) => source.startsWith(text, i));
    if (punctuation) {
      i += punctuation[0].length;
      tokens.push(punctuation[1]);
      continue;
    }
    if (char === "=") {
      throw new FormulaError(
        "this box wants a formula rather than an assignment: write the proposition itself"
      );
    }
    throw new FormulaError(`“${char}” is not something that can appear in a formula`);
  }
  return tokens;
}
let Parser$1 = class Parser {
  constructor(tokens) {
    this.tokens = tokens;
  }
  i = 0;
  /** Whether what was just parsed stands on its own: an atom, a bracketed
   *  group, or a negation of one. Only such a thing may flank a ⊕. */
  closed = false;
  parse() {
    const formula = this.iff();
    if (this.i < this.tokens.length) {
      throw new FormulaError("there is more here than one formula; check the brackets");
    }
    return formula;
  }
  peek() {
    return this.tokens[this.i];
  }
  at(op) {
    const token = this.peek();
    return token?.kind === "bin" && token.op === op;
  }
  iff() {
    const left = this.imp();
    if (!this.at("iff")) return left;
    this.i += 1;
    const right = this.imp();
    if (this.at("iff")) {
      throw new FormulaError("a chain of ↔ can be read in more than one way; add brackets");
    }
    this.closed = false;
    return { kind: "bin", op: "iff", left, right };
  }
  imp() {
    const left = this.xor();
    if (!this.at("imp")) return left;
    this.i += 1;
    const right = this.imp();
    this.closed = false;
    return { kind: "bin", op: "imp", left, right };
  }
  xor() {
    const left = this.or();
    if (!this.at("xor")) return left;
    if (!this.closed) throw new FormulaError(unbracketed);
    this.i += 1;
    const right = this.or();
    if (!this.closed) throw new FormulaError(unbracketed);
    if (this.at("xor")) {
      throw new FormulaError("a chain of ⊕ can be read in more than one way; add brackets");
    }
    this.closed = false;
    return { kind: "bin", op: "xor", left, right };
  }
  or() {
    let left = this.and();
    while (this.at("or")) {
      this.i += 1;
      const right = this.and();
      left = { kind: "bin", op: "or", left, right };
      this.closed = false;
    }
    return left;
  }
  and() {
    let left = this.negation();
    while (this.at("and")) {
      this.i += 1;
      const right = this.negation();
      left = { kind: "bin", op: "and", left, right };
      this.closed = false;
    }
    return left;
  }
  negation() {
    if (this.peek()?.kind === "not") {
      this.i += 1;
      const arg = this.negation();
      this.closed = true;
      return { kind: "not", arg };
    }
    return this.atom();
  }
  atom() {
    const token = this.peek();
    if (token === undefined) throw new FormulaError("the formula stops early");
    if (token.kind === "open") {
      this.i += 1;
      const inner = this.iff();
      if (this.peek()?.kind !== "close") throw new FormulaError("a bracket is left open");
      this.i += 1;
      this.closed = true;
      return inner;
    }
    if (token.kind === "var" || token.kind === "const") {
      this.i += 1;
      this.closed = true;
      return token.kind === "var" ? { kind: "var", name: token.name } : { kind: "const", value: token.value };
    }
    if (token.kind === "bin") {
      throw new FormulaError(`${SYMBOL[token.op]} has nothing on its left`);
    }
    throw new FormulaError("a bracket is closed that was never opened");
  }
};
const unbracketed = "⊕ has no agreed precedence, so each side of it needs its own brackets";
function parseFormula(source, vars) {
  const text = source.trim();
  if (text.length === 0) throw new FormulaError("nothing written yet");
  return new Parser$1(tokenize$1(text, vars)).parse();
}
function evaluate$1(f, env) {
  switch (f.kind) {
    case "var":
      return env[f.name] === true;
    case "const":
      return f.value;
    case "not":
      return !evaluate$1(f.arg, env);
    case "bin": {
      const left = evaluate$1(f.left, env);
      const right = evaluate$1(f.right, env);
      switch (f.op) {
        case "and":
          return left && right;
        case "or":
          return left || right;
        case "xor":
          return left !== right;
        case "imp":
          return !left || right;
        case "iff":
          return left === right;
      }
    }
  }
}
function rows(vars) {
  const total = 1 << vars.length;
  const out = [];
  for (let i = 0; i < total; i++) {
    const env = {};
    vars.forEach((name, j) => {
      env[name] = (i >> vars.length - 1 - j & 1) === 0;
    });
    out.push(env);
  }
  return out;
}
function truthTable(f, vars) {
  return rows(vars).map((env) => evaluate$1(f, env) ? "1" : "0").join("");
}

function targetTable(spec) {
  if (spec.truth !== undefined) return spec.truth;
  if (spec.equivalentTo === undefined) {
    throw new FormulaError("this exercise says nothing about what would be right");
  }
  return truthTable(parseFormula(spec.equivalentTo, spec.vars), spec.vars);
}
function validateFormulaSpec(spec) {
  if (spec.vars.length === 0) throw new FormulaError("an exercise needs its variables");
  const table = targetTable(spec);
  const expected = 1 << spec.vars.length;
  if (table.length !== expected || /[^01]/.test(table)) {
    throw new FormulaError(
      `a truth table over ${spec.vars.join(", ")} has ${expected} rows, not ${table.length}`
    );
  }
}

const SALT = "gudfit/logic";
function normalise(text) {
  return text.toLowerCase().replace(/[.’']/g, "").replace(/\s+/g, " ").trim();
}
function fold(text) {
  const source = `${SALT}\0${normalise(text)}`;
  let a = 2166136261;
  let b = 16777619;
  for (let i = 0; i < source.length; i++) {
    const code = source.charCodeAt(i);
    a = Math.imul(a ^ code, 16777619);
    b = Math.imul(b ^ code + i, 2246822507);
  }
  return (a >>> 0).toString(16).padStart(8, "0") + (b >>> 0).toString(16).padStart(8, "0");
}

const counts = /* @__PURE__ */ new Map();
function uid(scope) {
  const next = (counts.get(scope) ?? 0) + 1;
  counts.set(scope, next);
  return next;
}

const $$Astro$7 = createAstro();
const $$Answer = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$7, $$props, $$slots);
  Astro2.self = $$Answer;
  const {
    kind = "formula",
    vars = "",
    equivalentTo,
    truth,
    form,
    connectives,
    maxLiterals,
    maxParts,
    formula,
    holds = true,
    options,
    answer
  } = Astro2.props;
  const variables = vars.split(/\s+/).filter(Boolean);
  function renderLatex(text) {
    return text.replace(
      /\$([^$]+)\$/g,
      (_, tex) => katex.renderToString(tex, { throwOnError: false, macros: katexMacros })
    );
  }
  if (kind === "formula") {
    validateFormulaSpec({ vars: variables, equivalentTo, truth, form, maxLiterals, maxParts });
  } else if (kind === "assignment") {
    if (!formula) throw new Error("an assignment answer needs the formula it is judged by");
    const parsed = parseFormula(formula, variables);
    if (!rows(variables).some((env) => evaluate$1(parsed, env) === holds)) {
      throw new Error(`no assignment makes ${formula} come out ${holds ? "true" : "false"}`);
    }
  } else {
    if (!options || options.length < 2) throw new Error("a choice needs something to choose between");
    if (!answer || !options.includes(answer)) {
      throw new Error(`the answer to a choice has to be one of its options; \u201C${answer}\u201D is not`);
    }
  }
  const CAPTION = {
    formula: "formula",
    assignment: "assignment",
    choice: "one of these"
  };
  const group = `answer-${uid(Astro2.url.pathname)}`;
  return renderTemplate`${maybeRenderHead()}<div class="answer-part" data-answer${addAttribute(kind, "data-kind")} data-state="idle"${addAttribute(vars || undefined, "data-vars")}${addAttribute(equivalentTo, "data-equivalent-to")}${addAttribute(truth, "data-truth")}${addAttribute(form, "data-form")}${addAttribute(connectives, "data-connectives")}${addAttribute(maxLiterals === undefined ? undefined : String(maxLiterals), "data-max-literals")}${addAttribute(maxParts === undefined ? undefined : String(maxParts), "data-max-parts")}${addAttribute(formula, "data-formula")}${addAttribute(kind === "assignment" ? String(holds) : undefined, "data-holds")}${addAttribute(kind === "choice" && answer ? fold(answer) : undefined, "data-answer-token")}> <div class="answer-prompt">${renderSlot($$result, $$slots["default"])}</div> <div class="answer-widget not-prose"> <div class="answer-caption"> <span class="answer-caption-name">answer</span> <span class="answer-caption-kind">${CAPTION[kind]}</span> </div> ${kind === "formula" && renderTemplate`<div class="answer-field"> <input class="answer-input" data-input type="text" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" aria-label="Your answer"> </div>`} ${kind === "assignment" && renderTemplate`<div class="answer-field answer-toggles"> ${variables.map((name) => renderTemplate`<span class="answer-toggle"> <span class="answer-toggle-name">${name}</span> ${[true, false].map((value) => renderTemplate`<label class="answer-toggle-option"> <input type="radio"${addAttribute(`${group}-${name}`, "name")}${addAttribute(value ? "1" : "0", "value")}${addAttribute(name, "data-variable")}${addAttribute(!value, "checked")}> <span class="answer-mark">${value ? "\u22A4" : "\u22A5"}</span> </label>`)} </span>`)} </div>`} ${kind === "choice" && renderTemplate`<div class="answer-field answer-choices" role="radiogroup" aria-label="Your answer"> ${(options ?? []).map((option) => renderTemplate`<label class="answer-choice"> <input type="radio"${addAttribute(group, "name")}${addAttribute(option, "value")} data-choice> <span>${unescapeHTML(renderLatex(option))}</span> </label>`)} </div>`} <div class="answer-bar"> <button type="button" class="answer-button" data-check>check</button> <button type="button" class="answer-button" data-clear>clear</button> <span class="answer-status" data-status aria-live="polite"></span> </div> <div class="answer-info" data-info></div> </div> </div> ${renderScript($$result, "/home/crow/Documents/gudfitgt/src/components/mdx/Answer.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/crow/Documents/gudfitgt/src/components/mdx/Answer.astro", undefined);

const $$Astro$6 = createAstro();
const $$AnswerExercise = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$6, $$props, $$slots);
  Astro2.self = $$AnswerExercise;
  const { label, number } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<section${addAttribute(label, "id")} class="mdx-block thm-definition answer-exercise" data-block data-kind="Exercise"${addAttribute(number === undefined ? undefined : String(number), "data-number")} data-solvable data-answer-exercise> <p class="mdx-block-heading answer-exercise-heading"> ${label ? renderTemplate`<a${addAttribute(`#${label}`, "href")} class="mdx-block-anchor">Exercise ${number}.</a>` : renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result2) => renderTemplate`Exercise ${number}.` })}`} </p> <div class="mdx-block-body"> ${renderSlot($$result, $$slots["default"])} </div> </section> ${renderScript($$result, "/home/crow/Documents/gudfitgt/src/components/mdx/AnswerExercise.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/crow/Documents/gudfitgt/src/components/mdx/AnswerExercise.astro", undefined);

const store = /* @__PURE__ */ new Map();
function setChapter(pageId, label) {
  store.set(pageId, { label: label === null ? null : String(label), item: 0 });
}
function increment(pageId, _kind) {
  const chapter = store.get(pageId) ?? { label: null, item: 0 };
  chapter.item += 1;
  store.set(pageId, chapter);
  return chapter.label === null ? String(chapter.item) : `${chapter.label}.${chapter.item}`;
}

const $$Astro$5 = createAstro();
const $$MathBlock = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$5, $$props, $$slots);
  Astro2.self = $$MathBlock;
  const {
    kind,
    title,
    label,
    number,
    accent = "rgb(var(--accent))",
    style,
    italic = false
  } = Astro2.props;
  const theoremStyle = style ?? (italic ? "plain" : "definition");
  const id = label ? String(label) : undefined;
  const displayNumber = number ?? increment(Astro2.url.pathname);
  function renderLatex(text) {
    return text.replace(
      /\$([^$]+)\$/g,
      (_, tex) => katex.renderToString(tex, { throwOnError: false, macros: katexMacros })
    );
  }
  const heading = `${kind} ${displayNumber}${title ? ` (${renderLatex(title)})` : ""}.`;
  return renderTemplate`${maybeRenderHead()}<section${addAttribute(id, "id")}${addAttribute(["mdx-block not-prose", `thm-${theoremStyle}`], "class:list")} data-block${addAttribute(kind, "data-kind")}${addAttribute(String(displayNumber), "data-number")}${addAttribute(title, "data-title")}> <p class="mdx-block-heading"${addAttribute(`color: ${accent}`, "style")}> ${id ? renderTemplate`<a${addAttribute(`#${id}`, "href")} class="mdx-block-anchor"${addAttribute(`color: ${accent}`, "style")}> ${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result2) => renderTemplate`${unescapeHTML(heading)}` })} </a>` : renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result2) => renderTemplate`${unescapeHTML(heading)}` })}`} </p> <div class="mdx-block-body"> ${renderSlot($$result, $$slots["default"])} </div> </section>`;
}, "/home/crow/Documents/gudfitgt/src/components/mdx/MathBlock.astro", undefined);

const $$Astro$4 = createAstro();
const $$DefinitionBlock = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$4, $$props, $$slots);
  Astro2.self = $$DefinitionBlock;
  const { title, label, number } = Astro2.props;
  return renderTemplate`${renderComponent($$result, "MathBlock", $$MathBlock, { "kind": "Definition", "title": title, "label": label, "number": number, "accent": "rgb(var(--accent))", "style": "definition" }, { "default": ($$result2) => renderTemplate` ${renderSlot($$result2, $$slots["default"])} ` })}`;
}, "/home/crow/Documents/gudfitgt/src/components/mdx/DefinitionBlock.astro", undefined);

const $$Astro$3 = createAstro();
const $$ExampleBlock = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$3, $$props, $$slots);
  Astro2.self = $$ExampleBlock;
  const { title, label, number } = Astro2.props;
  return renderTemplate`${renderComponent($$result, "MathBlock", $$MathBlock, { "kind": "Example", "title": title, "label": label, "number": number, "accent": "rgb(var(--worked))", "style": "definition" }, { "default": ($$result2) => renderTemplate` ${renderSlot($$result2, $$slots["default"])} ` })}`;
}, "/home/crow/Documents/gudfitgt/src/components/mdx/ExampleBlock.astro", undefined);

const CORE = [
  { name: "And.intro", statement: "∀ {a b : Prop}, a → b → a ∧ b", lesson: 0, origin: "core", note: "build a conjunction from both halves" },
  { name: "And.left", statement: "∀ {a b : Prop}, a ∧ b → a", lesson: 0, origin: "core", note: "also written h.1 or h.left" },
  { name: "And.right", statement: "∀ {a b : Prop}, a ∧ b → b", lesson: 0, origin: "core", note: "also written h.2 or h.right" },
  { name: "And.symm", statement: "∀ {a b : Prop}, a ∧ b → b ∧ a", lesson: 0, origin: "core" },
  { name: "Or.inl", statement: "∀ {a b : Prop}, a → a ∨ b", lesson: 0, origin: "core", note: "prove a disjunction by its left half" },
  { name: "Or.inr", statement: "∀ {a b : Prop}, b → a ∨ b", lesson: 0, origin: "core", note: "prove a disjunction by its right half" },
  { name: "Or.elim", statement: "∀ {a b c : Prop}, a ∨ b → (a → c) → (b → c) → c", lesson: 0, origin: "core", note: "argue by cases on a disjunction" },
  { name: "Or.symm", statement: "∀ {a b : Prop}, a ∨ b → b ∨ a", lesson: 0, origin: "core" },
  { name: "Iff.intro", statement: "∀ {a b : Prop}, (a → b) → (b → a) → (a ↔ b)", lesson: 0, origin: "core", note: "an equivalence is two implications" },
  { name: "Iff.mp", statement: "∀ {a b : Prop}, (a ↔ b) → a → b", lesson: 0, origin: "core", note: "the forward direction; also h.mp" },
  { name: "Iff.mpr", statement: "∀ {a b : Prop}, (a ↔ b) → b → a", lesson: 0, origin: "core", note: "the backward direction; also h.mpr" },
  { name: "Iff.symm", statement: "∀ {a b : Prop}, (a ↔ b) → (b ↔ a)", lesson: 0, origin: "core" },
  { name: "Iff.rfl", statement: "∀ {a : Prop}, a ↔ a", lesson: 0, origin: "core" },
  { name: "Iff.trans", statement: "∀ {a b c : Prop}, (a ↔ b) → (b ↔ c) → (a ↔ c)", lesson: 0, origin: "core" },
  { name: "True.intro", statement: "True", lesson: 0, origin: "core" },
  { name: "False.elim", statement: "∀ {a : Prop}, False → a", lesson: 0, origin: "core", note: "anything follows from a contradiction" },
  { name: "absurd", statement: "∀ {a b : Prop}, a → ¬a → b", lesson: 0, origin: "core" },
  { name: "id", statement: "∀ {a : Prop}, a → a", lesson: 0, origin: "core" },
  { name: "mt", statement: "∀ {a b : Prop}, (a → b) → ¬b → ¬a", lesson: 0, origin: "core", note: "modus tollens" },
  { name: "Eq.refl", statement: "∀ {α : Type} (a : α), a = a", lesson: 0, origin: "core" },
  { name: "Eq.symm", statement: "∀ {α : Type} {a b : α}, a = b → b = a", lesson: 0, origin: "core", note: "also h.symm" },
  { name: "Eq.trans", statement: "∀ {α : Type} {a b c : α}, a = b → b = c → a = c", lesson: 0, origin: "core" },
  { name: "congrArg", statement: "∀ {α : Type} {β : Type} {a b : α} (f : α → β), a = b → f a = f b", lesson: 0, origin: "core", note: "equals applied to equals" },
  { name: "Exists.intro", statement: "∀ {α : Type} {p : α → Prop} (w : α), p w → ∃ x : α, p x", lesson: 0, origin: "core" },
  { name: "Exists.elim", statement: "∀ {α : Type} {p : α → Prop} {b : Prop}, (∃ x : α, p x) → (∀ y : α, p y → b) → b", lesson: 0, origin: "core" }
];
const COURSE = [
  // --- Lesson 1: propositional logic ------------------------------------
  {
    name: "Classical.em",
    statement: "∀ (a : Prop), a ∨ ¬a",
    lesson: 1,
    origin: "axiom",
    note: "the law of excluded middle"
  },
  {
    name: "Classical.byContradiction",
    statement: "∀ {a : Prop}, (¬a → False) → a",
    lesson: 1,
    origin: "theorem",
    note: "proof by contradiction; the tactic by_contra does this for you"
  },
  {
    name: "Classical.byCases",
    statement: "∀ {a b : Prop}, (a → b) → (¬a → b) → b",
    lesson: 1,
    origin: "theorem",
    note: "split on whether a holds"
  },
  {
    name: "not_not",
    statement: "∀ {a : Prop}, ¬¬a ↔ a",
    lesson: 1,
    origin: "theorem",
    note: "double negation"
  },
  {
    name: "not_and_or",
    statement: "∀ {a b : Prop}, ¬(a ∧ b) ↔ ¬a ∨ ¬b",
    lesson: 1,
    origin: "theorem",
    note: "De Morgan"
  },
  {
    name: "not_or",
    statement: "∀ {a b : Prop}, ¬(a ∨ b) ↔ ¬a ∧ ¬b",
    lesson: 1,
    origin: "theorem",
    note: "De Morgan"
  },
  {
    name: "not_imp",
    statement: "∀ {a b : Prop}, ¬(a → b) ↔ a ∧ ¬b",
    lesson: 1,
    origin: "theorem"
  },
  {
    name: "and_comm",
    statement: "∀ {a b : Prop}, a ∧ b ↔ b ∧ a",
    lesson: 1,
    origin: "exercise"
  },
  {
    name: "or_comm",
    statement: "∀ {a b : Prop}, a ∨ b ↔ b ∨ a",
    lesson: 1,
    origin: "exercise"
  },
  // --- Lesson 3: sets ------------------------------------------------------
  {
    name: "Set.ext",
    statement: "∀ {A B : Obj}, (∀ x : Obj, x ∈ A ↔ x ∈ B) → A = B",
    lesson: 3,
    origin: "axiom",
    note: "extensionality: sets with the same elements are equal"
  },
  {
    name: "Set.ext_iff",
    statement: "∀ {A B : Obj}, A = B ↔ (∀ x : Obj, x ∈ A ↔ x ∈ B)",
    lesson: 3,
    origin: "theorem",
    note: "extensionality and substitution, in one biconditional"
  },
  {
    name: "Set.subset_antisymm",
    statement: "∀ {A B : Obj}, A ⊆ B → B ⊆ A → A = B",
    lesson: 3,
    origin: "theorem",
    note: "mutual inclusion is equality"
  },
  {
    name: "Set.empty_subset",
    statement: "∀ {A : Obj}, ∅ ⊆ A",
    lesson: 3,
    origin: "theorem",
    note: "the empty set is a subset of every set"
  },
  // --- Lesson 4: ordered pairs and products --------------------------------
  {
    name: "Set.pair_eq",
    statement: "∀ {a b c d : Obj}, ((a, b) = (c, d)) ↔ (a = c ∧ b = d)",
    lesson: 4,
    origin: "theorem",
    note: "two ordered pairs are equal exactly when their coordinates are"
  },
  // --- Lesson 5: the natural numbers ---------------------------------------
  // ℕ is read here as the carrier of a Peano system: `0`, `succ`, and the two
  // recursions built on them. Nothing about the sets 0 = ∅, 1 = {∅}, … is
  // available, since the third and fourth conditions are all a proof may use.
  {
    name: "Nat.succ_inj",
    statement: "∀ {m n : ℕ}, succ m = succ n → m = n",
    lesson: 5,
    origin: "axiom",
    note: "the third Peano condition: the successor is injective"
  },
  {
    name: "Nat.succ_ne_zero",
    statement: "∀ (n : ℕ), succ n ≠ 0",
    lesson: 5,
    origin: "axiom",
    note: "the fourth: zero is nobody's successor"
  },
  {
    name: "Nat.pred",
    statement: "∀ {n : ℕ}, n ≠ 0 → ∃ m : ℕ, n = succ m",
    lesson: 5,
    origin: "theorem",
    note: "predecessors: everything but zero is a successor"
  },
  {
    name: "Nat.add_zero",
    statement: "∀ (m : ℕ), m + 0 = m",
    lesson: 5,
    origin: "definition",
    note: "the first clause of addition"
  },
  {
    name: "Nat.add_succ",
    statement: "∀ (m n : ℕ), m + succ n = succ (m + n)",
    lesson: 5,
    origin: "definition",
    note: "the second clause of addition"
  },
  {
    name: "Nat.zero_add",
    statement: "∀ (n : ℕ), 0 + n = n",
    lesson: 5,
    origin: "theorem",
    note: "addition from the left"
  },
  {
    name: "Nat.succ_add",
    statement: "∀ (m n : ℕ), succ m + n = succ (m + n)",
    lesson: 5,
    origin: "theorem",
    note: "addition from the left, at a successor"
  },
  {
    name: "Nat.add_assoc",
    statement: "∀ (m n p : ℕ), (m + n) + p = m + (n + p)",
    lesson: 5,
    origin: "theorem",
    note: "addition is associative"
  },
  {
    name: "Nat.add_comm",
    statement: "∀ (m n : ℕ), m + n = n + m",
    lesson: 5,
    origin: "theorem",
    note: "addition is commutative"
  },
  {
    name: "Nat.add_ne_zero",
    statement: "∀ {a : ℕ} (b : ℕ), a ≠ 0 → a + b ≠ 0",
    lesson: 5,
    origin: "theorem",
    note: "positivity is absorbing"
  },
  {
    name: "Nat.mul_zero",
    statement: "∀ (m : ℕ), m * 0 = 0",
    lesson: 5,
    origin: "definition",
    note: "the first clause of multiplication"
  },
  {
    name: "Nat.mul_succ",
    statement: "∀ (m n : ℕ), m * succ n = m * n + m",
    lesson: 5,
    origin: "definition",
    note: "the second clause of multiplication"
  },
  {
    name: "Nat.zero_mul",
    statement: "∀ (m : ℕ), 0 * m = 0",
    lesson: 5,
    origin: "exercise",
    note: "multiplication from the left"
  },
  {
    name: "Nat.succ_mul",
    statement: "∀ (m n : ℕ), succ m * n = m * n + n",
    lesson: 5,
    origin: "exercise",
    note: "multiplication from the left, at a successor"
  }
];
const LIBRARY = [...CORE, ...COURSE];
const TACTICS$1 = [
  { name: "sorry", usage: "sorry", note: "leave the goal unproved", lesson: 0, unlisted: true },
  { name: "·", aliases: ["case"], usage: "·", note: "a focus dot: prove one goal, indented under it", lesson: 0, unlisted: true },
  // --- Lesson 1: implication, True and False, negation --------------------
  { name: "intro", aliases: ["intros"], usage: "intro h", note: "assume the hypothesis of an implication, naming it h", lesson: 1 },
  { name: "exact", usage: "exact e", note: "give the proof outright", lesson: 1 },
  { name: "apply", usage: "apply f", note: "reduce the goal to the hypotheses of f", lesson: 1 },
  { name: "assumption", usage: "assumption", note: "close the goal with a hypothesis already present", lesson: 1 },
  { name: "trivial", usage: "trivial", note: "close the goal True", lesson: 1 },
  { name: "exfalso", usage: "exfalso", note: "replace the goal with False", lesson: 1 },
  { name: "by_contra", usage: "by_contra h", note: "assume the negation of the goal", lesson: 1 },
  // --- Lesson 2: conjunction, disjunction, equivalence ---------------------
  { name: "constructor", usage: "constructor", note: "split ∧ into both halves, or ↔ into both directions", lesson: 2 },
  { name: "left", aliases: ["right"], usage: "left / right", note: "choose which half of a ∨ to prove", lesson: 2 },
  { name: "rcases", usage: "rcases h with a | b", note: "argue by cases on a disjunction", lesson: 2 },
  { name: "obtain", usage: "obtain ⟨a, b⟩ := h", note: "take a conjunction or an existential apart", lesson: 2 },
  { name: "cases", usage: "cases h", note: "as above, keeping the name", lesson: 2 },
  // --- Later: everything the propositional sheets do not need --------------
  { name: "refine", usage: "refine e", note: "give the proof with holes left in it", lesson: 3 },
  { name: "have", usage: "have h : p := …", note: "record an intermediate result", lesson: 3 },
  { name: "show", usage: "show p", note: "restate the goal in an equal form", lesson: 3 },
  { name: "use", usage: "use w", note: "give a witness for ∃", lesson: 3 },
  { name: "specialize", usage: "specialize h a", note: "instantiate a ∀ hypothesis", lesson: 3 },
  { name: "rw", aliases: ["rewrite"], usage: "rw [h]", note: "rewrite with an equation, ← to go backwards", lesson: 3 },
  { name: "rfl", usage: "rfl", note: "both sides compute to the same thing", lesson: 3 },
  { name: "decide", aliases: ["norm_num", "native_decide", "simp_arith"], usage: "decide / norm_num", note: "settle a closed computation", lesson: 3 },
  { name: "tauto", usage: "tauto", note: "close a goal that is true by pure logic", lesson: 4 },
  { name: "induction", usage: "induction n with k ih", note: "the fifth Peano condition: prove the goal at 0, then at succ k from ih", lesson: 5 }
];
function tacticsUpTo(lesson) {
  return TACTICS$1.filter(
    (entry) => !entry.unlisted && (lesson === undefined || entry.lesson <= lesson)
  );
}
const TACTIC_LESSON = /* @__PURE__ */ new Map();
for (const entry of TACTICS$1) {
  TACTIC_LESSON.set(entry.name, entry.lesson);
  for (const alias of entry.aliases ?? []) TACTIC_LESSON.set(alias, entry.lesson);
}
function tacticLesson(name) {
  return TACTIC_LESSON.get(name);
}
const BUILTINS = {
  And: "Prop → Prop → Prop",
  Or: "Prop → Prop → Prop",
  Iff: "Prop → Prop → Prop",
  Not: "Prop → Prop",
  Eq: "∀ {α : Type}, α → α → Prop",
  Exists: "∀ {α : Type}, (α → Prop) → Prop",
  // Sets, as the chapter has them: one universe of objects, membership between
  // any two of them, and the operations built on top.
  Obj: "Type",
  Mem: "Obj → Obj → Prop",
  Subset: "Obj → Obj → Prop",
  Union: "Obj → Obj → Obj",
  Inter: "Obj → Obj → Obj",
  Sdiff: "Obj → Obj → Obj",
  Powerset: "Obj → Obj",
  Pair: "Obj → Obj → Obj",
  Prod: "Obj → Obj → Obj",
  // Functions are maps of objects; a family of sets is a map of the same kind
  // read on an index set.
  Image: "(Obj → Obj) → Obj → Obj",
  Preimage: "(Obj → Obj) → Obj → Obj",
  Comp: "(Obj → Obj) → (Obj → Obj) → Obj → Obj",
  Injective: "(Obj → Obj) → Prop",
  Surjective: "(Obj → Obj) → Prop",
  Bijective: "(Obj → Obj) → Prop",
  Iunion: "Obj → (Obj → Obj) → Obj",
  Iinter: "Obj → (Obj → Obj) → Obj",
  Empty: "Obj",
  // The sets the pairing axiom lists out: `{a}` is `Singleton a` and
  // `{a, b}` is `Insert a (Singleton b)`.
  Singleton: "Obj → Obj",
  Insert: "Obj → Obj → Obj",
  // The successor of a Peano system, on the carrier ℕ.
  "Nat.succ": "ℕ → ℕ",
  "Nat.add": "ℕ → ℕ → ℕ",
  "Nat.sub": "ℕ → ℕ → ℕ",
  "Nat.mul": "ℕ → ℕ → ℕ",
  "Nat.div": "ℕ → ℕ → ℕ",
  "Nat.mod": "ℕ → ℕ → ℕ",
  "Nat.pow": "ℕ → ℕ → ℕ",
  "Nat.lt": "ℕ → ℕ → Prop",
  "Nat.le": "ℕ → ℕ → Prop",
  and: "Bool → Bool → Bool",
  or: "Bool → Bool → Bool",
  not: "Bool → Bool",
  xor: "Bool → Bool → Bool"
};
function entriesUpTo(lesson) {
  if (lesson === undefined) return LIBRARY;
  return LIBRARY.filter((entry) => entry.lesson <= lesson);
}

const Var = (name) => ({ k: "var", name });
const Const = (name) => ({ k: "const", name });
const MVar = (id) => ({ k: "mvar", id });
const Lit = (n) => ({ k: "lit", n });
const Sort = (s) => ({ k: "sort", s });
const Lam = (x, dom, body) => ({ k: "lam", x, dom, body });
const Pi = (x, dom, body, imp = false) => ({
  k: "pi",
  x,
  dom,
  body,
  imp
});
const Arrow = (dom, cod) => Pi("_", dom, cod, false);
function app(fn, ...args) {
  return args.reduce((f, arg) => ({ k: "app", fn: f, arg }), fn);
}
const And = (l, r) => app(Const("And"), l, r);
const Or = (l, r) => app(Const("Or"), l, r);
const Iff = (l, r) => app(Const("Iff"), l, r);
const Not = (e) => app(Const("Not"), e);
const Eq = (l, r) => app(Const("Eq"), l, r);
const Exists = (x, dom, body) => app(Const("Exists"), dom, Lam(x, dom, body));
const Mem = (x, s) => app(Const("Mem"), x, s);
const Subset = (a, b) => app(Const("Subset"), a, b);
const Pair = (a, b) => app(Const("Pair"), a, b);
const Prod = (a, b) => app(Const("Prod"), a, b);
const Image = (f, s) => app(Const("Image"), f, s);
const Preimage = (f, s) => app(Const("Preimage"), f, s);
const Comp = (g, f) => app(Const("Comp"), g, f);
const Iunion = (i, f) => app(Const("Iunion"), i, f);
const Singleton = (a) => app(Const("Singleton"), a);
const Insert = (a, s) => app(Const("Insert"), a, s);
const Succ = (n) => app(Const("Nat.succ"), n);
const Iinter = (i, f) => app(Const("Iinter"), i, f);
const False_ = Const("False");
const True_ = Const("True");
function unfoldApp(e) {
  const args = [];
  let head = e;
  while (head.k === "app") {
    args.unshift(head.arg);
    head = head.fn;
  }
  return { head, args };
}
function asConst(e, name, arity) {
  const { head, args } = unfoldApp(e);
  if (head.k !== "const" || head.name !== name || args.length !== arity) return null;
  return args;
}
const asAnd = (e) => asConst(e, "And", 2);
const asOr = (e) => asConst(e, "Or", 2);
const asIff = (e) => asConst(e, "Iff", 2);
const asNot = (e) => asConst(e, "Not", 1);
function asExists(e) {
  const args = asConst(e, "Exists", 2);
  if (!args) return null;
  const [dom, pred] = args;
  if (pred.k !== "lam") return null;
  return { x: pred.x, dom, body: pred.body };
}
function isArrow(e) {
  return e.k === "pi" && !occurs(e.x, e.body);
}
function occurs(name, e) {
  switch (e.k) {
    case "var":
      return e.name === name;
    case "const":
    case "mvar":
    case "lit":
    case "sort":
      return false;
    case "app":
      return occurs(name, e.fn) || occurs(name, e.arg);
    case "lam":
      if (e.dom && occurs(name, e.dom)) return true;
      return e.x === name ? false : occurs(name, e.body);
    case "pi":
      if (occurs(name, e.dom)) return true;
      return e.x === name ? false : occurs(name, e.body);
  }
}
function freeVars(e, acc = /* @__PURE__ */ new Set()) {
  switch (e.k) {
    case "var":
      acc.add(e.name);
      break;
    case "app":
      freeVars(e.fn, acc);
      freeVars(e.arg, acc);
      break;
    case "lam": {
      if (e.dom) freeVars(e.dom, acc);
      const inner = freeVars(e.body);
      inner.delete(e.x);
      inner.forEach((v) => acc.add(v));
      break;
    }
    case "pi": {
      freeVars(e.dom, acc);
      const inner = freeVars(e.body);
      inner.delete(e.x);
      inner.forEach((v) => acc.add(v));
      break;
    }
  }
  return acc;
}
function metaVars(e, acc = /* @__PURE__ */ new Set()) {
  switch (e.k) {
    case "mvar":
      acc.add(e.id);
      break;
    case "app":
      metaVars(e.fn, acc);
      metaVars(e.arg, acc);
      break;
    case "lam":
      if (e.dom) metaVars(e.dom, acc);
      metaVars(e.body, acc);
      break;
    case "pi":
      metaVars(e.dom, acc);
      metaVars(e.body, acc);
      break;
  }
  return acc;
}
function freshName(base, avoid) {
  const stem = base.replace(/[✝\d]+$/, "") || "x";
  if (!avoid.has(base)) return base;
  for (let i = 1; ; i++) {
    const candidate = `${stem}✝${i > 1 ? i : ""}`;
    if (!avoid.has(candidate)) return candidate;
  }
}
function subst(e, name, value) {
  switch (e.k) {
    case "var":
      return e.name === name ? value : e;
    case "const":
    case "mvar":
    case "lit":
    case "sort":
      return e;
    case "app":
      return { k: "app", fn: subst(e.fn, name, value), arg: subst(e.arg, name, value) };
    case "lam": {
      const dom = e.dom ? subst(e.dom, name, value) : null;
      if (e.x === name) return { ...e, dom };
      if (occurs(e.x, value)) {
        const fresh = freshName(e.x, freeVars(value, freeVars(e.body)));
        const body = subst(subst(e.body, e.x, Var(fresh)), name, value);
        return Lam(fresh, dom, body);
      }
      return Lam(e.x, dom, subst(e.body, name, value));
    }
    case "pi": {
      const dom = subst(e.dom, name, value);
      if (e.x === name) return { ...e, dom };
      if (occurs(e.x, value)) {
        const fresh = freshName(e.x, freeVars(value, freeVars(e.body)));
        const body = subst(subst(e.body, e.x, Var(fresh)), name, value);
        return Pi(fresh, dom, body, e.imp);
      }
      return Pi(e.x, dom, subst(e.body, name, value), e.imp);
    }
  }
}
function wouldCapture(x, e, sub) {
  switch (e.k) {
    case "mvar": {
      const value = sub.get(e.id);
      return value !== undefined && occurs(x, instantiate(value, sub));
    }
    case "app":
      return wouldCapture(x, e.fn, sub) || wouldCapture(x, e.arg, sub);
    case "lam":
      return (e.dom ? wouldCapture(x, e.dom, sub) : false) || wouldCapture(x, e.body, sub);
    case "pi":
      return wouldCapture(x, e.dom, sub) || wouldCapture(x, e.body, sub);
    default:
      return false;
  }
}
function instantiate(e, sub) {
  if (sub.size === 0) return e;
  switch (e.k) {
    case "mvar": {
      const value = sub.get(e.id);
      return value === undefined ? e : instantiate(value, sub);
    }
    case "app": {
      const fn = instantiate(e.fn, sub);
      const arg = instantiate(e.arg, sub);
      return fn === e.fn && arg === e.arg ? e : { k: "app", fn, arg };
    }
    case "lam":
    case "pi": {
      let name = e.x;
      let body = e.body;
      if (wouldCapture(e.x, e.body, sub)) {
        const taken = freeVars(e.body);
        for (const value of sub.values()) freeVars(value, taken);
        name = freshName(e.x, taken);
        body = subst(e.body, e.x, Var(name));
      }
      body = instantiate(body, sub);
      return e.k === "lam" ? Lam(name, e.dom ? instantiate(e.dom, sub) : null, body) : Pi(name, instantiate(e.dom, sub), body, e.imp);
    }
    default:
      return e;
  }
}
const ARITH = {
  "Nat.add": (a, b) => a + b,
  "Nat.mul": (a, b) => a * b,
  "Nat.sub": (a, b) => Math.max(0, a - b),
  // truncated subtraction, as in Lean
  "Nat.pow": (a, b) => a ** b,
  "Nat.div": (a, b) => b === 0 ? 0 : Math.floor(a / b),
  "Nat.mod": (a, b) => b === 0 ? a : a % b
};
const COMPARE = {
  "Nat.lt": (a, b) => a < b,
  "Nat.le": (a, b) => a <= b
};
const BOOL_OPS = {
  and: (a, b) => a && b,
  or: (a, b) => a || b,
  xor: (a, b) => a !== b,
  beq: (a, b) => a === b
};
function asBool(e) {
  if (e.k !== "const") return null;
  if (e.name === "true") return true;
  if (e.name === "false") return false;
  return null;
}
function memberOf(x, set) {
  const union = asConst(set, "Union", 2);
  if (union) return Or(Mem(x, union[0]), Mem(x, union[1]));
  const intersection = asConst(set, "Inter", 2);
  if (intersection) return And(Mem(x, intersection[0]), Mem(x, intersection[1]));
  const difference = asConst(set, "Sdiff", 2);
  if (difference) return And(Mem(x, difference[0]), Not(Mem(x, difference[1])));
  const power = asConst(set, "Powerset", 1);
  if (power) return Subset(x, power[0]);
  const product = asConst(set, "Prod", 2);
  if (product) {
    const pair = asConst(whnf(x), "Pair", 2);
    if (pair) return And(Mem(pair[0], product[0]), Mem(pair[1], product[1]));
    const taken = freeVars(product[1], freeVars(product[0], freeVars(x)));
    const a = freshName("a", taken);
    const b = freshName("b", /* @__PURE__ */ new Set([...taken, a]));
    return Exists(
      a,
      Const("Obj"),
      Exists(
        b,
        Const("Obj"),
        And(
          Eq(x, Pair(Var(a), Var(b))),
          And(Mem(Var(a), product[0]), Mem(Var(b), product[1]))
        )
      )
    );
  }
  const image = asConst(set, "Image", 2);
  if (image) {
    const a = freshName("a", freeVars(image[1], freeVars(image[0], freeVars(x))));
    return Exists(a, Const("Obj"), And(Mem(Var(a), image[1]), Eq(app(image[0], Var(a)), x)));
  }
  const preimage = asConst(set, "Preimage", 2);
  if (preimage) return Mem(app(preimage[0], x), preimage[1]);
  const iunion = asConst(set, "Iunion", 2);
  if (iunion) {
    const i = freshName("i", freeVars(iunion[1], freeVars(iunion[0], freeVars(x))));
    return Exists(i, Const("Obj"), And(Mem(Var(i), iunion[0]), Mem(x, app(iunion[1], Var(i)))));
  }
  const iinter = asConst(set, "Iinter", 2);
  if (iinter) {
    const i = freshName("i", freeVars(iinter[1], freeVars(iinter[0], freeVars(x))));
    return Pi(
      i,
      Const("Obj"),
      Arrow(Mem(Var(i), iinter[0]), Mem(x, app(iinter[1], Var(i))))
    );
  }
  const singleton = asConst(set, "Singleton", 1);
  if (singleton) return Eq(x, singleton[0]);
  const insert = asConst(set, "Insert", 2);
  if (insert) return Or(Eq(x, insert[0]), Mem(x, insert[1]));
  if (set.k === "const" && set.name === "Empty") return False_;
  return null;
}
function subsetPi(a, b) {
  const x = freshName("x", freeVars(b, freeVars(a)));
  return Pi(x, Const("Obj"), Arrow(Mem(Var(x), a), Mem(Var(x), b)));
}
function injectivePi(f) {
  const taken = freeVars(f);
  const x = freshName("x", taken);
  const y = freshName("y", /* @__PURE__ */ new Set([...taken, x]));
  return Pi(
    x,
    Const("Obj"),
    Pi(y, Const("Obj"), Arrow(Eq(app(f, Var(x)), app(f, Var(y))), Eq(Var(x), Var(y))))
  );
}
function surjectivePi(f) {
  const taken = freeVars(f);
  const y = freshName("y", taken);
  const x = freshName("x", /* @__PURE__ */ new Set([...taken, y]));
  return Pi(y, Const("Obj"), Exists(x, Const("Obj"), Eq(app(f, Var(x)), Var(y))));
}
function whnfStep(e) {
  if (e.k === "app") {
    const { head, args } = unfoldApp(e);
    if (head.k === "lam") {
      const reduced = subst(head.body, head.x, args[0]);
      return args.slice(1).reduce((f, a) => app(f, a), reduced);
    }
    if ((head.k === "const" || head.k === "var") && args.length === 1) {
      if (head.name === "Injective") return injectivePi(args[0]);
      if (head.name === "Surjective") return surjectivePi(args[0]);
      if (head.name === "Bijective") {
        return And(app(Const("Injective"), args[0]), app(Const("Surjective"), args[0]));
      }
    }
    if (head.k === "const") {
      if (head.name === "Not" && args.length === 1) return Arrow(args[0], False_);
      if (head.name === "Ne" && args.length === 2) return Not(Eq(args[0], args[1]));
      if (head.name === "Mem" && args.length === 2) {
        const criterion = memberOf(args[0], whnf(args[1]));
        if (criterion) return criterion;
      }
      if (head.name === "Subset" && args.length === 2) return subsetPi(args[0], args[1]);
      if (head.name === "Comp" && args.length === 3) {
        return app(args[0], app(args[1], args[2]));
      }
      const arith = ARITH[head.name];
      if (arith && args.length === 2) {
        const [l, r] = args.map(whnf);
        if (l.k === "lit" && r.k === "lit") return Lit(arith(l.n, r.n));
      }
      const compare = COMPARE[head.name];
      if (compare && args.length === 2) {
        const [l, r] = args.map(whnf);
        if (l.k === "lit" && r.k === "lit") return compare(l.n, r.n) ? True_ : False_;
      }
      const boolOp = BOOL_OPS[head.name];
      if (boolOp && args.length === 2) {
        const l = asBool(whnf(args[0]));
        const r = asBool(whnf(args[1]));
        if (l !== null && r !== null) return Const(boolOp(l, r) ? "true" : "false");
      }
      if (head.name === "not" && args.length === 1) {
        const b = asBool(whnf(args[0]));
        if (b !== null) return Const(b ? "false" : "true");
      }
    }
  }
  return null;
}
function whnf(e) {
  let current = e;
  for (let fuel = 0; fuel < 1e3; fuel++) {
    const next = whnfStep(current);
    if (!next) return current;
    current = next;
  }
  return current;
}
function normalize(e) {
  const head = whnf(e);
  switch (head.k) {
    case "app": {
      const fn = normalize(head.fn);
      const arg = normalize(head.arg);
      const rebuilt = { k: "app", fn, arg };
      const stepped = whnfStep(rebuilt);
      return stepped ? normalize(stepped) : rebuilt;
    }
    case "lam":
      return Lam(head.x, head.dom ? normalize(head.dom) : null, normalize(head.body));
    case "pi":
      return Pi(head.x, normalize(head.dom), normalize(head.body), head.imp);
    default:
      return head;
  }
}
function alphaEq(a, b, ren) {
  if (a.k !== b.k) return false;
  switch (a.k) {
    case "var":
      return (ren.get(a.name) ?? a.name) === b.name;
    case "const":
      return a.name === b.name;
    case "mvar":
      return a.id === b.id;
    case "lit":
      return a.n === b.n;
    case "sort":
      return a.s === b.s;
    case "app": {
      const other = b;
      return alphaEq(a.fn, other.fn, ren) && alphaEq(a.arg, other.arg, ren);
    }
    case "lam": {
      const other = b;
      if (!!a.dom !== !!other.dom) return false;
      if (a.dom && other.dom && !alphaEq(a.dom, other.dom, ren)) return false;
      return alphaEq(a.body, other.body, new Map(ren).set(a.x, other.x));
    }
    case "pi": {
      const other = b;
      if (!alphaEq(a.dom, other.dom, ren)) return false;
      return alphaEq(a.body, other.body, new Map(ren).set(a.x, other.x));
    }
  }
}
function defEq(a, b) {
  if (alphaEq(a, b, /* @__PURE__ */ new Map())) return true;
  return alphaEq(normalize(a), normalize(b), /* @__PURE__ */ new Map());
}
class Metas {
  next = 0;
  assignments = /* @__PURE__ */ new Map();
  fresh() {
    return MVar(this.next++);
  }
  resolve(e) {
    return instantiate(e, this.assignments);
  }
  assign(id, value) {
    this.assignments.set(id, value);
  }
}
function unify(a, b, metas) {
  const l = metas.resolve(a);
  const r = metas.resolve(b);
  if (l.k === "mvar") {
    if (r.k === "mvar" && r.id === l.id) return true;
    if (metaVars(r).has(l.id)) return false;
    metas.assign(l.id, r);
    return true;
  }
  if (r.k === "mvar") return unify(r, l, metas);
  if (l.k === "app" && r.k === "app") {
    if (unify(l.fn, r.fn, metas) && unify(l.arg, r.arg, metas)) return true;
  }
  if (l.k === r.k) {
    switch (l.k) {
      case "const":
        return l.name === r.name;
      case "var":
        return l.name === r.name;
      case "lit":
        return l.n === r.n;
      case "sort":
        return l.s === r.s;
      case "pi": {
        const other = r;
        if (!unify(l.dom, other.dom, metas)) return false;
        const shared = Var(freshName(l.x, freeVars(other.body, freeVars(l.body))));
        return unify(subst(l.body, l.x, shared), subst(other.body, other.x, shared), metas);
      }
      case "lam": {
        const other = r;
        const shared = Var(freshName(l.x, freeVars(other.body, freeVars(l.body))));
        return unify(subst(l.body, l.x, shared), subst(other.body, other.x, shared), metas);
      }
    }
  }
  const ln = normalize(l);
  const rn = normalize(r);
  if (alphaEq(ln, rn, /* @__PURE__ */ new Map())) return true;
  if ((ln.k === "app" || ln.k === "pi") && (rn.k === "app" || rn.k === "pi")) {
    if (ln.k === "pi" && rn.k === "pi") {
      if (!unify(ln.dom, rn.dom, metas)) return false;
      const shared = Var(freshName(ln.x, freeVars(rn.body, freeVars(ln.body))));
      return unify(subst(ln.body, ln.x, shared), subst(rn.body, rn.x, shared), metas);
    }
    if (ln.k === "app" && rn.k === "app") {
      return unify(ln.fn, rn.fn, metas) && unify(ln.arg, rn.arg, metas);
    }
  }
  return false;
}

const KEYWORDS = /* @__PURE__ */ new Set([
  "theorem",
  "lemma",
  "example",
  "def",
  "by",
  "fun",
  "have",
  "show",
  "from",
  "with",
  "at",
  "let",
  "match",
  "do",
  "then",
  "else",
  "if"
]);
const TACTICS = /* @__PURE__ */ new Set([
  "intro",
  "intros",
  "exact",
  "apply",
  "refine",
  "assumption",
  "constructor",
  "left",
  "right",
  "exfalso",
  "trivial",
  "rfl",
  "decide",
  "norm_num",
  "rcases",
  "obtain",
  "cases",
  "induction",
  "rw",
  "use",
  "by_contra",
  "tauto",
  "have",
  "show",
  "specialize",
  "case"
]);
const TYPE_NAMES = /* @__PURE__ */ new Set([
  "Prop",
  "Type",
  "True",
  "False",
  "Nat",
  "Bool",
  "ℕ",
  "Set",
  "Obj",
  "true",
  "false"
]);
const SYMBOLS = [
  "⁻¹'",
  "''",
  "<->",
  "?_",
  "<;>",
  "&&",
  "||",
  ":=",
  "=>",
  "->",
  "<-",
  "/\\",
  "\\/",
  "≠",
  "≤",
  "≥",
  "→",
  "←",
  "↔",
  "∧",
  "∨",
  "¬",
  "∀",
  "∃",
  "⟨",
  "⟩",
  "⊢",
  "∘",
  "·",
  "∈",
  "∉",
  "⊆",
  "⊂",
  "∪",
  "∩",
  "∅",
  "𝒫",
  "⋃",
  "⋂",
  "\\",
  "×",
  "(",
  ")",
  "[",
  "]",
  "{",
  "}",
  ",",
  ":",
  "|",
  "+",
  "-",
  "*",
  "^",
  "%",
  "/",
  "=",
  "<",
  ">",
  ";",
  "@",
  "_",
  ".",
  "!",
  "&"
];
const IDENT_START = /[A-Za-zα-ωΑ-Ω_ℕℤℚℝ]/;
const IDENT_BODY = /[A-Za-z0-9α-ωΑ-Ω_'!?₀-₉ℕℤℚℝ]/;
function tokenize(source) {
  const tokens = [];
  let i = 0;
  let line = 1;
  let lineStart = 0;
  const push = (kind, start, end) => {
    tokens.push({
      kind,
      text: source.slice(start, end),
      start,
      end,
      line,
      col: start - lineStart + 1
    });
  };
  while (i < source.length) {
    const ch = source[i];
    if (ch === "\n") {
      push("space", i, i + 1);
      i += 1;
      line += 1;
      lineStart = i;
      continue;
    }
    if (ch === " " || ch === "	" || ch === "\r") {
      const start = i;
      while (i < source.length && (source[i] === " " || source[i] === "	" || source[i] === "\r")) {
        i += 1;
      }
      push("space", start, i);
      continue;
    }
    if (ch === "-" && source[i + 1] === "-") {
      const start = i;
      while (i < source.length && source[i] !== "\n") i += 1;
      push("comment", start, i);
      continue;
    }
    if (ch === "/" && source[i + 1] === "-") {
      const start = i;
      const startLine = line;
      i += 2;
      while (i < source.length && !(source[i] === "-" && source[i + 1] === "/")) {
        if (source[i] === "\n") {
          line += 1;
          lineStart = i + 1;
        }
        i += 1;
      }
      i = Math.min(i + 2, source.length);
      const saved = line;
      line = startLine;
      push("comment", start, i);
      line = saved;
      continue;
    }
    if (/[0-9]/.test(ch)) {
      const start = i;
      while (i < source.length && /[0-9]/.test(source[i])) i += 1;
      push("number", start, i);
      continue;
    }
    if (IDENT_START.test(ch)) {
      const start = i;
      while (i < source.length && IDENT_BODY.test(source[i])) i += 1;
      while (source[i] === "." && i + 1 < source.length && (IDENT_START.test(source[i + 1]) || /[0-9]/.test(source[i + 1]))) {
        i += 1;
        while (i < source.length && IDENT_BODY.test(source[i])) i += 1;
      }
      const text = source.slice(start, i);
      const kind = text === "sorry" ? "sorry" : KEYWORDS.has(text) ? "keyword" : TACTICS.has(text) ? "tactic" : "ident";
      push(kind, start, i);
      continue;
    }
    const symbol = SYMBOLS.find((s) => source.startsWith(s, i));
    if (symbol) {
      push("symbol", i, i + symbol.length);
      i += symbol.length;
      continue;
    }
    push("symbol", i, i + 1);
    i += 1;
  }
  return tokens;
}
class ParseError extends Error {
  constructor(message, line, col) {
    super(message);
    this.line = line;
    this.col = col;
  }
}
const NORMALISED = {
  "->": "→",
  "<-": "←",
  "<->": "↔",
  "/\\": "∧",
  "\\/": "∨"
};
class Parser {
  constructor(tokens) {
    this.tokens = tokens;
  }
  pos = 0;
  static of(tokens) {
    return new Parser(tokens.filter((t) => t.kind !== "space" && t.kind !== "comment"));
  }
  peek(offset = 0) {
    return this.tokens[this.pos + offset];
  }
  text(offset = 0) {
    const token = this.peek(offset);
    if (!token) return "";
    return NORMALISED[token.text] ?? token.text;
  }
  next() {
    const token = this.tokens[this.pos];
    if (!token) this.fail("unexpected end of input");
    this.pos += 1;
    return token;
  }
  at(...texts) {
    return texts.includes(this.text());
  }
  eat(...texts) {
    if (this.at(...texts)) {
      this.pos += 1;
      return true;
    }
    return false;
  }
  expect(text) {
    if (!this.at(text)) this.fail(`expected '${text}'`);
    return this.next();
  }
  fail(message) {
    const token = this.peek() ?? this.tokens[this.tokens.length - 1];
    const found = this.peek() ? `, found '${this.peek().text}'` : "";
    throw new ParseError(`${message}${found}`, token?.line ?? 1, token?.col ?? 1);
  }
  atEnd() {
    return this.pos >= this.tokens.length;
  }
  // --- terms ---------------------------------------------------------------
  term() {
    return this.iff();
  }
  iff() {
    let left = this.arrow();
    while (this.eat("↔")) left = Iff(left, this.arrow());
    return left;
  }
  arrow() {
    const left = this.disjunction();
    if (this.eat("→")) return Arrow(left, this.arrow());
    return left;
  }
  disjunction() {
    const left = this.conjunction();
    if (this.eat("∨")) return Or(left, this.disjunction());
    if (this.eat("||")) return app(Const("or"), left, this.disjunction());
    return left;
  }
  conjunction() {
    const left = this.negation();
    if (this.eat("∧")) return And(left, this.conjunction());
    if (this.eat("&&")) return app(Const("and"), left, this.conjunction());
    return left;
  }
  negation() {
    if (this.eat("¬")) return Not(this.negation());
    return this.relation();
  }
  relation() {
    const left = this.additive();
    if (this.eat("=")) return Eq(left, this.additive());
    if (this.eat("≠")) return Not(Eq(left, this.additive()));
    if (this.eat("<")) return app(Const("Nat.lt"), left, this.additive());
    if (this.eat("≤")) return app(Const("Nat.le"), left, this.additive());
    if (this.eat(">")) return app(Const("Nat.lt"), this.additive(), left);
    if (this.eat("≥")) return app(Const("Nat.le"), this.additive(), left);
    if (this.eat("∈")) return app(Const("Mem"), left, this.additive());
    if (this.eat("∉")) return Not(app(Const("Mem"), left, this.additive()));
    if (this.eat("⊆") || this.eat("⊂")) return app(Const("Subset"), left, this.additive());
    return left;
  }
  additive() {
    let left = this.multiplicative();
    for (; ; ) {
      if (this.eat("+")) left = app(Const("Nat.add"), left, this.multiplicative());
      else if (this.eat("-")) left = app(Const("Nat.sub"), left, this.multiplicative());
      else if (this.eat("∪")) left = app(Const("Union"), left, this.multiplicative());
      else return left;
    }
  }
  multiplicative() {
    let left = this.setImage();
    for (; ; ) {
      if (this.eat("*")) left = app(Const("Nat.mul"), left, this.setImage());
      else if (this.eat("/")) left = app(Const("Nat.div"), left, this.setImage());
      else if (this.eat("%")) left = app(Const("Nat.mod"), left, this.setImage());
      else if (this.eat("×")) left = Prod(left, this.setImage());
      else if (this.eat("∩")) left = app(Const("Inter"), left, this.setImage());
      else if (this.eat("\\")) left = app(Const("Sdiff"), left, this.setImage());
      else return left;
    }
  }
  /** `f '' S` and `f ⁻¹' U`, which bind tighter than the set operations. */
  setImage() {
    let left = this.power();
    for (; ; ) {
      if (this.eat("''")) left = Image(left, this.power());
      else if (this.eat("⁻¹'")) left = Preimage(left, this.power());
      else return left;
    }
  }
  power() {
    const left = this.application();
    if (this.eat("^")) return app(Const("Nat.pow"), left, this.power());
    if (this.eat("∘")) return Comp(left, this.power());
    return left;
  }
  application() {
    if (this.eat("!")) return app(Const("not"), this.application());
    let head = this.fields(this.atom());
    while (this.startsAtom()) head = app(head, this.fields(this.atom()));
    return head;
  }
  /**
   * `(h hx).left`: dot notation on a term. A field written after a name is part
   * of that name to the tokeniser, so what is left to handle here is the field
   * taken from a bracketed term.
   */
  fields(head) {
    let current = head;
    while (this.text() === ".") {
      const field = this.peek(1);
      if (!field || !["ident", "number", "tactic"].includes(field.kind)) return current;
      this.next();
      this.next();
      current = app(Const("_field"), current, Const(field.text));
    }
    return current;
  }
  startsAtom() {
    const token = this.peek();
    if (!token) return false;
    if (token.kind === "ident" || token.kind === "number" || token.kind === "sorry") return true;
    if (token.kind === "keyword") return token.text === "fun";
    if (token.kind === "tactic") return true;
    return ["(", "{", "⟨", "¬", "!", "∀", "∃", "_", "?_", "@", "∅", "𝒫", "⋃", "⋂"].includes(
      this.text()
    );
  }
  atom() {
    const token = this.peek();
    if (!token) this.fail("expected a term");
    if (this.eat("(")) {
      const inner = this.term();
      if (this.at(",")) {
        const parts = [inner];
        while (this.eat(",")) parts.push(this.term());
        this.expect(")");
        return parts.reduce((acc, part) => Pair(acc, part));
      }
      this.expect(")");
      return inner;
    }
    if (this.eat("{")) {
      const parts = [];
      if (!this.at("}")) {
        do {
          parts.push(this.term());
        } while (this.eat(","));
      }
      this.expect("}");
      if (parts.length === 0) return Const("Empty");
      return parts.slice(0, -1).reduceRight((acc, part) => Insert(part, acc), Singleton(parts[parts.length - 1]));
    }
    if (this.eat("⟨")) {
      const parts = [];
      if (!this.at("⟩")) {
        do {
          parts.push(this.term());
        } while (this.eat(","));
      }
      this.expect("⟩");
      return parts.reduceRight((acc, part) => app(Const("_anon"), part, acc));
    }
    if (this.eat("fun")) {
      const binders = this.binderGroup();
      if (!this.eat("=>")) this.expect("=>");
      const body = this.term();
      return binders.reduceRight((acc, b) => Lam(b.name, b.type, acc), body);
    }
    if (this.eat("∀")) {
      const binders = this.binderGroup();
      this.expect(",");
      const body = this.term();
      return binders.reduceRight(
        (acc, b) => Pi(b.name, b.type ?? Const("Nat"), acc, b.implicit),
        body
      );
    }
    if (this.eat("∃")) {
      const binders = this.binderGroup();
      this.expect(",");
      const body = this.term();
      return binders.reduceRight((acc, b) => Exists(b.name, b.type ?? Const("Nat"), acc), body);
    }
    if (this.eat("¬")) return Not(this.negation());
    if (this.at("⋃") || this.at("⋂")) {
      const big = this.next().text;
      const index = this.next().text;
      this.expect("∈");
      const over = this.additive();
      this.expect(",");
      const body = this.term();
      const family = Lam(index, Const("Obj"), body);
      return big === "⋃" ? Iunion(over, family) : Iinter(over, family);
    }
    if (this.eat("∅")) return Const("Empty");
    if (this.eat("𝒫")) return app(Const("Powerset"), this.atom());
    if (this.at("_") || this.at("?_")) {
      this.next();
      return Const("_hole");
    }
    if (this.eat("@")) return this.atom();
    this.next();
    if (token.kind === "number") return Lit(Number(token.text));
    if (token.kind === "sorry") return Const("sorryAx");
    if (token.text === "Prop") return Sort("Prop");
    if (token.text === "Type") return Sort("Type");
    if (token.text === "ℕ") return Const("Nat");
    if (token.text === "succ") return Const("Nat.succ");
    if (TYPE_NAMES.has(token.text)) return Const(token.text);
    if (token.kind === "ident" || token.kind === "tactic") return Var(token.text);
    this.fail("expected a term");
  }
  /** `(x y : T)`, `{x : T}`, or a bare run of names sharing one `: T`. */
  binderGroup() {
    const binders = [];
    for (; ; ) {
      if (this.at("(") || this.at("{")) {
        const implicit = this.text() === "{";
        this.next();
        const names = [];
        while (this.peek() && !this.at(":") && !this.at(")") && !this.at("}")) {
          names.push(this.next().text);
        }
        let type = null;
        if (this.eat(":")) type = this.term();
        this.expect(implicit ? "}" : ")");
        names.forEach((name) => binders.push({ name, type, implicit }));
        continue;
      }
      const token = this.peek();
      if (token && (token.kind === "ident" || this.at("_"))) {
        const names = [];
        while (this.peek() && (this.peek().kind === "ident" || this.at("_"))) {
          names.push(this.next().text);
        }
        let type = null;
        if (this.eat(":")) type = this.term();
        names.forEach((name) => binders.push({ name, type, implicit: false }));
        continue;
      }
      break;
    }
    if (binders.length === 0) this.fail("expected a binder");
    return binders;
  }
}
function parseTerm(tokens) {
  const parser = Parser.of(tokens);
  const term = parser.term();
  if (!parser.atEnd()) {
    const rest = tokens.filter((t) => t.kind !== "space" && t.kind !== "comment");
    throw new ParseError("unexpected trailing input", rest[0]?.line ?? 1, rest[0]?.col ?? 1);
  }
  return term;
}
function parseTermText(text) {
  return parseTerm(tokenize(text));
}
function parseTacticBlock(lines) {
  const steps = [];
  let i = 0;
  while (i < lines.length) {
    const current = lines[i];
    const owned = [];
    let j = i + 1;
    while (j < lines.length && lines[j].indent > current.indent) {
      owned.push(lines[j]);
      j += 1;
    }
    const head = current.tokens[0];
    const focus = head.text === "·" || head.text === "." || head.text === "case";
    if (!focus && current.tokens.some((t) => t.text === ";")) {
      const segments = [[]];
      current.tokens.forEach((token) => {
        if (token.text === ";") segments.push([]);
        else segments[segments.length - 1].push(token);
      });
      const filled = segments.filter((segment) => segment.length > 0);
      filled.forEach((segment, index) => {
        const last = index === filled.length - 1;
        steps.push({
          name: segment[0].text,
          args: segment.slice(1),
          line: current.line,
          col: segment[0].col,
          children: last ? parseTacticBlock(owned) : [],
          focus: false
        });
      });
      i = j;
      continue;
    }
    const rest = current.tokens.slice(1);
    let inline = [];
    let args = rest;
    if (focus) {
      if (head.text === "case") {
        const arrow = rest.findIndex((t) => t.text === "=>");
        args = arrow >= 0 ? rest.slice(0, arrow) : rest;
        const tail = arrow >= 0 ? rest.slice(arrow + 1) : [];
        if (tail.length > 0) inline = [{ tokens: tail, line: current.line, indent: current.indent + 1 }];
      } else if (rest.length > 0) {
        inline = [{ tokens: rest, line: current.line, indent: current.indent + 1 }];
        args = [];
      }
    }
    const byIndex = args.findIndex((t) => t.text === "by");
    if (!focus && byIndex >= 0 && byIndex === args.length - 1 && owned.length > 0) {
      steps.push({
        name: head.text,
        args: args.slice(0, byIndex + 1),
        line: current.line,
        col: head.col,
        children: parseTacticBlock(owned),
        focus: false
      });
      i = j;
      continue;
    }
    steps.push({
      name: focus ? head.text === "case" ? "case" : "·" : head.text,
      args,
      line: current.line,
      col: head.col,
      children: focus ? parseTacticBlock([...inline, ...owned]) : parseTacticBlock(owned),
      focus
    });
    i = j;
  }
  return steps;
}
function toLines(tokens) {
  const byLine = /* @__PURE__ */ new Map();
  for (const token of tokens) {
    if (token.kind === "space" || token.kind === "comment") continue;
    const bucket = byLine.get(token.line);
    if (bucket) bucket.push(token);
    else byLine.set(token.line, [token]);
  }
  return [...byLine.entries()].map(([line, lineTokens]) => ({ tokens: lineTokens, line, indent: lineTokens[0].col })).filter((entry) => entry.tokens.length > 0).sort((a, b) => a.line - b.line);
}
function parseDeclaration(source) {
  const tokens = tokenize(source);
  const significant = tokens.filter((t) => t.kind !== "space" && t.kind !== "comment");
  if (significant.length === 0) throw new ParseError("nothing to prove", 1, 1);
  const keywordToken = significant[0];
  const keyword = keywordToken.text;
  if (!["theorem", "lemma", "example", "def"].includes(keyword)) {
    throw new ParseError(
      "a proof starts with 'theorem', 'lemma' or 'example'",
      keywordToken.line,
      keywordToken.col
    );
  }
  const assignIndex = significant.findIndex((t) => t.text === ":=");
  if (assignIndex < 0) {
    throw new ParseError("expected ':=' before the proof", keywordToken.line, keywordToken.col);
  }
  const headerTokens = significant.slice(1, assignIndex);
  Parser.of(headerTokens);
  const named = keyword !== "example" && headerTokens.length > 0 && headerTokens[0].kind === "ident";
  const name = named ? headerTokens[0].text : null;
  const bodyTokens = headerTokens.slice(named ? 1 : 0);
  let binders = [];
  const colonIndex = topLevelColon(bodyTokens);
  if (colonIndex > 0) {
    binders = Parser.of(bodyTokens.slice(0, colonIndex)).binderGroup();
  }
  const type = colonIndex >= 0 ? Parser.of(bodyTokens.slice(colonIndex + 1)).term() : Parser.of(bodyTokens).term();
  const proofTokens = tokens.filter((t) => t.start >= significant[assignIndex].end);
  const proofSignificant = proofTokens.filter((t) => t.kind !== "space" && t.kind !== "comment");
  if (proofSignificant.length === 0) {
    throw new ParseError(
      "the proof is empty",
      significant[assignIndex].line,
      significant[assignIndex].col
    );
  }
  if (proofSignificant[0].text === "by") {
    const after = proofTokens.filter((t) => t.start >= proofSignificant[0].end);
    const lines = toLines(after);
    if (lines.length === 0) {
      throw new ParseError(
        "'by' is not followed by any tactic",
        proofSignificant[0].line,
        proofSignificant[0].col
      );
    }
    return {
      keyword,
      name,
      binders,
      type,
      tactics: parseTacticBlock(lines),
      term: null,
      line: keywordToken.line
    };
  }
  return {
    keyword,
    name,
    binders,
    type,
    tactics: null,
    term: parseTerm(proofSignificant),
    line: keywordToken.line
  };
}
function topLevelColon(tokens) {
  let depth = 0;
  for (let i = 0; i < tokens.length; i++) {
    const text = tokens[i].text;
    if (text === "(" || text === "{" || text === "[" || text === "⟨") depth += 1;
    else if (text === ")" || text === "}" || text === "]" || text === "⟩") depth -= 1;
    else if (text === ":" && depth === 0) return i;
  }
  return -1;
}
const PREC = { iff: 20, arrow: 25, or: 30, and: 35, not: 40, rel: 50, add: 65, mul: 70, img: 80, app: 1024 };
const BINOP = {
  "Nat.add": { symbol: "+", prec: PREC.add },
  "Nat.sub": { symbol: "-", prec: PREC.add },
  "Nat.mul": { symbol: "*", prec: PREC.mul },
  "Nat.div": { symbol: "/", prec: PREC.mul },
  "Nat.mod": { symbol: "%", prec: PREC.mul },
  "Nat.pow": { symbol: "^", prec: PREC.mul },
  "Nat.lt": { symbol: "<", prec: PREC.rel },
  "Nat.le": { symbol: "≤", prec: PREC.rel },
  Mem: { symbol: "∈", prec: PREC.rel },
  Subset: { symbol: "⊆", prec: PREC.rel },
  Union: { symbol: "∪", prec: PREC.add },
  Inter: { symbol: "∩", prec: PREC.mul },
  Prod: { symbol: "×", prec: PREC.mul },
  Image: { symbol: "''", prec: PREC.img },
  Preimage: { symbol: "⁻¹'", prec: PREC.img },
  Comp: { symbol: "∘", prec: PREC.app - 1 },
  Sdiff: { symbol: "\\", prec: PREC.mul },
  and: { symbol: "&&", prec: PREC.and },
  or: { symbol: "||", prec: PREC.or },
  xor: { symbol: "^^", prec: PREC.or }
};
function pretty(e, prec = 0) {
  const wrap = (text, own) => own < prec ? `(${text})` : text;
  const iff = asIff(e);
  if (iff) {
    return wrap(
      `${pretty(iff[0], PREC.iff + 1)} ↔ ${pretty(iff[1], PREC.iff + 1)}`,
      PREC.iff
    );
  }
  const not = asNot(e);
  if (not) return wrap(`¬${pretty(not[0], PREC.not)}`, PREC.not);
  const boolNot = asConst(e, "not", 1);
  if (boolNot) return wrap(`!${pretty(boolNot[0], PREC.not)}`, PREC.not);
  const and = asAnd(e);
  if (and) {
    return wrap(`${pretty(and[0], PREC.and + 1)} ∧ ${pretty(and[1], PREC.and)}`, PREC.and);
  }
  const or = asOr(e);
  if (or) {
    return wrap(`${pretty(or[0], PREC.or + 1)} ∨ ${pretty(or[1], PREC.or)}`, PREC.or);
  }
  const eq = asEqPair(e);
  if (eq) {
    return wrap(`${pretty(eq[0], PREC.rel + 1)} = ${pretty(eq[1], PREC.rel + 1)}`, PREC.rel);
  }
  const exists = asExists(e);
  if (exists) {
    const domain = shouldPrintDomain(exists.dom) ? ` : ${pretty(exists.dom)}` : "";
    return wrap(`∃ ${exists.x}${domain}, ${pretty(exists.body)}`, PREC.iff);
  }
  const { head, args } = unfoldApp(e);
  if (head.k === "const" && head.name === "Pair" && args.length === 2) {
    return `(${pretty(args[0])}, ${pretty(args[1])})`;
  }
  const listed = asListedSet(e);
  if (listed) return `{${listed.map((part) => pretty(part)).join(", ")}}`;
  if (head.k === "const" && args.length === 1) {
    const property = { Injective: "Injective", Surjective: "Surjective", Bijective: "Bijective" }[head.name];
    if (property) return wrap(`${property} ${pretty(args[0], PREC.app + 1)}`, PREC.app);
  }
  if (head.k === "const" && (head.name === "Iunion" || head.name === "Iinter") && args.length === 2) {
    const family = args[1];
    const symbol = head.name === "Iunion" ? "⋃" : "⋂";
    if (family.k === "lam") {
      return wrap(
        `${symbol} ${family.x} ∈ ${pretty(args[0], PREC.add + 1)}, ${pretty(family.body)}`,
        PREC.iff - 1
      );
    }
  }
  if (head.k === "const" && head.name === "Powerset" && args.length === 1) {
    return wrap(`𝒫 ${pretty(args[0], PREC.app + 1)}`, PREC.app);
  }
  if (head.k === "const" && args.length === 2) {
    const binop = BINOP[head.name];
    if (binop) {
      return wrap(
        `${pretty(args[0], binop.prec + 1)} ${binop.symbol} ${pretty(args[1], binop.prec + 1)}`,
        binop.prec
      );
    }
  }
  switch (e.k) {
    case "var":
      return e.name;
    case "const":
      if (e.name === "Nat") return "ℕ";
      if (e.name === "Nat.succ") return "succ";
      return e.name === "Empty" ? "∅" : e.name;
    case "mvar":
      return `?m${e.id}`;
    case "lit":
      return String(e.n);
    case "sort":
      return e.s;
    case "app":
      return wrap(`${pretty(e.fn, PREC.app)} ${pretty(e.arg, PREC.app + 1)}`, PREC.app);
    case "lam": {
      const annotation = e.dom ? ` : ${pretty(e.dom)}` : "";
      return wrap(`fun ${e.x}${annotation} => ${pretty(e.body)}`, PREC.iff - 1);
    }
    case "pi": {
      if (isArrow(e)) {
        return wrap(
          `${pretty(e.dom, PREC.arrow + 1)} → ${pretty(e.body, PREC.arrow)}`,
          PREC.arrow
        );
      }
      const open = e.imp ? "{" : "(";
      const close = e.imp ? "}" : ")";
      return wrap(`∀ ${open}${e.x} : ${pretty(e.dom)}${close}, ${pretty(e.body)}`, PREC.iff - 1);
    }
  }
}
function asListedSet(e) {
  const parts = [];
  let current = e;
  for (; ; ) {
    const { head, args } = unfoldApp(current);
    if (head.k !== "const") return null;
    if (head.name === "Singleton" && args.length === 1) return [...parts, args[0]];
    if (head.name === "Insert" && args.length === 2) {
      parts.push(args[0]);
      current = args[1];
      continue;
    }
    return null;
  }
}
function asEqPair(e) {
  const args = unfoldApp(e);
  if (args.head.k === "const" && args.head.name === "Eq" && args.args.length === 2) {
    return [args.args[0], args.args[1]];
  }
  return null;
}
function shouldPrintDomain(dom) {
  return !(dom.k === "const" && dom.name === "Nat");
}

class ElabError extends Error {
}
const CONSTANT_TYPES = {
  True: Sort("Prop"),
  False: Sort("Prop"),
  Nat: Sort("Type"),
  Bool: Sort("Type"),
  true: Const("Bool"),
  false: Const("Bool"),
  Prop: Sort("Type")
};
const cache = /* @__PURE__ */ new Map();
function parseStatement(name, source) {
  const key = `${name} ${source}`;
  let parsed = cache.get(key);
  if (!parsed) {
    parsed = parseTermText(source);
    cache.set(key, parsed);
  }
  return parsed;
}
function buildEnv(lesson) {
  const available = entriesUpTo(lesson);
  const byName = new Map(available.map((entry) => [entry.name, entry]));
  return {
    lookup(name) {
      if (name in CONSTANT_TYPES) return CONSTANT_TYPES[name];
      const entry = byName.get(name);
      if (entry) return parseStatement(entry.name, entry.statement);
      const builtin = BUILTINS[name];
      return builtin === undefined ? null : parseStatement(name, builtin);
    },
    names() {
      return [...byName.keys(), ...Object.keys(CONSTANT_TYPES)].sort();
    },
    entries() {
      return available;
    }
  };
}
buildEnv();
function openImplicits(type, state) {
  let current = whnf(state.metas.resolve(type));
  while (current.k === "pi" && current.imp) {
    current = whnf(state.metas.resolve(subst(current.body, current.x, state.metas.fresh())));
  }
  return current;
}
function openImplicitsApplied(term, type, state) {
  let currentTerm = term;
  let currentType = whnf(state.metas.resolve(type));
  while (currentType.k === "pi" && currentType.imp) {
    const placeholder = state.metas.fresh();
    currentTerm = app(currentTerm, placeholder);
    currentType = whnf(
      state.metas.resolve(subst(currentType.body, currentType.x, placeholder))
    );
  }
  return [currentTerm, currentType];
}
const NUMERIC_FIELDS = {
  And: ["left", "right"],
  Iff: ["mp", "mpr"]
};
function headConstant(type) {
  const { head } = unfoldApp(type);
  return head.k === "const" ? head.name : null;
}
function projection(receiver, receiverType, field, state) {
  const [base, baseType] = openImplicitsApplied(receiver, receiverType, state);
  const namespaceName = headConstant(whnf(state.metas.resolve(baseType)));
  if (!namespaceName) return null;
  const resolvedField = /^[0-9]+$/.test(field) ? NUMERIC_FIELDS[namespaceName]?.[Number(field) - 1] : field;
  if (!resolvedField) return null;
  const lemmaType = state.env.lookup(`${namespaceName}.${resolvedField}`);
  if (!lemmaType) return null;
  let term = Const(`${namespaceName}.${resolvedField}`);
  let type = openImplicits(lemmaType, state);
  for (let guard = 0; guard < 8; guard++) {
    if (type.k !== "pi") return null;
    if (headConstant(state.metas.resolve(type.dom)) === namespaceName) {
      if (!unify(type.dom, baseType, state.metas)) return null;
      const applied = app(term, base);
      const result = subst(type.body, type.x, base);
      return [applied, openImplicits(result, state)];
    }
    const placeholder = state.metas.fresh();
    term = app(term, placeholder);
    type = openImplicits(subst(type.body, type.x, placeholder), state);
  }
  return null;
}
function lookupLocal(hyps, name) {
  for (let i = hyps.length - 1; i >= 0; i--) {
    if (hyps[i].name === name) return hyps[i];
  }
  return null;
}
function resolveName(name, state) {
  const local = lookupLocal(state.hyps, name);
  if (local) return [{ k: "var", name }, local.type];
  const global = state.env.lookup(name);
  if (global) return [Const(name), global];
  const parts = name.split(".");
  for (let cut = parts.length - 1; cut >= 1; cut--) {
    const prefix = parts.slice(0, cut).join(".");
    const local2 = lookupLocal(state.hyps, prefix);
    const lemma = local2 ? null : state.env.lookup(prefix);
    if (!local2 && !lemma) continue;
    let current = local2 ? [{ k: "var", name: prefix }, local2.type] : [Const(prefix), lemma];
    let path = prefix;
    for (const field of parts.slice(cut)) {
      const projected = projection(current[0], current[1], field, state);
      if (!projected) {
        throw new ElabError(
          `'${path}' has type ${pretty(state.metas.resolve(current[1]))}, which has no field '${field}'`
        );
      }
      current = projected;
      path = `${path}.${field}`;
    }
    return current;
  }
  const suggestion = suggest(name, state);
  throw new ElabError(`unknown identifier '${name}'${suggestion}`);
}
function suggest(name, state) {
  const candidates = [...state.hyps.map((h) => h.name), ...state.env.names()];
  const close = candidates.find(
    (c) => c.toLowerCase() === name.toLowerCase() || levenshtein(c, name) <= 2
  );
  return close ? ` (did you mean '${close}'?)` : "";
}
function levenshtein(a, b) {
  if (Math.abs(a.length - b.length) > 3) return 99;
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let previous = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const temporary = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, previous + (a[i - 1] === b[j - 1] ? 0 : 1));
      previous = temporary;
    }
  }
  return row[b.length];
}
function elaborate(term, expected, state) {
  const target = expected ? state.metas.resolve(expected) : null;
  if (term.k === "const" && term.name === "_hole") {
    const type = target ?? state.metas.fresh();
    const mvar = state.metas.fresh();
    state.holes.push({ mvar, type });
    return { term: mvar, type };
  }
  if (term.k === "const" && term.name === "sorryAx") {
    throw new ElabError("this proof still contains 'sorry'");
  }
  const anon = asConst(term, "_anon", 2);
  if (anon) {
    if (!target) throw new ElabError("cannot tell what ⟨…⟩ should build here");
    const shape = whnf(target);
    const conj = asConst(shape, "And", 2);
    if (conj) {
      const left = elaborate(anon[0], conj[0], state);
      const right = elaborate(anon[1], conj[1], state);
      return { term: app(Const("And.intro"), left.term, right.term), type: target };
    }
    const iff = asConst(shape, "Iff", 2);
    if (iff) {
      const forward = elaborate(anon[0], { k: "pi", x: "_", dom: iff[0], body: iff[1], imp: false }, state);
      const backward = elaborate(anon[1], { k: "pi", x: "_", dom: iff[1], body: iff[0], imp: false }, state);
      return { term: app(Const("Iff.intro"), forward.term, backward.term), type: target };
    }
    const exists = asConst(shape, "Exists", 2);
    if (exists) {
      const witness = elaborate(anon[0], exists[0], state);
      const property = elaborate(anon[1], app(exists[1], witness.term), state);
      return {
        term: app(Const("Exists.intro"), witness.term, property.term),
        type: target
      };
    }
    throw new ElabError(`⟨…⟩ does not build a proof of ${pretty(target)}`);
  }
  if (term.k === "lam") {
    let domain = term.dom;
    let codomain = null;
    if (target) {
      const shape = whnf(target);
      if (shape.k !== "pi") throw new ElabError(`'fun' does not prove ${pretty(target)}`);
      domain = domain ?? shape.dom;
      codomain = subst(shape.body, shape.x, { k: "var", name: term.x });
    }
    if (!domain) throw new ElabError(`cannot infer the type of '${term.x}'`);
    state.hyps.push({ name: term.x, type: domain });
    const body = elaborate(term.body, codomain, state);
    state.hyps.pop();
    return {
      term: { k: "lam", x: term.x, dom: domain, body: body.term },
      type: { k: "pi", x: term.x, dom: domain, body: body.type, imp: false }
    };
  }
  const inferred = infer(term, state);
  if (target) {
    const opened = openImplicits(inferred.type, state);
    if (!unify(opened, target, state.metas)) {
      throw new ElabError(
        `type mismatch
  this term has type  ${pretty(state.metas.resolve(inferred.type))}
  but it should prove ${pretty(target)}`
      );
    }
    return { term: inferred.term, type: target };
  }
  return inferred;
}
function fieldOf(receiver, field, state) {
  if (field.k !== "const") throw new ElabError("a field has to be a name");
  const base = infer(receiver, state);
  const projected = projection(base.term, base.type, field.name, state);
  if (!projected) {
    throw new ElabError(
      `this term has type ${pretty(state.metas.resolve(base.type))}, which has no field '${field.name}'`
    );
  }
  return { term: projected[0], type: projected[1] };
}
function infer(term, state) {
  switch (term.k) {
    case "var": {
      const [resolved, type] = resolveName(term.name, state);
      return { term: resolved, type };
    }
    case "const": {
      const type = state.env.lookup(term.name);
      if (!type) throw new ElabError(`unknown constant '${term.name}'`);
      return { term, type };
    }
    case "lit":
      return { term, type: Const("Nat") };
    case "sort":
      return { term, type: Sort("Type") };
    case "mvar":
      return { term, type: state.metas.fresh() };
    case "pi":
      return { term, type: Sort("Prop") };
    case "lam":
      throw new ElabError("cannot infer the type of this function; give the goal first");
    case "app": {
      const { head, args } = unfoldApp(term);
      const dotted = head.k === "const" && head.name === "_field" && args.length >= 2;
      let current = dotted ? fieldOf(args[0], args[1], state) : infer(head, state);
      for (const arg of dotted ? args.slice(2) : args) {
        let type = openImplicits(current.type, state);
        if (type.k !== "pi") {
          throw new ElabError(
            `${pretty(state.metas.resolve(current.term))} takes no more arguments, but was given one`
          );
        }
        const argument = elaborate(arg, type.dom, state);
        current = {
          term: app(current.term, argument.term),
          type: subst(type.body, type.x, argument.term)
        };
      }
      return current;
    }
  }
}
function elabTerm(goal, term, expected, metas, env) {
  const state = { metas, env, holes: [], hyps: [...goal.hyps] };
  const result = elaborate(term, expected, state);
  return { term: result.term, type: metas.resolve(result.type), holes: state.holes };
}
function applyTerm(goal, term, metas, env) {
  const state = { metas, env, holes: [], hyps: [...goal.hyps] };
  const start = infer(term, state);
  const pending = [];
  let type = start.type;
  for (let depth = 0; depth <= 8; depth++) {
    const snapshot = new Map(metas.assignments);
    if (unify(openImplicits(type, state), goal.target, metas)) {
      return {
        ok: true,
        goals: pending.filter((hole) => hole.mvar.k === "mvar" && !metas.assignments.has(hole.mvar.id)).map((hole) => metas.resolve(hole.type))
      };
    }
    metas.assignments.clear();
    snapshot.forEach((value, key) => metas.assign(key, value));
    const opened = openImplicits(type, state);
    if (opened.k !== "pi") break;
    const placeholder = metas.fresh();
    pending.push({ mvar: placeholder, type: opened.dom });
    type = subst(opened.body, opened.x, placeholder);
  }
  return { goals: [], ok: false };
}

class TacticError extends Error {
  constructor(message, line) {
    super(message);
    this.line = line;
  }
}
function fail(step, message) {
  throw new TacticError(message, step.line);
}
function requireGoal(state, step) {
  if (state.goals.length === 0) fail(step, "no goals left to prove");
  return state.goals[0];
}
function replaceGoal(state, ...goals) {
  state.goals = [...goals, ...state.goals.slice(1)];
}
function withHyps(goal, hyps, target, tag) {
  return { hyps, target, tag };
}
function argTerm(step, tokens = step.args) {
  if (tokens.length === 0) fail(step, `'${step.name}' needs an argument`);
  try {
    return parseTerm(tokens);
  } catch (error) {
    if (error instanceof ParseError) fail(step, error.message);
    throw error;
  }
}
function lookupHyp(goal, name) {
  for (let i = goal.hyps.length - 1; i >= 0; i--) {
    if (goal.hyps[i].name === name) return goal.hyps[i];
  }
  return null;
}
function lookup(goal, name, step) {
  const found = lookupHyp(goal, name);
  if (!found) fail(step, `unknown hypothesis '${name}'`);
  return found;
}
function withoutHyp(goal, name) {
  return goal.hyps.filter((h) => h.name !== name);
}
function asPi(target) {
  const head = whnf(target);
  return head.k === "pi" ? head : null;
}
function nest(parts) {
  return parts.length > 2 ? { k: "tuple", parts: [parts[0], nest(parts.slice(1))] } : { k: "tuple", parts };
}
function parsePattern(tokens, step) {
  let pos = 0;
  const parseAlt = () => {
    const parts = [parseAtom()];
    while (tokens[pos]?.text === "|") {
      pos += 1;
      parts.push(parseAtom());
    }
    return parts.length === 1 ? parts[0] : { k: "alt", parts };
  };
  const parseAtom = () => {
    const token = tokens[pos];
    if (!token) fail(step, "the pattern is incomplete");
    if (token.text === "⟨") {
      pos += 1;
      const parts = [];
      while (tokens[pos] && tokens[pos].text !== "⟩") {
        parts.push(parseAlt());
        if (tokens[pos]?.text === ",") pos += 1;
      }
      if (tokens[pos]?.text !== "⟩") fail(step, "the pattern is missing a closing ⟩");
      pos += 1;
      return nest(parts);
    }
    pos += 1;
    return { k: "name", name: token.text };
  };
  const pattern = parseAlt();
  if (pos !== tokens.length) fail(step, "unexpected text after the pattern");
  return pattern;
}
function destructure(goal, hyp, pattern, step) {
  const base = withoutHyp(goal, hyp.name);
  if (pattern.k === "name") {
    return [withHyps(goal, [...base, { name: pattern.name, type: hyp.type }], goal.target, goal.tag)];
  }
  if (pattern.k === "alt") {
    const disjunction = asOr(whnf(hyp.type));
    if (!disjunction) {
      fail(
        step,
        `'${hyp.name}' has type ${pretty(hyp.type)}, which is not a disjunction, so it cannot be split with '|'`
      );
    }
    if (pattern.parts.length !== 2) fail(step, "a disjunction splits into exactly two cases");
    const tags = ["inl", "inr"];
    return pattern.parts.flatMap((part, index) => {
      const branch = withHyps(
        goal,
        [...base, { name: hyp.name, type: disjunction[index] }],
        goal.target,
        tags[index]
      );
      const branchHyp = branch.hyps[branch.hyps.length - 1];
      return destructure(branch, branchHyp, part, step).map((g) => ({ ...g, tag: tags[index] }));
    });
  }
  const criterion = whnf(hyp.type);
  const conjunction = asAnd(criterion);
  const equivalence = asIff(criterion);
  const existential = asExists(criterion);
  let parts;
  let names;
  if (conjunction || equivalence) {
    const pair = conjunction ?? [
      Arrow(equivalence[0], equivalence[1]),
      Arrow(equivalence[1], equivalence[0])
    ];
    if (pattern.parts.length !== 2) {
      fail(step, `'${hyp.name}' splits into exactly two parts`);
    }
    parts = pair;
    names = pattern.parts.map((p) => p.k === "name" ? p.name : `${hyp.name}✝`);
  } else if (existential) {
    if (pattern.parts.length !== 2) {
      fail(step, `an existential splits into a witness and a proof: ⟨w, hw⟩`);
    }
    const witness = pattern.parts[0].k === "name" ? pattern.parts[0].name : "w";
    parts = [existential.dom, subst(existential.body, existential.x, Var(witness))];
    names = [witness, pattern.parts[1].k === "name" ? pattern.parts[1].name : `${hyp.name}✝`];
  } else {
    fail(
      step,
      `'${hyp.name}' has type ${pretty(hyp.type)}, which cannot be taken apart with ⟨…⟩`
    );
  }
  let goals = [
    withHyps(
      goal,
      [...base, ...names.map((name, index) => ({ name, type: parts[index] }))],
      goal.target,
      goal.tag
    )
  ];
  pattern.parts.forEach((part, index) => {
    if (part.k === "name") return;
    goals = goals.flatMap((current) => {
      const piece = current.hyps.find((h) => h.name === names[index]);
      return piece ? destructure(current, piece, part, step) : [current];
    });
  });
  return goals;
}
function atomsOf(e, acc) {
  const connective = asAnd(e) ?? asOr(e) ?? asIff(e) ?? (asNot(e) ? [asNot(e)[0]] : null);
  if (connective) {
    connective.forEach((part) => atomsOf(part, acc));
    return;
  }
  if (e.k === "pi" && !freeVars(e.body).has(e.x)) {
    atomsOf(e.dom, acc);
    atomsOf(e.body, acc);
    return;
  }
  if (e.k === "const" && (e.name === "True" || e.name === "False")) return;
  if (!acc.some((a) => defEq(a, e))) acc.push(e);
}
function evaluate(e, atoms, bits) {
  const conjunction = asAnd(e);
  if (conjunction) return evaluate(conjunction[0], atoms, bits) && evaluate(conjunction[1], atoms, bits);
  const disjunction = asOr(e);
  if (disjunction) return evaluate(disjunction[0], atoms, bits) || evaluate(disjunction[1], atoms, bits);
  const equivalence = asIff(e);
  if (equivalence) return evaluate(equivalence[0], atoms, bits) === evaluate(equivalence[1], atoms, bits);
  const negation = asNot(e);
  if (negation) return !evaluate(negation[0], atoms, bits);
  if (e.k === "pi" && !freeVars(e.body).has(e.x)) {
    return !evaluate(e.dom, atoms, bits) || evaluate(e.body, atoms, bits);
  }
  if (e.k === "const" && e.name === "True") return true;
  if (e.k === "const" && e.name === "False") return false;
  const index = atoms.findIndex((a) => defEq(a, e));
  return index >= 0 ? (bits & 1 << index) !== 0 : false;
}
function isTautology(goal) {
  const propositions = [...goal.hyps.filter((h) => !isTypeLike(h.type)).map((h) => h.type), goal.target];
  const atoms = [];
  propositions.forEach((p) => atomsOf(p, atoms));
  if (atoms.length > 14) return false;
  for (let bits = 0; bits < 1 << atoms.length; bits++) {
    const premises = propositions.slice(0, -1).every((p) => evaluate(p, atoms, bits));
    if (premises && !evaluate(goal.target, atoms, bits)) return false;
  }
  return true;
}
function isTypeLike(type) {
  return type.k === "sort" || type.k === "const" && ["Nat", "Bool", "Type"].includes(type.name);
}
function matchPattern(pattern, term, assign) {
  const shape = instantiate(pattern, assign);
  if (shape.k === "mvar") {
    const next = new Map(assign);
    next.set(shape.id, term);
    return next;
  }
  if (shape.k === "app" && term.k === "app") {
    const fn = matchPattern(shape.fn, term.fn, assign);
    if (!fn) return null;
    return matchPattern(shape.arg, term.arg, fn);
  }
  if (metaVars(shape).size > 0) return null;
  return defEq(shape, term) ? assign : null;
}
function findInstance(target, pattern) {
  const here = matchPattern(pattern, target, /* @__PURE__ */ new Map());
  if (here) return here;
  switch (target.k) {
    case "app":
      return findInstance(target.fn, pattern) ?? findInstance(target.arg, pattern);
    case "lam":
      return findInstance(target.body, pattern);
    case "pi":
      return findInstance(target.dom, pattern) ?? findInstance(target.body, pattern);
    default:
      return null;
  }
}
function rewrite(target, from, to) {
  if (defEq(target, from)) return { result: to, changed: true };
  switch (target.k) {
    case "app": {
      const fn = rewrite(target.fn, from, to);
      const arg = rewrite(target.arg, from, to);
      return {
        result: { k: "app", fn: fn.result, arg: arg.result },
        changed: fn.changed || arg.changed
      };
    }
    case "lam": {
      const body = rewrite(target.body, from, to);
      return { result: { ...target, body: body.result }, changed: body.changed };
    }
    case "pi": {
      const dom = rewrite(target.dom, from, to);
      const body = rewrite(target.body, from, to);
      return {
        result: { ...target, dom: dom.result, body: body.result },
        changed: dom.changed || body.changed
      };
    }
    default:
      return { result: target, changed: false };
  }
}
function runTactic(state, step) {
  const name = step.name;
  const introduced = tacticLesson(name);
  if (state.lesson !== undefined && introduced !== undefined && introduced > state.lesson) {
    fail(step, `'${name}' is a tactic the course has not reached yet`);
  }
  if (name === "·" || name === "case") {
    runFocus(state, step);
    return;
  }
  const goal = requireGoal(state, step);
  switch (name) {
    case "sorry": {
      state.admitted = true;
      state.goals = state.goals.slice(1);
      return;
    }
    case "intro":
    case "intros": {
      const stray = step.args.find((t) => t.kind !== "ident" && t.text !== "_" && t.text !== ",");
      if (stray) fail(step, `'${stray.text}' is not a name that '${name}' can introduce`);
      const names = step.args.map((t) => t.text).filter((t) => t !== ",");
      let hyps = [...goal.hyps];
      let target = goal.target;
      const count = name === "intros" || names.length === 0 ? Infinity : names.length;
      for (let i = 0; i < count; i++) {
        const pi = asPi(target);
        if (!pi) {
          if (i === 0) {
            fail(
              step,
              `nothing to introduce: the goal ${pretty(target)} is not an implication or a ∀`
            );
          }
          break;
        }
        const chosen = names[i] ?? (pi.x === "_" ? `h✝${i + 1}` : pi.x);
        hyps = [...hyps, { name: chosen, type: pi.dom }];
        target = subst(pi.body, pi.x, Var(chosen));
        if (name === "intro" && names.length === 0) break;
      }
      replaceGoal(state, withHyps(goal, hyps, target, goal.tag));
      return;
    }
    case "exact": {
      const term = argTerm(step);
      try {
        const result = elabTerm(goal, term, goal.target, state.metas, state.env);
        if (result.holes.length > 0) fail(step, "'exact' does not accept placeholders; use 'refine'");
      } catch (error) {
        if (error instanceof ElabError) fail(step, error.message);
        throw error;
      }
      state.goals = state.goals.slice(1);
      return;
    }
    case "refine": {
      const term = argTerm(step);
      try {
        const result = elabTerm(goal, term, goal.target, state.metas, state.env);
        replaceGoal(
          state,
          ...result.holes.map(
            (hole) => withHyps(goal, goal.hyps, state.metas.resolve(hole.type), goal.tag)
          )
        );
      } catch (error) {
        if (error instanceof ElabError) fail(step, error.message);
        throw error;
      }
      return;
    }
    case "apply": {
      const term = argTerm(step);
      let result;
      try {
        result = applyTerm(goal, term, state.metas, state.env);
      } catch (error) {
        if (error instanceof ElabError) fail(step, error.message);
        throw error;
      }
      if (!result.ok) {
        fail(step, `'apply' could not make this term prove ${pretty(goal.target)}`);
      }
      replaceGoal(state, ...result.goals.map((g) => withHyps(goal, goal.hyps, g, goal.tag)));
      return;
    }
    case "assumption": {
      const found = goal.hyps.find((h) => defEq(h.type, goal.target));
      if (!found) fail(step, `no hypothesis proves ${pretty(goal.target)}`);
      state.goals = state.goals.slice(1);
      return;
    }
    case "constructor": {
      const conjunction = asAnd(whnf(goal.target));
      if (conjunction) {
        replaceGoal(
          state,
          withHyps(goal, goal.hyps, conjunction[0], "left"),
          withHyps(goal, goal.hyps, conjunction[1], "right")
        );
        return;
      }
      const equivalence = asIff(whnf(goal.target));
      if (equivalence) {
        replaceGoal(
          state,
          withHyps(goal, goal.hyps, Arrow(equivalence[0], equivalence[1]), "mp"),
          withHyps(goal, goal.hyps, Arrow(equivalence[1], equivalence[0]), "mpr")
        );
        return;
      }
      if (defEq(goal.target, True_)) {
        state.goals = state.goals.slice(1);
        return;
      }
      fail(step, `'constructor' does not know how to build ${pretty(goal.target)}`);
    }
    case "left":
    case "right": {
      const disjunction = asOr(whnf(goal.target));
      if (!disjunction) fail(step, `'${name}' needs a goal of the form a ∨ b`);
      replaceGoal(state, withHyps(goal, goal.hyps, disjunction[name === "left" ? 0 : 1], goal.tag));
      return;
    }
    case "exfalso": {
      replaceGoal(state, withHyps(goal, goal.hyps, False_, goal.tag));
      return;
    }
    case "trivial": {
      if (defEq(goal.target, True_) || goal.hyps.some((h) => defEq(h.type, goal.target))) {
        state.goals = state.goals.slice(1);
        return;
      }
      fail(step, `'trivial' cannot close ${pretty(goal.target)}`);
    }
    case "rfl": {
      const equation = unfoldApp(whnf(goal.target));
      if (equation.head.k === "const" && equation.head.name === "Eq" && equation.args.length === 2) {
        if (defEq(equation.args[0], equation.args[1])) {
          state.goals = state.goals.slice(1);
          return;
        }
        fail(
          step,
          `'rfl' needs both sides to compute to the same value, but ${pretty(normalize(equation.args[0]))} ≠ ${pretty(normalize(equation.args[1]))}`
        );
      }
      const equivalence = asIff(goal.target);
      if (equivalence && defEq(equivalence[0], equivalence[1])) {
        state.goals = state.goals.slice(1);
        return;
      }
      fail(step, `'rfl' needs a goal of the form a = a`);
    }
    case "decide":
    case "norm_num":
    case "native_decide":
    case "simp_arith": {
      const reduced = normalize(goal.target);
      if (defEq(reduced, True_)) {
        state.goals = state.goals.slice(1);
        return;
      }
      const equation = unfoldApp(reduced);
      if (equation.head.k === "const" && equation.head.name === "Eq" && equation.args.length === 2 && defEq(equation.args[0], equation.args[1])) {
        state.goals = state.goals.slice(1);
        return;
      }
      if (defEq(reduced, False_)) fail(step, `the goal is false, so '${name}' cannot prove it`);
      fail(
        step,
        `'${name}' only closes goals that compute to a value; ${pretty(goal.target)} still contains variables`
      );
    }
    case "tauto": {
      if (isTautology(goal)) {
        state.goals = state.goals.slice(1);
        return;
      }
      fail(step, `${pretty(goal.target)} does not follow from the hypotheses by pure logic`);
    }
    case "by_contra": {
      const chosen = step.args[0]?.text ?? "h";
      replaceGoal(
        state,
        withHyps(
          goal,
          [...goal.hyps, { name: chosen, type: app(Const("Not"), goal.target) }],
          False_,
          goal.tag
        )
      );
      return;
    }
    case "use": {
      const existential = asExists(whnf(goal.target));
      if (!existential) fail(step, `'use' needs a goal of the form ∃ x, …`);
      const witness = argTerm(step);
      const remaining = subst(existential.body, existential.x, witness);
      const equation = unfoldApp(remaining);
      if (equation.head.k === "const" && equation.head.name === "Eq" && equation.args.length === 2 && defEq(equation.args[0], equation.args[1])) {
        state.goals = state.goals.slice(1);
        return;
      }
      replaceGoal(state, withHyps(goal, goal.hyps, remaining, goal.tag));
      return;
    }
    case "rcases":
    case "obtain": {
      runDestructure(state, step, goal, name);
      return;
    }
    case "cases": {
      const hypName = step.args[0]?.text;
      if (!hypName) fail(step, "'cases' needs a hypothesis");
      const hyp = lookup(goal, hypName, step);
      const disjunction = asOr(whnf(hyp.type));
      const pattern = disjunction ? { k: "alt", parts: [{ k: "name", name: hypName }, { k: "name", name: hypName }] } : { k: "tuple", parts: [{ k: "name", name: `${hypName}.1` }, { k: "name", name: `${hypName}.2` }] };
      if (defEq(hyp.type, False_)) {
        state.goals = state.goals.slice(1);
        return;
      }
      replaceGoal(state, ...destructure(goal, hyp, pattern, step));
      return;
    }
    case "show": {
      const claimed = argTerm(step);
      if (!defEq(claimed, goal.target)) {
        fail(step, `the goal is ${pretty(goal.target)}, which is not ${pretty(claimed)}`);
      }
      replaceGoal(state, withHyps(goal, goal.hyps, claimed, goal.tag));
      return;
    }
    case "have": {
      runHave(state, step, goal);
      return;
    }
    case "specialize": {
      const term = argTerm(step);
      const { head } = unfoldApp(term);
      if (head.k !== "var") fail(step, "'specialize' expects a hypothesis applied to arguments");
      try {
        const result = elabTerm(goal, term, null, state.metas, state.env);
        replaceGoal(
          state,
          withHyps(
            goal,
            [...withoutHyp(goal, head.name), { name: head.name, type: state.metas.resolve(result.type) }],
            goal.target,
            goal.tag
          )
        );
      } catch (error) {
        if (error instanceof ElabError) fail(step, error.message);
        throw error;
      }
      return;
    }
    case "induction": {
      runInduction(state, step, goal);
      return;
    }
    case "rw":
    case "rewrite": {
      runRewrite(state, step, goal);
      return;
    }
    default:
      fail(
        step,
        `unknown tactic '${name}'. This page runs a small Lean; see the tactic list under the editor.`
      );
  }
}
function runFocus(state, step) {
  if (state.goals.length === 0) fail(step, "no goals left to focus on");
  let index = 0;
  if (step.name === "case") {
    const tag = step.args[0]?.text;
    index = state.goals.findIndex((g) => g.tag === tag);
    if (index < 0) fail(step, `there is no goal tagged '${tag}'`);
  }
  const focused = {
    goals: [state.goals[index]],
    metas: state.metas,
    env: state.env,
    lesson: state.lesson,
    admitted: state.admitted,
    trace: state.trace
  };
  runBlock(focused, step.children);
  if (focused.goals.length > 0) {
    throw new TacticError(
      `this block ends with an unproved goal:
⊢ ${pretty(focused.goals[0].target)}`,
      step.children[step.children.length - 1]?.line ?? step.line
    );
  }
  state.admitted = focused.admitted;
  state.goals = state.goals.filter((_, i) => i !== index);
}
function runDestructure(state, step, goal, name) {
  let subject;
  let patternTokens;
  if (name === "rcases") {
    const withIndex = step.args.findIndex((t) => t.text === "with");
    if (withIndex < 0) fail(step, "'rcases h with …' needs a pattern after 'with'");
    subject = step.args.slice(0, withIndex);
    patternTokens = step.args.slice(withIndex + 1);
  } else {
    const assign = step.args.findIndex((t) => t.text === ":=");
    if (assign < 0) fail(step, "'obtain ⟨…⟩ := h' needs ':=' followed by a hypothesis");
    patternTokens = step.args.slice(0, assign);
    subject = step.args.slice(assign + 1);
  }
  if (subject.length === 0) fail(step, `'${name}' needs a hypothesis to take apart`);
  const named = subject.length === 1 ? lookupHyp(goal, subject[0].text) : null;
  let hyp;
  if (named) {
    hyp = named;
  } else {
    try {
      const result = elabTerm(goal, argTerm(step, subject), null, state.metas, state.env);
      hyp = { name: subject.map((t) => t.text).join(""), type: state.metas.resolve(result.type) };
    } catch (error) {
      if (error instanceof ElabError) fail(step, error.message);
      throw error;
    }
  }
  const pattern = parsePattern(patternTokens, step);
  replaceGoal(state, ...destructure(goal, hyp, pattern, step));
}
function runHave(state, step, goal) {
  const colon = step.args.findIndex((t) => t.text === ":");
  const assign = step.args.findIndex((t) => t.text === ":=");
  if (colon < 0) fail(step, "'have' needs a name and a statement, as in: have h : p → q := …");
  const chosen = step.args.slice(0, colon).map((t) => t.text).join("") || "this";
  const claimEnd = assign >= 0 ? assign : step.args.length;
  const claim = argTerm(step, step.args.slice(colon + 1, claimEnd));
  if (assign < 0) fail(step, "'have' needs ':=' followed by a proof, or ':= by' and an indented block");
  const proof = step.args.slice(assign + 1);
  const continued = withHyps(goal, [...goal.hyps, { name: chosen, type: claim }], goal.target, goal.tag);
  if (proof.length === 1 && proof[0].text === "by") {
    const sub = {
      goals: [withHyps(goal, goal.hyps, claim)],
      metas: state.metas,
      env: state.env,
      lesson: state.lesson,
      admitted: state.admitted,
      trace: state.trace
    };
    runBlock(sub, step.children);
    if (sub.goals.length > 0) {
      throw new TacticError(
        `the 'have' block ends with an unproved goal:
⊢ ${pretty(sub.goals[0].target)}`,
        step.children[step.children.length - 1]?.line ?? step.line
      );
    }
    state.admitted = sub.admitted;
    replaceGoal(state, continued);
    return;
  }
  try {
    elabTerm(goal, argTerm(step, proof), claim, state.metas, state.env);
  } catch (error) {
    if (error instanceof ElabError) fail(step, error.message);
    throw error;
  }
  replaceGoal(state, continued);
}
function runInduction(state, step, goal) {
  const subject = step.args[0];
  if (!subject || subject.kind !== "ident") {
    fail(step, "'induction' takes a natural number from the context, as in: induction n with k ih");
  }
  const name = subject.text;
  const hyp = lookupHyp(goal, name);
  if (!hyp) fail(step, `there is no '${name}' in this context`);
  if (!(hyp.type.k === "const" && hyp.type.name === "Nat")) {
    fail(step, `'${name}' is not a natural number, so there is nothing to induct on`);
  }
  const entangled = goal.hyps.find((h) => h.name !== name && occurs(name, h.type));
  if (entangled) {
    fail(step, `'${entangled.name}' mentions '${name}'; the induction has to take it along`);
  }
  const withAt = step.args.findIndex((t) => t.text === "with");
  const stepName = (withAt >= 0 ? step.args[withAt + 1]?.text : undefined) ?? name;
  const ihName = (withAt >= 0 ? step.args[withAt + 2]?.text : undefined) ?? "ih";
  const context = withoutHyp(goal, name);
  const inductive = subst(goal.target, name, Var(stepName));
  replaceGoal(
    state,
    withHyps(goal, context, subst(goal.target, name, Lit(0)), "zero"),
    withHyps(
      goal,
      [...context, { name: stepName, type: Const("Nat") }, { name: ihName, type: inductive }],
      subst(goal.target, name, Succ(Var(stepName))),
      "succ"
    )
  );
}
function runRewrite(state, step, goal) {
  const open = step.args.findIndex((t) => t.text === "[");
  const close = step.args.findIndex((t) => t.text === "]");
  if (open < 0 || close < 0) fail(step, "'rw' takes a list of equations, as in: rw [h]");
  const atIndex = step.args.findIndex((t) => t.text === "at");
  const location = atIndex > close ? step.args[atIndex + 1]?.text : null;
  let current = goal;
  let rules = step.args.slice(open + 1, close);
  while (rules.length > 0) {
    const comma = rules.findIndex((t) => t.text === ",");
    const chunk = comma < 0 ? rules : rules.slice(0, comma);
    rules = comma < 0 ? [] : rules.slice(comma + 1);
    const reversed = chunk[0]?.text === "←" || chunk[0]?.text === "<-";
    const term = argTerm(step, reversed ? chunk.slice(1) : chunk);
    let type;
    try {
      type = whnf(state.metas.resolve(elabTerm(current, term, null, state.metas, state.env).type));
    } catch (error) {
      if (error instanceof ElabError) fail(step, error.message);
      throw error;
    }
    while (type.k === "pi" && !isArrow(type)) {
      const pi = type;
      type = whnf(state.metas.resolve(subst(pi.body, pi.x, state.metas.fresh())));
    }
    const equation2 = unfoldApp(type);
    if (equation2.head.k !== "const" || equation2.head.name !== "Eq" || equation2.args.length !== 2) {
      fail(step, `'rw' needs an equation, but this term proves ${pretty(type)}`);
    }
    let [lhs, rhs] = reversed ? [equation2.args[1], equation2.args[0]] : equation2.args;
    if (metaVars(lhs).size > 0) {
      const scope = location ? lookup(current, location, step).type : current.target;
      const assign = findInstance(scope, lhs);
      if (!assign) {
        fail(step, `'${pretty(lhs)}' does not occur in ${location ? `'${location}'` : "the goal"}`);
      }
      lhs = instantiate(lhs, assign);
      rhs = instantiate(rhs, assign);
    }
    if (location) {
      const hyp = lookup(current, location, step);
      const rewritten = rewrite(hyp.type, lhs, rhs);
      if (!rewritten.changed) {
        fail(step, `'${pretty(lhs)}' does not occur in '${location}'`);
      }
      current = withHyps(
        current,
        current.hyps.map((h) => h.name === location ? { name: h.name, type: rewritten.result } : h),
        current.target,
        current.tag
      );
    } else {
      const rewritten = rewrite(current.target, lhs, rhs);
      if (!rewritten.changed) {
        fail(step, `'${pretty(lhs)}' does not occur in the goal`);
      }
      current = withHyps(current, current.hyps, rewritten.result, current.tag);
    }
  }
  const equation = unfoldApp(current.target);
  if (equation.head.k === "const" && equation.head.name === "Eq" && equation.args.length === 2 && defEq(equation.args[0], equation.args[1])) {
    state.goals = state.goals.slice(1);
    return;
  }
  replaceGoal(state, current);
}
function runBlock(state, steps) {
  for (const step of steps) {
    runTactic(state, step);
    state.trace?.push({ line: step.line, goals: [...state.goals] });
    if (!step.focus && step.children.length > 0 && step.name !== "have") {
      runBlock(state, step.children);
    }
  }
}

function check(source, options = {}) {
  const diagnostics = [];
  const trace = [];
  const env = buildEnv(options.lesson);
  let declaration;
  try {
    declaration = parseDeclaration(source);
  } catch (error) {
    if (error instanceof ParseError) {
      return {
        ok: false,
        diagnostics: [{ severity: "error", message: error.message, line: error.line }],
        goals: [],
        trace,
        statement: null
      };
    }
    throw error;
  }
  const hyps = [];
  let target = declaration.type ?? Var("_");
  for (const binder of declaration.binders) {
    hyps.push({ name: binder.name, type: binder.type ?? Var("_") });
  }
  const metas = new Metas();
  const state = {
    goals: [{ hyps, target }],
    metas,
    env,
    lesson: options.lesson,
    admitted: false,
    trace
  };
  const statement = pretty(target);
  if (declaration.tactics) {
    try {
      runBlock(state, declaration.tactics);
    } catch (error) {
      if (error instanceof TacticError) {
        diagnostics.push({ severity: "error", message: error.message, line: error.line });
      } else if (error instanceof ElabError || error instanceof ParseError) {
        diagnostics.push({
          severity: "error",
          message: error.message,
          line: error instanceof ParseError ? error.line : declaration.line
        });
      } else {
        throw error;
      }
    }
  } else if (declaration.term) {
    try {
      elabTerm(state.goals[0], declaration.term, target, metas, env);
      state.goals = [];
    } catch (error) {
      if (error instanceof ElabError) {
        diagnostics.push({ severity: "error", message: error.message, line: declaration.line });
      } else {
        throw error;
      }
    }
  }
  const remaining = state.goals.map((goal) => resolveGoal(goal, metas));
  if (diagnostics.length === 0 && remaining.length > 0) {
    diagnostics.push({
      severity: "error",
      message: `unsolved goals
${remaining.map(showGoal).join("\n\n")}`,
      line: lastLine(source)
    });
  }
  if (state.admitted && diagnostics.length === 0) {
    diagnostics.push({
      severity: "warning",
      message: "this proof uses 'sorry', so it is not finished",
      line: declaration.line
    });
  }
  return {
    ok: diagnostics.every((d) => d.severity !== "error") && remaining.length === 0 && !state.admitted,
    diagnostics,
    goals: remaining,
    trace: trace.map((point) => ({
      line: point.line,
      goals: point.goals.map((goal) => resolveGoal(goal, metas))
    })),
    statement
  };
}
function openingGoal(source) {
  for (const candidate of [source, `${source}
  sorry`]) {
    try {
      const declaration = parseDeclaration(candidate);
      return {
        hyps: declaration.binders.map((binder) => ({
          name: binder.name,
          type: binder.type ?? Var("_")
        })),
        target: declaration.type ?? Var("_")
      };
    } catch {
      continue;
    }
  }
  return null;
}
function resolveGoal(goal, metas) {
  return {
    hyps: goal.hyps.map((h) => ({ name: h.name, type: metas.resolve(h.type) })),
    target: metas.resolve(goal.target),
    tag: goal.tag
  };
}
function showGoal(goal) {
  const lines = [];
  if (goal.tag) lines.push(`case ${goal.tag}`);
  const groups = [];
  for (const hyp of goal.hyps) {
    const type = pretty(hyp.type);
    const last = groups[groups.length - 1];
    if (last && last.type === type) last.names.push(hyp.name);
    else groups.push({ names: [hyp.name], type });
  }
  groups.forEach((group) => lines.push(`${group.names.join(" ")} : ${group.type}`));
  lines.push(`⊢ ${pretty(goal.target)}`);
  return lines.join("\n");
}
function lastLine(source) {
  const lines = source.split("\n");
  for (let i = lines.length - 1; i >= 0; i--) {
    if (lines[i].trim().length > 0) return i + 1;
  }
  return lines.length;
}

const CONNECTIVES = /* @__PURE__ */ new Set([
  "→",
  "↔",
  "∧",
  "∨",
  "¬",
  "∀",
  "∃",
  "⊢",
  "←",
  "≠",
  "≤",
  "≥",
  "∈",
  "∉",
  "⊆",
  "⊂",
  "∪",
  "∩",
  "\\",
  "∅",
  "𝒫"
]);
function escapeHtml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function className(token) {
  switch (token.kind) {
    case "comment":
      return "lean-comment";
    case "number":
      return "lean-number";
    case "keyword":
      return "lean-keyword";
    case "tactic":
      return "lean-tactic";
    case "sorry":
      return "lean-sorry";
    case "space":
      return null;
    case "symbol":
      return CONNECTIVES.has(token.text) ? "lean-connective" : "lean-symbol";
    case "ident":
      if (TYPE_NAMES.has(token.text)) return "lean-type";
      if (token.text.includes(".") || /^[A-Z]/.test(token.text)) return "lean-constant";
      return null;
  }
}
function highlight(source) {
  return tokenize(source).map((token) => {
    const text = escapeHtml(token.text);
    const cls = className(token);
    return cls ? `<span class="${cls}">${text}</span>` : text;
  }).join("");
}
function renderGoals(goals) {
  if (goals.length === 0) return `<span class="lean-done">Goals accomplished.</span>`;
  return goals.map((goal, index) => {
    const heading = goals.length > 1 ? `<span class="lean-case">goal ${index + 1} of ${goals.length}</span>
` : "";
    const body = showGoal(goal).split("\n").map((line) => {
      if (line.startsWith("case ")) return `<span class="lean-case">${escapeHtml(line)}</span>`;
      if (line.startsWith("⊢")) {
        return `<span class="lean-turnstile">⊢</span>${highlight(line.slice(1))}`;
      }
      return highlight(line);
    }).join("\n");
    return heading + body;
  }).join("\n\n");
}
function highlightLines(source, offset = 0, errorLines = []) {
  const lines = source.split("\n");
  const errors = new Set(errorLines);
  return lines.map((line, index) => {
    const number = offset + index + 1;
    const marked = errors.has(number) ? " lean-line-error" : "";
    return `<span class="lean-line${marked}"><span class="lean-line-number">${number}</span><span class="lean-line-text">${highlight(line) || "​"}</span></span>`;
  }).join("");
}

const $$Astro$2 = createAstro();
const $$Exercises = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$Exercises;
  const { title = "Exercises", note, kind = "plain", lesson } = Astro2.props;
  const lean = kind === "lean";
  const tallied = kind !== "plain";
  const available = lean ? entriesUpTo(lesson) : [];
  const cited = available.filter((entry) => entry.origin !== "core");
  const core = available.filter((entry) => entry.origin === "core");
  const tactics = lean ? tacticsUpTo(lesson) : [];
  return renderTemplate`${maybeRenderHead()}<section class="not-prose mt-12 border-t border-white/12 pt-6" data-exercise-section> <div class="flex items-baseline justify-between gap-4"> <h2 class="m-0 text-xl font-bold tracking-tight text-white">${title}</h2> ${tallied && renderTemplate`<span class="lean-tally text-xs text-white/35" data-tally aria-live="polite">
&nbsp;
</span>`} </div> ${note && renderTemplate`<p class="m-0 mt-1 text-sm italic leading-snug text-white/45">${note}</p>`} ${kind === "answers" && renderTemplate`<p class="m-0 mt-2 text-xs leading-relaxed text-white/35">
Answers are checked in your browser, as often as you like. Nothing is sent anywhere and
        nothing is kept but your own work. A formula may be written with the symbols themselves or
        with <code class="text-white/55">~ &amp; | -&gt; &lt;-&gt; ^</code>, and${" "} <code class="text-white/55">\\and</code>, <code class="text-white/55">\\or</code>,${" "} <code class="text-white/55">\\to</code> expand as you type.
</p>`} ${lean && renderTemplate`<p class="m-0 mt-2 text-xs leading-relaxed text-white/35">
The proofs below are checked in your browser. Nothing is sent anywhere, and nothing is
        stored but your own work. Type <code class="text-white/55">\\to</code> for →,
<code class="text-white/55">\\and</code> for ∧, <code class="text-white/55">\\&lt;</code> and
<code class="text-white/55">\\&gt;</code> for ⟨ ⟩.
</p>`} <div class="exercise-sheet mt-4"> ${renderSlot($$result, $$slots["default"])} </div> ${lean && renderTemplate`<details class="lean-reference not-prose mt-8 border-t border-white/8 pt-4 text-xs text-white/45"> <summary class="lean-reference-title">What the checker understands</summary> <div class="mt-4"> <p class="m-0 mb-2 text-[0.66rem] uppercase tracking-[0.09em] text-white/25">Tactics</p> <table> <tbody> ${tactics.map((tactic) => renderTemplate`<tr> <td>${unescapeHTML(highlight(tactic.usage))}</td> <td class="text-white/40">${tactic.note}</td> </tr>`)} </tbody> </table> </div> ${cited.length > 0 && renderTemplate`<div class="mt-5"> <p class="m-0 mb-2 text-[0.66rem] uppercase tracking-[0.09em] text-white/25">
Results you may cite
</p> <table> <tbody> ${cited.map((entry) => renderTemplate`<tr> <td>${unescapeHTML(highlight(entry.name))}</td> <td class="text-white/40"> <span class="lean-statement">${unescapeHTML(highlight(entry.statement))}</span> ${entry.note && renderTemplate`<span class="text-white/25"> — ${entry.note}</span>`} </td> </tr>`)} </tbody> </table> </div>`} ${core.length > 0 && renderTemplate`<div class="mt-5"> <p class="m-0 mb-2 text-[0.66rem] uppercase tracking-[0.09em] text-white/25">
From the logical core
</p> <table> <tbody> ${core.map((entry) => renderTemplate`<tr> <td>${unescapeHTML(highlight(entry.name))}</td> <td class="lean-statement text-white/40">${unescapeHTML(highlight(entry.statement))}</td> </tr>`)} </tbody> </table> </div>`} </details>`} </section> ${renderScript($$result, "/home/crow/Documents/gudfitgt/src/components/mdx/Exercises.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/crow/Documents/gudfitgt/src/components/mdx/Exercises.astro", undefined);

const $$Astro$1 = createAstro();
const $$ProblemBlock = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$ProblemBlock;
  const { title, label, number, accent = "rgb(var(--worked))" } = Astro2.props;
  const id = label ? String(label) : undefined;
  const displayNumber = number ?? increment(Astro2.url.pathname);
  function renderLatex(text) {
    return text.replace(
      /\$([^$]+)\$/g,
      (_, tex) => katex.renderToString(tex, { throwOnError: false, macros: katexMacros })
    );
  }
  const heading = `Problem ${displayNumber}${title ? ` (${renderLatex(title)})` : ""}.`;
  return renderTemplate`${maybeRenderHead()}<section${addAttribute(id, "id")} class="mdx-block thm-definition problem-block not-prose" data-block data-kind="Problem"${addAttribute(String(displayNumber), "data-number")}${addAttribute(title, "data-title")}> <p class="mdx-block-heading"${addAttribute(`color: ${accent}`, "style")}> ${id ? renderTemplate`<a${addAttribute(`#${id}`, "href")} class="mdx-block-anchor"${addAttribute(`color: ${accent}`, "style")}> ${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result2) => renderTemplate`${unescapeHTML(heading)}` })} </a>` : renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result2) => renderTemplate`${unescapeHTML(heading)}` })}`} </p> <div class="mdx-block-body"> ${renderSlot($$result, $$slots["default"])} </div> </section>`;
}, "/home/crow/Documents/gudfitgt/src/components/mdx/ProblemBlock.astro", undefined);

const $$Astro = createAstro();
const $$RemarkBlock = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$RemarkBlock;
  const { title, label, number } = Astro2.props;
  const id = label ? String(label) : undefined;
  const heading = `Remark${number !== undefined ? ` ${number}` : ""}${title ? ` (${title})` : ""}.`;
  return renderTemplate`${maybeRenderHead()}<section${addAttribute(id, "id")} class="mdx-block thm-remark" data-block data-kind="Remark"${addAttribute(number !== undefined ? String(number) : "", "data-number")}${addAttribute(title, "data-title")}> <p class="mdx-block-heading text-muted">${heading}</p> <div class="mdx-block-body text-muted"> ${renderSlot($$result, $$slots["default"])} </div> </section>`;
}, "/home/crow/Documents/gudfitgt/src/components/mdx/RemarkBlock.astro", undefined);

export { $$RemarkBlock as $, $$DefinitionBlock as a, $$ExampleBlock as b, $$ProblemBlock as c, $$Exercises as d, $$AnswerExercise as e, $$Answer as f, check as g, highlightLines as h, increment as i, $$MathBlock as j, katexMacros as k, openingGoal as o, renderGoals as r, setChapter as s };
