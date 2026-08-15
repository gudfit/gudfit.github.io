/**
 * Numbers the theorem environments, at parse time, in document order.
 *
 * Numbering used to happen while the page rendered: each block asked a shared
 * counter for the next value from its own frontmatter. That cannot work. Astro
 * renders components concurrently, so a `<ProblemBlock>` (which calls the
 * counter directly) resolves a microtask before a `<DefinitionBlock>` (which
 * delegates to `<MathBlock>`, one level deeper), and a lesson came out numbered
 * by nesting depth rather than by position — every Problem first, then every
 * Exercise, then the Definitions.
 *
 * The document is the only thing that knows the order, so the numbering is done
 * here, on the MDX tree, before any of it renders.
 *
 * Two attributes are written onto each block:
 *
 *   number  the displayed number, `chapter.n` on one counter shared by every
 *           kind, as amsthm does with a common counter. No two objects in a
 *           lesson share a number, which is what lets a cross-reference name
 *           one thing.
 *   label   a stable id, `abbr-chapter-n` counted per kind (`thm-2-6` is the
 *           sixth theorem of Lesson 2). It does not move when a definition is
 *           inserted above it, so `<Ref to="thm-2-6" />` keeps pointing at the
 *           same theorem however the displayed numbers shift. The chapter is in
 *           the id because the whole-course book puts every lesson on one page,
 *           where a bare `thm-6` from three different lessons would collide and
 *           every anchor would land on the first of them.
 *
 * An explicit `number` or `label` in the source always wins.
 */

/*
 * Component name -> the abbreviation used in its generated label, and the
 * counter it runs on.
 *
 * The statement environments share one counter, as amsthm's common-counter
 * setup does, so a definition and the theorem that uses it never carry the same
 * number. Problems and exercises are apparatus rather than statements: a
 * printed text runs them on their own series, and putting them on the shared
 * one produced "Problem 1.31" between "Theorem 1.30" and "Definition 1.32",
 * which reads as though the problem were part of the argument.
 */
const NUMBERED = {
  AxiomBlock: { abbr: "ax", counter: "statement" },
  DefinitionBlock: { abbr: "def", counter: "statement" },
  TheoremBlock: { abbr: "thm", counter: "statement" },
  LemmaBlock: { abbr: "lem", counter: "statement" },
  CorollaryBlock: { abbr: "cor", counter: "statement" },
  PropositionBlock: { abbr: "prop", counter: "statement" },
  ExampleBlock: { abbr: "ex", counter: "statement" },
  ProblemBlock: { abbr: "prob", counter: "problem" },
  ExerciseBlock: { abbr: "exer", counter: "exercise" },
  AnswerExercise: { abbr: "aex", counter: "exercise" },
  LeanExercise: { abbr: "lex", counter: "exercise" },
};

function attr(node, name) {
  return (node.attributes ?? []).find(
    (a) => a.type === "mdxJsxAttribute" && a.name === name,
  );
}

function setAttr(node, name, value) {
  node.attributes = node.attributes ?? [];
  node.attributes.push({ type: "mdxJsxAttribute", name, value });
}

/** `<Ref>` needs the kind spelled out, not the abbreviation used in the id. */
const KIND_OF = {
  AxiomBlock: "Axiom",
  DefinitionBlock: "Definition",
  TheoremBlock: "Theorem",
  LemmaBlock: "Lemma",
  CorollaryBlock: "Corollary",
  PropositionBlock: "Proposition",
  ExampleBlock: "Example",
  ProblemBlock: "Problem",
  ExerciseBlock: "Exercise",
  AnswerExercise: "Exercise",
  LeanExercise: "Exercise",
};

export function remarkTheoremNumbers() {
  return (tree, file) => {
    const frontmatter = file?.data?.astro?.frontmatter ?? {};
    const chapter = frontmatter.lesson;
    const hasChapter = chapter !== undefined && chapter !== null;
    const prefix = hasChapter ? `${chapter}.` : "";
    const idPrefix = hasChapter ? `${chapter}-` : "";

    const counters = new Map();
    const perKind = new Map();
    /** label -> { kind, number }, for resolving the page's own references. */
    const resolved = new Map();
    const refs = [];

    const walk = (node) => {
      const name = node.name;
      const isJsx =
        node.type === "mdxJsxFlowElement" || node.type === "mdxJsxTextElement";

      if (isJsx && name && Object.prototype.hasOwnProperty.call(NUMBERED, name)) {
        const { abbr, counter } = NUMBERED[name];
        const seq = (perKind.get(abbr) ?? 0) + 1;
        perKind.set(abbr, seq);
        const running = (counters.get(counter) ?? 0) + 1;
        counters.set(counter, running);

        const number = attr(node, "number")?.value ?? `${prefix}${running}`;
        const label = attr(node, "label")?.value ?? `${abbr}-${idPrefix}${seq}`;
        if (!attr(node, "number")) setAttr(node, "number", number);
        if (!attr(node, "label")) setAttr(node, "label", label);

        resolved.set(label, { kind: KIND_OF[name], number });
      }

      if (isJsx && name === "Ref") refs.push(node);

      for (const child of node.children ?? []) walk(child);
    };

    walk(tree);

    /*
     * References are filled in here rather than left to the browser. A `<Ref>`
     * used to render its target's id and swap in "Theorem 1.9" on load, which
     * is fine on screen and wrong everywhere else: printing the book, reading
     * without scripts, or anything that looks at the HTML. Every target on the
     * page is already known by this point, so the text is written now. A
     * reference to another lesson finds nothing here and still resolves in the
     * browser, where the whole-course book has both ends of it.
     */
    for (const ref of refs) {
      const to = attr(ref, "to")?.value;
      const target = to && resolved.get(to);
      if (!target) continue;
      if (!attr(ref, "kind")) setAttr(ref, "kind", target.kind ?? "");
      if (!attr(ref, "number")) setAttr(ref, "number", target.number);
    }
  };
}

export default remarkTheoremNumbers;
