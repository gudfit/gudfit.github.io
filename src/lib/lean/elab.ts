/*
 * Elaboration: turning a written term into a type, against a local context and
 * an environment of results the course has already established.
 */

import {
  Const,
  Metas,
  Sort,
  app,
  asConst,
  defEq,
  instantiate,
  subst,
  unfoldApp,
  unify,
  whnf,
  type Expr,
} from "./core";
import { BUILTINS, entriesUpTo, type LibraryEntry } from "./library";
import { parseTermText, pretty } from "./syntax";

export interface Hyp {
  name: string;
  type: Expr;
}

export interface Goal {
  hyps: Hyp[];
  target: Expr;
  /** Lean's case tag, shown as `case inl` in the goal view. */
  tag?: string;
}

export class ElabError extends Error {}

// ---------------------------------------------------------------------------
// Environment
// ---------------------------------------------------------------------------

/** Constants that are part of the language rather than the library. */
const CONSTANT_TYPES: Record<string, Expr> = {
  True: Sort("Prop"),
  False: Sort("Prop"),
  Nat: Sort("Type"),
  Bool: Sort("Type"),
  true: Const("Bool"),
  false: Const("Bool"),
  Prop: Sort("Type"),
};

const cache = new Map<string, Expr>();

function parseStatement(name: string, source: string): Expr {
  const key = `${name} ${source}`;
  let parsed = cache.get(key);
  if (!parsed) {
    parsed = parseTermText(source);
    cache.set(key, parsed);
  }
  return parsed;
}

/**
 * The names a proof is allowed to cite. Scoping this to a lesson is what stops
 * an exercise being solved with a result the class has not reached yet.
 */
export interface Env {
  lookup(name: string): Expr | null;
  names(): string[];
  entries(): LibraryEntry[];
}

export function buildEnv(lesson?: number): Env {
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
    },
  };
}

/** The whole library, for a page that is not tied to a particular lesson. */
export const FULL_ENV = buildEnv();

// ---------------------------------------------------------------------------
// Elaboration
// ---------------------------------------------------------------------------

export interface Hole {
  mvar: Expr;
  type: Expr;
}

interface State {
  metas: Metas;
  env: Env;
  holes: Hole[];
  /** The whole local context, so error messages can suggest a hypothesis. */
  hyps: Hyp[];
}

/**
 * Instantiates leading implicit binders with fresh metavariables, and unfolds
 * as far as the head, so that `¬p` is seen for what it is: `p → False`.
 */
function openImplicits(type: Expr, state: State): Expr {
  let current = whnf(state.metas.resolve(type));
  while (current.k === "pi" && current.imp) {
    current = whnf(state.metas.resolve(subst(current.body, current.x, state.metas.fresh())));
  }
  return current;
}

/**
 * The same, but applying the term to the metavariables as it goes, so that a
 * lemma like `not_or : ∀ {a b}, …` becomes a usable `not_or ?a ?b`.
 */
function openImplicitsApplied(term: Expr, type: Expr, state: State): [Expr, Expr] {
  let currentTerm = term;
  let currentType = whnf(state.metas.resolve(type));
  while (currentType.k === "pi" && currentType.imp) {
    const placeholder = state.metas.fresh();
    currentTerm = app(currentTerm, placeholder);
    currentType = whnf(
      state.metas.resolve(subst(currentType.body, currentType.x, placeholder)),
    );
  }
  return [currentTerm, currentType];
}

const NUMERIC_FIELDS: Record<string, string[]> = {
  And: ["left", "right"],
  Iff: ["mp", "mpr"],
};

function headConstant(type: Expr): string | null {
  const { head } = unfoldApp(type);
  return head.k === "const" ? head.name : null;
}

/**
 * Lean's dot notation: `h.left` means `And.left h` when `h : a ∧ b`. The field
 * is looked up in the namespace of the head constant of `h`'s type, and `h` is
 * passed at the first explicit argument that expects that same head.
 */
function projection(
  receiver: Expr,
  receiverType: Expr,
  field: string,
  state: State,
): [Expr, Expr] | null {
  // A library lemma still carries its implicit binders; open them so that the
  // head of its statement is visible.
  const [base, baseType] = openImplicitsApplied(receiver, receiverType, state);
  // `hx : x ∈ A ∩ B` is a conjunction once the criterion is unfolded, so `hx.left`
  // has to look for the field in `And` rather than in `Mem`.
  const namespaceName = headConstant(whnf(state.metas.resolve(baseType)));
  if (!namespaceName) return null;

  const resolvedField = /^[0-9]+$/.test(field)
    ? NUMERIC_FIELDS[namespaceName]?.[Number(field) - 1]
    : field;
  if (!resolvedField) return null;

  const lemmaType = state.env.lookup(`${namespaceName}.${resolvedField}`);
  if (!lemmaType) return null;

  let term = Const(`${namespaceName}.${resolvedField}`);
  let type = openImplicits(lemmaType, state);

  // Walk to the argument the receiver belongs in.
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

function lookupLocal(hyps: Hyp[], name: string): Hyp | null {
  for (let i = hyps.length - 1; i >= 0; i--) {
    if (hyps[i].name === name) return hyps[i];
  }
  return null;
}

function resolveName(name: string, state: State): [Expr, Expr] {
  const local = lookupLocal(state.hyps, name);
  if (local) return [{ k: "var", name }, local.type];

  const global = state.env.lookup(name);
  if (global) return [Const(name), global];

  // `h.left`, `not_or.mp`, `h.right.left`: the longest prefix that names
  // something is the receiver, and what follows it is a chain of fields. A
  // library name carries dots of its own, which is why the longest goes first.
  const parts = name.split(".");
  for (let cut = parts.length - 1; cut >= 1; cut--) {
    const prefix = parts.slice(0, cut).join(".");
    const local = lookupLocal(state.hyps, prefix);
    const lemma = local ? null : state.env.lookup(prefix);
    if (!local && !lemma) continue;

    let current: [Expr, Expr] = local
      ? [{ k: "var", name: prefix }, local.type]
      : [Const(prefix), lemma!];

    let path = prefix;
    for (const field of parts.slice(cut)) {
      const projected = projection(current[0], current[1], field, state);
      if (!projected) {
        throw new ElabError(
          `'${path}' has type ${pretty(state.metas.resolve(current[1]))}, which has no field '${field}'`,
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

function suggest(name: string, state: State): string {
  const candidates = [...state.hyps.map((h) => h.name), ...state.env.names()];
  const close = candidates.find(
    (c) => c.toLowerCase() === name.toLowerCase() || levenshtein(c, name) <= 2,
  );
  return close ? ` (did you mean '${close}'?)` : "";
}

function levenshtein(a: string, b: string): number {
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

/**
 * Bidirectional elaboration. With an expected type, anonymous constructors and
 * lambdas can be elaborated; without one, the term's type is inferred.
 */
function elaborate(term: Expr, expected: Expr | null, state: State): { term: Expr; type: Expr } {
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

  // Anonymous constructor: ⟨_, _⟩ against ∧, ↔ or ∃. The shape is looked for
  // under the criterion, so that ⟨_, _⟩ builds an `x ∈ A ∩ B` as well as a `∧`.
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
        type: target,
      };
    }
    throw new ElabError(`⟨…⟩ does not build a proof of ${pretty(target)}`);
  }

  if (term.k === "lam") {
    let domain = term.dom;
    let codomain: Expr | null = null;
    if (target) {
      // `¬p` is `p → False`, and `x ∈ A \ B` hides one too, so it is the
      // criterion rather than the written form that has to be a function type.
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
      type: { k: "pi", x: term.x, dom: domain, body: body.type, imp: false },
    };
  }

  const inferred = infer(term, state);
  if (target) {
    const opened = openImplicits(inferred.type, state);
    if (!unify(opened, target, state.metas)) {
      throw new ElabError(
        `type mismatch\n  this term has type  ${pretty(state.metas.resolve(inferred.type))}\n  but it should prove ${pretty(target)}`,
      );
    }
    return { term: inferred.term, type: target };
  }
  return inferred;
}

/** The field of a term, as the parser records `(h hx).left`. */
function fieldOf(receiver: Expr, field: Expr, state: State): { term: Expr; type: Expr } {
  if (field.k !== "const") throw new ElabError("a field has to be a name");
  const base = infer(receiver, state);
  const projected = projection(base.term, base.type, field.name, state);
  if (!projected) {
    throw new ElabError(
      `this term has type ${pretty(state.metas.resolve(base.type))}, which has no field '${field.name}'`,
    );
  }
  return { term: projected[0], type: projected[1] };
}

function infer(term: Expr, state: State): { term: Expr; type: Expr } {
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
            `${pretty(state.metas.resolve(current.term))} takes no more arguments, but was given one`,
          );
        }
        const argument = elaborate(arg, type.dom, state);
        current = {
          term: app(current.term, argument.term),
          type: subst(type.body, type.x, argument.term),
        };
      }
      return current;
    }
  }
}

export interface ElabResult {
  term: Expr;
  type: Expr;
  holes: Hole[];
}

export function elabTerm(
  goal: Goal,
  term: Expr,
  expected: Expr | null,
  metas: Metas,
  env: Env,
): ElabResult {
  const state: State = { metas, env, holes: [], hyps: [...goal.hyps] };
  const result = elaborate(term, expected, state);
  return { term: result.term, type: metas.resolve(result.type), holes: state.holes };
}

/**
 * Peels arguments off a lemma until its conclusion matches the goal, the way
 * `apply` does. The arguments left unfilled come back as new goals.
 */
export function applyTerm(
  goal: Goal,
  term: Expr,
  metas: Metas,
  env: Env,
): { goals: Expr[]; ok: boolean } {
  const state: State = { metas, env, holes: [], hyps: [...goal.hyps] };
  const start = infer(term, state);

  const pending: Hole[] = [];
  let type = start.type;

  for (let depth = 0; depth <= 8; depth++) {
    const snapshot = new Map(metas.assignments);
    if (unify(openImplicits(type, state), goal.target, metas)) {
      // Arguments that unification worked out for itself are not goals.
      return {
        ok: true,
        goals: pending
          .filter((hole) => hole.mvar.k === "mvar" && !metas.assignments.has(hole.mvar.id))
          .map((hole) => metas.resolve(hole.type)),
      };
    }
    // A failed unification may have assigned metavariables on the way; undo it.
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

export { defEq, instantiate, pretty };
