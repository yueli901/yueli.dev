---
title: "CertiFlow: certified accuracy for traffic assignment and scheme appraisal"
date: "2026-11-26"
description: "A Python package that returns intervals guaranteed to contain equilibrium total travel cost and scheme benefits, and runs each assignment only until the benefit is accurate enough."
tags: ["python package", "traffic assignment", "certified computation"]
external_url: "https://github.com/yueli901/CertiFlow"
image: "/images/covers/proj-certiflow.webp"
---
A traffic assignment stopped at a small convergence gap gives a total travel cost, and a scheme benefit, of unknown accuracy. CertiFlow returns intervals that are guaranteed to contain the equilibrium values: the total travel cost of a network, the benefit of a scheme, and the difference between the benefits of two schemes.

```bash
pip install certiflow-ue
certiflow demo
```

The demo runs Example 1 of the paper and prints, for each perturbed flow, the actual error of the usual estimate next to its certified bound.

**Links:** [GitHub](https://github.com/yueli901/CertiFlow) · [PyPI](https://pypi.org/project/certiflow-ue/) · [Paper (arXiv)](https://arxiv.org/abs/2611.36458)
