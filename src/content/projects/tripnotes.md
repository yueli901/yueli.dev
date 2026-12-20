---
title: "Tripnotes: photographs and voice memos to a printed travel book"
date: "2026-12-20"
description: "Turns the photographs and voice memos of a trip into a print-ready book. It sets aside duplicates and screenshots, levels tilted frames, transcribes the memos and prints their words beside the photographs they describe. Interactive demo with pages from the example book."
tags: ["python package", "computational photography", "speech recognition", "editorial design"]
external_url: "/labs/tripnotes/"
image: "/images/covers/proj-tripnotes.webp"
---
*Take photos as you travel. Say a few words along the way. Come home to a travel book that feels handmade.*

Tripnotes reads the photographs from every phone and camera on a trip and merges their clocks, so a camera reset to the year 2000 still falls in the right place. It groups frames into scenes, keeps one frame of each burst and sets screenshots aside. Each photograph is turned upright and levelled where needed, then developed for print. Voice memos are transcribed once with Whisper large-v3, and their words, never their sound, are printed beside the photograph they describe, with punctuation as the only change. The book comes out as single pages for a printer and facing spreads for reading on screen, in one of four themes or a palette derived from each city's photographs.

Every model runs on the CPU apart from speech recognition, and every model file is checked against a pinned SHA-256. One command builds the bundled example, an 18-page book from four days in Lisbon and Porto.

The [demo](/labs/tripnotes/) shows pages from that book and the rules behind them: when two frames count as one view, how a pause becomes a comma, and how a memo spoken before lunch finds the photograph of the fish.

**Links:** [Demo](/labs/tripnotes/) · [GitHub](https://github.com/yueli901/TripNotes)
