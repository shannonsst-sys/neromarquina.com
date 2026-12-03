export const site = {
  name: "Nero Marquina Stone Factory",
  shortName: "Nero Marquina",
  url: "https://neromarquina.com",
  email: "info@neromarquina.com",
  phoneDisplay: "+86 187 0262 0038",
  phoneTel: "+8618702620038",
  whatsapp: "https://wa.me/8618702620038",
  formAction: "https://formspree.io/f/mlgyrjwq",
  addressLine: "Fushan Industrial Zone, Shuitou Town, Nan'an, Fujian, China",
  streetAddress: "Fushan Industrial Zone, Shuitou Town",
  locality: "Nan'an",
  region: "Fujian",
  country: "CN",
  /** Date this source revision last changed visible pages and metadata. */
  contentUpdated: "2026-12-03",
  ogImage: "/og/nero-marquina-og.jpg",
  ogImageAlt: "Nero Marquina black marble slabs in the Shuitou factory warehouse",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/products/", label: "Products" },
  { href: "/products/category/finished-stonework/", label: "Applications" },
  { href: "/about/", label: "About" },
  { href: "/blog/", label: "Journal" },
  { href: "/contact/", label: "Contact" },
] as const;

export const footerProducts = [
  { href: "/products/nero-marquina-slabs/", label: "Nero Marquina Slabs" },
  { href: "/products/nero-marquina-tiles/", label: "Cut-to-size Tiles" },
  { href: "/products/nero-marquina-blocks/", label: "Marble Blocks" },
  { href: "/products/nero-marquina-countertops/", label: "Countertops & Islands" },
] as const;

export const footerCompany = [
  { href: "/about/", label: "About the Factory" },
  { href: "/products/", label: "Product Catalog" },
  { href: "/blog/", label: "Stone Journal" },
  { href: "/contact/", label: "Contact" },
] as const;

export function mailto(subject?: string) {
  if (!subject) return `mailto:${site.email}`;
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
}

export function isCurrent(href: string, path: string) {
  if (href === "/") return path === "/";
  if (href === "/products/category/finished-stonework/") {
    return path.startsWith("/products/category/finished-stonework/");
  }
  if (href === "/products/") {
    return path.startsWith("/products/") && !path.startsWith("/products/category/finished-stonework/");
  }
  if (href === "/blog/") return path.startsWith("/blog/");
  return path === href;
}
