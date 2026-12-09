import { blogNavItem, primaryNav } from "@/data/navigation";
import { hasPublishedPosts } from "@/lib/content";
import type { NavItem } from "@/types/portfolio";

/** Primary navigation; the blog link appears only once published posts exist. */
export function getNavItems(): NavItem[] {
  if (!hasPublishedPosts()) return [...primaryNav];
  const contactIndex = primaryNav.findIndex((item) => item.href === "/#contact");
  const items = [...primaryNav];
  items.splice(contactIndex === -1 ? items.length : contactIndex, 0, blogNavItem);
  return items;
}
