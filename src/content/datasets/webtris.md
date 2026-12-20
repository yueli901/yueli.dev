---
title: "WebTRIS road traffic counts"
provider: "National Highways"
description: "Traffic counts from sites on England's strategic road network, available through a free web interface and API. The ground truth for Mukara, DeepDemand and BlackDemand."
tags: ["transport", "open data", "traffic"]
external_url: "https://webtris.nationalhighways.co.uk/"
image: "/images/covers/data-webtris.webp"
---
**What it is.** Counts from National Highways' traffic monitoring sites on motorways and major A roads in England, downloadable as reports or through an open API.

**How to get it.** Free, no registration: the [WebTRIS portal](https://webtris.nationalhighways.co.uk/) and its API.

**What I used it for.** Segment-level annual average daily traffic was the prediction target for [Mukara](/publications/mukara-plos-one-2026) and [DeepDemand](/publications/deepdemand-trc-2026) (eight years, 2017-2024, 5,088 highway segments), and hourly profiles are the target for [BlackDemand](/projects/blackdemand). Sensors have to be matched to road-network edges and aggregated per edge before modelling.
