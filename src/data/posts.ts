export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
  seoTitle: string;
  seoDescription: string;
}

const img = (path: string) => `/assets/images/optimized/${path}`;

export const posts: Post[] = [
  {
    slug: "how-to-select-nero-marquina-slabs",
    title: "How to Select Nero Marquina Slabs for a Premium Project",
    excerpt: "A practical buyer's guide for vein movement, finish, thickness, packing and pre-shipment review.",
    category: "Buying Guide",
    date: "2026-01-12",
    image: img("products/nero-marquina-slabs.webp"),
    imageAlt: "Nero Marquina marble slabs laid out for selection",
    paragraphs: [
      "Start with the visual target. Some projects need a quiet black field with fine white lines, while others need strong movement for a feature wall or island.",
      "Confirm the finish, thickness and fabrication route before reserving material. Polished slabs are common for luxury interiors, while honed surfaces can feel softer in bathrooms and residential floors.",
      "For export orders, request bundle photos, close-up surface images, packing details and loading confirmation. A clear pre-shipment review protects both the buyer and the factory.",
    ],
    seoTitle: "How to Select Nero Marquina Slabs | Buying Guide",
    seoDescription:
      "A practical buyer's guide to Nero Marquina vein movement, finish, thickness, packing and pre-shipment review.",
  },
  {
    slug: "marble-vs-granite-for-black-stone-countertops",
    title: "Marble vs. Granite for Black Stone Countertops",
    excerpt:
      "Nero Marquina marble and Copacabana granite each create a different balance of beauty, maintenance and durability.",
    category: "Design Notes",
    date: "2026-01-18",
    image: img("hero/copacabana-granite.webp"),
    imageAlt: "Copacabana granite, a black and white stone used for countertops",
    paragraphs: [
      "Marble is chosen for elegance, depth and natural veining. It suits bathrooms, statement islands, feature walls and spaces where visual luxury is the priority.",
      "Granite is typically selected when durability is a higher priority. Copacabana Granite keeps a dramatic black-and-white look while offering a stronger practical profile for busy surfaces.",
      "The right choice depends on the project: private villas may prefer the refinement of marble, while commercial bars and heavy-use kitchens may lean toward granite.",
    ],
    seoTitle: "Marble vs Granite for Black Stone Countertops",
    seoDescription:
      "How Nero Marquina marble and Copacabana granite differ for black stone countertops, maintenance and durability.",
  },
  {
    slug: "factory-fabrication-for-custom-stone-projects",
    title: "What Our Factory Can Fabricate for Custom Stone Projects",
    excerpt:
      "From slabs to finished countertops, basins, tiles and wall panels, the factory workflow is built for project buyers.",
    category: "Factory",
    date: "2026-01-24",
    image: img("gallery/nero-marquina-interior-04.webp"),
    imageAlt: "Nero Marquina marble feature wall in a finished interior",
    paragraphs: [
      "A stone project usually needs more than material supply. Accurate cutting, edge work, sink openings, dry layout and packing can decide whether installation feels seamless.",
      "Our factory supports cut-to-size tiles, countertops, islands, vanity tops, basins, stair pieces and wall panels. Buyers can send CAD, PDF or clear dimensions for quoting.",
      "Before production, we align on material selection, finish, thickness, edge detail and packing method. This keeps communication efficient for both B2B and private project buyers.",
    ],
    seoTitle: "Factory Fabrication for Custom Stone Projects",
    seoDescription:
      "What the Shuitou factory can fabricate for custom stone projects: tiles, countertops, basins, stair pieces and wall panels.",
  },
];

export const homepagePostSlugs = [
  "how-to-select-nero-marquina-slabs",
  "marble-vs-granite-for-black-stone-countertops",
] as const;

const bySlug = new Map(posts.map((post) => [post.slug, post]));

export function getPost(slug: string) {
  return bySlug.get(slug);
}

export function postPath(slug: string) {
  return `/blog/${slug}/`;
}

export function otherPosts(slug: string) {
  return posts.filter((post) => post.slug !== slug);
}
