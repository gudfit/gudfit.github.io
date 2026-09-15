/*
 * The tactic engine.
 *
 * A proof state is a list of goals; a tactic acts on the first one and replaces
 * it with zero or more new goals. Each tactic here is one rule of natural
 * deduction, so a proof the engine accepts is a proof that reads correctly on
 * paper too.
 */

import {
  Arrow,
  Const,
  False_,
  Lit,
  Metas,
  Succ,
  True_,
  Var,
  app,
  asAnd,
  asExists,
  asIff,
  asNot,
  asOr,
  defEq,
  freeVars,
  instantiate,
  isArrow,
  metaVars,
  normalize,
  occurs,
  subst,
  unfoldApp,
  whnf,
  type Expr,
} from "./core";
import { applyTerm, elabTerm, type Env, type Goal, type Hyp, ElabError } from "./elab";
import { tacticLesson } from "./library";
import { ParseError, parseTerm, pretty, type TacticStep, type Token } from "./syntax";

export class TacticError extends Error {
  constructor(
    message: string,
    readonly line: number,
  ) {
    super(message);
  }
}

export interface ProofState {
  goals: Goal[];
  metas: Metas;
  /** The results in scope, which is to say: everything taught so far. */
  env: Env;
  /** The lesson the exercise belongs to, which bounds the tactics as well as
   *  the results. Left out on a page that is not tied to one. */
  lesson?: number;
  /** Set when the proof leans on `sorry`, which never counts as complete. */
  admitted: boolean;
  /** Goal state after each step, so the info view can follow the cursor. */
  trace?: { line: number; goals: Goal[] }[];
}

function fail(step: TacticStep, message: string): never {
  throw new TacticError(message, step.line);
}

function requireGoal(state: ProofState, step: TacticStep): Goal {
  if (state.goals.length === 0) fail(step, "no goals left to prove");
  return state.goals[0];
}

function replaceGoal(state: ProofState, ...goals: Goal[]): void {
  state.goals = [...goals, ...state.goals.slice(1)];
}

function withHyps(goal: Goal, hyps: Hyp[], target: Expr, tag?: string): Goal {
  return { hyps, target, tag };
}

function argTerm(step: TacticStep, tokens: Token[] = step.args): Expr {
  if (tokens.length === 0) fail(step, `'${step.name}' needs an argument`);
  try {
    return parseTerm(tokens);
  } catch (error) {
    if (error instanceof ParseError) fail(step, error.message);
    throw error;
  }
}

function lookupHyp(goal: Goal, name: string): Hyp | null {
  for (let i = goal.hyps.length - 1; i >= 0; i--) {
    if (goal.hyps[i].name === name) return goal.hyps[i];
  }
  return null;
}

function lookup(goal: Goal, name: string, step: TacticStep): Hyp {
  const found = lookupHyp(goal, name);
  if (!found) fail(step, `unknown hypothesis '${name}'`);
  return found;
}

function withoutHyp(goal: Goal, name: string): Hyp[] {
  return goal.hyps.filter((h) => h.name !== name);
}

/** Unfolds `¬a` to `a → False` so that `intro` sees a function type. */
function asPi(target: Expr): Extract<Expr, { k: "pi" }> | null {
  const head = whnf(target);
  return head.k === "pi" ? head : null;
}

// ---------------------------------------------------------------------------
// rcases / obtain patterns
// ---------------------------------------------------------------------------

type Pattern =
  | { k: "name"; name: string }
  | { k: "tuple"; parts: Pattern[] }
  | { k: "alt"; parts: Pattern[] };

/** ⟨a, b, h⟩ is ⟨a, ⟨b, h⟩⟩: hypotheses split two ways at a time. */
function nest(parts: Pattern[]): Pattern {
  return parts.length > 2
    ? { k: "tuple", parts: [parts[0], nest(parts.slice(1))] }
    : { k: "tuple", parts };
}

function parsePattern(tokens: Token[], step: TacticStep): Pattern {
  let pos = 0;

  const parseAlt = (): Pattern => {
    const parts = [parseAtom()];
    while (tokens[pos]?.text === "|") {
      pos += 1;
      parts.push(parseAtom());
    }
    return parts.length === 1 ? parts[0] : { k: "alt", parts };
  };

  const parseAtom = (): Pattern => {
    const token = tokens[pos];
    if (!token) fail(step, "the pattern is incomplete");
    if (token.text === "⟨") {
      pos += 1;
      const parts: Pattern[] = [];
      while (tokens[pos] && tokens[pos].text !== "⟩") {
        parts.push(parseAlt());
        if (tokens[pos]?.text === ",") pos += 1;
      }
      if (tokens[pos]?.text !== "⟩") fail(step, "the pattern is missing a closing ⟩");
      pos += 1;
      // ⟨a, b, h⟩ is ⟨a, ⟨b, h⟩⟩: a run of nested pairs, written flat as Lean
      // writes it, since every hypothesis splits two ways at a time.
      return nest(parts);
    }
    pos += 1;
    return { k: "name", name: token.text };
  };

  const pattern = parseAlt();
  if (pos !== tokens.length) fail(step, "unexpected text after the pattern");
  return pattern;
}

/**
 * Takes a hypothesis apart according to the pattern, producing one goal per
 * branch of every disjunction the pattern splits.
 */
function destructure(goal: Goal, hyp: Hyp, pattern: Pattern, step: TacticStep): Goal[] {
  const base = withoutHyp(goal, hyp.name);

  if (pattern.k === "name") {
    return [withHyps(goal, [...base, { name: pattern.name, type: hyp.type }], goal.target, goal.tag)];
  }

  if (pattern.k === "alt") {
    const disjunction = asOr(whnf(hyp.type));
    if (!disjunction) {
      fail(
        step,
        `'${hyp.name}' has type ${pretty(hyp.type)}, which is not a disjunction, so it cannot be split with '|'`,
      );
    }
    if (pattern.parts.length !== 2) fail(step, "a disjunction splits into exactly two cases");
    const tags = ["inl", "inr"];
    return pattern.parts.flatMap((part, index) => {
      const branch = withHyps(
        goal,
        [...base, { name: hyp.name, type: disjunction[index] }],
        goal.target,
        tags[index],
      );
      const branchHyp = branch.hyps[branch.hyps.length - 1];
      return destructure(branch, branchHyp, part, step).map((g) => ({ ...g, tag: tags[index] }));
    });
  }

  // Tuple: conjunction, equivalence or existential.
  const criterion = whnf(hyp.type);
  const conjunction = asAnd(criterion);
  const equivalence = asIff(criterion);
  const existential = asExists(criterion);

  let parts: Expr[];
  let names: string[];

  if (conjunction || equivalence) {
    const pair = conjunction ?? [
      Arrow(equivalence![0], equivalence![1]),
      Arrow(equivalence![1], equivalence![0]),
    ];
    if (pattern.parts.length !== 2) {
      fail(step, `'${hyp.name}' splits into exactly two parts`);
    }
    parts = pair;
    names = pattern.parts.map((p) => (p.k === "name" ? p.name : `${hyp.name}✝`));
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
      `'${hyp.name}' has type ${pretty(hyp.type)}, which cannot be taken apart with ⟨…⟩`,
    );
  }

  let goals: Goal[] = [
    withHyps(
      goal,
      [...base, ...names.map((name, index) => ({ name, type: parts[index] }))],
      goal.target,
      goal.tag,
    ),
  ];

  // Nested patterns run left to right over the pieces just introduced.
  pattern.parts.forEach((part, index) => {
    if (part.k === "name") return;
    goals = goals.flatMap((current) => {
      const piece = current.hyps.find((h) => h.name === names[index]);
      return piece ? destructure(current, piece, part, step) : [current];
    });
  });

  return goals;
}

// ---------------------------------------------------------------------------
// Classical propositional decision procedure, behind `tauto`
// ---------------------------------------------------------------------------

function atomsOf(e: Expr, acc: Expr[]): void {
  const connective =
    asAnd(e) ?? asOr(e) ?? asIff(e) ?? (asNot(e) ? [asNot(e)![0]] : null);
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

function evaluate(e: Expr, atoms: Expr[], bits: number): boolean {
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
  return index >= 0 ? (bits & (1 << index)) !== 0 : false;
}

function isTautology(goal: Goal): boolean {
  const propositions = [...goal.hyps.filter((h) => !isTypeLike(h.type)).map((h) => h.type), goal.target];
  const atoms: Expr[] = [];
  propositions.forEach((p) => atomsOf(p, atoms));
  if (atoms.length > 14) return false;

  for (let bits = 0; bits < 1 << atoms.length; bits++) {
    const premises = propositions.slice(0, -1).every((p) => evaluate(p, atoms, bits));
    if (premises && !evaluate(goal.target, atoms, bits)) return false;
  }
  return true;
}

/** `p : Prop` and `n : ℕ` are declarations, not assumptions to be assumed true. */
function isTypeLike(type: Expr): boolean {
  return type.k === "sort" || (type.k === "const" && ["Nat", "Bool", "Type"].includes(type.name));
}

// ---------------------------------------------------------------------------
// Rewriting
// ---------------------------------------------------------------------------

/**
 * First-order matching, so that a rule may be cited without its arguments:
 * `rw [Nat.add_succ]` finds the first `?m + succ ?n` in the goal and reads the
 * two off it. Only the placeholders left by the quantifiers are assigned.
 */
function matchPattern(
  pattern: Expr,
  term: Expr,
  assign: Map<number, Expr>,
): Map<number, Expr> | null {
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

/** The leftmost, outermost instance of a pattern in a term. */
function findInstance(target: Expr, pattern: Expr): Map<number, Expr> | null {
  const here = matchPattern(pattern, target, new Map());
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

function rewrite(target: Expr, from: Expr, to: Expr): { result: Expr; changed: boolean } {
  if (defEq(target, from)) return { result: to, changed: true };
  switch (target.k) {
    case "app": {
      const fn = rewrite(target.fn, from, to);
      const arg = rewrite(target.arg, from, to);
      return {
        result: { k: "app", fn: fn.result, arg: arg.result },
        changed: fn.changed || arg.changed,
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
        changed: dom.changed || body.changed,
      };
    }
    default:
      return { result: target, changed: false };
  }
}

// ---------------------------------------------------------------------------
// The tactics
// ---------------------------------------------------------------------------

const CLOSED_BY_COMPUTATION = new Set(["decide", "norm_num", "native_decide", "simp_arith"]);

export function runTactic(state: ProofState, step: TacticStep): void {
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
              `nothing to introduce: the goal ${pretty(target)} is not an implication or a ∀`,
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
          ...result.holes.map((hole) =>
            withHyps(goal, goal.hyps, state.metas.resolve(hole.type), goal.tag),
          ),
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
          withHyps(goal, goal.hyps, conjunction[1], "right"),
        );
        return;
      }
      const equivalence = asIff(whnf(goal.target));
      if (equivalence) {
        replaceGoal(
          state,
          withHyps(goal, goal.hyps, Arrow(equivalence[0], equivalence[1]), "mp"),
          withHyps(goal, goal.hyps, Arrow(equivalence[1], equivalence[0]), "mpr"),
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
          `'rfl' needs both sides to compute to the same value, but ${pretty(normalize(equation.args[0]))} ≠ ${pretty(normalize(equation.args[1]))}`,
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
      if (
        equation.head.k === "const" &&
        equation.head.name === "Eq" &&
        equation.args.length === 2 &&
        defEq(equation.args[0], equation.args[1])
      ) {
        state.goals = state.goals.slice(1);
        return;
      }
      if (defEq(reduced, False_)) fail(step, `the goal is false, so '${name}' cannot prove it`);
      fail(
        step,
        `'${name}' only closes goals that compute to a value; ${pretty(goal.target)} still contains variables`,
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
          goal.tag,
        ),
      );
      return;
    }

    case "use": {
      const existential = asExists(whnf(goal.target));
      if (!existential) fail(step, `'use' needs a goal of the form ∃ x, …`);
      const witness = argTerm(step);
      const remaining = subst(existential.body, existential.x, witness);
      // As in Mathlib, `use` discharges what is left if it is true by computation.
      const equation = unfoldApp(remaining);
      if (
        equation.head.k === "const" &&
        equation.head.name === "Eq" &&
        equation.args.length === 2 &&
        defEq(equation.args[0], equation.args[1])
      ) {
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
      const pattern: Pattern = disjunction
        ? { k: "alt", parts: [{ k: "name", name: hypName }, { k: "name", name: hypName }] }
        : { k: "tuple", parts: [{ k: "name", name: `${hypName}.1` }, { k: "name", name: `${hypName}.2` }] };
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
            goal.tag,
          ),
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
        `unknown tactic '${name}'. This page runs a small Lean; see the tactic list under the editor.`,
      );
  }
}

function runFocus(state: ProofState, step: TacticStep): void {
  if (state.goals.length === 0) fail(step, "no goals left to focus on");

  let index = 0;
  if (step.name === "case") {
    const tag = step.args[0]?.text;
    index = state.goals.findIndex((g) => g.tag === tag);
    if (index < 0) fail(step, `there is no goal tagged '${tag}'`);
  }

  const focused: ProofState = {
    goals: [state.goals[index]],
    metas: state.metas,
    env: state.env,
    lesson: state.lesson,
    admitted: state.admitted,
    trace: state.trace,
  };
  runBlock(focused, step.children);
  if (focused.goals.length > 0) {
    throw new TacticError(
      `this block ends with an unproved goal:\n⊢ ${pretty(focused.goals[0].target)}`,
      step.children[step.children.length - 1]?.line ?? step.line,
    );
  }
  state.admitted = focused.admitted;
  state.goals = state.goals.filter((_, i) => i !== index);
}

function runDestructure(state: ProofState, step: TacticStep, goal: Goal, name: string): void {
  let subject: Token[];
  let patternTokens: Token[];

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

  // Usually a hypothesis; anything else is elaborated where it stands, so that
  // `rcases not_or.mp h with ha | hb` reads as it does in Lean.
  const named = subject.length === 1 ? lookupHyp(goal, subject[0].text) : null;
  let hyp: Hyp;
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

function runHave(state: ProofState, step: TacticStep, goal: Goal): void {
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
    const sub: ProofState = {
      goals: [withHyps(goal, goal.hyps, claim)],
      metas: state.metas,
      env: state.env,
      lesson: state.lesson,
      admitted: state.admitted,
      trace: state.trace,
    };
    runBlock(sub, step.children);
    if (sub.goals.length > 0) {
      throw new TacticError(
        `the 'have' block ends with an unproved goal:\n⊢ ${pretty(sub.goals[0].target)}`,
        step.children[step.children.length - 1]?.line ?? step.line,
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

/**
 * The fifth Peano condition, as a tactic. `induction n with k ih` splits the
 * goal into the one at `0` and the one at `succ k`, the second carrying the
 * hypothesis `ih` for `k`; between them they say that the subset of ℕ where the
 * goal holds contains 0 and is closed under the successor.
 */
function runInduction(state: ProofState, step: TacticStep, goal: Goal): void {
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
      "succ",
    ),
  );
}

/** The `]` that closes the `[` at `open`, so that a power `f^[n]` inside a rule does not end the list. */
function matchingBracket(tokens: Token[], open: number): number {
  if (open < 0) return -1;
  let depth = 0;
  for (let i = open; i < tokens.length; i++) {
    if (tokens[i].text === "[") depth += 1;
    else if (tokens[i].text === "]" && --depth === 0) return i;
  }
  return -1;
}

/** The comma that separates two rules, skipping those inside brackets of any kind. */
function topLevelComma(tokens: Token[]): number {
  let depth = 0;
  for (let i = 0; i < tokens.length; i++) {
    const text = tokens[i].text;
    if (text === "(" || text === "[" || text === "⟨" || text === "{") depth += 1;
    else if (text === ")" || text === "]" || text === "⟩" || text === "}") depth -= 1;
    else if (text === "," && depth === 0) return i;
  }
  return -1;
}

function runRewrite(state: ProofState, step: TacticStep, goal: Goal): void {
  const open = step.args.findIndex((t) => t.text === "[");
  const close = matchingBracket(step.args, open);
  if (open < 0 || close < 0) fail(step, "'rw' takes a list of equations, as in: rw [h]");

  const atIndex = step.args.findIndex((t) => t.text === "at");
  const location = atIndex > close ? step.args[atIndex + 1]?.text : null;

  let current = goal;

  let rules = step.args.slice(open + 1, close);
  while (rules.length > 0) {
    const comma = topLevelComma(rules);
    const chunk = comma < 0 ? rules : rules.slice(0, comma);
    rules = comma < 0 ? [] : rules.slice(comma + 1);

    const reversed = chunk[0]?.text === "←" || chunk[0]?.text === "<-";
    const term = argTerm(step, reversed ? chunk.slice(1) : chunk);

    let type: Expr;
    try {
      type = whnf(state.metas.resolve(elabTerm(current, term, null, state.metas, state.env).type));
    } catch (error) {
      if (error instanceof ElabError) fail(step, error.message);
      throw error;
    }

    // A rule may be cited bare: its quantifiers become placeholders, and the
    // first instance in the goal settles them.
    while (type.k === "pi" && !isArrow(type)) {
      const pi = type;
      type = whnf(state.metas.resolve(subst(pi.body, pi.x, state.metas.fresh())));
    }

    const equation = unfoldApp(type);
    if (equation.head.k !== "const" || equation.head.name !== "Eq" || equation.args.length !== 2) {
      fail(step, `'rw' needs an equation, but this term proves ${pretty(type)}`);
    }
    let [lhs, rhs] = reversed ? [equation.args[1], equation.args[0]] : equation.args;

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
        current.hyps.map((h) => (h.name === location ? { name: h.name, type: rewritten.result } : h)),
        current.target,
        current.tag,
      );
    } else {
      const rewritten = rewrite(current.target, lhs, rhs);
      if (!rewritten.changed) {
        fail(step, `'${pretty(lhs)}' does not occur in the goal`);
      }
      current = withHyps(current, current.hyps, rewritten.result, current.tag);
    }
  }

  // `rw` closes the goal when the rewrite leaves something true by reflexivity.
  const equation = unfoldApp(current.target);
  if (
    equation.head.k === "const" &&
    equation.head.name === "Eq" &&
    equation.args.length === 2 &&
    defEq(equation.args[0], equation.args[1])
  ) {
    state.goals = state.goals.slice(1);
    return;
  }
  replaceGoal(state, current);
}

export function runBlock(state: ProofState, steps: TacticStep[]): void {
  for (const step of steps) {
    runTactic(state, step);
    state.trace?.push({ line: step.line, goals: [...state.goals] });
    if (!step.focus && step.children.length > 0 && step.name !== "have") {
      // Steps that produced several goals may be followed by an indented block.
      runBlock(state, step.children);
    }
  }
}
