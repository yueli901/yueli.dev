---
title: "Talk HTML Template: slides that run in a browser"
date: "2026-07-02"
description: "A self-contained reveal.js template for giving talks from a URL: speaker view, pen, offline maths, PDF handout, QR code, narration playback. Hosted free on GitHub Pages."
tags: ["web", "template", "presentations"]
external_url: "https://yueli901.github.io/talk-html-template/"
image: "/images/covers/proj-talk-html-template.webp"
---
I wanted talks that open from any laptop with a link and still work offline. The template is plain HTML, CSS and JavaScript with no build step and no CDN:

- arrow-key navigation, slide numbers, speaker view (`S`), pen (`C`) and blank board (`B`)
- offline KaTeX maths, `Alt`+click figure zoom
- a floating **Download PDF** button and a QR code that points at the live URL
- a service worker, so the deck keeps working without a connection
- optional pre-recorded narration that advances the slides

The demo deck documents itself, one feature per slide. My [PhD viva presentation](/talks/viva-2027) is built on it.

**Links:** [Live demo](https://yueli901.github.io/talk-html-template/) · [GitHub](https://github.com/yueli901/talk-html-template)
