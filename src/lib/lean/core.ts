/*
 * The term language.
 *
 * Everything is an application of constants, the way Lean itself does it:
 * `p ∧ q` is `App (App (Const "And") p) q`, `p → q` is a non-dependent `Pi`,
 * and `∃ x : t, b` is `Exists t (fun x : t => b)`. Keeping one uniform shape
 * means substitution, unification and the pretty printer each get written once.
 *
 * Binders are named rather than de Bruijn: the terms here are a few dozen nodes
 * at most, and a goal state that prints the names the student typed is worth
 * more than the speed.
 */

export type Expr =
  | { k: "var"; name: string }
  | { k: "const"; name: string }
  | { k: "mvar"; id: number }
  | { k: "lit"; n: number }
  | { k: "app"; fn: Expr; arg: Expr }
  | { k: "lam"; x: string; dom: Expr | null; body: Expr }
  | { k: "pi"; x: string; dom: Expr; body: Expr; imp: boolean }
  | { k: "sort"; s: "Prop" | "Type" };

export const Var = (name: string): Expr => ({ k: "var", name });
export const Const = (name: string): Expr => ({ k: "const", name });
export const MVar = (id: number): Expr => ({ k: "mvar", id });
export const Lit = (n: number): Expr => ({ k: "lit", n });
export const Sort = (s: "Prop" | "Type"): Expr => ({ k: "sort", s });
export const Lam = (x: string, dom: Expr | null, body: Expr): Expr => ({ k: "lam", x, dom, body });

export const Pi = (x: string, dom: Expr, body: Expr, imp = false): Expr => ({
  k: "pi",
  x,
  dom,
  body,
  imp,
});

/** `a → b`. The binder name `_` marks it as non-dependent for the printer. */
export const Arrow = (dom: Expr, cod: Expr): Expr => Pi("_", dom, cod, false);

export function app(fn: Expr, ...args: Expr[]): Expr {
  return args.reduce<Expr>((f, arg) => ({ k: "app", fn: f, arg }), fn);
}

export const And = (l: Expr, r: Expr) => app(Const("And"), l, r);
export const Or = (l: Expr, r: Expr) => app(Const("Or"), l, r);
export const Iff = (l: Expr, r: Expr) => app(Const("Iff"), l, r);
export const Not = (e: Expr) => app(Const("Not"), e);
export const Eq = (l: Expr, r: Expr) => app(Const("Eq"), l, r);
export const Exists = (x: string, dom: Expr, body: Expr) =>
  app(Const("Exists"), dom, Lam(x, dom, body));

export const Mem = (x: Expr, s: Expr) => app(Const("Mem"), x, s);
export const Subset = (a: Expr, b: Expr) => app(Const("Subset"), a, b);
export const Pair = (a: Expr, b: Expr) => app(Const("Pair"), a, b);
export const Prod = (a: Expr, b: Expr) => app(Const("Prod"), a, b);
export const Image = (f: Expr, s: Expr) => app(Const("Image"), f, s);
export const Preimage = (f: Expr, s: Expr) => app(Const("Preimage"), f, s);
export const Comp = (g: Expr, f: Expr) => app(Const("Comp"), g, f);
export const Iunion = (i: Expr, f: Expr) => app(Const("Iunion"), i, f);
export const Singleton = (a: Expr) => app(Const("Singleton"), a);
export const Insert = (a: Expr, s: Expr) => app(Const("Insert"), a, s);
export const Succ = (n: Expr) => app(Const("Nat.succ"), n);
export const Num = (n: Expr) => app(Const("Num"), n);
export const Cut = (n: Expr) => app(Const("L"), n);
export const Iinter = (i: Expr, f: Expr) => app(Const("Iinter"), i, f);

export const False_ = Const("False");
export const True_ = Const("True");
export const NatT = Const("Nat");
export const BoolT = Const("Bool");
export const PropT = Sort("Prop");

/** Peels an application into its head and arguments, left to right. */
export function unfoldApp(e: Expr): { head: Expr; args: Expr[] } {
  const args: Expr[] = [];
  let head = e;
  while (head.k === "app") {
    args.unshift(head.arg);
    head = head.fn;
  }
  return { head, args };
}

/** Matches `C a₁ … aₙ` for a named constant, returning the arguments. */
export function asConst(e: Expr, name: string, arity: number): Expr[] | null {
  const { head, args } = unfoldApp(e);
  if (head.k !== "const" || head.name !== name || args.length !== arity) return null;
  return args;
}

/**
 * The same, for a name that may still be an identifier. A statement is parsed
 * before it is elaborated, so `InjOn f A` reaches the reducer with a `var` at
 * its head; both spellings stand for the definition the chapter gave.
 */
export function asHead(e: Expr, name: string, arity: number): Expr[] | null {
  const { head, args } = unfoldApp(e);
  if (head.k !== "const" && head.k !== "var") return null;
  if (head.name !== name || args.length !== arity) return null;
  return args;
}

export const asAnd = (e: Expr) => asConst(e, "And", 2);
export const asOr = (e: Expr) => asConst(e, "Or", 2);
export const asIff = (e: Expr) => asConst(e, "Iff", 2);
export const asNot = (e: Expr) => asConst(e, "Not", 1);
export const asEq = (e: Expr) => asConst(e, "Eq", 2);

export function asExists(e: Expr): { x: string; dom: Expr; body: Expr } | null {
  const args = asConst(e, "Exists", 2);
  if (!args) return null;
  const [dom, pred] = args;
  if (pred.k !== "lam") return null;
  return { x: pred.x, dom, body: pred.body };
}

/** True for `a → b`, i.e. a `Pi` whose bound variable the body never mentions. */
export function isArrow(e: Expr): e is Extract<Expr, { k: "pi" }> {
  return e.k === "pi" && !occurs(e.x, e.body);
}

// ---------------------------------------------------------------------------
// Variables and substitution
// ---------------------------------------------------------------------------

export function occurs(name: string, e: Expr): boolean {
  switch (e.k) {
    case "var":
      return e.name === name;
    case "const":
    case "mvar":
    case "lit":
    case "sort":
      return false;
    case "app":
      return occurs(name, e.fn) || occurs(name, e.arg);
    case "lam":
      if (e.dom && occurs(name, e.dom)) return true;
      return e.x === name ? false : occurs(name, e.body);
    case "pi":
      if (occurs(name, e.dom)) return true;
      return e.x === name ? false : occurs(name, e.body);
  }
}

export function freeVars(e: Expr, acc = new Set<string>()): Set<string> {
  switch (e.k) {
    case "var":
      acc.add(e.name);
      break;
    case "app":
      freeVars(e.fn, acc);
      freeVars(e.arg, acc);
      break;
    case "lam": {
      if (e.dom) freeVars(e.dom, acc);
      const inner = freeVars(e.body);
      inner.delete(e.x);
      inner.forEach((v) => acc.add(v));
      break;
    }
    case "pi": {
      freeVars(e.dom, acc);
      const inner = freeVars(e.body);
      inner.delete(e.x);
      inner.forEach((v) => acc.add(v));
      break;
    }
    default:
      break;
  }
  return acc;
}

export function metaVars(e: Expr, acc = new Set<number>()): Set<number> {
  switch (e.k) {
    case "mvar":
      acc.add(e.id);
      break;
    case "app":
      metaVars(e.fn, acc);
      metaVars(e.arg, acc);
      break;
    case "lam":
      if (e.dom) metaVars(e.dom, acc);
      metaVars(e.body, acc);
      break;
    case "pi":
      metaVars(e.dom, acc);
      metaVars(e.body, acc);
      break;
    default:
      break;
  }
  return acc;
}

/** A name close to `base` that is free in every expression in `avoid`. */
export function freshName(base: string, avoid: Set<string>): string {
  const stem = base.replace(/[✝\d]+$/, "") || "x";
  if (!avoid.has(base)) return base;
  for (let i = 1; ; i++) {
    const candidate = `${stem}✝${i > 1 ? i : ""}`;
    if (!avoid.has(candidate)) return candidate;
  }
}

/** Capture-avoiding substitution of `value` for the free variable `name`. */
/*
 * The names a renamed binder must steer clear of: the free names of the value
 * being substituted, those of the body being renamed, and — the one that is
 * easy to miss — the name being substituted for. Renaming a binder `x` to a
 * name the second pass is about to replace would put the value under the
 * binder, which is the capture the renaming was there to prevent.
 */
function avoiding(name: string, value: Expr, body: Expr): Set<string> {
  const taken = freeVars(value, freeVars(body));
  taken.add(name);
  return taken;
}

export function subst(e: Expr, name: string, value: Expr): Expr {
  switch (e.k) {
    case "var":
      return e.name === name ? value : e;
    case "const":
    case "mvar":
    case "lit":
    case "sort":
      return e;
    case "app":
      return { k: "app", fn: subst(e.fn, name, value), arg: subst(e.arg, name, value) };
    case "lam": {
      const dom = e.dom ? subst(e.dom, name, value) : null;
      if (e.x === name) return { ...e, dom };
      if (occurs(e.x, value)) {
        const fresh = freshName(e.x, avoiding(name, value, e.body));
        const body = subst(subst(e.body, e.x, Var(fresh)), name, value);
        return Lam(fresh, dom, body);
      }
      return Lam(e.x, dom, subst(e.body, name, value));
    }
    case "pi": {
      const dom = subst(e.dom, name, value);
      if (e.x === name) return { ...e, dom };
      if (occurs(e.x, value)) {
        const fresh = freshName(e.x, avoiding(name, value, e.body));
        const body = subst(subst(e.body, e.x, Var(fresh)), name, value);
        return Pi(fresh, dom, body, e.imp);
      }
      return Pi(e.x, dom, subst(e.body, name, value), e.imp);
    }
  }
}

/**
 * Would instantiating `e` put a free `x` under a binder that names `x`? A
 * solved metavariable carries whatever the unifier gave it, and that value may
 * mention variables the binder it sits under happens to share a name with:
 * `Set.ext` applied to a goal about `f '' {x}` would otherwise turn
 * `∀ x, x ∈ ?A ↔ x ∈ ?B` into a statement about the wrong `x`.
 */
function wouldCapture(x: string, e: Expr, sub: Map<number, Expr>): boolean {
  switch (e.k) {
    case "mvar": {
      const value = sub.get(e.id);
      return value !== undefined && occurs(x, instantiate(value, sub));
    }
    case "app":
      return wouldCapture(x, e.fn, sub) || wouldCapture(x, e.arg, sub);
    case "lam":
      return (
        (e.dom ? wouldCapture(x, e.dom, sub) : false) || wouldCapture(x, e.body, sub)
      );
    case "pi":
      return wouldCapture(x, e.dom, sub) || wouldCapture(x, e.body, sub);
    default:
      return false;
  }
}

/** Replaces solved metavariables throughout, following chains to a fixed point. */
export function instantiate(e: Expr, sub: Map<number, Expr>): Expr {
  if (sub.size === 0) return e;
  switch (e.k) {
    case "mvar": {
      const value = sub.get(e.id);
      return value === undefined ? e : instantiate(value, sub);
    }
    case "app": {
      const fn = instantiate(e.fn, sub);
      const arg = instantiate(e.arg, sub);
      return fn === e.fn && arg === e.arg ? e : { k: "app", fn, arg };
    }
    case "lam":
    case "pi": {
      let name = e.x;
      let body = e.body;
      if (wouldCapture(e.x, e.body, sub)) {
        const taken = freeVars(e.body);
        for (const value of sub.values()) freeVars(value, taken);
        name = freshName(e.x, taken);
        body = subst(e.body, e.x, Var(name));
      }
      body = instantiate(body, sub);
      return e.k === "lam"
        ? Lam(name, e.dom ? instantiate(e.dom, sub) : null, body)
        : Pi(name, instantiate(e.dom, sub), body, e.imp);
    }
    default:
      return e;
  }
}

// ---------------------------------------------------------------------------
// Reduction
// ---------------------------------------------------------------------------

const ARITH: Record<string, (a: number, b: number) => number> = {
  "Nat.add": (a, b) => a + b,
  "Nat.mul": (a, b) => a * b,
  "Nat.sub": (a, b) => Math.max(0, a - b), // truncated subtraction, as in Lean
  "Nat.pow": (a, b) => a ** b,
  "Nat.div": (a, b) => (b === 0 ? 0 : Math.floor(a / b)),
  "Nat.mod": (a, b) => (b === 0 ? a : a % b),
};

const COMPARE: Record<string, (a: number, b: number) => boolean> = {
  "Nat.lt": (a, b) => a < b,
  "Nat.le": (a, b) => a <= b,
};

const BOOL_OPS: Record<string, (a: boolean, b: boolean) => boolean> = {
  and: (a, b) => a && b,
  or: (a, b) => a || b,
  xor: (a, b) => a !== b,
  beq: (a, b) => a === b,
};

function asBool(e: Expr): boolean | null {
  if (e.k !== "const") return null;
  if (e.name === "true") return true;
  if (e.name === "false") return false;
  return null;
}

/**
 * What it means for an object to belong to a set built by one of the
 * operations: the criterion each was defined by. Unfolding these is what lets
 * the tactics of the last chapter work on sets, since `x ∈ A ∩ B` is not
 * merely equivalent to a conjunction but is one.
 */
function memberOf(x: Expr, set: Expr): Expr | null {
  const union = asConst(set, "Union", 2);
  if (union) return Or(Mem(x, union[0]), Mem(x, union[1]));

  const intersection = asConst(set, "Inter", 2);
  if (intersection) return And(Mem(x, intersection[0]), Mem(x, intersection[1]));

  const difference = asConst(set, "Sdiff", 2);
  if (difference) return And(Mem(x, difference[0]), Not(Mem(x, difference[1])));

  const power = asConst(set, "Powerset", 1);
  if (power) return Subset(x, power[0]);

  const product = asConst(set, "Prod", 2);
  if (product) {
    // The dictionary line of the chapter: a pair belongs to a product exactly
    // when its coordinates belong to the factors. An arbitrary object belongs
    // only by being such a pair, which is the definition read in full.
    const pair = asConst(whnf(x), "Pair", 2);
    if (pair) return And(Mem(pair[0], product[0]), Mem(pair[1], product[1]));

    const taken = freeVars(product[1], freeVars(product[0], freeVars(x)));
    const a = freshName("a", taken);
    const b = freshName("b", new Set([...taken, a]));
    return Exists(
      a,
      Const("Obj"),
      Exists(
        b,
        Const("Obj"),
        And(
          Eq(x, Pair(Var(a), Var(b))),
          And(Mem(Var(a), product[0]), Mem(Var(b), product[1])),
        ),
      ),
    );
  }

  // The image and the preimage of a set, and the indexed union and
  // intersection of a family: each is its membership criterion, as the two
  // binary operations above are.
  const image = asConst(set, "Image", 2);
  if (image) {
    const a = freshName("a", freeVars(image[1], freeVars(image[0], freeVars(x))));
    return Exists(a, Const("Obj"), And(Mem(Var(a), image[1]), Eq(app(image[0], Var(a)), x)));
  }

  const preimage = asConst(set, "Preimage", 2);
  if (preimage) return Mem(app(preimage[0], x), preimage[1]);

  const iunion = asConst(set, "Iunion", 2);
  if (iunion) {
    const i = freshName("i", freeVars(iunion[1], freeVars(iunion[0], freeVars(x))));
    return Exists(i, Const("Obj"), And(Mem(Var(i), iunion[0]), Mem(x, app(iunion[1], Var(i)))));
  }

  const iinter = asConst(set, "Iinter", 2);
  if (iinter) {
    const i = freshName("i", freeVars(iinter[1], freeVars(iinter[0], freeVars(x))));
    return Pi(
      i,
      Const("Obj"),
      Arrow(Mem(Var(i), iinter[0]), Mem(x, app(iinter[1], Var(i)))),
    );
  }

  // The pairing axiom, read as a criterion: a listed set holds what is listed
  // in it and nothing else, so membership is an equation or a run of them.
  const singleton = asConst(set, "Singleton", 1);
  if (singleton) return Eq(x, singleton[0]);

  const insert = asConst(set, "Insert", 2);
  if (insert) return Or(Eq(x, insert[0]), Mem(x, insert[1]));

  // Separation: `y ∈ {x ∈ A | p x}` is `y ∈ A ∧ p y`, which is the axiom read
  // as a criterion.
  const sep = asConst(set, "Sep", 2);
  if (sep) return And(Mem(x, sep[0]), app(sep[1], x));

  // The natural numbers as objects: the cut `L n` holds the objects the numbers
  // below n name, and `ω` holds them all. Both criteria are the definitions of
  // the chapter read as membership, as the operations above are.
  const cut = asHead(set, "L", 1);
  if (cut) {
    const k = freshName("k", freeVars(cut[0], freeVars(x)));
    return Exists(
      k,
      NatT,
      And(app(Const("Nat.lt"), Var(k), cut[0]), Eq(x, Num(Var(k)))),
    );
  }

  if ((set.k === "const" || set.k === "var") && set.name === "Omega") {
    const k = freshName("k", freeVars(x));
    return Exists(k, NatT, Eq(x, Num(Var(k))));
  }

  if (set.k === "const" && set.name === "Empty") return False_;
  return null;
}

/** `A ⊆ B` is `∀ x, x ∈ A → x ∈ B`, so `intro` opens an inclusion. */
function subsetPi(a: Expr, b: Expr): Expr {
  const x = freshName("x", freeVars(b, freeVars(a)));
  return Pi(x, Const("Obj"), Arrow(Mem(Var(x), a), Mem(Var(x), b)));
}

/**
 * The order the chapter puts on the carrier, read as the definition gives it:
 * `m ≤ n` is the existence of a difference, and `m < n` the existence of a
 * positive one. As with `x ∈ A ∩ B`, these are not merely equivalent to the
 * existentials, they are them, so `use` supplies a difference and `obtain`
 * takes one out.
 */
function leExists(m: Expr, n: Expr): Expr {
  const b = freshName("b", freeVars(n, freeVars(m)));
  return Exists(b, Const("Nat"), Eq(n, app(Const("Nat.add"), m, Var(b))));
}

function ltExists(m: Expr, n: Expr): Expr {
  const b = freshName("b", freeVars(n, freeVars(m)));
  return Exists(
    b,
    Const("Nat"),
    And(Not(Eq(Var(b), Lit(0))), Eq(n, app(Const("Nat.add"), m, Var(b)))),
  );
}

/** `Injective f` is `∀ x y, f x = f y → x = y`. */
function injectivePi(f: Expr): Expr {
  const taken = freeVars(f);
  const x = freshName("x", taken);
  const y = freshName("y", new Set([...taken, x]));
  return Pi(
    x,
    Const("Obj"),
    Pi(y, Const("Obj"), Arrow(Eq(app(f, Var(x)), app(f, Var(y))), Eq(Var(x), Var(y)))),
  );
}

/** `Surjective f` is `∀ y, ∃ x, f x = y`. */
function surjectivePi(f: Expr): Expr {
  const taken = freeVars(f);
  const y = freshName("y", taken);
  const x = freshName("x", new Set([...taken, y]));
  return Pi(y, Const("Obj"), Exists(x, Const("Obj"), Eq(app(f, Var(x)), Var(y))));
}

/*
 * A map of this chapter has a domain and a codomain, which a bare arrow on the
 * universe does not, so the three conditions are read on the sets they are
 * asserted of. Each is the statement the chapter defined it to be, so `intro`
 * opens one and `apply` uses one, exactly as with `A ⊆ B`.
 */

/** `MapsTo f A B` is `∀ x, x ∈ A → f x ∈ B`. */
function mapsToPi(f: Expr, a: Expr, b: Expr): Expr {
  const x = freshName("x", freeVars(b, freeVars(a, freeVars(f))));
  return Pi(x, Const("Obj"), Arrow(Mem(Var(x), a), Mem(app(f, Var(x)), b)));
}

/** `InjOn f A` is `∀ x y, x ∈ A → y ∈ A → f x = f y → x = y`. */
function injOnPi(f: Expr, a: Expr): Expr {
  const taken = freeVars(a, freeVars(f));
  const x = freshName("x", taken);
  const y = freshName("y", new Set([...taken, x]));
  return Pi(
    x,
    Const("Obj"),
    Pi(
      y,
      Const("Obj"),
      Arrow(
        Mem(Var(x), a),
        Arrow(
          Mem(Var(y), a),
          Arrow(Eq(app(f, Var(x)), app(f, Var(y))), Eq(Var(x), Var(y))),
        ),
      ),
    ),
  );
}

/** `SurjOn f A B` is `∀ y, y ∈ B → ∃ x, x ∈ A ∧ f x = y`. */
function surjOnPi(f: Expr, a: Expr, b: Expr): Expr {
  const taken = freeVars(b, freeVars(a, freeVars(f)));
  const y = freshName("y", taken);
  const x = freshName("x", new Set([...taken, y]));
  return Pi(
    y,
    Const("Obj"),
    Arrow(
      Mem(Var(y), b),
      Exists(x, Const("Obj"), And(Mem(Var(x), a), Eq(app(f, Var(x)), Var(y)))),
    ),
  );
}

/** `A ≈ B` and `A ≼ B`: a bijection one way, an injection one way. */
function witnessed(body: (f: Expr) => Expr, a: Expr, b: Expr): Expr {
  const f = freshName("f", freeVars(b, freeVars(a)));
  return Exists(f, Arrow(Const("Obj"), Const("Obj")), body(Var(f)));
}

/**
 * One step of head reduction: beta, arithmetic on literals, and unfolding of
 * the definitions Lean also treats as transparent (`¬a` is `a → False`).
 */
function whnfStep(e: Expr): Expr | null {
  if (e.k === "app") {
    const { head, args } = unfoldApp(e);

    if (head.k === "lam") {
      const reduced = subst(head.body, head.x, args[0]);
      return args.slice(1).reduce<Expr>((f, a) => app(f, a), reduced);
    }

    // A statement is parsed before it is elaborated, so the three properties of
    // a map reach here as identifiers rather than as constants; both spellings
    // stand for the definition the chapter gave.
    if (head.k === "const" || head.k === "var") {
      if (args.length === 1) {
        if (head.name === "Injective") return injectivePi(args[0]);
        if (head.name === "Surjective") return surjectivePi(args[0]);
        if (head.name === "Bijective") {
          return And(app(Const("Injective"), args[0]), app(Const("Surjective"), args[0]));
        }
        // `Finite A` is `∃ n, A ≈ L n`, which is the definition of the chapter.
        if (head.name === "Finite") {
          const n = freshName("n", freeVars(args[0]));
          return Exists(n, NatT, app(Const("Equinum"), args[0], Cut(Var(n))));
        }
      }

      if (args.length === 2) {
        if (head.name === "InjOn") return injOnPi(args[0], args[1]);
        // `Perm σ A` is a bijection of A onto itself, which is what the
        // permutations chapter defined a permutation to be.
        if (head.name === "Perm") return app(Const("BijOn"), args[0], args[1], args[1]);
        // `A ≈ B` is a bijection from A onto B, `A ≼ B` an injection of A into
        // B: the two comparisons the chapter makes with functions alone.
        if (head.name === "Equinum") {
          return witnessed((f) => app(Const("BijOn"), f, args[0], args[1]), args[0], args[1]);
        }
        if (head.name === "Dominated") {
          return witnessed(
            (f) => And(app(Const("MapsTo"), f, args[0], args[1]), app(Const("InjOn"), f, args[0])),
            args[0],
            args[1],
          );
        }
      }

      if (args.length === 3) {
        if (head.name === "MapsTo") return mapsToPi(args[0], args[1], args[2]);
        if (head.name === "SurjOn") return surjOnPi(args[0], args[1], args[2]);
        if (head.name === "BijOn") {
          return And(
            app(Const("MapsTo"), args[0], args[1], args[2]),
            And(
              app(Const("InjOn"), args[0], args[1]),
              app(Const("SurjOn"), args[0], args[1], args[2]),
            ),
          );
        }
      }
    }

    if (head.k === "const") {
      if (head.name === "Not" && args.length === 1) return Arrow(args[0], False_);
      if (head.name === "Ne" && args.length === 2) return Not(Eq(args[0], args[1]));

      if (head.name === "Mem" && args.length === 2) {
        const criterion = memberOf(args[0], whnf(args[1]));
        if (criterion) return criterion;
      }
      if (head.name === "Subset" && args.length === 2) return subsetPi(args[0], args[1]);

      // `(g ∘ f) x` is `g (f x)`, and each of the three properties of a map is
      // the statement the chapter defined it to be.
      if (head.name === "Comp" && args.length === 3) {
        return app(args[0], app(args[1], args[2]));
      }


      const arith = ARITH[head.name];
      if (arith && args.length === 2) {
        const [l, r] = args.map(whnf);
        if (l.k === "lit" && r.k === "lit") return Lit(arith(l.n, r.n));
      }

      const compare = COMPARE[head.name];
      if (compare && args.length === 2) {
        const [l, r] = args.map(whnf);
        if (l.k === "lit" && r.k === "lit") return compare(l.n, r.n) ? True_ : False_;
      }

      // Two literals settle themselves above; anything else unfolds to the
      // difference the definition asks for.
      if (head.name === "Nat.le" && args.length === 2) return leExists(args[0], args[1]);
      if (head.name === "Nat.lt" && args.length === 2) return ltExists(args[0], args[1]);

      const boolOp = BOOL_OPS[head.name];
      if (boolOp && args.length === 2) {
        const l = asBool(whnf(args[0]));
        const r = asBool(whnf(args[1]));
        if (l !== null && r !== null) return Const(boolOp(l, r) ? "true" : "false");
      }
      if (head.name === "not" && args.length === 1) {
        const b = asBool(whnf(args[0]));
        if (b !== null) return Const(b ? "false" : "true");
      }
    }
  }
  return null;
}

export function whnf(e: Expr): Expr {
  let current = e;
  for (let fuel = 0; fuel < 1000; fuel++) {
    const next = whnfStep(current);
    if (!next) return current;
    current = next;
  }
  return current;
}

/**
 * Full normalisation, used by `decide`, `rfl` and `norm_num` to settle closed
 * computations such as `2 + 3 = 5`.
 */
export function normalize(e: Expr): Expr {
  const head = whnf(e);
  switch (head.k) {
    case "app": {
      const fn = normalize(head.fn);
      const arg = normalize(head.arg);
      const rebuilt: Expr = { k: "app", fn, arg };
      // Normalising the arguments may have exposed a redex (`2 + 3` under `=`).
      const stepped = whnfStep(rebuilt);
      return stepped ? normalize(stepped) : rebuilt;
    }
    case "lam":
      return Lam(head.x, head.dom ? normalize(head.dom) : null, normalize(head.body));
    case "pi":
      return Pi(head.x, normalize(head.dom), normalize(head.body), head.imp);
    default:
      return head;
  }
}

// ---------------------------------------------------------------------------
// Equality
// ---------------------------------------------------------------------------

function alphaEq(a: Expr, b: Expr, ren: Map<string, string>): boolean {
  if (a.k !== b.k) return false;
  switch (a.k) {
    case "var":
      return (ren.get(a.name) ?? a.name) === (b as typeof a).name;
    case "const":
      return a.name === (b as typeof a).name;
    case "mvar":
      return a.id === (b as typeof a).id;
    case "lit":
      return a.n === (b as typeof a).n;
    case "sort":
      return a.s === (b as typeof a).s;
    case "app": {
      const other = b as typeof a;
      return alphaEq(a.fn, other.fn, ren) && alphaEq(a.arg, other.arg, ren);
    }
    case "lam": {
      const other = b as typeof a;
      if (!!a.dom !== !!other.dom) return false;
      if (a.dom && other.dom && !alphaEq(a.dom, other.dom, ren)) return false;
      return alphaEq(a.body, other.body, new Map(ren).set(a.x, other.x));
    }
    case "pi": {
      const other = b as typeof a;
      if (!alphaEq(a.dom, other.dom, ren)) return false;
      return alphaEq(a.body, other.body, new Map(ren).set(a.x, other.x));
    }
  }
}

/** Definitional equality: alpha, beta, arithmetic, and transparent constants. */
export function defEq(a: Expr, b: Expr): boolean {
  if (alphaEq(a, b, new Map())) return true;
  return alphaEq(normalize(a), normalize(b), new Map());
}

// ---------------------------------------------------------------------------
// Unification
// ---------------------------------------------------------------------------

export class Metas {
  private next = 0;
  readonly assignments = new Map<number, Expr>();

  fresh(): Expr {
    return MVar(this.next++);
  }

  resolve(e: Expr): Expr {
    return instantiate(e, this.assignments);
  }

  assign(id: number, value: Expr): void {
    this.assignments.set(id, value);
  }
}

/**
 * First-order unification. Enough for `apply`, where the unknowns are the
 * implicit arguments of a lemma and never appear applied to bound variables.
 */
export function unify(a: Expr, b: Expr, metas: Metas): boolean {
  const l = metas.resolve(a);
  const r = metas.resolve(b);

  if (l.k === "mvar") {
    if (r.k === "mvar" && r.id === l.id) return true;
    if (metaVars(r).has(l.id)) return false; // occurs check
    metas.assign(l.id, r);
    return true;
  }
  if (r.k === "mvar") return unify(r, l, metas);

  if (l.k === "app" && r.k === "app") {
    if (unify(l.fn, r.fn, metas) && unify(l.arg, r.arg, metas)) return true;
    // Fall through: the two sides may still agree after computation.
  }

  if (l.k === r.k) {
    switch (l.k) {
      case "const":
        return l.name === (r as typeof l).name;
      case "var":
        return l.name === (r as typeof l).name;
      case "lit":
        return l.n === (r as typeof l).n;
      case "sort":
        return l.s === (r as typeof l).s;
      case "pi": {
        const other = r as typeof l;
        if (!unify(l.dom, other.dom, metas)) return false;
        const shared = Var(freshName(l.x, freeVars(other.body, freeVars(l.body))));
        return unify(subst(l.body, l.x, shared), subst(other.body, other.x, shared), metas);
      }
      case "lam": {
        const other = r as typeof l;
        const shared = Var(freshName(l.x, freeVars(other.body, freeVars(l.body))));
        return unify(subst(l.body, l.x, shared), subst(other.body, other.x, shared), metas);
      }
      default:
        break;
    }
  }

  const ln = normalize(l);
  const rn = normalize(r);
  if (alphaEq(ln, rn, new Map())) return true;
  // `¬a` unfolds to `a → False`, so a normalised pair may still be unifiable.
  if ((ln.k === "app" || ln.k === "pi") && (rn.k === "app" || rn.k === "pi")) {
    if (ln.k === "pi" && rn.k === "pi") {
      if (!unify(ln.dom, rn.dom, metas)) return false;
      const shared = Var(freshName(ln.x, freeVars(rn.body, freeVars(ln.body))));
      return unify(subst(ln.body, ln.x, shared), subst(rn.body, rn.x, shared), metas);
    }
    if (ln.k === "app" && rn.k === "app") {
      return unify(ln.fn, rn.fn, metas) && unify(ln.arg, rn.arg, metas);
    }
  }
  return false;
}
