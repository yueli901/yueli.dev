---
title: "BlackDemand: hourly traffic on unmonitored roads"
date: "2026-08-08"
description: "Predicts the full typical-day hourly traffic profile on strategic road segments with no counter, from static network and socioeconomic features, with conformal prediction intervals."
tags: ["traffic modelling", "gradient boosting", "uncertainty"]
external_url: "https://github.com/yueli901/BlackDemand"
image: "/images/covers/proj-blackdemand.webp"
---
The third model in the series after Mukara and DeepDemand. Each segment is described by the origin-destination pairs whose fastest route passes through it, screened by competitive Dijkstra, together with road geometry, network position and land-use context. One gradient-boosted model is fitted per hour and day type. Every result is obtained by withholding whole regions from training, and every prediction comes with a conformal prediction interval.

**Links:** [GitHub](https://github.com/yueli901/BlackDemand)
