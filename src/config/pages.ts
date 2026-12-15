import type { PagesConfig } from "../types";

export const PAGES: PagesConfig = {
    home: {
        title: "About Me",
        subtitle: "",
        isActive: true,
    },
    blog: {
        title: "Blog",
        subtitle: "Notes on modelling, data and research software.",
        isActive: false,
    },
    publications: {
        title: "Publications",
        subtitle: "Published research and preprints in transport modelling, AI and population health.",
        isActive: true,
    },
    talks: {
        title: "Talks & Posters",
        subtitle: "Presentations, posters and browser-based slide decks.",
        isActive: true,
    },
    projects: {
        title: "Code & Demos",
        subtitle: "Open-source models, solvers and tools, most of them with a paper behind them.",
        isActive: true,
    },
    datasets: {
        title: "Datasets",
        subtitle: "UK data I work with: what each one holds, how to get it, and what I used it for.",
        isActive: true,
    },
    teaching: {
        title: "Teaching",
        subtitle: "Mentoring and teaching in data science.",
        isActive: true,
    },
    misc: {
        title: "Miscellany",
        subtitle: "Things outside research.",
        isActive: true,
    },
    tags: {
        title: "Tags",
        subtitle: "Explore content by topic.",
        isActive: true,
    },
    cv: {
        title: "Curriculum Vitae",
        subtitle: "Education, experience and research. Print this page or save it as a PDF.",
        isActive: true,
    },
};
