---
title: "DiLLSUE: differentiable GPU solver for logit stochastic user equilibrium"
date: "2026-07-21"
description: "Link-based logit SUE on a GPU, with no route enumeration, no training data and no network-specific tuning. Five benchmark networks are bundled."
tags: ["python package", "traffic assignment", "GPU", "PyTorch"]
external_url: "https://github.com/yueli901/DiLLSUE"
image: "/images/covers/proj-dillsue.webp"
---
```python
import dillsue

net = dillsue.load_network("SiouxFalls")     # five benchmark networks are bundled
a = dillsue.SUEAssignment(net)
a.set_dispersion(mu=1.0)
a.set_solver("lm")
a.set_device("auto")                           # GPU if available, else CPU
res = a.execute()
res.link_flows, res.gap, res.converged
```

Install with `pip install -e .` after cloning. Requires Python 3.9+, NumPy, SciPy and PyTorch 2.0+. Your own network loads from TNTP files with `dillsue.read_tntp(...)`.

**Links:** [GitHub](https://github.com/yueli901/DiLLSUE) · [Paper (arXiv)](https://arxiv.org/abs/2607.17344)
