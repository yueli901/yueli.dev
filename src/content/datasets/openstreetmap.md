---
title: "OpenStreetMap road network"
provider: "OpenStreetMap contributors (Geofabrik extracts)"
description: "The Great Britain driving network as a routable graph, plus points of interest and land use."
tags: ["open data", "road network", "GIS"]
external_url: "https://download.geofabrik.de/europe/great-britain/index.html"
image: "/images/covers/data-openstreetmap.webp"
---
**What it is.** Crowd-sourced map data. Geofabrik publishes daily regional `.osm.pbf` extracts.

**How to get it.** Free download from [Geofabrik](https://download.geofabrik.de/europe/great-britain/index.html) under the Open Database Licence.

**What I used it for.** DeepDemand builds the full Great Britain driving graph from the extract, simplifies it, and runs competitive Dijkstra over it to find the origin-destination pairs that use each road segment. POI counts by category are model features.
