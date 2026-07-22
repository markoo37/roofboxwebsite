export type NavItem = {
  id: string;
  label: string;
  href: string;
};

/** Navbar / footer links in visual page order (skipping non-nav sections). */
export const navItems: NavItem[] = [
  { id: "fooldal", label: "Főoldal", href: "#fooldal" },
  { id: "hogyan", label: "Hogyan működik", href: "#hogyan" },
  { id: "modellek", label: "Modellek", href: "#modellek" },
  { id: "gyik", label: "GYIK", href: "#gyik" },
  { id: "kapcsolat", label: "Kapcsolat", href: "#kapcsolat" },
];

export const DEFAULT_NAV_ID = navItems[0].id;
