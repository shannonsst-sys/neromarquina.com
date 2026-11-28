const img = (path: string) => `/assets/images/optimized/${path}`;

export type Audience = "B2B" | "B2C" | "B2B+B2C";

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface Product {
  slug: string;
  name: string;
  eyebrow: string;
  summary: string;
  audience: Audience;
  category: string;
  image: string;
  imageAlt: string;
  overview: string;
  highlights: string[];
  applications: string[];
  specs: { label: string; value: string }[];
  finishes: string[];
  gallery: GalleryImage[];
  related: string[];
  seoTitle: string;
  seoDescription: string;
}

function photos(noun: string, files: string[]): GalleryImage[] {
  return files.map((file, index) => ({
    src: img(file),
    alt: `${noun}, photo ${index + 1}`,
  }));
}

export const products: Product[] = [
  {
    slug: "nero-marquina-marble",
    name: "Nero Marquina Marble",
    eyebrow: "Signature black marble",
    summary: "Deep black marble with vivid white veining for luxury interiors and architectural details.",
    audience: "B2B+B2C",
    category: "black-marble",
    image: img("hero/nero-marquina-hero.webp"),
    imageAlt: "Nero Marquina black marble slabs standing in the factory warehouse",
    overview:
      "Nero Marquina is the visual anchor of the collection: a polished black surface with bold white movement, selected for dramatic residential, hospitality and retail interiors.",
    highlights: [
      "Premium visual contrast",
      "Strong luxury positioning",
      "Suitable for B2B stock and custom projects",
    ],
    applications: ["Feature walls", "Floors", "Bathrooms", "Fireplaces", "Hospitality projects"],
    specs: [
      { label: "Material", value: "Natural marble" },
      { label: "Color", value: "Black with white veins" },
      { label: "Thickness", value: "16mm, 18mm, 20mm, 30mm or custom" },
      { label: "Supply", value: "Slabs, tiles, blocks and fabricated pieces" },
      { label: "MOQ", value: "Flexible for project and distributor orders" },
    ],
    finishes: ["Polished", "Honed", "Leathered", "Brushed", "Bookmatched on request"],
    gallery: photos("Nero Marquina marble with white veining", [
      "gallery/nero-marquina-1.webp",
      "gallery/nero-marquina-2.webp",
      "gallery/nero-marquina-3.webp",
      "gallery/nero-marquina-4.webp",
      "gallery/nero-marquina-5.webp",
      "gallery/nero-marquina-6.webp",
    ]),
    related: ["nero-marquina-slabs", "nero-marquina-tiles", "nero-marquina-blocks"],
    seoTitle: "Nero Marquina Marble | Black Marble with White Veins",
    seoDescription:
      "Deep black Nero Marquina marble with white veining for luxury interiors. Slabs, tiles, blocks and fabricated pieces from Shuitou, Fujian.",
  },
  {
    slug: "nero-marquina-slabs",
    name: "Nero Marquina Slabs",
    eyebrow: "Export slab bundles",
    summary: "Polished and honed slab bundles selected for wholesalers, fabricators and project contractors.",
    audience: "B2B",
    category: "slabs-and-blocks",
    image: img("products/nero-marquina-slabs.webp"),
    imageAlt: "Bundle of polished Nero Marquina marble slabs",
    overview:
      "Our slab program focuses on consistent selection, clear bundle photos and export-ready packing for buyers who need reliable black marble inventory.",
    highlights: ["Bundle selection support", "Factory-direct communication", "Ready for container loading"],
    applications: ["Distributor inventory", "Hotel projects", "Countertops", "Wall panels", "Cut-to-size production"],
    specs: [
      { label: "Size", value: "Random slabs and project-selected dimensions" },
      { label: "Thickness", value: "18mm, 20mm, 30mm" },
      { label: "Packing", value: "Strong seaworthy wooden bundles" },
      { label: "Inspection", value: "Photos and video before loading" },
      { label: "Market", value: "Importers, wholesalers, fabricators" },
    ],
    finishes: ["Polished", "Honed", "Resined and backed as required"],
    gallery: photos("Nero Marquina slab surface", [
      "products/nero-marquina-slabs.webp",
      "gallery/nero-marquina-1.webp",
      "gallery/nero-marquina-2.webp",
      "gallery/nero-marquina-3.webp",
      "gallery/nero-marquina-4.webp",
      "gallery/nero-marquina-5.webp",
    ]),
    related: ["nero-marquina-blocks", "nero-marquina-marble", "nero-marquina-tiles"],
    seoTitle: "Nero Marquina Slabs | Export Bundles from Fujian",
    seoDescription:
      "Polished and honed Nero Marquina slab bundles for wholesalers, fabricators and project contractors. Factory selection and export packing.",
  },
  {
    slug: "nero-marquina-tiles",
    name: "Nero Marquina Tiles",
    eyebrow: "Cut-to-size tiles",
    summary: "Precision marble tiles for floors, bathrooms, wall cladding and retail interiors.",
    audience: "B2B+B2C",
    category: "finished-stonework",
    image: img("products/nero-marquina-tiles.webp"),
    imageAlt: "Cut-to-size Nero Marquina marble tiles",
    overview:
      "Tiles are fabricated to standard or custom formats with controlled edges and finish options, suitable for boutique residential and commercial spaces.",
    highlights: ["Standard and custom sizing", "Ideal for design-led interiors", "B2B and private project support"],
    applications: ["Bathroom floors", "Hotel corridors", "Lobby walls", "Retail floors", "Residential renovation"],
    specs: [
      { label: "Sizes", value: "300x300, 600x600, 600x1200mm or custom" },
      { label: "Thickness", value: "10mm, 12mm, 15mm, 18mm" },
      { label: "Edge", value: "Straight, bevel, eased or custom" },
      { label: "Tolerance", value: "Project-specific control before packing" },
      { label: "Packing", value: "Crates with protective separation" },
    ],
    finishes: ["Polished", "Honed", "Tumbled", "Chamfered edge"],
    gallery: photos("Nero Marquina tile and slab surface", [
      "products/nero-marquina-tiles.webp",
      "gallery/nero-marquina-3.webp",
      "gallery/nero-marquina-4.webp",
      "gallery/nero-marquina-5.webp",
      "gallery/nero-marquina-6.webp",
    ]),
    related: ["nero-marquina-countertops", "nero-marquina-basin", "nero-marquina-marble"],
    seoTitle: "Nero Marquina Tiles | Cut-to-Size Black Marble",
    seoDescription:
      "Precision Nero Marquina marble tiles for floors, bathrooms, wall cladding and retail interiors. Standard and custom sizes from our factory.",
  },
  {
    slug: "nero-marquina-blocks",
    name: "Nero Marquina Blocks",
    eyebrow: "Factory block supply",
    summary: "Selected black marble blocks and quarry material for slab processors and large-volume buyers.",
    audience: "B2B",
    category: "slabs-and-blocks",
    image: img("products/nero-marquina-block.webp"),
    imageAlt: "Nero Marquina marble block at the factory",
    overview:
      "For buyers who prefer upstream material control, block supply can be discussed by available selection, cutting plan and project target.",
    highlights: ["Upstream sourcing support", "Suitable for processors", "Direct communication before purchase"],
    applications: ["Slab production", "Wholesale inventory", "Large projects", "Local fabrication yards"],
    specs: [
      { label: "Type", value: "Natural marble blocks" },
      { label: "Selection", value: "Subject to available quarry and factory stock" },
      { label: "Documentation", value: "Photos, videos and loading details" },
      { label: "Loading", value: "Container or bulk shipment discussion" },
      { label: "Buyer", value: "Stone factories and importers" },
    ],
    finishes: ["Raw block", "Saw-cut faces", "Inspection photos"],
    gallery: photos("Nero Marquina block and slab material", [
      "products/nero-marquina-block.webp",
      "products/nero-marquina-quarry.webp",
      "gallery/nero-marquina-1.webp",
      "gallery/nero-marquina-2.webp",
      "gallery/nero-marquina-3.webp",
      "gallery/nero-marquina-4.webp",
    ]),
    related: ["nero-marquina-slabs", "nero-marquina-marble", "nero-marquina-tiles"],
    seoTitle: "Nero Marquina Blocks | Factory Block Supply",
    seoDescription:
      "Selected Nero Marquina marble blocks for slab processors and large-volume buyers. Photos and loading details before shipment.",
  },
  {
    slug: "nero-marquina-countertops",
    name: "Nero Marquina Countertops & Islands",
    eyebrow: "Luxury fabricated pieces",
    summary: "Custom countertops, kitchen islands, vanity tops and table surfaces with elegant white-vein movement.",
    audience: "B2C",
    category: "finished-stonework",
    image: img("products/nero-marquina-island.webp"),
    imageAlt: "Nero Marquina marble kitchen island with white veining",
    overview:
      "Our factory can fabricate finished stonework to drawings, including edge profiles, sink cutouts and matching backsplash pieces for homes, villas and commercial interiors.",
    highlights: ["Custom finished products", "High-impact interiors", "Factory fabrication in Shuitou"],
    applications: ["Kitchen islands", "Countertops", "Vanity tops", "Reception desks", "Dining tables"],
    specs: [
      { label: "Drawings", value: "CAD/PDF/shop drawings accepted" },
      { label: "Edge", value: "Eased, bevel, bullnose, mitered or custom" },
      { label: "Thickness", value: "20mm, 30mm, laminated build-up" },
      { label: "Processing", value: "Cutting, polishing, drilling and dry layout" },
      { label: "Service", value: "Project-by-project fabrication quote" },
    ],
    finishes: ["Polished", "Honed", "Waterfall edge", "Mitered edge", "Custom cutouts"],
    gallery: photos("Nero Marquina countertop and interior stonework", [
      "products/nero-marquina-island.webp",
      "hero/nero-marquina-basin.webp",
      "gallery/nero-marquina-interior-01.webp",
      "gallery/nero-marquina-interior-02.webp",
      "gallery/nero-marquina-interior-04.webp",
    ]),
    related: ["nero-marquina-tiles", "nero-marquina-basin", "nero-marquina-marble"],
    seoTitle: "Nero Marquina Countertops and Islands | Custom Work",
    seoDescription:
      "Custom Nero Marquina countertops, kitchen islands, vanity tops and tables, fabricated to drawings at the Shuitou factory.",
  },
  {
    slug: "nero-marquina-basin",
    name: "Nero Marquina Basin",
    eyebrow: "Statement bathroom piece",
    summary: "Fabricated marble basins and vanity elements for luxury bathrooms and hospitality suites.",
    audience: "B2C",
    category: "finished-stonework",
    image: img("hero/nero-marquina-basin.webp"),
    imageAlt: "Nero Marquina marble basin in a dark interior",
    overview:
      "Nero Marquina basins bring a sculptural black-and-white stone detail into bathrooms, powder rooms and hotel suites.",
    highlights: ["Boutique bathroom appeal", "Custom sizing", "Coordinated with slabs or tiles"],
    applications: ["Luxury bathrooms", "Hotel suites", "Powder rooms", "Showroom displays"],
    specs: [
      { label: "Shape", value: "Rectangular, round or custom" },
      { label: "Fabrication", value: "CNC cutting and hand finishing" },
      { label: "Drawings", value: "Custom dimensions accepted" },
      { label: "Packing", value: "Individual protective crate" },
      { label: "Buyer", value: "Designers, contractors and private projects" },
    ],
    finishes: ["Polished", "Honed", "Custom drainage", "Integrated vanity details"],
    gallery: photos("Nero Marquina basin and bathroom stone", [
      "hero/nero-marquina-basin.webp",
      "gallery/nero-marquina-interior-03.webp",
      "gallery/nero-marquina-4.webp",
      "gallery/nero-marquina-5.webp",
      "gallery/nero-marquina-6.webp",
    ]),
    related: ["nero-marquina-tiles", "nero-marquina-countertops", "nero-marquina-marble"],
    seoTitle: "Nero Marquina Basin | Custom Marble Basins",
    seoDescription:
      "Fabricated Nero Marquina marble basins and vanity pieces for luxury bathrooms, powder rooms and hospitality suites.",
  },
  {
    slug: "grand-antique-marble",
    name: "Grand Antique Marble",
    eyebrow: "Dramatic black-white stone",
    summary: "Graphic black and white marble for feature walls, luxury floors and bold hospitality spaces.",
    audience: "B2B+B2C",
    category: "exotic-stone",
    image: img("hero/grand-antique-marble.webp"),
    imageAlt: "Grand Antique marble slab with graphic black and white veins",
    overview:
      "Grand Antique brings strong architectural rhythm, pairing well with metal, glass and minimal interiors where the stone is meant to become the centerpiece.",
    highlights: ["Highly graphic surface", "Ideal for statement design", "Available with project matching"],
    applications: ["Feature walls", "Floor medallions", "Lobby panels", "Retail interiors"],
    specs: [
      { label: "Material", value: "Natural marble" },
      { label: "Color", value: "Black and white" },
      { label: "Supply", value: "Slabs and cut-to-size" },
      { label: "Matching", value: "Bookmatch discussion available" },
      { label: "Use", value: "Interior statement applications" },
    ],
    finishes: ["Polished", "Honed", "Bookmatched selection"],
    gallery: photos("Grand Antique marble with black and white graphic veins", [
      "hero/grand-antique-marble.webp",
      "products/grand-antique.webp",
      "gallery/grand-antique-1.webp",
      "gallery/grand-antique-2.webp",
      "gallery/grand-antique-3.webp",
    ]),
    related: ["st-laurent-marble", "ice-flower-marble", "copacabana-granite"],
    seoTitle: "Grand Antique Marble | Black and White Statement Stone",
    seoDescription:
      "Graphic black and white Grand Antique marble for feature walls, luxury floors and hospitality spaces. Slabs and cut-to-size from Fujian.",
  },
  {
    slug: "st-laurent-marble",
    name: "St. Laurent Marble",
    eyebrow: "Warm veined marble",
    summary: "Black-brown marble with warm gold and white veining for refined interiors.",
    audience: "B2B+B2C",
    category: "exotic-stone",
    image: img("hero/st-laurent-marble.webp"),
    imageAlt: "St. Laurent marble slab with warm gold and white veining",
    overview:
      "St. Laurent adds warmer movement than Nero Marquina, making it useful for lounges, bathrooms, countertops and boutique commercial spaces.",
    highlights: ["Warmer luxury tone", "Pairs with brass and wood", "Good for boutique interiors"],
    applications: ["Bathrooms", "Wall panels", "Counters", "Hospitality interiors"],
    specs: [
      { label: "Material", value: "Natural marble" },
      { label: "Color", value: "Dark base with warm veining" },
      { label: "Thickness", value: "18mm, 20mm, 30mm" },
      { label: "Supply", value: "Slabs and cut-to-size" },
      { label: "Matching", value: "Project selection available" },
    ],
    finishes: ["Polished", "Honed", "Bookmatched on request"],
    gallery: photos("St. Laurent marble with warm veining", [
      "hero/st-laurent-marble.webp",
      "gallery/st-laurent-marble-1.webp",
      "gallery/st-laurent-marble-2.webp",
      "gallery/st-laurent-marble-3.webp",
      "gallery/st-laurent-marble-4.webp",
    ]),
    related: ["grand-antique-marble", "ice-flower-marble", "copacabana-granite"],
    seoTitle: "St. Laurent Marble | Warm Veined Black Marble",
    seoDescription:
      "Black-brown St. Laurent marble with warm gold and white veining for bathrooms, wall panels, counters and boutique interiors.",
  },
  {
    slug: "ice-flower-marble",
    name: "Ice Flower Marble",
    eyebrow: "Expressive white-black movement",
    summary: "A dramatic stone with ice-like movement for feature walls and design-led projects.",
    audience: "B2B+B2C",
    category: "exotic-stone",
    image: img("hero/ice-flower-marble.webp"),
    imageAlt: "Ice Flower marble with fluid white and black movement",
    overview:
      "Ice Flower Marble is selected for projects that want a more fluid, expressive surface while staying in a monochrome luxury palette.",
    highlights: ["Fluid pattern", "Photogenic interior surface", "Strong design identity"],
    applications: ["Feature walls", "Bathrooms", "Art panels", "Retail interiors"],
    specs: [
      { label: "Material", value: "Natural marble" },
      { label: "Color", value: "White, grey and black movement" },
      { label: "Supply", value: "Slabs and cut-to-size" },
      { label: "Selection", value: "Photos before order" },
      { label: "Use", value: "Interior decorative applications" },
    ],
    finishes: ["Polished", "Honed"],
    gallery: photos("Ice Flower marble with fluid white and black movement", [
      "hero/ice-flower-marble.webp",
      "gallery/ice-flower-marble-1.webp",
      "gallery/ice-flower-marble-2.webp",
      "gallery/ice-flower-marble-3.webp",
      "gallery/ice-flower-marble-4.webp",
    ]),
    related: ["grand-antique-marble", "st-laurent-marble", "copacabana-granite"],
    seoTitle: "Ice Flower Marble | Expressive Black and White Stone",
    seoDescription:
      "Ice Flower marble with fluid white, grey and black movement for feature walls, bathrooms and design-led interiors.",
  },
  {
    slug: "copacabana-granite",
    name: "Copacabana Granite",
    eyebrow: "Resilient exotic granite",
    summary: "Bold black-and-white granite for countertops, bars, islands and durable statement surfaces.",
    audience: "B2B+B2C",
    category: "exotic-stone",
    image: img("hero/copacabana-granite.webp"),
    imageAlt: "Copacabana granite slab with bold black and white movement",
    overview:
      "Copacabana Granite gives designers a strong black-and-white expression with the practical durability expected from granite surfaces.",
    highlights: ["Granite durability", "Statement veining", "Works for B2B stock and design projects"],
    applications: ["Kitchen islands", "Bar tops", "Counters", "Wall features", "Commercial surfaces"],
    specs: [
      { label: "Material", value: "Natural granite" },
      { label: "Color", value: "Black and white exotic movement" },
      { label: "Thickness", value: "20mm, 30mm or custom" },
      { label: "Supply", value: "Slabs and fabricated pieces" },
      { label: "Use", value: "Interior and selected covered applications" },
    ],
    finishes: ["Polished", "Leathered", "Honed"],
    gallery: photos("Copacabana granite with black and white movement", [
      "hero/copacabana-granite.webp",
      "products/copacabana.webp",
      "gallery/copacabana-granite-1.webp",
      "gallery/copacabana-granite-2.webp",
      "gallery/copacabana-granite-3.webp",
    ]),
    related: ["grand-antique-marble", "st-laurent-marble", "ice-flower-marble"],
    seoTitle: "Copacabana Granite | Black and White Granite",
    seoDescription:
      "Bold black-and-white Copacabana granite for countertops, bars, islands and durable statement surfaces. Slabs and fabricated pieces.",
  },
];

export const homepageProductSlugs = [
  "nero-marquina-marble",
  "nero-marquina-slabs",
  "nero-marquina-countertops",
  "grand-antique-marble",
  "st-laurent-marble",
  "copacabana-granite",
] as const;

const bySlug = new Map(products.map((product) => [product.slug, product]));

export function getProduct(slug: string) {
  return bySlug.get(slug);
}

export function productsBySlugs(slugs: readonly string[]) {
  return slugs.map((slug) => {
    const product = bySlug.get(slug);
    if (!product) throw new Error(`Missing product ${slug}`);
    return product;
  });
}

export function productPath(slug: string) {
  return `/products/${slug}/`;
}
