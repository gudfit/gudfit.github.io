/*
 * The entry point: source in, diagnostics and a goal state out.
 */

import { Metas, Var, type Expr } from "./core";
import { ElabError, buildEnv, elabTerm, type Goal, type Hyp } from "./elab";
import { ParseError, parseDeclaration, pretty } from "./syntax";
import { TacticError, runBlock, type ProofState } from "./tactics";

export interface Diagnostic {
  severity: "error" | "warning" | "info";
  message: string;
  line: number;
}

export interface TracePoint {
  line: number;
  goals: Goal[];
}

export interface CheckResult {
  /** Complete: no goals left, no errors, and no appeal to `sorry`. */
  ok: boolean;
  diagnostics: Diagnostic[];
  goals: Goal[];
  trace: TracePoint[];
  /** The statement as the checker understood it, for the goal view header. */
  statement: string | null;
}

export interface CheckOptions {
  /**
   * Only results established on or before this lesson may be cited. Leaving it
   * out opens the whole library.
   */
  lesson?: number;
}

export function check(source: string, options: CheckOptions = {}): CheckResult {
  const diagnostics: Diagnostic[] = [];
  const trace: TracePoint[] = [];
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
        statement: null,
      };
    }
    throw error;
  }

  // Binders become the hypotheses the proof starts from.
  const hyps: Hyp[] = [];
  let target: Expr = declaration.type ?? Var("_");
  for (const binder of declaration.binders) {
    hyps.push({ name: binder.name, type: binder.type ?? Var("_") });
  }

  const metas = new Metas();
  const state: ProofState = {
    goals: [{ hyps, target }],
    metas,
    env,
    lesson: options.lesson,
    admitted: false,
    trace,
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
          line: error instanceof ParseError ? error.line : declaration.line,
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
      message: `unsolved goals\n${remaining.map(showGoal).join("\n\n")}`,
      line: lastLine(source),
    });
  }

  if (state.admitted && diagnostics.length === 0) {
    diagnostics.push({
      severity: "warning",
      message: "this proof uses 'sorry', so it is not finished",
      line: declaration.line,
    });
  }

  return {
    ok: diagnostics.every((d) => d.severity !== "error") && remaining.length === 0 && !state.admitted,
    diagnostics,
    goals: remaining,
    trace: trace.map((point) => ({
      line: point.line,
      goals: point.goals.map((goal) => resolveGoal(goal, metas)),
    })),
    statement,
  };
}

/**
 * The goal a proof opens with, taken straight from the statement. Used to show
 * a reader what they have to work with before they have written anything.
 */
export function openingGoal(source: string): Goal | null {
  for (const candidate of [source, `${source}\n  sorry`]) {
    try {
      const declaration = parseDeclaration(candidate);
      return {
        hyps: declaration.binders.map((binder) => ({
          name: binder.name,
          type: binder.type ?? Var("_"),
        })),
        target: declaration.type ?? Var("_"),
      };
    } catch {
      continue;
    }
  }
  return null;
}

function resolveGoal(goal: Goal, metas: Metas): Goal {
  return {
    hyps: goal.hyps.map((h) => ({ name: h.name, type: metas.resolve(h.type) })),
    target: metas.resolve(goal.target),
    tag: goal.tag,
  };
}

/** Renders a goal the way Lean's info view does. */
export function showGoal(goal: Goal): string {
  const lines: string[] = [];
  if (goal.tag) lines.push(`case ${goal.tag}`);

  // Consecutive hypotheses of the same type share a line, as Lean prints them.
  const groups: { names: string[]; type: string }[] = [];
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

function lastLine(source: string): number {
  const lines = source.split("\n");
  for (let i = lines.length - 1; i >= 0; i--) {
    if (lines[i].trim().length > 0) return i + 1;
  }
  return lines.length;
}
