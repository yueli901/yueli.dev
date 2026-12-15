---
title: "Explaining spatial information flow in short-term traffic forecasting models using a gated graph attention network"
author: "Yue Li, Shujuan Chen, Ying Jin"
date: "2026-08-01"
status: "preprint"
journal: "Preprint"
external_url: "https://github.com/yueli901/Gated-GAT"
description: "A gate at each graph attention layer measures how much of each sensor's update comes from its neighbours, giving a graded test of whether spatial information actually helps."
tags: ["traffic forecasting", "graph neural networks", "interpretability", "first author", "preprint"]
image: "/images/covers/gated-gat-2026.webp"
---

A gate is inserted at the node update of each graph attention layer of ST-MetaNet. For every sensor and time step it returns the share of the update taken from neighbouring sensors rather than from the sensor itself. An L1 penalty on the gate withdraws neighbour information step by step, giving a graded ablation whose conclusions are checked against deleting the attention layers outright and retraining.

**Links:** [Code](https://github.com/yueli901/Gated-GAT)
