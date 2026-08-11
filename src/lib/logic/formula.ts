/*
 * Propositional formulas, as a reader types them.
 *
 * The exercises that are checked rather than marked ask three things of a
 * formula: to read it back in the notation of the lecture, to know what it
 * means under every assignment, and to see what shape it has been written in.
 * Nothing here knows about any particular exercise — the criteria live in
 * `judge.ts` — and nothing here ever holds an answer.
 *
 * The notation accepted is the lecture's, plus the ASCII most people reach for
 * at a keyboard: `->` for →, `/\` or `&` for ∧, `\/` or `|` for ∨, `~` or `!`
 * for ¬, `<->` for ↔, `^` for ⊕, and `T`/`F` for ⊤/⊥. The `\to` abbreviations
 * of the Lean editor work in the box too; they are expanded before the text
 * arrives here.
 *
 * One rule is enforced rather than guessed at. The lecture gives ⊕ no
 * precedence, so `p ⊕ q ∧ r` is not read as anything: it is refused, with a
 * message asking for the brackets the lecture insists on.
 */

export type BinOp = "and" | "or" | "xor" | "imp" | "iff";

export type Formula =
  | { kind: "var"; name: string }
  | { kind: "const"; value: boolean }
  | { kind: "not"; arg: Formula }
  | { kind: "bin"; op: BinOp; left: Formula; right: Formula };

export class FormulaError extends Error {}

/** The symbol each connective is printed with. */
export const SYMBOL: Record<BinOp | "not", string> = {
  not: "¬",
  and: "∧",
  or: "∨",
  xor: "⊕",
  imp: "→",
  iff: "↔",
};

// ---------------------------------------------------------------------------
// Reading
// ---------------------------------------------------------------------------

type Token =
  | { kind: "open" }
  | { kind: "close" }
  | { kind: "not" }
  | { kind: "bin"; op: BinOp }
  | { kind: "const"; value: boolean }
  | { kind: "var"; name: string };

const bin = (op: BinOp): Token => ({ kind: "bin", op });
const constant = (value: boolean): Token => ({ kind: "const", value });

/** Written longest first, so `<->` is never read as `<` followed by `-`. */
const PUNCTUATION: [string, Token][] = [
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
  ["]", { kind: "close" }],
];

PUNCTUATION.sort((a, b) => b[0].length - a[0].length);

/** Words that name a connective or a truth value, unless the exercise has
 *  claimed them as variables. */
const WORDS: Record<string, Token> = {
  and: bin("and"),
  or: bin("or"),
  xor: bin("xor"),
  iff: bin("iff"),
  implies: bin("imp"),
  not: { kind: "not" },
  true: constant(true),
  false: constant(false),
  T: constant(true),
  F: constant(false),
};

const IDENTIFIER = /^[A-Za-z_][A-Za-z0-9_']*/;

function list(names: string[]): string {
  if (names.length <= 1) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

function tokenize(source: string, vars: string[]): Token[] {
  const known = new Set(vars);
  const tokens: Token[] = [];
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
          `this exercise is written in ${list(vars)}; “${word}” is not one of them`,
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

    // `p=1 q=0` is a natural thing to type, and the wrong thing to type here.
    if (char === "=") {
      throw new FormulaError(
        "this box wants a formula rather than an assignment: write the proposition itself",
      );
    }

    throw new FormulaError(`“${char}” is not something that can appear in a formula`);
  }

  return tokens;
}

/**
 * Precedence, tightest last, as the lecture sets it out: negation, then
 * conjunction, then disjunction, then implication. ⊕ appears nowhere in that
 * list, which is exactly why it has to be bracketed.
 */
class Parser {
  private i = 0;
  /** Whether what was just parsed stands on its own: an atom, a bracketed
   *  group, or a negation of one. Only such a thing may flank a ⊕. */
  private closed = false;

  constructor(private readonly tokens: Token[]) {}

  parse(): Formula {
    const formula = this.iff();
    if (this.i < this.tokens.length) {
      throw new FormulaError("there is more here than one formula; check the brackets");
    }
    return formula;
  }

  private peek(): Token | undefined {
    return this.tokens[this.i];
  }

  private at(op: BinOp): boolean {
    const token = this.peek();
    return token?.kind === "bin" && token.op === op;
  }

  private iff(): Formula {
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

  private imp(): Formula {
    const left = this.xor();
    if (!this.at("imp")) return left;
    this.i += 1;
    // Right-associative: p → q → r is p → (q → r).
    const right = this.imp();
    this.closed = false;
    return { kind: "bin", op: "imp", left, right };
  }

  private xor(): Formula {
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

  private or(): Formula {
    let left = this.and();
    while (this.at("or")) {
      this.i += 1;
      const right = this.and();
      left = { kind: "bin", op: "or", left, right };
      this.closed = false;
    }
    return left;
  }

  private and(): Formula {
    let left = this.negation();
    while (this.at("and")) {
      this.i += 1;
      const right = this.negation();
      left = { kind: "bin", op: "and", left, right };
      this.closed = false;
    }
    return left;
  }

  private negation(): Formula {
    if (this.peek()?.kind === "not") {
      this.i += 1;
      const arg = this.negation();
      this.closed = true;
      return { kind: "not", arg };
    }
    return this.atom();
  }

  private atom(): Formula {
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
      return token.kind === "var"
        ? { kind: "var", name: token.name }
        : { kind: "const", value: token.value };
    }

    if (token.kind === "bin") {
      throw new FormulaError(`${SYMBOL[token.op]} has nothing on its left`);
    }
    throw new FormulaError("a bracket is closed that was never opened");
  }
}

const unbracketed = "⊕ has no agreed precedence, so each side of it needs its own brackets";

export function parseFormula(source: string, vars: string[]): Formula {
  const text = source.trim();
  if (text.length === 0) throw new FormulaError("nothing written yet");
  return new Parser(tokenize(text, vars)).parse();
}

// ---------------------------------------------------------------------------
// Meaning
// ---------------------------------------------------------------------------

export type Assignment = Record<string, boolean>;

export function evaluate(f: Formula, env: Assignment): boolean {
  switch (f.kind) {
    case "var":
      return env[f.name] === true;
    case "const":
      return f.value;
    case "not":
      return !evaluate(f.arg, env);
    case "bin": {
      const left = evaluate(f.left, env);
      const right = evaluate(f.right, env);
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

/**
 * Every assignment, in the order the lecture's truth tables run: the variables
 * in the order given, ⊤ before ⊥, the last variable changing fastest.
 */
export function rows(vars: string[]): Assignment[] {
  const total = 1 << vars.length;
  const out: Assignment[] = [];
  for (let i = 0; i < total; i++) {
    const env: Assignment = {};
    vars.forEach((name, j) => {
      env[name] = ((i >> (vars.length - 1 - j)) & 1) === 0;
    });
    out.push(env);
  }
  return out;
}

/** The formula's column of that table, as `1`s and `0`s. */
export function truthTable(f: Formula, vars: string[]): string {
  return rows(vars)
    .map((env) => (evaluate(f, env) ? "1" : "0"))
    .join("");
}

/** "p is ⊤, q is ⊥, r is ⊤". */
export function describe(env: Assignment, vars: string[]): string {
  return vars.map((name) => `${name} is ${env[name] ? "⊤" : "⊥"}`).join(", ");
}

// ---------------------------------------------------------------------------
// Shape
// ---------------------------------------------------------------------------

export function isLiteral(f: Formula): boolean {
  if (f.kind === "var" || f.kind === "const") return true;
  return f.kind === "not" && (f.arg.kind === "var" || f.arg.kind === "const");
}

/** A conjunction of literals, or one literal on its own. */
function isTerm(f: Formula): boolean {
  if (f.kind === "bin" && f.op === "and") return isTerm(f.left) && isTerm(f.right);
  return isLiteral(f);
}

/** A disjunction of literals, or one literal on its own. */
function isClause(f: Formula): boolean {
  if (f.kind === "bin" && f.op === "or") return isClause(f.left) && isClause(f.right);
  return isLiteral(f);
}

export function isDNF(f: Formula): boolean {
  if (f.kind === "bin" && f.op === "or") return isDNF(f.left) && isDNF(f.right);
  return isTerm(f);
}

export function isCNF(f: Formula): boolean {
  if (f.kind === "bin" && f.op === "and") return isCNF(f.left) && isCNF(f.right);
  return isClause(f);
}

/** How many pieces the top level breaks into: terms of a DNF, clauses of a CNF. */
export function countParts(f: Formula, form: "dnf" | "cnf"): number {
  const joint = form === "dnf" ? "or" : "and";
  if (f.kind === "bin" && f.op === joint) {
    return countParts(f.left, form) + countParts(f.right, form);
  }
  return 1;
}

/** Occurrences of a variable, negated or not. */
export function countLiterals(f: Formula): number {
  switch (f.kind) {
    case "var":
    case "const":
      return 1;
    case "not":
      return countLiterals(f.arg);
    case "bin":
      return countLiterals(f.left) + countLiterals(f.right);
  }
}

export function usedConnectives(f: Formula): Set<string> {
  const found = new Set<string>();
  const walk = (g: Formula): void => {
    if (g.kind === "not") {
      found.add(SYMBOL.not);
      walk(g.arg);
    } else if (g.kind === "bin") {
      found.add(SYMBOL[g.op]);
      walk(g.left);
      walk(g.right);
    }
  };
  walk(f);
  return found;
}

export function usedVars(f: Formula): Set<string> {
  const found = new Set<string>();
  const walk = (g: Formula): void => {
    if (g.kind === "var") found.add(g.name);
    else if (g.kind === "not") walk(g.arg);
    else if (g.kind === "bin") {
      walk(g.left);
      walk(g.right);
    }
  };
  walk(f);
  return found;
}

// ---------------------------------------------------------------------------
// Writing back
// ---------------------------------------------------------------------------

const PRECEDENCE: Record<BinOp | "not", number> = {
  iff: 1,
  imp: 2,
  xor: 3,
  or: 4,
  and: 5,
  not: 6,
};

function precedenceOf(f: Formula): number {
  if (f.kind === "bin") return PRECEDENCE[f.op];
  if (f.kind === "not") return PRECEDENCE.not;
  return 7;
}

/**
 * The formula as the lecture would set it, with the brackets the precedence
 * rules make unnecessary dropped. What a reader sees echoed back under the box
 * is this, so a misread formula shows itself before it is judged.
 */
export function pretty(f: Formula): string {
  switch (f.kind) {
    case "var":
      return f.name;
    case "const":
      return f.value ? "⊤" : "⊥";
    case "not":
      return `¬${wrap(f.arg, PRECEDENCE.not)}`;
    case "bin": {
      const level = PRECEDENCE[f.op];
      // ⊕ is bracketed on both sides, as it must be written.
      if (f.op === "xor") {
        return `${wrap(f.left, PRECEDENCE.not)} ⊕ ${wrap(f.right, PRECEDENCE.not)}`;
      }
      // Precedence makes the brackets round a term of a disjunction redundant,
      // but the notes write them — `(p ∧ ¬q) ∨ (¬p ∧ q)` — and a normal form
      // read back without them looks misread. They are kept.
      if (f.op === "or") return `${term(f.left)} ∨ ${term(f.right)}`;
      // → is right-associative, ∧ and ∨ are left-associative, ↔ neither.
      const leftLimit = f.op === "imp" || f.op === "iff" ? level + 1 : level;
      const rightLimit = f.op === "imp" ? level : level + 1;
      return `${wrap(f.left, leftLimit)} ${SYMBOL[f.op]} ${wrap(f.right, rightLimit)}`;
    }
  }
}

function wrap(f: Formula, limit: number): string {
  const text = pretty(f);
  return precedenceOf(f) < limit ? `(${text})` : text;
}

function term(f: Formula): string {
  return f.kind === "bin" && f.op === "and"
    ? `(${pretty(f)})`
    : wrap(f, PRECEDENCE.or);
}
