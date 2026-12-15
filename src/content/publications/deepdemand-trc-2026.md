---
title: "Interpretable long-term traffic modelling on national road networks using theory-informed deep learning"
author: "Yue Li, Shujuan Chen, Akihiro Shimoda, Ying Jin"
date: "2026-10-15"
status: "published"
journal: "Transportation Research Part C: Emerging Technologies, 194, 106102"
external_url: "https://doi.org/10.1016/j.trc.2026.106102"
image: "/images/covers/deepdemand-trc-2026.webp"
description: "DeepDemand embeds travel-demand theory in a deep network to predict long-term traffic on 5,088 segments of the UK strategic road network, with interpretable origin-destination interactions."
tags: ["traffic modelling", "deep learning", "interpretability", "first author"]
---

Classical travel demand models carry behavioural structure but need strong assumptions and heavy calibration. Generic deep learning fits patterns but lacks theory and transfers poorly to new places. DeepDemand sits between the two: a competitive two-source Dijkstra procedure extracts the local origin-destination (OD) region of each road segment and screens OD pairs, and a differentiable architecture models OD interactions and travel-time deterrence from socioeconomic features and the road network.

On eight years (2017-2024) of observations covering 5,088 highway segments, DeepDemand reaches R² = 0.718 under random cross-validation and R² = 0.665 under spatial cross-validation, ahead of linear, ridge, random forest and gravity-style baselines. The trained model recovers a stable nonlinear travel-time deterrence curve and polycentric OD structures aligned with employment centres and transport hubs.

![DeepDemand framework: data, local OD extraction, architecture, evaluation and explainability](/images/deepdemand-framework.webp)

![Local origin-destination territories extracted for one road segment](/images/deepdemand-od-territories.webp)

*Figures adapted from the paper (open access, CC BY 4.0).*

**Links:** [Paper](https://doi.org/10.1016/j.trc.2026.106102) · [arXiv:2603.26440](https://arxiv.org/abs/2603.26440) · [Code](https://github.com/yueli901/DeepDemand)
