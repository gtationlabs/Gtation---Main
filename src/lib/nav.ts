import { site, type NavItem } from "@/content/site";
import { services } from "@/content/services";

/** Main navigation with the Services dropdown filled from content and disabled pages removed. */
export function getNav(): NavItem[] {
  return site.nav
    .filter((item) => site.features.pricing || item.href !== "/pricing")
    .map((item) => {
      if (item.href === "/services") {
        return {
          ...item,
          children: services.map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
        };
      }
      if (item.children) {
        return {
          ...item,
          children: item.children.filter((c) => site.features.pricing || c.href !== "/pricing"),
        };
      }
      return item;
    });
}
