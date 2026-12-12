---
title: "endogenous-sue: equilibrium with endogenous efficient subnetworks"
date: "2026-09-24"
description: "Solvers and a certificate for stochastic user equilibrium when Dial's efficient subnetwork depends on the congested flow."
tags: ["python package", "traffic assignment", "certified computation"]
external_url: "https://github.com/yueli901/endogenous-sue"
image: "/images/covers/proj-es-sue.webp"
---
Code and results for *Stochastic User Equilibrium with Endogenous Efficient Subnetworks*. `endogenous_sue` solves the equilibrium by a practical route and an exact route, and certifies a returned flow against the equilibrium definition.

```python
from endogenous_sue import corpus, solve
from endogenous_sue.certificate import certify

net, od = corpus.load("SiouxFalls")
equilibrium = solve(net, od, mu=5.0)
certificate = certify(net, od, 5.0, equilibrium.x)
print(certificate.certified, certificate.kind)   # True strict
```

Every reported experiment, table and figure is rebuilt from the records in the repository.

**Links:** [GitHub](https://github.com/yueli901/endogenous-sue) · [Publication](/publications/es-sue-2026)
