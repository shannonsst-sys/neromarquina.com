import { products, type Product } from "./products";

export interface Category {
  slug: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
}

const img = (path: string) => `/assets/images/optimized/${path}`;

export const categories: Category[] = [
  {
    slug: "black-marble",
    name: "Black Marble",
    description: "Nero Marquina and companion black marble selections for luxury interiors.",
    image: img("hero/nero-marquina-hero.webp"),
    imageAlt: "Black Nero Marquina marble slabs in the factory",
    seoTitle: "Black Marble | Nero Marquina Stone Factory",
    seoDescription:
      "Nero Marquina black marble for luxury interiors. Factory supply from Shuitou, Fujian for designers, dealers and project buyers.",
  },
  {
    slug: "slabs-and-blocks",
    name: "Slabs & Blocks",
    description: "Export slabs, blocks and selected bundles for wholesalers, importers and project buyers.",
    image: img("products/nero-marquina-slabs.webp"),
    imageAlt: "Nero Marquina marble slabs prepared for export",
    seoTitle: "Marble Slabs and Blocks | Nero Marquina Factory",
    seoDescription:
      "Export Nero Marquina slabs and blocks for wholesalers, importers and project buyers. Selection photos and factory packing from Fujian.",
  },
  {
    slug: "finished-stonework",
    name: "Finished Stonework",
    description: "Countertops, islands, basins, stairs, wall panels and cut-to-size pieces from our factory.",
    image: img("hero/nero-marquina-basin.webp"),
    imageAlt: "Finished Nero Marquina marble basin and interior stonework",
    seoTitle: "Finished Stonework | Countertops, Basins and Tiles",
    seoDescription:
      "Factory-made Nero Marquina countertops, islands, basins, tiles and cut-to-size pieces for designers and private projects.",
  },
  {
    slug: "exotic-stone",
    name: "Exotic Stone",
    description: "Statement stones including Grand Antique, St. Laurent, Ice Flower and Copacabana Granite.",
    image: img("hero/grand-antique-marble.webp"),
    imageAlt: "Grand Antique marble, one of the exotic stones supplied by the factory",
    seoTitle: "Exotic Stone | Grand Antique, St. Laurent and More",
    seoDescription:
      "Statement stones from our Fujian factory: Grand Antique, St. Laurent, Ice Flower marble and Copacabana granite.",
  },
];

const bySlug = new Map(categories.map((category) => [category.slug, category]));

export function getCategory(slug: string) {
  return bySlug.get(slug);
}

export function productsInCategory(slug: string): Product[] {
  return products.filter((product) => product.category === slug);
}

export function categoryPath(slug: string) {
  return `/products/category/${slug}/`;
}
