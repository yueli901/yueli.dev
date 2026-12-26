# yueli.dev

Personal academic website of Yue Li, University of Cambridge: publications, code and demos, datasets, talks, teaching, CV, and a miscellany of interests outside research.

Built with [Astro](https://astro.build/) from the [Academic Portfolio Astro](https://github.com/rubzip/academic-portfolio-astro) template (MIT) and deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Editing

All content is Markdown with YAML front matter under `src/content/`:

| Folder | Page |
| :--- | :--- |
| `bio.md` | About (home page) and sidebar |
| `cv.md` | CV |
| `publications/` | Publications |
| `projects/` | Code & Demos |
| `datasets/` | Datasets |
| `talks/` | Talks & Posters |
| `teaching/` | Teaching |
| `misc/` | Misc (personal interests: cooking and anything else outside research) |
| `posts/` | Blog (switched off in `src/config/pages.ts` and `src/config/navigation.ts` until the first post) |

Front-matter fields for each folder are defined in `src/content.config.ts`. Site metadata, navigation, social links and page subtitles are in `src/config/`. Images go in `public/images/` and are referenced as `/images/<file>`.

The About page is a general professional and personal introduction, maintained in `bio.md`. Keep it as connected prose about purpose, background, teaching and outlook. Leave publication details, project summaries, metrics and CV lists on their dedicated pages. Describe teaching at first-year university level without naming the programme or presenting a tutoring role.

Every publication requires `status: "published"` or `status: "preprint"`. The publications page groups entries by this field, newest first within each group. The CV has a print/save-PDF button and a print layout that includes the name and contact details and removes site navigation.

Course slides live in `public/statsds2026winter/` as self-contained reveal.js decks, served at `/statsds2026winter/<deck>/`. `section1/` is edited here, and `make-pdf-cdp.py` in its folder rebuilds its `slides.pdf`. `section2/` and `section3/`, with their notebooks, are generated outside this repo, each from one set of notebook cells, so the slides show the notebooks' own code and outputs: edit them at their source and rebuild, which writes the folder here again. `section4/` is also generated outside this repo, from a slide source and a build script that draws its figures and checks every number on the slides. Edit it there and rebuild. `topics/` is a copy of a deck generated outside this repo: edit it at its source, then copy it here again.

## Local preview

Requires Node.js 22.12 or later.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```
