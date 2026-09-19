/*
 * Everything a reader is allowed to cite, and the lesson from which they may
 * cite it.
 *
 * The rule the blog runs on applies to the proof environment too: nothing is
 * available before the class that established it. An exercise in Lesson 3 sees
 * Lesson 3's entries and everything below; it does not see Lesson 4's.
 *
 * To let a result be used from Lesson n onwards, add its *statement* here with
 * `lesson: n`. Only the statement is needed — the proof lives in whichever
 * exercise or lecture established it, and the reader has already checked it.
 */

export type Origin = "core" | "axiom" | "definition" | "theorem" | "exercise";

export interface LibraryEntry {
  /** The name written in a proof, e.g. `Or.elim`. */
  name: string;
  /** Its type, in Lean notation. */
  statement: string;
  /** The first lesson from which it may be cited. `0` means always. */
  lesson: number;
  origin: Origin;
  /** A line for the reference sheet under the exercises. */
  note?: string;
}

/**
 * Lesson 0: the logical core. These are part of Lean itself rather than results
 * of the course, so they are available from the first exercise onwards.
 */
const CORE: LibraryEntry[] = [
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
  { name: "Exists.elim", statement: "∀ {α : Type} {p : α → Prop} {b : Prop}, (∃ x : α, p x) → (∀ y : α, p y → b) → b", lesson: 0, origin: "core" },
];

/**
 * The course proper. Each entry becomes citable in the lesson recorded against
 * it — the lesson in which the class established it.
 */
const COURSE: LibraryEntry[] = [
  // --- Lesson 1: propositional logic ------------------------------------
  {
    name: "Classical.em",
    statement: "∀ (a : Prop), a ∨ ¬a",
    lesson: 1,
    origin: "axiom",
    note: "the law of excluded middle",
  },
  {
    name: "Classical.byContradiction",
    statement: "∀ {a : Prop}, (¬a → False) → a",
    lesson: 1,
    origin: "theorem",
    note: "proof by contradiction; the tactic by_contra does this for you",
  },
  {
    name: "Classical.byCases",
    statement: "∀ {a b : Prop}, (a → b) → (¬a → b) → b",
    lesson: 1,
    origin: "theorem",
    note: "split on whether a holds",
  },
  {
    name: "not_not",
    statement: "∀ {a : Prop}, ¬¬a ↔ a",
    lesson: 1,
    origin: "theorem",
    note: "double negation",
  },
  {
    name: "not_and_or",
    statement: "∀ {a b : Prop}, ¬(a ∧ b) ↔ ¬a ∨ ¬b",
    lesson: 1,
    origin: "theorem",
    note: "De Morgan",
  },
  {
    name: "not_or",
    statement: "∀ {a b : Prop}, ¬(a ∨ b) ↔ ¬a ∧ ¬b",
    lesson: 1,
    origin: "theorem",
    note: "De Morgan",
  },
  {
    name: "not_imp",
    statement: "∀ {a b : Prop}, ¬(a → b) ↔ a ∧ ¬b",
    lesson: 1,
    origin: "theorem",
  },
  {
    name: "and_comm",
    statement: "∀ {a b : Prop}, a ∧ b ↔ b ∧ a",
    lesson: 1,
    origin: "exercise",
  },
  {
    name: "or_comm",
    statement: "∀ {a b : Prop}, a ∨ b ↔ b ∨ a",
    lesson: 1,
    origin: "exercise",
  },

  // --- Lesson 3: sets ------------------------------------------------------
  {
    name: "Set.ext",
    statement: "∀ {A B : Obj}, (∀ x : Obj, x ∈ A ↔ x ∈ B) → A = B",
    lesson: 3,
    origin: "axiom",
    note: "extensionality: sets with the same elements are equal",
  },
  {
    name: "Set.ext_iff",
    statement: "∀ {A B : Obj}, A = B ↔ (∀ x : Obj, x ∈ A ↔ x ∈ B)",
    lesson: 3,
    origin: "theorem",
    note: "extensionality and substitution, in one biconditional",
  },
  {
    name: "Set.subset_antisymm",
    statement: "∀ {A B : Obj}, A ⊆ B → B ⊆ A → A = B",
    lesson: 3,
    origin: "theorem",
    note: "mutual inclusion is equality",
  },
  {
    name: "Set.empty_subset",
    statement: "∀ {A : Obj}, ∅ ⊆ A",
    lesson: 3,
    origin: "theorem",
    note: "the empty set is a subset of every set",
  },

  // --- Lesson 4: ordered pairs and products --------------------------------
  {
    name: "Set.pair_eq",
    statement: "∀ {a b c d : Obj}, ((a, b) = (c, d)) ↔ (a = c ∧ b = d)",
    lesson: 4,
    origin: "theorem",
    note: "two ordered pairs are equal exactly when their coordinates are",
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
    note: "the third Peano condition: the successor is injective",
  },
  {
    name: "Nat.succ_ne_zero",
    statement: "∀ (n : ℕ), succ n ≠ 0",
    lesson: 5,
    origin: "axiom",
    note: "the fourth: zero is nobody's successor",
  },
  {
    name: "Nat.pred",
    statement: "∀ {n : ℕ}, n ≠ 0 → ∃ m : ℕ, n = succ m",
    lesson: 5,
    origin: "theorem",
    note: "predecessors: everything but zero is a successor",
  },
  {
    name: "Nat.add_zero",
    statement: "∀ (m : ℕ), m + 0 = m",
    lesson: 5,
    origin: "definition",
    note: "the first clause of addition",
  },
  {
    name: "Nat.add_succ",
    statement: "∀ (m n : ℕ), m + succ n = succ (m + n)",
    lesson: 5,
    origin: "definition",
    note: "the second clause of addition",
  },
  {
    name: "Nat.zero_add",
    statement: "∀ (n : ℕ), 0 + n = n",
    lesson: 5,
    origin: "theorem",
    note: "addition from the left",
  },
  {
    name: "Nat.succ_add",
    statement: "∀ (m n : ℕ), succ m + n = succ (m + n)",
    lesson: 5,
    origin: "theorem",
    note: "addition from the left, at a successor",
  },
  {
    name: "Nat.add_assoc",
    statement: "∀ (m n p : ℕ), (m + n) + p = m + (n + p)",
    lesson: 5,
    origin: "theorem",
    note: "addition is associative",
  },
  {
    name: "Nat.add_comm",
    statement: "∀ (m n : ℕ), m + n = n + m",
    lesson: 5,
    origin: "theorem",
    note: "addition is commutative",
  },
  {
    name: "Nat.add_ne_zero",
    statement: "∀ {a : ℕ} (b : ℕ), a ≠ 0 → a + b ≠ 0",
    lesson: 5,
    origin: "theorem",
    note: "positivity is absorbing",
  },
  {
    name: "Nat.mul_zero",
    statement: "∀ (m : ℕ), m * 0 = 0",
    lesson: 5,
    origin: "definition",
    note: "the first clause of multiplication",
  },
  {
    name: "Nat.mul_succ",
    statement: "∀ (m n : ℕ), m * succ n = m * n + m",
    lesson: 5,
    origin: "definition",
    note: "the second clause of multiplication",
  },
  {
    name: "Nat.zero_mul",
    statement: "∀ (m : ℕ), 0 * m = 0",
    lesson: 5,
    origin: "exercise",
    note: "multiplication from the left",
  },
  {
    name: "Nat.succ_mul",
    statement: "∀ (m n : ℕ), succ m * n = m * n + n",
    lesson: 5,
    origin: "exercise",
    note: "multiplication from the left, at a successor",
  },

  // --- Lesson 6: relations and the order on ℕ ------------------------------
  // The order is not an entry here: `m ≤ n` and `m < n` *are* the existentials
  // the chapter defined them to be, the way `x ∈ A ∩ B` is a conjunction. What
  // is listed is the arithmetic the last sheet finished with, and the two
  // results the lecture established before the exercises begin.
  {
    name: "Nat.add_right_cancel",
    statement: "∀ {m n k : ℕ}, m + k = n + k → m = n",
    lesson: 6,
    origin: "exercise",
    note: "cancellation, from the last sheet",
  },
  {
    name: "Nat.add_eq_zero",
    statement: "∀ {m n : ℕ}, m + n = 0 → m = 0 ∧ n = 0",
    lesson: 6,
    origin: "exercise",
    note: "a sum is zero only when both parts are, from the last sheet",
  },
  {
    name: "Nat.mul_comm",
    statement: "∀ (m n : ℕ), m * n = n * m",
    lesson: 6,
    origin: "exercise",
    note: "multiplication is commutative, from the last sheet",
  },
  {
    name: "Nat.mul_add",
    statement: "∀ (m n p : ℕ), m * (n + p) = m * n + m * p",
    lesson: 6,
    origin: "exercise",
    note: "multiplication distributes over addition, from the last sheet",
  },
  {
    name: "Nat.mul_assoc",
    statement: "∀ (m n p : ℕ), (m * n) * p = m * (n * p)",
    lesson: 6,
    origin: "exercise",
    note: "multiplication associates, from the problems of the last chapter",
  },
  {
    name: "Nat.add_mul",
    statement: "∀ (m n p : ℕ), (m + n) * p = m * p + n * p",
    lesson: 6,
    origin: "exercise",
    note: "distributivity on the other side",
  },
  {
    name: "Nat.add_left_cancel",
    statement: "∀ {a m n : ℕ}, a + m = a + n → m = n",
    lesson: 6,
    origin: "theorem",
    note: "uniqueness of differences",
  },
  {
    name: "Nat.lt_trichotomy",
    statement: "∀ (m n : ℕ), m < n ∨ m = n ∨ n < m",
    lesson: 6,
    origin: "theorem",
    note: "trichotomy, from the theorem that ℕ is strictly ordered",
  },

  // --- Lesson 7: counting --------------------------------------------------
  // The order results the last sheet finished with, the two facts about the
  // successor that every cut argument turns on, and the one thing the
  // construction of ω supplies: distinct numbers name distinct objects.
  {
    name: "Nat.lt_irrefl",
    statement: "∀ (n : ℕ), ¬(n < n)",
    lesson: 7,
    origin: "exercise",
    note: "anti-reflexivity, from the last sheet",
  },
  {
    name: "Nat.lt_trans",
    statement: "∀ {m n p : ℕ}, m < n → n < p → m < p",
    lesson: 7,
    origin: "exercise",
    note: "transitivity of the strict order, from the last sheet",
  },
  {
    name: "Nat.lt_succ_self",
    statement: "∀ (n : ℕ), n < succ n",
    lesson: 7,
    origin: "exercise",
    note: "every number is below its successor, from the last sheet",
  },
  {
    name: "Nat.not_lt_zero",
    statement: "∀ {n : ℕ}, ¬(n < 0)",
    lesson: 7,
    origin: "theorem",
    note: "nothing lies below zero",
  },
  {
    name: "Nat.lt_succ_iff",
    statement: "∀ {m n : ℕ}, m < succ n ↔ m < n ∨ m = n",
    lesson: 7,
    origin: "theorem",
    note: "nothing lies strictly between n and succ n",
  },
  {
    name: "Num.inj",
    statement: "∀ {m n : ℕ}, ↑m = ↑n → m = n",
    lesson: 7,
    origin: "definition",
    note: "distinct numbers name distinct objects of ω",
  },

  // --- Lesson 8: permutations ----------------------------------------------
  // Neither a transposition nor a power of a map is computed. Whether
  // `swap a b x` is `b`, `a` or `x` turns on an equation between objects, which
  // the checker cannot decide, and powers are kept as clauses the way addition
  // was, so both arrive as the equations that define them. The binomial
  // coefficient is a count, and the checker has no counts, so it arrives as the
  // three facts the chapter proved about it.
  {
    name: "swap_apply_left",
    statement: "∀ (a b : Obj), swap a b a = b",
    lesson: 8,
    origin: "definition",
    note: "the transposition sends a to b",
  },
  {
    name: "swap_apply_right",
    statement: "∀ (a b : Obj), swap a b b = a",
    lesson: 8,
    origin: "definition",
    note: "and b to a",
  },
  {
    name: "swap_apply_of_ne_of_ne",
    statement: "∀ {a b x : Obj}, x ≠ a → x ≠ b → swap a b x = x",
    lesson: 8,
    origin: "definition",
    note: "and fixes every other point",
  },
  {
    name: "swap_swap",
    statement: "∀ (a b x : Obj), swap a b (swap a b x) = x",
    lesson: 8,
    origin: "theorem",
    note: "a transposition is its own inverse",
  },
  {
    name: "Function.iterate_zero_apply",
    statement: "∀ (f : Obj → Obj) (x : Obj), f^[0] x = x",
    lesson: 8,
    origin: "definition",
    note: "the first clause of the powers of a map",
  },
  {
    name: "Function.iterate_succ_apply",
    statement: "∀ (f : Obj → Obj) (n : ℕ) (x : Obj), f^[succ n] x = f^[n] (f x)",
    lesson: 8,
    origin: "definition",
    note: "the second clause: f^[succ n] is f^[n] ∘ f",
  },
  {
    name: "Function.iterate_add_apply",
    statement: "∀ (f : Obj → Obj) (m n : ℕ) (x : Obj), f^[m + n] x = f^[m] (f^[n] x)",
    lesson: 8,
    origin: "theorem",
    note: "the first law of exponents",
  },
  {
    name: "Nat.factorial_zero",
    statement: "0 ! = succ 0",
    lesson: 8,
    origin: "definition",
    note: "the first clause of the factorial",
  },
  {
    name: "Nat.factorial_succ",
    statement: "∀ (n : ℕ), (succ n) ! = succ n * n !",
    lesson: 8,
    origin: "definition",
    note: "the second clause of the factorial",
  },
  {
    name: "Nat.choose_zero_right",
    statement: "∀ (n : ℕ), choose n 0 = succ 0",
    lesson: 8,
    origin: "theorem",
    note: "the empty set is the one 0-subset",
  },
  {
    name: "Nat.choose_eq_zero_of_lt",
    statement: "∀ {n k : ℕ}, n < k → choose n k = 0",
    lesson: 8,
    origin: "theorem",
    note: "no subset is larger than the whole",
  },
  {
    name: "Nat.choose_succ_succ",
    statement: "∀ (n k : ℕ), choose (succ n) (succ k) = choose n k + choose n (succ k)",
    lesson: 8,
    origin: "theorem",
    note: "Pascal's identity",
  },

  // --- Lesson 9: groups ----------------------------------------------------
  // One group is fixed and the sheet works inside it, which is what every
  // statement of the chapter does: the objects are its elements, `a ∗ b` is the
  // product, `e` the identity and `a⁻¹` the inverse. The five entries are the
  // group axioms of def-9-7 and nothing else, so each result of the chapter is
  // still something to prove rather than something to cite.
  {
    name: "mul_assoc",
    statement: "∀ (a b c : Obj), (a ∗ b) ∗ c = a ∗ (b ∗ c)",
    lesson: 9,
    origin: "axiom",
    note: "the operation associates",
  },
  {
    name: "e_mul",
    statement: "∀ (a : Obj), e ∗ a = a",
    lesson: 9,
    origin: "axiom",
    note: "the identity on the left",
  },
  {
    name: "mul_e",
    statement: "∀ (a : Obj), a ∗ e = a",
    lesson: 9,
    origin: "axiom",
    note: "and on the right",
  },
  {
    name: "inv_mul_cancel",
    statement: "∀ (a : Obj), a⁻¹ ∗ a = e",
    lesson: 9,
    origin: "axiom",
    note: "the inverse on the left",
  },
  {
    name: "mul_inv_cancel",
    statement: "∀ (a : Obj), a ∗ a⁻¹ = e",
    lesson: 9,
    origin: "axiom",
    note: "and on the right",
  },
  {
    name: "inv_inv",
    statement: "∀ (a : Obj), (a⁻¹)⁻¹ = a",
    lesson: 9,
    origin: "theorem",
    note: "worked above: inverting twice gives the element back",
  },
  {
    name: "mul_left_cancel",
    statement: "∀ {a x y : Obj}, a ∗ x = a ∗ y → x = y",
    lesson: 9,
    origin: "theorem",
    note: "worked above: the left half of prop-9-5",
  },

  // --- Lesson 10: the integers ---------------------------------------------
  // The chapter builds the integers out of pairs of natural numbers, so its
  // sheet is written in the carrier the pairs come from. What it needs beyond
  // the arithmetic already listed is the divisibility of prob-6-16.
  {
    name: "Nat.add_shuffle",
    statement: "∀ (p q r s : ℕ), (p + q) + (r + s) = (p + r) + (q + s)",
    lesson: 10,
    origin: "theorem",
    note: "worked above: the rearrangement every pair calculation needs",
  },
  {
    name: "Nat.dvd_iff",
    statement: "∀ {a b : ℕ}, a ∣ b ↔ ∃ c : ℕ, b = a * c",
    lesson: 10,
    origin: "definition",
    note: "a divides b when b is a multiple of it",
  },
];

export const LIBRARY: LibraryEntry[] = [...CORE, ...COURSE];

/**
 * The tactics, under the same rule as the results.
 *
 * A sheet whose point is `intro`, `exact` and `apply` is not a sheet if
 * `tauto` is to hand: every goal on it is true by pure logic, so one word
 * would close the lot. So a tactic, like a theorem, becomes available in the
 * lesson that introduces it, and until then the checker does not know it.
 *
 * `sorry` and the focus dot are lesson 0: one is what an unfinished proof is
 * made of, the other is punctuation.
 */
export interface TacticEntry {
  /** The name written in a proof. */
  name: string;
  /** Other spellings of the same tactic. */
  aliases?: string[];
  /** How it is shown in the reference, arguments and all. */
  usage: string;
  note: string;
  lesson: number;
  /** Kept out of the reference sheet. */
  unlisted?: boolean;
}

const TACTICS: TacticEntry[] = [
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
  { name: "induction", usage: "induction n with k ih", note: "the fifth Peano condition: prove the goal at 0, then at succ k from ih", lesson: 5 },
];

/** The tactics the reference sheet shows for a lesson. */
export function tacticsUpTo(lesson?: number): TacticEntry[] {
  return TACTICS.filter(
    (entry) => !entry.unlisted && (lesson === undefined || entry.lesson <= lesson),
  );
}

const TACTIC_LESSON = new Map<string, number>();
for (const entry of TACTICS) {
  TACTIC_LESSON.set(entry.name, entry.lesson);
  for (const alias of entry.aliases ?? []) TACTIC_LESSON.set(alias, entry.lesson);
}

/** The lesson that introduces a tactic, or `undefined` if it is not one. */
export function tacticLesson(name: string): number | undefined {
  return TACTIC_LESSON.get(name);
}

/** Constants that are part of the language rather than the library. */
export const BUILTINS: Record<string, string> = {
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
  // A map of the counting chapter runs between two sets, so its three
  // conditions are read on the sets they are asserted of, and the two
  // comparisons of size are the statements about functions they were defined
  // to be.
  MapsTo: "(Obj → Obj) → Obj → Obj → Prop",
  InjOn: "(Obj → Obj) → Obj → Prop",
  SurjOn: "(Obj → Obj) → Obj → Obj → Prop",
  BijOn: "(Obj → Obj) → Obj → Obj → Prop",
  Equinum: "Obj → Obj → Prop",
  Dominated: "Obj → Obj → Prop",
  Finite: "Obj → Prop",
  // The natural numbers as objects of the universe: `↑n` is the object the
  // number n names, `ω` the set of all of them, and `L n` the cut below n.
  Num: "ℕ → Obj",
  Omega: "Obj",
  L: "ℕ → Obj",
  // The permutations chapter: a permutation of a set, the transposition
  // `swap a b`, the powers `f^[n]` of a map, and the factorial `n !` and the
  // binomial coefficient `choose n k` on the carrier.
  Perm: "(Obj → Obj) → Obj → Prop",
  swap: "Obj → Obj → Obj → Obj",
  Iter: "(Obj → Obj) → ℕ → Obj → Obj",
  "Nat.factorial": "ℕ → ℕ",
  "Nat.choose": "ℕ → ℕ → ℕ",
  // The groups chapter fixes one group and works inside it: the objects are its
  // elements, `a ∗ b` the product, `e` the identity and `a⁻¹` the inverse. A
  // subgroup is a set, so it is an object like any other and membership in it is
  // the `∈` the sets chapter already has.
  Mul: "Obj → Obj → Obj",
  e: "Obj",
  Inv: "Obj → Obj",
  // Divisibility on the carrier, as the chapter on the order defined it.
  Dvd: "ℕ → ℕ → Prop",
  // The sets the pairing axiom lists out: `{a}` is `Singleton a` and
  // `{a, b}` is `Insert a (Singleton b)`.
  // Separation, written `{x ∈ A | p x}`.
  Sep: "Obj → (Obj → Prop) → Obj",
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
  xor: "Bool → Bool → Bool",
};

/**
 * The names in scope for a given lesson. Omitting the lesson opens the whole
 * library, which is what a scratch page or the tactic reference wants.
 */
export function entriesUpTo(lesson?: number): LibraryEntry[] {
  if (lesson === undefined) return LIBRARY;
  return LIBRARY.filter((entry) => entry.lesson <= lesson);
}
