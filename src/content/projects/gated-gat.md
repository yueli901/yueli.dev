---
title: "Gated GAT: how much do neighbouring sensors help?"
date: "2024-04-21"
description: "A gate inside each graph attention layer of ST-MetaNet measures the share of every node update that comes from neighbouring sensors."
tags: ["traffic forecasting", "graph neural networks", "interpretability"]
external_url: "https://github.com/yueli901/Gated-GAT"
image: "/images/covers/proj-gated-gat.webp"
---
TensorFlow implementation of the gated graph attention network. An L1 penalty on the gate withdraws neighbour information progressively, giving a graded ablation that is then checked against removing the attention layers outright. Trained weights for every penalty strength and the notebook that extracts the gate matrix are included.

**Links:** [GitHub](https://github.com/yueli901/Gated-GAT) · [Publication](/publications/gated-gat-2026)
