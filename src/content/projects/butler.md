---
title: "Butler: a voice-driven agent for household stock management"
date: "2026-04-01"
description: "An iOS app and agent server. Say what you bought or used, and an LLM agent plans the change, writes and runs the code in a sandbox, and updates the inventory."
tags: ["LLM agents", "iOS", "FastAPI", "app"]
external_url: "https://github.com/yueli901/Butler_server"
image: "/images/covers/proj-butler.webp"
---

Butler keeps track of what is in the house. Hold the mic button and speak naturally ("four bottles of oat milk"), and an agent updates the inventory and the shopping list. Everything can also be edited by hand, offline.

**Agent workflow (server).** Each request goes through a fixed pipeline:

1. an LLM decomposes the request into steps, and a second pass reviews and corrects the plan
2. for each step, the LLM writes Python code, which runs in an ephemeral Docker sandbox with no network access, with up to three retries that carry the error back as context
3. the changes are diffed against the workspace and applied, and a final LLM call writes a short summary for the user

Every agent action can be undone from the history, and the server keeps daily snapshots that can be restored from the app.

**App.** SwiftUI with four tabs (inventory, shopping, history, settings), multiple household accounts, expiry rules and daily consumption, offline edits that sync when the connection returns, push notifications, and English and Chinese interfaces.

**Stack.** Swift and SwiftUI on iOS. Python, FastAPI, WebSockets and Docker on the server. Speech is transcribed on the server.

**Links:** [Server (GitHub)](https://github.com/yueli901/Butler_server) · [iOS app (GitHub)](https://github.com/yueli901/Butler_app)
