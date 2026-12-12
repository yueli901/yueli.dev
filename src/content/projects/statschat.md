---
title: "StatsChat: chat with your spreadsheet (2023)"
date: "2023-10-12"
description: "A pre-agent-era web app for data analysis and visualisation. Upload a spreadsheet, ask a question, and an LLM writes the pandas and matplotlib code, which StatsChat runs to return the result."
tags: ["LLM", "data analysis", "python package", "app"]
external_url: "https://github.com/yueli901/StatsChat"
image: "/images/covers/proj-statschat.webp"
---

Built in 2023, before agent frameworks, for analysing a spreadsheet through conversation. StatsChat profiles the uploaded file column by column (numerical, categorical or unknown) and sends that profile to a language model together with the user's question. It then runs the analysis code the model writes and returns the printed output and the saved charts.

The backend talks to three model providers through one interface: OpenAI's ChatGPT, Alibaba's Tongyi Qianwen and Baidu's ERNIE Bot, with streaming responses. It is published on PyPI.

```bash
pip install statschat
```

**Links:** [GitHub](https://github.com/yueli901/StatsChat) · [PyPI](https://pypi.org/project/statschat/)
