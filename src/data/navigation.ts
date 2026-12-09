import type { NavItem } from "@/types/portfolio";

/** Primary navigation. Blog is appended at runtime only when posts exist. */
export const primaryNav: readonly NavItem[] = [
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Technology", href: "/#technology" },
  { label: "Contact", href: "/#contact" },
];

export const blogNavItem: NavItem = { label: "Blog", href: "/blog" };
