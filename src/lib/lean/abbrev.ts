/*
 * The abbreviations Lean's editor extension provides: type `\to` and get `→`.
 * Without these, nobody can write a proof on a blog page.
 */

export const ABBREVIATIONS: Record<string, string> = {
  to: "→",
  r: "→",
  imp: "→",
  l: "←",
  "<-": "←",
  iff: "↔",
  lr: "↔",
  and: "∧",
  or: "∨",
  not: "¬",
  n: "¬",
  forall: "∀",
  ex: "∃",
  exists: "∃",
  "<": "⟨",
  ">": "⟩",
  ".": "·",
  cdot: "·",
  ne: "≠",
  le: "≤",
  ge: "≥",
  in: "∈",
  nin: "∉",
  sub: "⊆",
  ss: "⊂",
  approx: "≈",
  preceq: "≼",
  up: "↑",
  uparrow: "↑",
  cup: "∪",
  cap: "∩",
  bigcup: "⋃",
  bigcap: "⋂",
  U: "⋃",
  I: "⋂",
  preimage: "⁻¹'",
  "-1": "⁻¹",
  ast: "∗",
  mid: "∣",
  setminus: "\\",
  powerset: "𝒫",
  scrP: "𝒫",
  x: "×",
  N: "ℕ",
  Z: "ℤ",
  Q: "ℚ",
  R: "ℝ",
  emptyset: "∅",
  o: "∘",
  oplus: "⊕",
  alpha: "α",
  beta: "β",
  gamma: "γ",
  delta: "δ",
  epsilon: "ε",
  theta: "θ",
  lambda: "λ",
  mu: "μ",
  pi: "π",
  sigma: "σ",
  phi: "φ",
  psi: "ψ",
  omega: "ω",
  Gamma: "Γ",
  Delta: "Δ",
  Sigma: "Σ",
  Omega: "Ω",
  qed: "∎",
};

const KEYS = Object.keys(ABBREVIATIONS);

/**
 * Given the text before the caret, decides whether a trailing `\abbrev` should
 * expand now, following the rule Lean's editor uses:
 *
 *   - an exact match expands as soon as no longer abbreviation could be meant,
 *     or immediately if the reader pressed space;
 *   - once what has been typed can no longer begin any abbreviation, the
 *     longest prefix that is one expands and the rest is left alone. This is
 *     what lets `\<h` produce `⟨h`, even though `\<-` also exists.
 */
export function expansionAt(
  before: string,
  eager: boolean,
): { replace: number; text: string } | null {
  const match = /\\([A-Za-z<>.-]*)$/.exec(before);
  if (!match) return null;

  const typed = match[1];
  if (typed.length === 0) return null;

  const exact = ABBREVIATIONS[typed];
  if (exact !== undefined) {
    const extendable = KEYS.some((key) => key !== typed && key.startsWith(typed));
    return extendable && !eager ? null : { replace: typed.length + 1, text: exact };
  }

  if (KEYS.some((key) => key.startsWith(typed))) return null;

  for (let length = typed.length - 1; length >= 1; length--) {
    const value = ABBREVIATIONS[typed.slice(0, length)];
    if (value !== undefined) {
      return { replace: typed.length + 1, text: value + typed.slice(length) };
    }
  }
  return null;
}
