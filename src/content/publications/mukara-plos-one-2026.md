---
title: "Mukara: A deep learning alternative to the four-step travel demand model with a case study on interurban highway traffic prediction in the UK"
author: "Yue Li, Shujuan Chen, Ying Jin"
date: "2026-04-16"
status: "published"
journal: "PLOS One, 21(4), e0345576"
external_url: "https://doi.org/10.1371/journal.pone.0345576"
image: "/images/covers/mukara-plos-one-2026.webp"
description: "Mukara learns the mapping from population, employment, land use, points of interest and road network features directly to observed traffic volumes on trunk roads in England and Wales."
tags: ["traffic modelling", "deep learning", "graph neural networks", "first author"]
---

The four-step travel demand model relies on static surveys, extensive calibration and simplified behaviour, while most data-driven traffic models target short-term forecasting. Mukara is a deep learning framework (CNN feature extraction plus a graph attention network over the highway network) that maps external socioeconomic and network features to segment-level traffic volumes for strategic planning.

Trained on eight years of data from England and Wales, Mukara reaches a mean absolute error of 8,989 vehicles per day and R² = 0.583 under random cross-validation, outperforming baselines and earlier studies under comparable settings, and stays robust under region-based spatial cross-validation. Ablations show which input feature groups matter.

![Mukara framework](/images/mukara-framework.webp)

![Population and employment inputs across England and Wales](/images/mukara-population-employment.webp)

*Figures from the paper (open access, CC BY 4.0).*

**Links:** [Paper](https://doi.org/10.1371/journal.pone.0345576) · [Code](https://github.com/yueli901/mukara)
