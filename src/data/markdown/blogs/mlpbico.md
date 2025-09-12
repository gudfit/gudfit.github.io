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
