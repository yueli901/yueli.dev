import type { SocialLink } from "../types";

export const SOCIALS: SocialLink[] = [
    {
        name: "Github",
        href: "https://github.com/yueli901",
        linkTitle: "Yue Li on GitHub",
        isActive: true,
    },
    {
        name: "Mail",
        href: "mailto:yl901@cam.ac.uk",
        linkTitle: "Email Yue Li",
        isActive: true,
    },
    {
        name: "Google Scholar",
        href: "https://scholar.google.com/citations?user=MaJOXN4AAAAJ&hl=en",
        linkTitle: "Yue Li on Google Scholar",
        isActive: true,
    },
    {
        name: "ResearchGate",
        href: "https://www.researchgate.net/profile/Yue-Li-294",
        linkTitle: "Yue Li on ResearchGate",
        isActive: true,
    },
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/in/yue-li-358b30a1/",
        linkTitle: "Yue Li on LinkedIn",
        isActive: true,
    },
];

export const SOCIAL_ICONS: Record<string, string> = {
    Github: "Github",
    Mail: "Mail",
    LinkedIn: "LinkedIn",
    "Google Scholar": "GoogleScholar",
    ResearchGate: "ResearchGate",
    ORCID: "ORCID",
    RSS: "RSS",
};
