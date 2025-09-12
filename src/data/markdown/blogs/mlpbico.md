---
title: "From Abstract Algebra to a <INSERT BIG NUMBER HERE> GPU Speedup (Incomplete version)"
date: 2025-09-12
description: "How my Master's thesis project somehow guided a real-world CUDA optimization, yielding a ~3000x speedup on a GPU kernel."
tags: ["bico", "cuda", "gpu", "optimisation", "hpc", "research"]
---

# From Unmarked Thesis to a Speedup: A Practical Guide to BICO

My MSc thesis is sitting on a professor's desk, as a very expensive coaster. I originally cooked up the framework inside—Budget-Indexed Closure Operators (BICO)—to explain the insane trade-offs in training Large Language Models. But the more I stared at the equations, the more I realized the math doesn't care about transformers or tokens. It only cares about resources and outcomes.

But here's the thing about theoretical frameworks: are they just abstract math, or can they solve real-world hardware problems? To find out, I decided to take the core ideas of BICO (while I nervously await my grade), and apply them to raw, low-level GPU programming.

The result? A **2883x** speedup on a real CUDA kernel. It turns out the math works. Let me show you how.

_(Disclaimer: My thesis hasn't been marked yet. So, for reasons entirely unrelated to my supervisor's schedule and my general desire to graduate, this post will be a fun, mathematical exploration and not a detailed exposition of my research. You get the math, not the full story. <small>(Maybe lol, if I’m not lazy)</small>)_

## Okay, so what on Earth is a Budget-Indexed Closure Operator? (Don't Tell My Professor Edition)

At its core, BICO provides a language to talk about what one can guarantee when one spend resources. It's built on a few simple, yet powerful, mathematical objects.

#### The Core Mathematical Objects

1.  **The Outcome Space $(X, \leq_X)$**: This is a partially ordered set (a _poset_) of all possible things that can happen. An "outcome" $x \in X$ could be a final numerical result, a generated sentence, or, as we'll see, a specific implementation of a piece of code. The relation $x \leq_X y$ means outcome $x$ is "at most as good as" outcome $y$.

2.  **The Budget Scale $(\Lambda, \leq)$**: This is a complete lattice representing the resources you can spend. A budget $\lambda \in \Lambda$ could be training time, compute FLOPs, power draw, or—critically for us—the amount of on-chip memory available.

3.  **The Operator Family $\{K_\lambda\}_{\lambda \in \Lambda}$**: This is the engine of the framework. For each budget $\lambda$, there is an operator $K_\lambda: \mathcal{P}(X) \to \mathcal{P}(X)$ that takes a set of initial outcomes $A$ and returns the "closure" of that set—all the outcomes you can now guarantee with budget $\lambda$.

This family must obey a few axioms, but the most important one for our story is **Scott-Continuity in $\lambda$ (Axiom A4)**. It formally states that for any directed set of budgets $D \subseteq \Lambda$ (think of it as a smooth path of increasing investment), the guarantees you get at the limit are the union of the guarantees you got along the way.

$$ K*{\sup D}(A) = \bigcup*{\lambda \in D} K\_\lambda(A) $$

In simple terms: **more budget cannot give you worse results, and improvements happen continuously.** This axiom gives us a formal basis for concepts like "diminishing returns" and "plateaus." It ensures our exploration of the resource-performance space is predictable and well-behaved.

#### The Canonical Construction: Making it Real

To apply this, we need a concrete way to build a $K_\lambda$ operator. We start with a probabilistic view. Let $\Pr(\lambda, x) \to [0, 1]$ be the probability of achieving outcome $x$ with budget $\lambda$. For a chosen reliability threshold $p \in (0,1)$, we define the **$p$-Guaranteed Region** as:

$$ \mathcal{G}\_{\lambda, p}^{+} \coloneqq \downarrow\{\,x \in X \mid \Pr(\lambda,x) > p\,\} $$

Let's break that down:

- $\{\,x \in X \mid \Pr(\lambda,x) > p\,\}$: This is the set of all outcomes whose success probability is **strictly greater than** our threshold `p`. The strict `>` is mathematically crucial—it prevents weird edge cases at the limit and ensures the Scott-continuity axiom holds. We only count things that _decisively_ pass the bar.
- $\downarrow$: This is the **downward closure**. If we can guarantee a great outcome, we automatically guarantee all the "worst-or-equal" outcomes. This makes our guarantee robust.

From this, we define the **Canonical Operator**:

$$ K*{\lambda,p}(A) \coloneqq A \cup \mathcal{G}*{\lambda, p}^{+} $$

This is our practical update rule. It simply takes an input set $A$ and adds all the outcomes now guaranteed with budget $\lambda$ and confidence $p$. This `K` operator bridges abstract algebra to measurable reality.

The big question is: Does the bridge hold?
