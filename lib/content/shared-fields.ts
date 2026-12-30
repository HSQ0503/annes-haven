import { nav, site, footerLinks } from "@/lib/site";
import type { PageField } from "./pages";

// Use destination paths as stable keys. Labels may change, routes stay intact.
export const sharedFields: PageField[] = [
  { name: "logo", label: "Logo", initial: site.logo, image: true, group: "Brand" },
  { name: "tagline", label: "Line under the logo", initial: site.tagline, group: "Brand" },
  { name: "donate", label: "Donate button", initial: "Donate", group: "Menu" },
  { name: "mobile_donate", label: "Mobile donate button", initial: "Donate to Anne's", group: "Menu" },
  { name: "mobile_volunteer", label: "Mobile volunteer button", initial: "Volunteer With Us", group: "Menu" },
  ...nav.flatMap(item => [
    { name: "nav_" + item.key, label: item.label, initial: item.label, group: "Menu" },
    ...(item.children ?? []).flatMap(child => [
      { name: item.key + child.href, label: child.label, initial: child.label, group: item.label },
      { name: item.key + child.href + "_desc", label: child.label + " description", initial: child.desc, allowBlank: true, group: item.label },
    ]),
  ]),
  { name: "about", label: "Under the logo", group: "Footer", textarea: true,
    initial: "A little house in Portage Park where women help women grow, created to serve women in 2016 and inspired to build peace since 2026." },
  { name: "reach", label: "Contact heading", initial: "Reach Us", group: "Footer" },
  { name: "newsletter", label: "Newsletter prompt", initial: "Join our newsletter", group: "Footer" },
  { name: "credit", label: "Text after the copyright year", initial: "Anne's Haven, a 501(c)(3) nonprofit. Made with care in Chicago.", group: "Footer" },
  ...(["explore", "connect"] as const).flatMap(key => {
    const label = key === "explore" ? "Explore" : "Connect";
    const group = "Footer links · " + label;
    return [
      { name: key, label: "Heading", initial: label, group },
      ...footerLinks[key].map(link => ({ name: key + link.href, label: link.label, initial: link.label, group })),
    ];
  }),
];
