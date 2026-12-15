---
title: "DiLLSUE: a differentiable GPU solver for link-based logit stochastic user equilibrium"
author: "Yue Li, Shujuan Chen, Ying Jin"
date: "2026-07-19"
status: "preprint"
journal: "arXiv preprint arXiv:2607.17344"
external_url: "https://arxiv.org/abs/2607.17344"
description: "The first GPU implementation of link-based logit stochastic user equilibrium, with no route enumeration, no training data and no network-specific tuning."
tags: ["traffic assignment", "GPU", "differentiable programming", "first author", "preprint"]
image: "/images/covers/dillsue-2026.webp"
---

Logit stochastic user equilibrium (SUE) captures imperfect perception of route costs, but practical solvers rely on route enumeration or on link-based heuristics without convergence guarantees. DiLLSUE batches all destinations into fixed-shape tensor operations, giving what is, to our knowledge, the first GPU implementation of link-based logit SUE. Four outer solvers are benchmarked under identical settings, and a family of acyclicity filters trades speed against accuracy in a quantified way.

On five standard benchmark networks, GPU and CPU runs agree to within 1e-4 % mean absolute percentage error, and the equilibrium converges monotonically to the independently computed Wardrop equilibrium (0.33 % error on Sioux Falls), more accurate than published trained surrogates.

**Links:** [arXiv:2607.17344](https://arxiv.org/abs/2607.17344) · [Code](https://github.com/yueli901/DiLLSUE)
