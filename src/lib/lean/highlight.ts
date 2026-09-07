/*
 * Syntax highlighting for the editor overlay and the goal view. It runs off the
 * same tokeniser the parser uses, so what is coloured is exactly what is read.
 */

import { showGoal } from "./check";
import type { Goal } from "./elab";
import { TYPE_NAMES, tokenize, type Token } from "./syntax";

const CONNECTIVES = new Set([
  "→", "↔", "∧", "∨", "¬", "∀", "∃", "⊢", "←", "≠", "≤", "≥",
  "∈", "∉", "⊆", "⊂", "∪", "∩", "\\", "∅", "𝒫", "≈", "≼", "↑",
]);

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function className(token: Token): string | null {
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
      // `ω` is the one lower-case name that stands for a set of the course.
      if (token.text === "ω") return "lean-constant";
      // `Or.inl`, `Classical.em`: a dotted or capitalised name is from the library.
      if (token.text.includes(".") || /^[A-Z]/.test(token.text)) return "lean-constant";
      return null;
  }
}

/** Highlights a fragment, returning HTML with no wrapping element. */
export function highlight(source: string): string {
  return tokenize(source)
    .map((token) => {
      const text = escapeHtml(token.text);
      const cls = className(token);
      return cls ? `<span class="${cls}">${text}</span>` : text;
    })
    .join("");
}

/** Renders a goal state the way Lean's info view does, with the same colours. */
export function renderGoals(goals: Goal[]): string {
  if (goals.length === 0) return `<span class="lean-done">Goals accomplished.</span>`;

  return goals
    .map((goal, index) => {
      const heading =
        goals.length > 1
          ? `<span class="lean-case">goal ${index + 1} of ${goals.length}</span>\n`
          : "";
      const body = showGoal(goal)
        .split("\n")
        .map((line) => {
          if (line.startsWith("case ")) return `<span class="lean-case">${escapeHtml(line)}</span>`;
          if (line.startsWith("⊢")) {
            return `<span class="lean-turnstile">⊢</span>${highlight(line.slice(1))}`;
          }
          return highlight(line);
        })
        .join("\n");
      return heading + body;
    })
    .join("\n\n");
}

/**
 * Highlights line by line, wrapping each in a numbered row. `offset` is the
 * number of lines that came before, so a proof body can carry on the numbering
 * from the statement above it.
 */
export function highlightLines(source: string, offset = 0, errorLines: number[] = []): string {
  const lines = source.split("\n");
  const errors = new Set(errorLines);
  return lines
    .map((line, index) => {
      const number = offset + index + 1;
      const marked = errors.has(number) ? " lean-line-error" : "";
      return (
        `<span class="lean-line${marked}">` +
        `<span class="lean-line-number">${number}</span>` +
        `<span class="lean-line-text">${highlight(line) || "​"}</span>` +
        `</span>`
      );
    })
    .join("");
}
