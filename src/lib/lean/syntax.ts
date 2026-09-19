/*
 * Concrete syntax: the tokeniser, the term and tactic-block parsers, and the
 * pretty printer that puts goals back on screen in Lean notation.
 *
 * The tokeniser keeps whitespace and comments in the stream so the editor's
 * highlighter can run off exactly the same lexical rules as the parser.
 */

import {
  And,
  Arrow,
  Const,
  Eq,
  Exists,
  Iff,
  Lam,
  Lit,
  Not,
  Comp,
  Iinter,
  Image,
  Insert,
  Iunion,
  Or,
  Pair,
  Pi,
  Preimage,
  Prod,
  Singleton,
  Sort,
  Var,
  app,
  asAnd,
  asExists,
  asIff,
  asConst as asConstApp,
  asNot,
  asOr,
  isArrow,
  occurs,
  unfoldApp,
  type Expr,
} from "./core";

// ---------------------------------------------------------------------------
// Tokeniser
// ---------------------------------------------------------------------------

export type TokenKind =
  | "ident"
  | "number"
  | "keyword"
  | "tactic"
  | "symbol"
  | "comment"
  | "space"
  | "sorry";

export interface Token {
  kind: TokenKind;
  text: string;
  start: number;
  end: number;
  line: number;
  col: number;
}

export const KEYWORDS = new Set([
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
  "if",
]);

export const TACTICS = new Set([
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
  "case",
]);

export const TYPE_NAMES = new Set([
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
  "false",
]);

/** Multi-character symbols, longest first so that `:=` never lexes as `:`. */
const SYMBOLS = [
  "⁻¹'",
  "⁻¹",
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
  "≈",
  "≼",
  "↑",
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
  "∗",
  "∣",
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
  "&",
];

const IDENT_START = /[A-Za-zα-ωΑ-Ω_ℕℤℚℝ]/;
const IDENT_BODY = /[A-Za-z0-9α-ωΑ-Ω_'!?₀-₉ℕℤℚℝ]/;

export function tokenize(source: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  let line = 1;
  let lineStart = 0;

  const push = (kind: TokenKind, start: number, end: number) => {
    tokens.push({
      kind,
      text: source.slice(start, end),
      start,
      end,
      line,
      col: start - lineStart + 1,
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

    if (ch === " " || ch === "\t" || ch === "\r") {
      const start = i;
      while (i < source.length && (source[i] === " " || source[i] === "\t" || source[i] === "\r")) {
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
      // Dotted names: `Or.inl`, `h.left`, `h.1`.
      while (
        source[i] === "." &&
        i + 1 < source.length &&
        (IDENT_START.test(source[i + 1]) || /[0-9]/.test(source[i + 1]))
      ) {
        i += 1;
        while (i < source.length && IDENT_BODY.test(source[i])) i += 1;
      }
      const text = source.slice(start, i);
      const kind: TokenKind =
        text === "sorry"
          ? "sorry"
          : KEYWORDS.has(text)
            ? "keyword"
            : TACTICS.has(text)
              ? "tactic"
              : "ident";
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

// ---------------------------------------------------------------------------
// Parser
// ---------------------------------------------------------------------------

export class ParseError extends Error {
  constructor(
    message: string,
    readonly line: number,
    readonly col: number,
  ) {
    super(message);
  }
}

export interface Binder {
  name: string;
  type: Expr | null;
  implicit: boolean;
}

export interface TacticStep {
  name: string;
  /** The tactic's arguments, as raw tokens, ready for a term parse. */
  args: Token[];
  line: number;
  col: number;
  /** Steps nested under a `·` focus dot, a `case` block, or a `have … := by`. */
  children: TacticStep[];
  /** Present for `·` and `case`, which focus rather than run a tactic. */
  focus: boolean;
}

export interface Declaration {
  keyword: string;
  name: string | null;
  binders: Binder[];
  type: Expr | null;
  /** `null` when the proof is a term rather than a `by` block. */
  tactics: TacticStep[] | null;
  term: Expr | null;
  line: number;
}

const NORMALISED: Record<string, string> = {
  "->": "→",
  "<-": "←",
  "<->": "↔",
  "/\\": "∧",
  "\\/": "∨",
};

class Parser {
  private pos = 0;

  constructor(private readonly tokens: Token[]) {}

  static of(tokens: Token[]): Parser {
    return new Parser(tokens.filter((t) => t.kind !== "space" && t.kind !== "comment"));
  }

  private peek(offset = 0): Token | undefined {
    return this.tokens[this.pos + offset];
  }

  private text(offset = 0): string {
    const token = this.peek(offset);
    if (!token) return "";
    return NORMALISED[token.text] ?? token.text;
  }

  private next(): Token {
    const token = this.tokens[this.pos];
    if (!token) this.fail("unexpected end of input");
    this.pos += 1;
    return token;
  }

  private at(...texts: string[]): boolean {
    return texts.includes(this.text());
  }

  private eat(...texts: string[]): boolean {
    if (this.at(...texts)) {
      this.pos += 1;
      return true;
    }
    return false;
  }

  private expect(text: string): Token {
    if (!this.at(text)) this.fail(`expected '${text}'`);
    return this.next();
  }

  private fail(message: string): never {
    const token = this.peek() ?? this.tokens[this.tokens.length - 1];
    const found = this.peek() ? `, found '${this.peek()!.text}'` : "";
    throw new ParseError(`${message}${found}`, token?.line ?? 1, token?.col ?? 1);
  }

  atEnd(): boolean {
    return this.pos >= this.tokens.length;
  }

  // --- terms ---------------------------------------------------------------

  term(): Expr {
    return this.iff();
  }

  private iff(): Expr {
    let left = this.arrow();
    while (this.eat("↔")) left = Iff(left, this.arrow());
    return left;
  }

  private arrow(): Expr {
    const left = this.disjunction();
    if (this.eat("→")) return Arrow(left, this.arrow());
    return left;
  }

  private disjunction(): Expr {
    const left = this.conjunction();
    if (this.eat("∨")) return Or(left, this.disjunction());
    if (this.eat("||")) return app(Const("or"), left, this.disjunction());
    return left;
  }

  private conjunction(): Expr {
    const left = this.negation();
    if (this.eat("∧")) return And(left, this.conjunction());
    if (this.eat("&&")) return app(Const("and"), left, this.conjunction());
    return left;
  }

  private negation(): Expr {
    if (this.eat("¬")) return Not(this.negation());
    return this.relation();
  }

  private relation(): Expr {
    const left = this.additive();
    if (this.eat("=")) return Eq(left, this.additive());
    if (this.eat("≠")) return Not(Eq(left, this.additive()));
    if (this.eat("<")) return app(Const("Nat.lt"), left, this.additive());
    if (this.eat("≤")) return app(Const("Nat.le"), left, this.additive());
    if (this.eat(">")) return app(Const("Nat.lt"), this.additive(), left);
    if (this.eat("≥")) return app(Const("Nat.le"), this.additive(), left);
    if (this.eat("∈")) return app(Const("Mem"), left, this.additive());
    if (this.eat("∉")) return Not(app(Const("Mem"), left, this.additive()));
    // The lecture writes ⊆ as ⊂; both are read as inclusion, proper or not.
    if (this.eat("⊆") || this.eat("⊂")) return app(Const("Subset"), left, this.additive());
    // The two comparisons of sizes, which are statements about functions:
    // `A ≈ B` is a bijection between them, `A ≼ B` an injection of A into B.
    if (this.eat("∣")) return app(Const("Dvd"), left, this.additive());
    if (this.eat("≈")) return app(Const("Equinum"), left, this.additive());
    if (this.eat("≼")) return app(Const("Dominated"), left, this.additive());
    return left;
  }

  private additive(): Expr {
    let left = this.multiplicative();
    for (;;) {
      if (this.eat("+")) left = app(Const("Nat.add"), left, this.multiplicative());
      else if (this.eat("-")) left = app(Const("Nat.sub"), left, this.multiplicative());
      else if (this.eat("∪")) left = app(Const("Union"), left, this.multiplicative());
      else return left;
    }
  }

  private multiplicative(): Expr {
    let left = this.setImage();
    for (;;) {
      if (this.eat("*")) left = app(Const("Nat.mul"), left, this.setImage());
      else if (this.eat("∗")) left = app(Const("Mul"), left, this.setImage());
      else if (this.eat("/")) left = app(Const("Nat.div"), left, this.setImage());
      else if (this.eat("%")) left = app(Const("Nat.mod"), left, this.setImage());
      else if (this.eat("×")) left = Prod(left, this.setImage());
      else if (this.eat("∩")) left = app(Const("Inter"), left, this.setImage());
      else if (this.eat("\\")) left = app(Const("Sdiff"), left, this.setImage());
      else return left;
    }
  }

  /** `f '' S` and `f ⁻¹' U`, which bind tighter than the set operations. */
  private setImage(): Expr {
    let left = this.power();
    for (;;) {
      if (this.eat("''")) left = Image(left, this.power());
      else if (this.eat("⁻¹'")) left = Preimage(left, this.power());
      else return left;
    }
  }

  private power(): Expr {
    const left = this.application();
    if (this.eat("^")) return app(Const("Nat.pow"), left, this.power());
    if (this.eat("∘")) return Comp(left, this.power());
    return left;
  }

  private application(): Expr {
    // Boolean `!` binds as tightly as application, so `!b = true` compares the
    // negated value rather than negating the comparison.
    if (this.eat("!")) return app(Const("not"), this.application());
    let head = this.postfix(this.fields(this.atom()));
    while (this.startsAtom()) head = app(head, this.postfix(this.fields(this.atom())));
    return head;
  }

  /**
   * The two postfix notations of the permutations chapter, which bind tighter
   * than application, as they do in Lean: `f^[n]`, the n-th power of a map, and
   * `n !`, the factorial. A `!` is postfix only when no term follows it; in
   * front of a term it is Boolean negation, as it always was.
   */
  private postfix(operand: Expr): Expr {
    let current = operand;
    for (;;) {
      if (this.text() === "^" && this.text(1) === "[") {
        this.next();
        this.next();
        const exponent = this.term();
        this.expect("]");
        current = app(Const("Iter"), current, exponent);
      } else if (this.text() === "!" && !this.startsAtom(1)) {
        this.next();
        current = app(Const("Nat.factorial"), current);
      } else if (this.text() === "⁻¹") {
        this.next();
        current = app(Const("Inv"), current);
      } else {
        return current;
      }
    }
  }

  /**
   * `(h hx).left`: dot notation on a term. A field written after a name is part
   * of that name to the tokeniser, so what is left to handle here is the field
   * taken from a bracketed term.
   */
  private fields(head: Expr): Expr {
    let current = head;
    while (this.text() === ".") {
      const field = this.peek(1);
      // `left` and `right` name tactics as well as fields.
      if (!field || !["ident", "number", "tactic"].includes(field.kind)) return current;
      this.next();
      this.next();
      current = app(Const("_field"), current, Const(field.text));
    }
    return current;
  }

  private startsAtom(offset = 0): boolean {
    const token = this.peek(offset);
    if (!token) return false;
    if (token.kind === "ident" || token.kind === "number" || token.kind === "sorry") return true;
    if (token.kind === "keyword") return token.text === "fun";
    if (token.kind === "tactic") return true; // `left`/`right` also name lemmas
    return ["(", "{", "⟨", "¬", "!", "∀", "∃", "_", "?_", "@", "∅", "𝒫", "⋃", "⋂", "↑"].includes(
      this.text(offset),
    );
  }

  private atom(): Expr {
    const token = this.peek();
    if (!token) this.fail("expected a term");

    if (this.eat("(")) {
      const inner = this.term();
      if (this.at(",")) {
        const parts = [inner];
        while (this.eat(",")) parts.push(this.term());
        this.expect(")");
        // Longer tuples nest to the left, as the chapter defines them.
        return parts.reduce((acc, part) => Pair(acc, part));
      }
      this.expect(")");
      return inner;
    }

    // `{x ∈ A | p x}`: the subset the separation axiom carves out of A. The
    // `∈` two tokens in is what tells it apart from a listed set and from the
    // implicit binder group `{x : T}`, which is consumed before we get here.
    if (this.at("{") && this.peek(1)?.kind === "ident" && this.text(2) === "∈") {
      this.expect("{");
      const name = this.next().text;
      this.expect("∈");
      const domain = this.term();
      this.expect("|");
      const body = this.term();
      this.expect("}");
      return app(Const("Sep"), domain, Lam(name, Const("Obj"), body));
    }

    // `{a}` and `{a, b}`: the sets the pairing axiom builds, listed out.
    if (this.eat("{")) {
      const parts: Expr[] = [];
      if (!this.at("}")) {
        do {
          parts.push(this.term());
        } while (this.eat(","));
      }
      this.expect("}");
      if (parts.length === 0) return Const("Empty");
      return parts
        .slice(0, -1)
        .reduceRight((acc, part) => Insert(part, acc), Singleton(parts[parts.length - 1]));
    }

    if (this.eat("⟨")) {
      const parts: Expr[] = [];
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
        body,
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
    // `↑n` is the object the number n names inside ω.
    if (this.eat("↑")) return app(Const("Num"), this.atom());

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
    if (token.text === "swap") return Const("swap");
    if (token.text === "choose") return Const("Nat.choose");
    if (token.text === "ω") return Const("Omega");
    // The identity of the group the chapter fixes. Like `ω`, it is a name of
    // the language rather than something a binder may take over.
    if (token.text === "e") return Const("e");
    if (TYPE_NAMES.has(token.text)) return Const(token.text);
    if (token.kind === "ident" || token.kind === "tactic") return Var(token.text);

    this.fail("expected a term");
  }

  /** `(x y : T)`, `{x : T}`, or a bare run of names sharing one `: T`. */
  binderGroup(): Binder[] {
    const binders: Binder[] = [];
    for (;;) {
      if (this.at("(") || this.at("{")) {
        const implicit = this.text() === "{";
        this.next();
        const names: string[] = [];
        while (this.peek() && !this.at(":") && !this.at(")") && !this.at("}")) {
          names.push(this.next().text);
        }
        let type: Expr | null = null;
        if (this.eat(":")) type = this.term();
        this.expect(implicit ? "}" : ")");
        names.forEach((name) => binders.push({ name, type, implicit }));
        continue;
      }

      const token = this.peek();
      if (token && (token.kind === "ident" || this.at("_"))) {
        const names: string[] = [];
        while (this.peek() && (this.peek()!.kind === "ident" || this.at("_"))) {
          names.push(this.next().text);
        }
        let type: Expr | null = null;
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

export function parseTerm(tokens: Token[]): Expr {
  const parser = Parser.of(tokens);
  const term = parser.term();
  if (!parser.atEnd()) {
    const rest = tokens.filter((t) => t.kind !== "space" && t.kind !== "comment");
    throw new ParseError("unexpected trailing input", rest[0]?.line ?? 1, rest[0]?.col ?? 1);
  }
  return term;
}

export function parseTermText(text: string): Expr {
  return parseTerm(tokenize(text));
}

// ---------------------------------------------------------------------------
// Declarations and tactic blocks
// ---------------------------------------------------------------------------

/**
 * Tactic blocks are laid out by indentation, as in Lean. A step owns every
 * following line indented further than it, which is how `·` focus dots and
 * `have … := by` acquire their sub-proofs.
 */
function parseTacticBlock(lines: { tokens: Token[]; line: number; indent: number }[]): TacticStep[] {
  const steps: TacticStep[] = [];
  let i = 0;

  while (i < lines.length) {
    const current = lines[i];
    const owned: typeof lines = [];
    let j = i + 1;
    while (j < lines.length && lines[j].indent > current.indent) {
      owned.push(lines[j]);
      j += 1;
    }

    const head = current.tokens[0];
    const focus = head.text === "·" || head.text === "." || head.text === "case";

    // `intro h; exact h` is two steps. A focus dot keeps its line intact: the
    // recursive call over its inline tokens does the splitting instead.
    if (!focus && current.tokens.some((t) => t.text === ";")) {
      const segments: Token[][] = [[]];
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
          focus: false,
        });
      });
      i = j;
      continue;
    }

    const rest = current.tokens.slice(1);
    let inline: typeof lines = [];
    let args = rest;

    if (focus) {
      if (head.text === "case") {
        // `case inl h =>` — everything up to the arrow names the case.
        const arrow = rest.findIndex((t) => t.text === "=>");
        args = arrow >= 0 ? rest.slice(0, arrow) : rest;
        const tail = arrow >= 0 ? rest.slice(arrow + 1) : [];
        if (tail.length > 0) inline = [{ tokens: tail, line: current.line, indent: tail[0].col }];
      } else if (rest.length > 0) {
        // The inline step sits at the column it was typed in. Placing it one past
        // the dot instead made `· have h : p := by` own the lines that follow its
        // sub-proof at its own column, so they ran inside the `have`.
        inline = [{ tokens: rest, line: current.line, indent: rest[0].col }];
        args = [];
      }
    }

    // `have h : P := by` opens a nested block on the following lines.
    const byIndex = args.findIndex((t) => t.text === "by");
    if (!focus && byIndex >= 0 && byIndex === args.length - 1 && owned.length > 0) {
      steps.push({
        name: head.text,
        args: args.slice(0, byIndex + 1),
        line: current.line,
        col: head.col,
        children: parseTacticBlock(owned),
        focus: false,
      });
      i = j;
      continue;
    }

    steps.push({
      name: focus ? (head.text === "case" ? "case" : "·") : head.text,
      args,
      line: current.line,
      col: head.col,
      children: focus ? parseTacticBlock([...inline, ...owned]) : parseTacticBlock(owned),
      focus,
    });

    i = j;
  }

  return steps;
}

/** Splits a token stream into logical lines, recording each line's indent. */
function toLines(tokens: Token[]): { tokens: Token[]; line: number; indent: number }[] {
  const byLine = new Map<number, Token[]>();
  for (const token of tokens) {
    if (token.kind === "space" || token.kind === "comment") continue;
    const bucket = byLine.get(token.line);
    if (bucket) bucket.push(token);
    else byLine.set(token.line, [token]);
  }

  return [...byLine.entries()]
    .map(([line, lineTokens]) => ({ tokens: lineTokens, line, indent: lineTokens[0].col }))
    .filter((entry) => entry.tokens.length > 0)
    .sort((a, b) => a.line - b.line);
}

export function parseDeclaration(source: string): Declaration {
  const tokens = tokenize(source);
  const significant = tokens.filter((t) => t.kind !== "space" && t.kind !== "comment");
  if (significant.length === 0) throw new ParseError("nothing to prove", 1, 1);

  const keywordToken = significant[0];
  const keyword = keywordToken.text;
  if (!["theorem", "lemma", "example", "def"].includes(keyword)) {
    throw new ParseError(
      "a proof starts with 'theorem', 'lemma' or 'example'",
      keywordToken.line,
      keywordToken.col,
    );
  }

  // The header runs to `:=`; the proof is whatever follows it.
  const assignIndex = significant.findIndex((t) => t.text === ":=");
  if (assignIndex < 0) {
    throw new ParseError("expected ':=' before the proof", keywordToken.line, keywordToken.col);
  }

  const headerTokens = significant.slice(1, assignIndex);
  const headerParser = Parser.of(headerTokens);

  const named =
    keyword !== "example" && headerTokens.length > 0 && headerTokens[0].kind === "ident";
  const name = named ? headerTokens[0].text : null;

  const bodyTokens = headerTokens.slice(named ? 1 : 0);

  let binders: Binder[] = [];
  const colonIndex = topLevelColon(bodyTokens);
  if (colonIndex > 0) {
    binders = Parser.of(bodyTokens.slice(0, colonIndex)).binderGroup();
  }
  const type =
    colonIndex >= 0
      ? Parser.of(bodyTokens.slice(colonIndex + 1)).term()
      : Parser.of(bodyTokens).term();

  const proofTokens = tokens.filter((t) => t.start >= significant[assignIndex].end);
  const proofSignificant = proofTokens.filter((t) => t.kind !== "space" && t.kind !== "comment");

  if (proofSignificant.length === 0) {
    throw new ParseError(
      "the proof is empty",
      significant[assignIndex].line,
      significant[assignIndex].col,
    );
  }

  if (proofSignificant[0].text === "by") {
    const after = proofTokens.filter((t) => t.start >= proofSignificant[0].end);
    const lines = toLines(after);
    if (lines.length === 0) {
      throw new ParseError(
        "'by' is not followed by any tactic",
        proofSignificant[0].line,
        proofSignificant[0].col,
      );
    }
    return {
      keyword,
      name,
      binders,
      type,
      tactics: parseTacticBlock(lines),
      term: null,
      line: keywordToken.line,
    };
  }

  return {
    keyword,
    name,
    binders,
    type,
    tactics: null,
    term: parseTerm(proofSignificant),
    line: keywordToken.line,
  };
}

/** The `:` that separates binders from the statement, ignoring nested ones. */
function topLevelColon(tokens: Token[]): number {
  let depth = 0;
  for (let i = 0; i < tokens.length; i++) {
    const text = tokens[i].text;
    if (text === "(" || text === "{" || text === "[" || text === "⟨") depth += 1;
    else if (text === ")" || text === "}" || text === "]" || text === "⟩") depth -= 1;
    else if (text === ":" && depth === 0) return i;
  }
  return -1;
}

// ---------------------------------------------------------------------------
// Pretty printer
// ---------------------------------------------------------------------------

const PREC = { iff: 20, arrow: 25, or: 30, and: 35, not: 40, rel: 50, add: 65, mul: 70, img: 80, app: 1024 };

const BINOP: Record<string, { symbol: string; prec: number }> = {
  "Nat.add": { symbol: "+", prec: PREC.add },
  "Nat.sub": { symbol: "-", prec: PREC.add },
  "Nat.mul": { symbol: "*", prec: PREC.mul },
  "Nat.div": { symbol: "/", prec: PREC.mul },
  "Nat.mod": { symbol: "%", prec: PREC.mul },
  "Nat.pow": { symbol: "^", prec: PREC.mul },
  "Nat.lt": { symbol: "<", prec: PREC.rel },
  "Nat.le": { symbol: "≤", prec: PREC.rel },
  Mul: { symbol: "∗", prec: PREC.mul },
  Dvd: { symbol: "∣", prec: PREC.rel },
  Mem: { symbol: "∈", prec: PREC.rel },
  Subset: { symbol: "⊆", prec: PREC.rel },
  Union: { symbol: "∪", prec: PREC.add },
  Inter: { symbol: "∩", prec: PREC.mul },
  Prod: { symbol: "×", prec: PREC.mul },
  Image: { symbol: "''", prec: PREC.img },
  Preimage: { symbol: "⁻¹'", prec: PREC.img },
  Comp: { symbol: "∘", prec: PREC.app - 1 },
  Sdiff: { symbol: "\\", prec: PREC.mul },
  Equinum: { symbol: "≈", prec: PREC.rel },
  Dominated: { symbol: "≼", prec: PREC.rel },
  and: { symbol: "&&", prec: PREC.and },
  or: { symbol: "||", prec: PREC.or },
  xor: { symbol: "^^", prec: PREC.or },
};

export function pretty(e: Expr, prec = 0): string {
  const wrap = (text: string, own: number) => (own < prec ? `(${text})` : text);

  const iff = asIff(e);
  if (iff) {
    return wrap(
      `${pretty(iff[0], PREC.iff + 1)} ↔ ${pretty(iff[1], PREC.iff + 1)}`,
      PREC.iff,
    );
  }

  const not = asNot(e);
  if (not) return wrap(`¬${pretty(not[0], PREC.not)}`, PREC.not);

  const boolNot = asConstApp(e, "not", 1);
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
    const property = { Injective: "Injective", Surjective: "Surjective", Bijective: "Bijective" }[
      head.name
    ];
    if (property) return wrap(`${property} ${pretty(args[0], PREC.app + 1)}`, PREC.app);
  }
  if (head.k === "const" && (head.name === "Iunion" || head.name === "Iinter") && args.length === 2) {
    const family = args[1];
    const symbol = head.name === "Iunion" ? "⋃" : "⋂";
    if (family.k === "lam") {
      return wrap(
        `${symbol} ${family.x} ∈ ${pretty(args[0], PREC.add + 1)}, ${pretty(family.body)}`,
        PREC.iff - 1,
      );
    }
  }
  if (head.k === "const" && head.name === "Sep" && args.length === 2) {
    const criterion = args[1];
    if (criterion.k === "lam") {
      return `{${criterion.x} ∈ ${pretty(args[0], PREC.rel + 1)} | ${pretty(criterion.body)}}`;
    }
  }
  if (head.k === "const" && head.name === "Powerset" && args.length === 1) {
    return wrap(`𝒫 ${pretty(args[0], PREC.app + 1)}`, PREC.app);
  }
  if (head.k === "const" && head.name === "Num" && args.length === 1) {
    return `↑${pretty(args[0], PREC.app + 1)}`;
  }
  // `f^[n]` and `n !` are postfix and bind tighter than application, so neither
  // needs brackets of its own.
  if (head.k === "const" && head.name === "Iter" && args.length >= 2) {
    const power = `${pretty(args[0], PREC.app + 1)}^[${pretty(args[1])}]`;
    if (args.length === 2) return power;
    return wrap([power, ...args.slice(2).map((arg) => pretty(arg, PREC.app + 1))].join(" "), PREC.app);
  }
  if (head.k === "const" && head.name === "Nat.factorial" && args.length === 1) {
    return `${pretty(args[0], PREC.app + 1)} !`;
  }
  if (head.k === "const" && head.name === "Inv" && args.length === 1) {
    return `${pretty(args[0], PREC.app + 1)}⁻¹`;
  }
  if (head.k === "const" && args.length === 2) {
    const binop = BINOP[head.name];
    if (binop) {
      return wrap(
        `${pretty(args[0], binop.prec + 1)} ${binop.symbol} ${pretty(args[1], binop.prec + 1)}`,
        binop.prec,
      );
    }
  }

  switch (e.k) {
    case "var":
      return e.name;
    case "const":
      if (e.name === "Nat") return "ℕ";
      if (e.name === "Nat.succ") return "succ";
      if (e.name === "Nat.choose") return "choose";
      if (e.name === "Omega") return "ω";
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
          PREC.arrow,
        );
      }
      const open = e.imp ? "{" : "(";
      const close = e.imp ? "}" : ")";
      return wrap(`∀ ${open}${e.x} : ${pretty(e.dom)}${close}, ${pretty(e.body)}`, PREC.iff - 1);
    }
  }
}

/** `{a}` and `{a, b, c}`, read back off the nested constructors. */
function asListedSet(e: Expr): Expr[] | null {
  const parts: Expr[] = [];
  let current = e;
  for (;;) {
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

function asEqPair(e: Expr): [Expr, Expr] | null {
  const args = unfoldApp(e);
  if (args.head.k === "const" && args.head.name === "Eq" && args.args.length === 2) {
    return [args.args[0], args.args[1]];
  }
  return null;
}

/** `∃ x, p x` reads better than `∃ x : ℕ, p x` when the type is obvious. */
function shouldPrintDomain(dom: Expr): boolean {
  return !(dom.k === "const" && dom.name === "Nat");
}

export { occurs };
