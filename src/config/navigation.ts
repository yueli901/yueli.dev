import type { NavLink } from "../types";

export const NAV_LINKS: NavLink[] = [
    { href: "/", label: "About", isActive: true },
    { href: "/publications", label: "Publications", isActive: true },
    { href: "/projects", label: "Code & Demos", isActive: true },
    { href: "/datasets", label: "Datasets", isActive: true },
    { href: "/talks", label: "Talks", isActive: true },
    { href: "/teaching", label: "Teaching", isActive: true },
    { href: "/cv", label: "CV", isActive: true },
    { href: "/misc", label: "Misc", isActive: true },
    { href: "/posts", label: "Blog", isActive: false },
    { href: "/tags", label: "Tags", isActive: false },
];
