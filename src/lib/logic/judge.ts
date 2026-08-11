/*
 * What makes an answer right.
 *
 * An exercise here is never given an answer to compare against. It is given a
 * criterion: what the answer has to mean, and what shape it has to be written
 * in. "The disjunctive normal form of (p → q) ∧ (q → r)" is settled by asking
 * whether what was typed agrees with that formula on every assignment and is a
 * disjunction of conjunctions of literals — neither of which requires knowing
 * the answer. The page can mark the work without carrying the solution, the way
 * the Lean exercises can.
 *
 * Where the answer is one of a few named things rather than a formula, the
 * criterion is a hash of it, made when the page is built. The page still cannot
 * be read for the answer.
 */

import {
  FormulaError,
  countLiterals,
  countParts,
  describe,
  evaluate,
  isCNF,
  isDNF,
  parseFormula,
  pretty,
  rows,
  truthTable,
  usedConnectives,
  type Assignment,
} from "./formula";

export interface Verdict {
  /** `close` is right in meaning but not yet in the form asked for. */
  status: "idle" | "correct" | "close" | "wrong";
  message: string;
  /** The formula as it was read, echoed under the box. */
  reading?: string;
}

export interface FormulaSpec {
  /** The variables the exercise is written in, in truth-table order. */
  vars: string[];
  /** The answer must agree with this formula under every assignment. */
  equivalentTo?: string;
  /** …or with this column of the truth table, ⊤ first, as `1`s and `0`s. */
  truth?: string;
  /** The shape the answer has to be written in. */
  form?: "dnf" | "cnf";
  /** If given, the only connectives allowed, by symbol. */
  connectives?: string[];
  /** Bounds that give "simplify as far as it will go" something to mean. */
  maxLiterals?: number;
  maxParts?: number;
}

export interface AssignmentSpec {
  vars: string[];
  /** Evaluated at the assignment given; the answer is right when it comes out
   *  `wanted`. */
  formula: string;
  wanted: boolean;
}

const idle: Verdict = { status: "idle", message: "" };

/** The column the answer has to reproduce. */
function targetTable(spec: FormulaSpec): string {
  if (spec.truth !== undefined) return spec.truth;
  if (spec.equivalentTo === undefined) {
    throw new FormulaError("this exercise says nothing about what would be right");
  }
  return truthTable(parseFormula(spec.equivalentTo, spec.vars), spec.vars);
}

/**
 * Checked when the page is built, so a mistake in an exercise is a broken build
 * rather than a reader stuck on an answer that cannot be right.
 */
export function validateFormulaSpec(spec: FormulaSpec): void {
  if (spec.vars.length === 0) throw new FormulaError("an exercise needs its variables");
  const table = targetTable(spec);
  const expected = 1 << spec.vars.length;
  if (table.length !== expected || /[^01]/.test(table)) {
    throw new FormulaError(
      `a truth table over ${spec.vars.join(", ")} has ${expected} rows, not ${table.length}`,
    );
  }
}

export function judgeFormula(input: string, spec: FormulaSpec): Verdict {
  if (input.trim().length === 0) return idle;

  let formula;
  try {
    formula = parseFormula(input, spec.vars);
  } catch (error) {
    if (error instanceof FormulaError) return { status: "wrong", message: error.message };
    throw error;
  }

  const reading = pretty(formula);
  const wrong = (message: string): Verdict => ({ status: "wrong", message, reading });

  if (spec.connectives) {
    const allowed = new Set(spec.connectives);
    const extra = [...usedConnectives(formula)].filter((symbol) => !allowed.has(symbol));
    if (extra.length > 0) {
      return wrong(
        `${extra.join(" and ")} cannot be used here; this one is to be written with ${spec.connectives.join(", ")} alone`,
      );
    }
  }

  const target = targetTable(spec);
  const mine = truthTable(formula, spec.vars);
  const row = firstDifference(mine, target);
  if (row >= 0) {
    const env = rows(spec.vars)[row];
    return wrong(
      `not equivalent: this comes out ${mark(mine[row])} when ${describe(env, spec.vars)}, ` +
        `where it should be ${mark(target[row])}`,
    );
  }

  if (spec.form === "dnf" && !isDNF(formula)) {
    return close("this means the right thing, but it is not a disjunction of conjunctions of literals");
  }
  if (spec.form === "cnf" && !isCNF(formula)) {
    return close("this means the right thing, but it is not a conjunction of disjunctions of literals");
  }

  if (spec.form && spec.maxParts !== undefined) {
    const parts = countParts(formula, spec.form);
    const noun = spec.form === "dnf" ? "term" : "clause";
    if (parts > spec.maxParts) {
      return close(`equivalent and in the right form, but ${parts} ${noun}s where ${spec.maxParts} will do`);
    }
  }

  if (spec.maxLiterals !== undefined) {
    const literals = countLiterals(formula);
    if (literals > spec.maxLiterals) {
      return close(
        `equivalent and in the right form, but ${literals} literals where ${spec.maxLiterals} will do`,
      );
    }
  }

  return { status: "correct", message: "correct", reading };

  function close(message: string): Verdict {
    return { status: "close", message, reading };
  }
}

export function judgeAssignment(values: Assignment, spec: AssignmentSpec): Verdict {
  const formula = parseFormula(spec.formula, spec.vars);
  const value = evaluate(formula, values);
  if (value === spec.wanted) return { status: "correct", message: "correct" };
  return {
    status: "wrong",
    message: `there it comes out ${mark(value ? "1" : "0")}`,
  };
}

function firstDifference(a: string, b: string): number {
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return i;
  return -1;
}

function mark(bit: string): string {
  return bit === "1" ? "⊤" : "⊥";
}
