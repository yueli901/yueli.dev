---
title: "Certified benefit intervals for network changes under user equilibrium"
author: "Yue Li, Shujuan Chen, Ying Jin"
date: "2026-11-26"
status: "preprint"
journal: "arXiv preprint arXiv:2611.36458"
external_url: "https://arxiv.org/abs/2611.36458"
description: "Computable two-sided bounds on equilibrium total travel cost give guaranteed intervals for scheme benefits, and certify their signs and rankings."
tags: ["traffic assignment", "certified computation", "appraisal", "first author", "preprint"]
image: "/images/covers/certified-benefit-intervals-2026.webp"
---

Transport appraisal rests on differences in equilibrium travel cost between network configurations. These differences can be small relative to total cost, so a small convergence gap does not guarantee an accurate benefit estimate. The paper derives computable two-sided bounds on equilibrium total travel cost at any exactly feasible assignment, without strong monotonicity, nondegeneracy or uniqueness, and proves they are the tightest possible among gap-based rules. An incremental appraisal procedure then certifies a shared base equilibrium and controls each scheme's accuracy.

On regional networks with up to 2.3 million OD pairs, conventional gap-based stopping left 25 of 55 held-out schemes short of the required accuracy at a relative gap of 1e-4. In a prespecified blind test of 72 schemes, the method met the required accuracy for every scheme and certified the best scheme on each network.

**Links:** [arXiv:2611.36458](https://arxiv.org/abs/2611.36458) · [Code: CertiFlow](https://github.com/yueli901/CertiFlow) · [PyPI](https://pypi.org/project/certiflow-ue/)
