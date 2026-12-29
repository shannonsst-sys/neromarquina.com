export interface PostBlockParagraph {
  type: "p";
  html: string;
}

export interface PostBlockHeading {
  type: "h2";
  text: string;
}

export interface PostBlockImage {
  type: "image";
  src: string;
  alt: string;
}

export type PostBlock = PostBlockParagraph | PostBlockHeading | PostBlockImage;

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  image: string;
  imageAlt: string;
  ogImage?: string;
  paragraphs: string[];
  body?: PostBlock[];
  seoTitle: string;
  seoDescription: string;
}

const img = (path: string) => `/assets/images/optimized/${path}`;

export const posts: Post[] = [
  {
    slug: "nero-marquina-elevator-surrounds",
    title: "Nero Marquina Marble Elevator Surrounds: Panels, Veining and Factory Fabrication",
    excerpt:
      "How architects and contractors specify Nero Marquina marble elevator surrounds: jamb and header panels, door returns, button cutouts, finishes and vein layout.",
    category: "Buying Guide",
    date: "2026-12-29",
    image: img("blog/nero-marquina-elevator-surrounds-hero.webp"),
    imageAlt:
      "Luxury hotel lobby with two Nero Marquina marble elevator surrounds, featuring polished deep black marble panels and white veining around closed brushed brass elevator doors",
    ogImage: img("blog/nero-marquina-elevator-surrounds-og.jpg"),
    paragraphs: [
      "Nero Marquina marble elevator surrounds frame elevator doors and adjacent lobby walls with deep black marble and white veining, fabricated as cut-to-size panels from project drawings.",
    ],
    body: [
      {
        type: "p",
        html: "Nero Marquina marble elevator surrounds frame elevator doors, and often the adjacent lobby wall, with deep black marble and white veining. In hotels, offices and luxury residences, this framed entrance repeats on several floors, so the stone package needs a consistent design as well as accurate dimensions. Nero Marquina Stone Factory in Shuitou, Nan'an, Fujian supplies <a href=\"/products/nero-marquina-marble/\">Nero Marquina marble</a> and fabricates cut-to-size panels from drawings. This guide covers what architects, designers and contractors should define before ordering elevator surround panels.",
      },
      { type: "h2", text: "Where Nero Marquina marble elevator surrounds work best" },
      {
        type: "p",
        html: "An elevator lobby is usually viewed from a short distance, and visitors stand directly in front of the doors while waiting. The strong contrast of Nero Marquina makes each opening read clearly against lighter plaster, warm wood or brushed bronze and stainless steel doors. Designers can use the stone as a narrow portal around each elevator, or extend it across the full elevator bank to create one continuous black wall.",
      },
      {
        type: "p",
        html: "A narrow portal suits projects where each opening should be emphasized, such as a boutique hotel or a private residence. Full-wall cladding gives a larger commercial or hospitality lobby a more unified appearance and can connect visually with a nearby <a href=\"/blog/nero-marquina-reception-desks/\">Nero Marquina reception desk</a>. If the same black marble should appear throughout the lobby, plan the surrounds together with the other <a href=\"/blog/nero-marquina-wall-cladding/\">Nero Marquina wall cladding</a> so that material selection and finish stay aligned.",
      },
      { type: "h2", text: "Break the surround into jambs, headers and returns" },
      {
        type: "p",
        html: "A typical surround consists of two vertical jamb panels, one or more header panels above the opening, and return pieces that line the depth of the reveal. Each of these should appear on the elevation and on a section drawing. Show the clear elevator opening, the finished floor level, the ceiling or top line of the stone, and every joint between panels.",
      },
      {
        type: "p",
        html: "Decide whether the side jambs run the full height with the header fitted between them, or whether the header spans across the top of both jambs. A third option is a 45-degree mitered joint at the upper corners, which gives the surround the look of a picture frame. At the inside of the opening, the return to the elevator door frame can also be mitered or made with a butt joint. Whichever detail is chosen, apply it consistently and note which edges remain exposed and need to be finished.",
      },
      {
        type: "p",
        html: "Confirm the field dimensions with the elevator contractor before releasing panels for cutting. Elevator frames, thresholds and access requirements determine the clearances around the door, and the installer is responsible for the fixing method and substrate. For projects with many similar floors, indicate on the schedule which floors use identical panels and which differ, such as a taller lobby level or a floor with a separate entrance.",
      },
      { type: "h2", text: "Thickness and finish for elevator lobby panels" },
      {
        type: "p",
        html: "<a href=\"/products/nero-marquina-slabs/\">Nero Marquina slabs</a> are supplied in 18mm, 20mm and 30mm, while <a href=\"/products/nero-marquina-tiles/\">Nero Marquina tiles</a> are available as 300x300, 600x600 and 600x1200mm or custom formats in 10mm, 12mm, 15mm and 18mm. Large slab panels reduce the number of joints around a wide opening. Smaller cut-to-size or standard tiles can work for a simpler framed detail or for repeated upper floors. The project team should confirm panel size and thickness against the chosen fixing system and the weight the wall can support.",
      },
      {
        type: "image",
        src: img("blog/nero-marquina-elevator-surrounds-detail.webp"),
        alt: "Close-up of a honed Nero Marquina marble elevator surround with a mitered corner, white veining and a brushed brass elevator door frame",
      },
      {
        type: "p",
        html: "A polished finish deepens the black background and makes the white veins more vivid, especially under downlights in a formal lobby. A honed finish reduces reflections and gives a quieter surface, which can be useful where elevator doors are already reflective. Leathered and brushed finishes are also options for the broader Nero Marquina range. If the front panels and the returns use different treatments, state that clearly; otherwise, specifying one finish for the whole surround keeps the portal visually consistent. Compare the options in our guide to <a href=\"/blog/nero-marquina-marble-finishes/\">Nero Marquina marble finishes</a>.",
      },
      { type: "h2", text: "Plan vein direction across repeated openings" },
      {
        type: "p",
        html: "Natural Nero Marquina varies from a mostly quiet black field with fine white lines to slabs with bold white movement. For an elevator bank, mark the preferred vein direction on each panel of the shop drawing. Running veins upward can emphasize the height of the opening, while carrying a continuous horizontal movement across several doors makes a full elevator wall read as a single composition. The possible result depends on the pattern of the selected slabs.",
      },
      {
        type: "p",
        html: "Symmetric entrances can use <a href=\"/blog/nero-marquina-bookmatched-marble/\">Nero Marquina bookmatched marble</a>, which is available on request, on the panels flanking or above the doors. Another approach is to reserve the most expressive material for the main lobby and use quieter slabs for the upper floors. Where consistency between pieces matters, discuss selecting sequential <a href=\"/products/category/slabs-and-blocks/\">slabs and blocks</a> and review full-slab photos before cutting. Our guide on <a href=\"/blog/how-to-select-nero-marquina-slabs/\">how to select Nero Marquina slabs</a> explains this review in more detail.",
      },
      { type: "h2", text: "Coordinate cutouts for call buttons and indicators" },
      {
        type: "p",
        html: "Elevator surrounds often include openings for call buttons, floor indicators, key switches or access readers. Provide the exact position, size and shape of each opening, preferably from the elevator manufacturer's template, and show whether the fixture plate will cover the cut edge. Keep cutouts and panel joints coordinated on the same drawing so that an opening does not unintentionally fall across a joint or too close to the edge of a narrow jamb.",
      },
      {
        type: "p",
        html: "Also check the meeting points with adjacent materials. The bottom of the jambs meets the finished floor and the elevator threshold, the inner return meets the metal door frame, and the outer edge may meet plaster, timber or another stone. Show access panels and any removable sections required for maintenance. A matching threshold or floor border can be included in the cutting schedule if the designer wants the black marble to continue at floor level; see <a href=\"/blog/nero-marquina-flooring/\">Nero Marquina flooring</a> for related floor options.",
      },
      { type: "h2", text: "Prepare the drawing package for the factory" },
      {
        type: "p",
        html: "Send CAD, PDF or clear shop drawings together with a panel schedule. For each piece, list the panel reference, floor or elevation, width, height, thickness, finish, edge profile and cutouts. Add reference photos or a visual description of the desired veining, plus any spare pieces the contractor wants to keep for future repairs. Minimum order quantity is flexible for project and distributor orders.",
      },
      {
        type: "p",
        html: "Before production, the factory aligns with the buyer on material selection, finish, thickness, edge detail and packing method. Processing includes cutting, polishing, drilling and dry layout, and a dry layout lets the buyer review how adjacent panels and their veins relate before shipment. Photos and video can be reviewed before loading. If the elevator package is part of a larger interior, related <a href=\"/products/category/finished-stonework/\">finished stonework</a> can be discussed in the same inquiry; see <a href=\"/blog/factory-fabrication-for-custom-stone-projects/\">what our factory can fabricate for custom stone projects</a>.",
      },
      { type: "h2", text: "Request a quote for elevator surround panels" },
      {
        type: "p",
        html: "After installation, elevator lobbies still need normal marble care, particularly where luggage and cleaning equipment touch the lower panels. Our <a href=\"/blog/nero-marquina-marble-care/\">Nero Marquina marble care and maintenance</a> guide explains cleaning and protection.",
      },
      {
        type: "p",
        html: "To quote Nero Marquina marble elevator surrounds, send the elevations, panel schedule, preferred finish, quantity and destination country to our Shuitou factory. <a href=\"/contact/\">Contact the factory</a> to review material photos and fabrication details.",
      },
    ],
    seoTitle: "Nero Marquina Marble Elevator Surrounds | Custom Panels",
    seoDescription:
      "Specify Nero Marquina marble elevator surrounds for hotels and offices: panel layouts, thicknesses, finishes, button cutouts and factory fabrication.",
  },
  {
    slug: "nero-marquina-marble-supplier",
    title: "Nero Marquina Marble Supplier: How to Source Slabs, Tiles, Blocks and Finished Stonework from a Factory",
    excerpt:
      "A B2B sourcing guide for buyers choosing a Nero Marquina marble supplier: supply formats, slab selection, finishes, inspection photos, export packing and fabrication from drawings.",
    category: "Buying Guide",
    date: "2026-12-28",
    image: img("blog/nero-marquina-marble-supplier-hero.webp"),
    imageAlt:
      "Polished deep black Nero Marquina marble slabs with crisp white calcite veining standing on steel A-frame racks inside a stone factory showroom, supplied by a Nero Marquina marble supplier",
    ogImage: img("blog/nero-marquina-marble-supplier-og.jpg"),
    paragraphs: [
      "Choosing a Nero Marquina marble supplier starts with matching the supply format to the project, then confirming slab selection, finish, inspection records and export packing before the order ships.",
    ],
    body: [
      {
        type: "p",
        html: "For importers, wholesalers, fabricators, designers and project contractors, choosing a Nero Marquina marble supplier is less about a single price and more about consistency: the right supply format, a clear visual target for the black background and white veining, and reliable communication before loading. Nero Marquina Stone Factory in Shuitou, Nan'an, Fujian supplies <a href=\"/products/nero-marquina-marble/\">Nero Marquina marble</a> as slabs, tiles, blocks and fabricated pieces for B2B stock orders and custom projects. This guide explains what B2B buyers usually confirm with a supplier before placing an order.",
      },
      { type: "h2", text: "Match the supply format to the buyer and the project" },
      {
        type: "p",
        html: 'A capable supplier should be able to discuss the format that fits your stage of work. <a href="/products/nero-marquina-slabs/">Nero Marquina slabs</a> are the usual choice for distributors, fabricators and project contractors who will cut the stone themselves or reserve bundles for a project. <a href="/products/nero-marquina-blocks/">Nero Marquina blocks</a> suit slab processors and large-volume buyers who want upstream control of the material and its cutting plan.',
      },
      {
        type: "p",
        html: 'When the project needs finished sizes, <a href="/products/nero-marquina-tiles/">cut-to-size Nero Marquina tiles</a> are fabricated in 300x300, 600x600, 600x1200mm or custom formats, and <a href="/products/category/finished-stonework/">finished stonework</a> such as <a href="/products/nero-marquina-countertops/">countertops and islands</a> and <a href="/products/nero-marquina-basin/">basins</a> can be produced from drawings. The overview of <a href="/products/category/slabs-and-blocks/">slabs and blocks</a> and the <a href="/products/category/black-marble/">black marble</a> category show how these formats sit together.',
      },
      { type: "h2", text: "Define the visual target for Nero Marquina marble" },
      {
        type: "p",
        html: 'Nero Marquina is a natural marble, so the black field and white veining vary from slab to slab. Some buyers want a calm, even black background with fine white lines for large floors or wall planes, while a feature wall, fireplace or island may call for bolder movement. Describe that target early, and ask for full-slab photos rather than relying on a small sample. Our guides on <a href="/blog/what-is-nero-marquina-marble/">what Nero Marquina marble is</a> and <a href="/blog/how-to-select-nero-marquina-slabs/">how to select Nero Marquina slabs</a> explain how to read vein movement before reserving material.',
      },
      {
        type: "image",
        src: img("blog/nero-marquina-marble-supplier-detail.webp"),
        alt: "Close-up of polished and honed Nero Marquina marble tiles and thick slab samples with crisp white veining arranged on a factory inspection table for a Nero Marquina marble supplier",
      },
      { type: "h2", text: "Confirm thickness, finish and fabrication details" },
      {
        type: "p",
        html: 'Specifications should be written down before production. For slab supply, the usual thicknesses are 18mm, 20mm and 30mm, while the Nero Marquina marble range also lists 16mm or custom thickness. Cut-to-size tiles are listed in 10mm, 12mm, 15mm and 18mm. See our <a href="/blog/nero-marquina-marble-slab/">Nero Marquina marble slab guide</a> for how thickness and finish are usually specified for export.',
      },
      {
        type: "p",
        html: 'Finish changes how the stone reads. Polished Nero Marquina deepens the black and sharpens the white veins, while honed, leathered or brushed surfaces soften reflections. Bookmatched layouts can be prepared on request for mirrored feature walls. Compare options in our <a href="/blog/nero-marquina-marble-finishes/">Nero Marquina marble finishes guide</a>. For fabricated pieces, the factory works from CAD, PDF or clear dimensions and aligns edge profiles, sink openings and dry layout before cutting, as described in our note on <a href="/blog/factory-fabrication-for-custom-stone-projects/">factory fabrication for custom stone projects</a>.',
      },
      { type: "h2", text: "Inspection, packing and export communication" },
      {
        type: "p",
        html: "Before loading, buyers should be able to review what will ship. Our slab program includes photos and video before loading, and export orders are packed in strong seaworthy wooden bundles ready for container loading. Tiles are packed in crates with protective separation. A pre-shipment record helps the buyer and the factory agree on the visual target, the finish and the pieces in the order.",
      },
      {
        type: "p",
        html: "Minimum order quantity is flexible for project and distributor orders, so it is worth stating the quantity, destination and required delivery window in the first inquiry. Clear communication at this stage keeps later decisions about selection, packing and loading straightforward for international stone buyers.",
      },
      { type: "h2", text: "Questions to ask a Nero Marquina marble supplier" },
      {
        type: "p",
        html: "Before confirming an order, B2B buyers usually ask: Which supply format fits this project? Can I review current bundle or block photos? Which thickness and finish are available for the specified format? How will the material be packed? Will photos or video be shared before loading? For fabricated pieces, which drawings or dimensions are needed to quote, and how will edges, cutouts and vein layout be confirmed?",
      },
      { type: "h2", text: "Request slab photos or a fabrication quote" },
      {
        type: "p",
        html: 'If you are sourcing Nero Marquina marble for distribution, fabrication or a luxury project, send the visual target, format, thickness, finish and quantity so the factory can respond with relevant material photos or a fabrication review. To review current material or start a project brief, <a href="/contact/">contact the factory</a>.',
      },
    ],
    seoTitle: "Nero Marquina Marble Supplier | Factory Slabs, Tiles & Blocks",
    seoDescription:
      "How to choose a Nero Marquina marble supplier: slabs, tiles, blocks and finished stonework, slab selection, finishes, inspection photos and export packing.",
  },
  {
    slug: "nero-marquina-vs-copacabana-granite",
    title: "Nero Marquina vs. Copacabana Granite: Veining, Durability, Finishes and Project Selection",
    excerpt:
      "Compare Nero Marquina marble and Copacabana granite for countertops, kitchen islands, bar tops and feature walls: veining, durability, finishes, thickness and factory supply.",
    category: "Buying Guide",
    date: "2026-12-27",
    image: img("blog/nero-marquina-vs-copacabana-granite-hero.webp"),
    imageAlt:
      "Side-by-side full-height polished slabs of deep jet-black Nero Marquina marble with crisp white veining and dramatic black-and-white undulating Copacabana granite in an architectural showroom",
    ogImage: img("blog/nero-marquina-vs-copacabana-granite-og.jpg"),
    paragraphs: [
      "Choosing between Nero Marquina marble and Copacabana granite comes down to surface character and daily wear: Nero Marquina offers a deep jet-black marble field with crisp white linear veins, while Copacabana granite pairs sweeping black-and-white movement with the everyday resilience of natural granite.",
    ],
    body: [
      {
        type: "p",
        html: "Nero Marquina vs. Copacabana granite is a practical comparison for architects, interior designers, fabricators and B2B stone buyers specifying black-and-white natural stone. Both materials bring dramatic monochrome contrast to residential kitchens, hospitality bars, feature walls and commercial interiors, yet they differ fundamentally in geology, veining rhythm and surface performance. From our factory in Shuitou, Nan'an, Fujian, we supply both stones as export slabs and fabricated stonework so project teams can evaluate full-slab photos before cutting.",
      },
      { type: "h2", text: "Geology and everyday surface performance" },
      {
        type: "p",
        html: 'The first distinction is stone type. <a href="/products/nero-marquina-marble/">Nero Marquina marble</a> is a fine-grained natural marble prized for its rich black depth and tailored architectural look. Like all calcite-based marbles, it requires sensible sealing and neutral cleaning on active surfaces to guard against etching from acidic food or drink—see our <a href="/blog/nero-marquina-marble-care/">Nero Marquina marble care guide</a> for maintenance practices.',
      },
      {
        type: "p",
        html: '<a href="/products/copacabana-granite/">Copacabana granite</a> is a natural exotic granite engineered by geology for higher everyday resilience. In busy work zones such as <a href="/blog/nero-marquina-kitchen-island/">kitchen islands</a>, <a href="/blog/nero-marquina-bar-top/">hospitality bar tops</a> and commercial counters, granite offers stronger resistance to scratching, heat and daily kitchen traffic. For a broader look at stone behavior on worktops, see our comparison of <a href="/blog/marble-vs-granite-for-black-stone-countertops/">marble vs. granite for black stone countertops</a>.',
      },
      { type: "h2", text: "Veining rhythm and black-and-white movement" },
      {
        type: "p",
        html: 'Visually, the two stones create very different moods. Nero Marquina is anchored by a calm, uniform jet-black background crossed by sharp, fine-to-medium white calcite veins. It reads primarily as a black architectural surface, which makes it easy to repeat across large floors, wall panels, fireplace surrounds and bathroom vanities without visual clutter. Learn more about its stone character in our guide on <a href="/blog/what-is-nero-marquina-marble/">what Nero Marquina marble is</a>.',
      },
      {
        type: "p",
        html: 'Copacabana granite belongs to our <a href="/products/category/exotic-stone/">exotic stone</a> collection and brings bold, sweeping waves of black and bright white mineral bands across the slab. Instead of a quiet dark field, every slab delivers fluid, high-contrast movement that naturally becomes the visual centerpiece of an island, bar front or statement wall.',
      },
      {
        type: "image",
        src: img("blog/nero-marquina-vs-copacabana-granite-detail.webp"),
        alt: "Close-up comparison of deep jet-black Nero Marquina marble with crisp white veins beside textured black-and-white Copacabana granite paired with brushed stainless steel and matte black hardware samples",
      },
      { type: "h2", text: "Finishes, textures and lighting" },
      {
        type: "p",
        html: 'Finish selection shapes both color depth and tactile feel. Nero Marquina is supplied in polished, honed, leathered and brushed finishes, with bookmatching available on request. A polished surface maximizes black depth and white contrast, while honed or leathered finishes soften reflections in sunlit rooms—explored in detail in our <a href="/blog/nero-marquina-marble-finishes/">Nero Marquina marble finishes guide</a>.',
      },
      {
        type: "p",
        html: "Copacabana granite is commonly finished in polished, leathered or honed surfaces. A polished finish sharpens its crystalline sheen and white-on-black contrast for bars and feature walls, while a leathered finish highlights the stone's natural mineral texture and helps disguise fingerprints on active kitchen islands and commercial counters.",
      },
      { type: "h2", text: "Thickness, fabrication and project applications" },
      {
        type: "p",
        html: 'Our factory supplies <a href="/products/nero-marquina-slabs/">Nero Marquina slabs</a> in 16mm, 18mm, 20mm, 30mm or custom thickness, along with cut-to-size tiles, blocks and <a href="/products/category/finished-stonework/">finished stonework</a>. That broad thickness range makes Nero Marquina adaptable for wall cladding, flooring, basins, stairs, fireplaces and <a href="/products/nero-marquina-countertops/">custom countertops</a>.',
      },
      {
        type: "p",
        html: "Copacabana granite is supplied in 20mm, 30mm or custom thickness as slabs and fabricated pieces for interior and selected covered applications. In mixed-stone projects, designers often pair both stones in the same property: Copacabana granite on high-traffic kitchen islands, bar tops and commercial counters, and Nero Marquina across <a href=\"/products/category/black-marble/\">black marble</a> bathroom vanities, fireplaces, flooring and architectural wall cladding.",
      },
      { type: "h2", text: "Selecting slabs and ordering from our Shuitou factory" },
      {
        type: "p",
        html: 'Because both stones are natural materials with slab-to-slab variation, reviewing live bundle photos is essential before cutting. Our team in Shuitou provides full-slab photographs, vein-direction advice and custom edge or miter fabrication for both B2B stock orders and project packages. To compare current Nero Marquina and Copacabana granite inventory or request slab photos for your drawings, <a href="/contact/">contact the factory</a>.',
      },
    ],
    seoTitle: "Nero Marquina vs. Copacabana Granite | Comparison Guide",
    seoDescription:
      "Compare Nero Marquina marble and Copacabana granite for countertops, kitchen islands, bars and feature walls: veining, durability, finishes and supply.",
  },
  {
    slug: "nero-marquina-vs-grand-antique-marble",
    title: "Nero Marquina vs. Grand Antique Marble: Veining, Contrast, Finishes and Project Selection",
    excerpt:
      "Compare Nero Marquina and Grand Antique marble for slabs, feature walls, luxury floors and hospitality interiors: veining contrast, finishes, thickness options and factory supply.",
    category: "Buying Guide",
    date: "2026-12-26",
    image: img("blog/nero-marquina-vs-grand-antique-marble-hero.webp"),
    imageAlt:
      "Side-by-side full-height polished slabs of deep jet-black Nero Marquina marble with crisp white veining and dramatic black-and-white brecciated Grand Antique marble in a sunlit stone gallery",
    ogImage: img("blog/nero-marquina-vs-grand-antique-marble-og.jpg"),
    paragraphs: [
      "Choosing between Nero Marquina and Grand Antique marble comes down to visual rhythm and scale: Nero Marquina delivers a uniform jet-black background with crisp white calcite veins, while Grand Antique makes a bold architectural centerpiece with dramatic, high-contrast black and white graphic patterns.",
    ],
    body: [
      {
        type: "p",
        html: "Nero Marquina vs. Grand Antique marble is a classic specification comparison for architects, interior designers and stone buyers working with black-and-white natural stone. Both marbles bring unmistakable monochrome drama to luxury residences, flagship retail stores and hospitality interiors, yet they behave very differently across large surfaces. From our factory in Shuitou, Nan'an, Fujian, we supply both stones as slabs and cut-to-size stonework so project teams can evaluate veining scale and layout before fabrication.",
      },
      { type: "h2", text: "Veining structure and black-and-white balance" },
      {
        type: "p",
        html: 'The primary difference is how black and white are distributed across the slab. <a href="/products/nero-marquina-marble/">Nero Marquina marble</a> is anchored by a deep jet-black field crossed by fine to medium crisp white calcite veins. It reads primarily as a dark architectural stone with controlled linear movement, making it versatile for both expansive surfaces and refined details. For a deeper look at its stone characteristics, see our guide on <a href="/blog/what-is-nero-marquina-marble/">what Nero Marquina marble is</a>.',
      },
      {
        type: "p",
        html: '<a href="/products/grand-antique-marble/">Grand Antique marble</a> delivers far bolder, more graphic black-and-white contrast. Instead of thin veins across a dark base, its surface is defined by dramatic, interlocking black and stark white areas that immediately command visual attention. In minimal interiors, Grand Antique is typically chosen when the stone itself is meant to be the focal point of the room.',
      },
      {
        type: "image",
        src: img("blog/nero-marquina-vs-grand-antique-marble-detail.webp"),
        alt: "Close-up comparison of polished Nero Marquina black marble with crisp white veins beside graphic black-and-white Grand Antique marble paired with brushed steel and frosted glass samples",
      },
      { type: "h2", text: "Interior pairings and spatial scale" },
      {
        type: "p",
        html: 'Because Nero Marquina maintains a consistent dark background, it works seamlessly across large architectural runs—from <a href="/products/category/black-marble/">black marble</a> floors and bathroom walls to fireplaces, countertops and custom furniture—without visually overwhelming adjacent materials. It pairs effortlessly with brushed stainless steel, matte black fixtures, warm timber and white plaster.',
      },
      {
        type: "p",
        html: 'Grand Antique belongs to our <a href="/products/category/exotic-stone/">exotic stone</a> collection and shines in statement zones where bold rhythm elevates the architecture: hotel lobby panels, retail interiors, dramatic feature walls and inlaid floor medallions. It pairs especially well with architectural metal, glass and clean minimalist backdrops that let its graphic black-and-white movement stand out.',
      },
      { type: "h2", text: "Finishes and bookmatched feature walls" },
      {
        type: "p",
        html: 'Surface finish shapes how strongly each marble reflects light. Nero Marquina is available in polished, honed, leathered and brushed finishes, with bookmatching available on request. A polished finish sharpens its black depth and white veining, while honed or leathered surfaces soften glare in bright interiors—see our <a href="/blog/nero-marquina-marble-finishes/">Nero Marquina marble finishes guide</a> for details.',
      },
      {
        type: "p",
        html: 'Grand Antique marble is commonly supplied in polished or honed finishes, with bookmatched selection available for high-impact elevations. Because Grand Antique carries such strong graphic contrast, dry-lay planning and bookmatch discussion are especially valuable on multi-panel walls; for mirrored layout principles, review our <a href="/blog/nero-marquina-bookmatched-marble/">Nero Marquina bookmatched marble</a> guide.',
      },
      { type: "h2", text: "Supply formats, thickness and factory selection" },
      {
        type: "p",
        html: 'Project scope often determines whether one stone or a pairing of both is best. <a href="/products/nero-marquina-slabs/">Nero Marquina slabs</a> are supplied in 16mm, 18mm, 20mm, 30mm or custom thicknesses, alongside tiles, blocks and fabricated pieces with flexible MOQ for project and distributor orders. Grand Antique is supplied as slabs and cut-to-size stonework with project matching so statement elevations stay cohesive.',
      },
      {
        type: "p",
        html: 'Many hospitality and residential projects combine both stones in the same design—using Nero Marquina for primary floors, vanities and architectural trim while reserving Grand Antique for a focal lobby wall or floor medallion. Before confirming fabrication, review our checklist on <a href="/blog/how-to-select-nero-marquina-slabs/">how to select Nero Marquina slabs</a>, and <a href="/contact/">contact our Shuitou factory</a> with your drawings, target dimensions and finish preferences to inspect current slab photos and arrange samples.',
      },
    ],
    seoTitle: "Nero Marquina vs. Grand Antique Marble | Black Marble Guide",
    seoDescription:
      "Compare Nero Marquina and Grand Antique marble for slabs, feature walls, floors and luxury projects: black-and-white contrast, veining, finishes and supply.",
  },
  {
    slug: "nero-marquina-vs-st-laurent-marble",
    title: "Nero Marquina vs. St. Laurent Marble: Color, Veining, Finishes and Project Selection",
    excerpt:
      "Compare Nero Marquina and St. Laurent marble for slabs, vanities, wall panels and hospitality interiors: base color, white vs. warm gold veining, finishes, thickness options and factory supply.",
    category: "Buying Guide",
    date: "2026-12-25",
    image: img("blog/nero-marquina-vs-st-laurent-marble-hero.webp"),
    imageAlt:
      "Side-by-side full-height polished slabs of deep black Nero Marquina marble with crisp white veining and dark black-brown St. Laurent marble with warm gold and white veining in a sunlit stone showroom",
    ogImage: img("blog/nero-marquina-vs-st-laurent-marble-og.jpg"),
    paragraphs: [
      "Choosing between Nero Marquina and St. Laurent marble comes down to palette temperature and architectural contrast: Nero Marquina delivers a deep black base with crisp white veining, while St. Laurent pairs a dark black-brown base with warm gold and white movement.",
    ],
    body: [
      {
        type: "p",
        html: "Nero Marquina vs. St. Laurent marble is one of the most common material decisions for architects, interior designers and stone buyers specifying dark natural marble. Both stones bring dramatic depth to luxury residences, boutique hotels and commercial interiors, yet they create noticeably different moods under daylight and architectural lighting. From our factory in Shuitou, Nan'an, Fujian, we supply both stones as slabs and cut-to-size stonework so project teams can evaluate them side by side before locking in a specification.",
      },
      { type: "h2", text: "Base color and veining character" },
      {
        type: "p",
        html: 'The clearest distinction is visual temperature. <a href="/products/nero-marquina-marble/">Nero Marquina marble</a> features a deep jet-black background crossed by crisp white calcite veins that create high-contrast, graphic definition. It anchors monochrome and contemporary spaces where clean black-and-white contrast is the focal point. For a closer look at its mineral makeup and grading, see our guide on <a href="/blog/what-is-nero-marquina-marble/">what Nero Marquina marble is</a>.',
      },
      {
        type: "p",
        html: '<a href="/products/st-laurent-marble/">St. Laurent marble</a> carries a darker black-brown base laced with warm golden-amber and white veining. That warmer movement softens the overall palette and gives lounges, boutique bathrooms and reception areas a richer, more intimate tone than stark black-and-white stone.',
      },
      {
        type: "image",
        src: img("blog/nero-marquina-vs-st-laurent-marble-detail.webp"),
        alt: "Close-up comparison of polished Nero Marquina black marble with crisp white veins beside dark St. Laurent marble with warm gold and white veins paired with brushed brass and walnut wood samples",
      },
      { type: "h2", text: "Material pairings: metals, wood and architectural palettes" },
      {
        type: "p",
        html: 'Because Nero Marquina reads as a pure cool-to-neutral black with bright white veins, it pairs effortlessly with brushed stainless steel, polished chrome, matte black hardware, white plaster and pale oak. When designers want crisp architectural lines across <a href="/products/category/black-marble/">black marble</a> floors, feature walls or monolithic kitchen islands, Nero Marquina keeps the palette sharp and unmistakable.',
      },
      {
        type: "p",
        html: 'St. Laurent belongs to our <a href="/products/category/exotic-stone/">exotic stone</a> range and excels alongside warm metals and natural timber. Its golden and warm-toned veins naturally echo brushed brass, bronze fixtures, walnut millwork and warm ambient lighting—making it a frequent choice for hospitality bars, boutique hotel vanities and luxury lounge cladding.',
      },
      { type: "h2", text: "Available finishes and bookmatching options" },
      {
        type: "p",
        html: 'Both marbles respond well to architectural surface finishing, though Nero Marquina offers a broader standard finish menu for varied project conditions. Nero Marquina is supplied in polished, honed, leathered and brushed finishes, with bookmatched layouts available on request—explore how each surface performs in our <a href="/blog/nero-marquina-marble-finishes/">Nero Marquina marble finishes guide</a>.',
      },
      {
        type: "p",
        html: 'St. Laurent is commonly specified in polished or honed finishes, with bookmatching available on request for statement elevations. A polished surface amplifies the contrast between dark backgrounds and mineral veins in both stones, while a honed finish reduces glare and softens reflection in brightly lit rooms. For mirrored feature walls, review our <a href="/blog/nero-marquina-bookmatched-marble/">Nero Marquina bookmatched marble</a> layout guidelines.',
      },
      { type: "h2", text: "Thickness, supply formats and project scope" },
      {
        type: "p",
        html: 'Project format often guides the choice between these two stones. <a href="/products/nero-marquina-slabs/">Nero Marquina slabs</a> are supplied in 16mm, 18mm, 20mm, 30mm or custom thicknesses, alongside tiles, blocks and fabricated pieces—making it straightforward to coordinate large multi-room packages across floors, walls, vanities, stairs and furniture with flexible MOQ for both project and distributor orders.',
      },
      {
        type: "p",
        html: 'St. Laurent marble is supplied in 18mm, 20mm and 30mm thicknesses as slabs and cut-to-size components, with project selection available for consistent veining across bathrooms, wall panels, counters and hospitality interiors. Many projects even combine both stones: Nero Marquina for primary architectural flooring and corridors, and St. Laurent as a warm accent for feature vanity tops or lounge wall panels.',
      },
      { type: "h2", text: "How to specify and compare factory samples" },
      {
        type: "p",
        html: 'Because natural marble varies from block to block, reviewing live slab photos and physical samples under your project lighting is essential before fabrication. Follow our checklist on <a href="/blog/how-to-select-nero-marquina-slabs/">how to select Nero Marquina slabs</a> to evaluate vein density, background tone and dry-lay continuity. When you are ready to compare Nero Marquina and St. Laurent for an upcoming residential or commercial build, <a href="/contact/">contact our Shuitou factory</a> with your drawings, preferred finish and thickness requirements for current slab selection photos and sample dispatch.',
      },
    ],
    seoTitle: "Nero Marquina vs. St. Laurent Marble | Black Marble Comparison",
    seoDescription:
      "Compare Nero Marquina vs. St. Laurent marble for slabs, vanities, wall panels and hospitality interiors: base color, white vs. gold veining, finishes and supply.",
  },
  {
    slug: "nero-marquina-marble-care",
    title: "Nero Marquina Marble Care and Maintenance: Sealing, Cleaning and Long-Term Protection",
    excerpt:
      "How to care for, seal and maintain Nero Marquina black marble slabs, countertops, vanity tops and tiles: daily pH-neutral cleaning, penetrating sealers, etch prevention and finish-specific upkeep.",
    category: "Buying Guide",
    date: "2026-12-24",
    image: img("blog/nero-marquina-marble-care-hero.webp"),
    imageAlt:
      "Luxury boutique hotel bathroom vanity and wall cladding crafted from polished Nero Marquina black marble with crisp white calcite veining under natural daylight",
    ogImage: img("blog/nero-marquina-marble-care-og.jpg"),
    paragraphs: [
      "Proper Nero Marquina marble care—using pH-neutral cleaners, breathable penetrating sealers and finish-appropriate maintenance—preserves deep black color and crisp white calcite veining across countertops, vanities, walls and floors.",
    ],
    body: [
      {
        type: "p",
        html: "Nero Marquina marble care starts with understanding how natural black calcitic marble responds to moisture, daily traffic and cleaning chemistry. Across boutique hotel bathrooms, residential kitchens, commercial lobbies and custom furniture, this dense charcoal-black stone delivers dramatic white veining and architectural depth—provided it is paired with the right finish and routine upkeep. From our factory in Shuitou, Nan'an, Fujian, we supply slabs, tiles and cut-to-size stonework to global designers and contractors who need clear, practical maintenance standards for long-term performance.",
      },
      { type: "h2", text: "Understanding Nero Marquina stone characteristics" },
      {
        type: "p",
        html: 'Because <a href="/products/nero-marquina-marble/">Nero Marquina marble</a> is a natural calcium carbonate stone, its primary care considerations are acid sensitivity and surface abrasion rather than structural weakness. Acidic liquids—including citrus juice, vinegar, wine and bathroom descalers—react chemically with calcite to create dull matte spots known as etching, which are most noticeable on dark glossy surfaces. To understand the stone\'s mineral makeup and visual grading in full, see our guide on <a href="/blog/what-is-nero-marquina-marble/">what Nero Marquina marble is</a>.',
      },
      { type: "h2", text: "Daily cleaning for countertops, vanities and floors" },
      {
        type: "p",
        html: 'Routine cleaning is straightforward when harsh household chemicals are avoided. Wipe <a href="/blog/nero-marquina-marble-countertops/">Nero Marquina marble countertops</a> and <a href="/blog/nero-marquina-bathroom/">Nero Marquina bathroom</a> vanities with warm water or a pH-neutral stone cleaner using a soft microfiber cloth. Blot spills promptly instead of scrubbing, and dry around faucets, sinks and shower enclosures after heavy use so hard-water mineral deposits do not build up on the dark background. On <a href="/blog/nero-marquina-flooring/">Nero Marquina flooring</a>, regular dry dust-mopping removes abrasive grit before damp mopping with a neutral stone detergent.',
      },
      { type: "h2", text: "Polished vs. honed Nero Marquina maintenance" },
      {
        type: "p",
        html: 'Surface finish shapes how a surface ages day to day. A polished finish intensifies the jet-black tone and crisp white veining, making it a favorite for feature walls, fireplace surrounds and reception desks, though specular reflection makes light etch marks and water spots easier to see. A honed finish offers a smooth, low-sheen matte surface that diffuses light and disguises minor wear, which is why many specifiers choose honed stone for high-use <a href="/blog/nero-marquina-kitchen/">Nero Marquina kitchen</a> surfaces and wet bathroom zones. Compare surface options in our guide to <a href="/blog/nero-marquina-marble-finishes/">Nero Marquina marble finishes</a>.',
      },
      {
        type: "image",
        src: img("blog/nero-marquina-marble-care-detail.webp"),
        alt: "Side-by-side polished and honed Nero Marquina black marble slab samples on a stone workbench showing glossy versus matte surface reflection and natural white calcite veins",
      },
      { type: "h2", text: "Sealing schedule and stain protection" },
      {
        type: "p",
        html: 'Applying a quality breathable penetrating sealer helps protect <a href="/products/nero-marquina-slabs/">Nero Marquina slabs</a> and <a href="/products/nero-marquina-tiles/">Nero Marquina tiles</a> against oil, coffee, soap and cosmetic staining without leaving a plastic topical coating. Keep in mind that a penetrating sealer slows liquid absorption into stone pores, giving users time to wipe spills, but does not make marble immune to acid etching. Test sealer performance periodically with a few drops of clean water: if water darkens the stone quickly instead of beading on the surface, clean the area thoroughly, allow it to dry completely and reapply an appropriate stone impregnator.',
      },
      { type: "h2", text: "Commercial traffic, protection and periodic restoration" },
      {
        type: "p",
        html: 'In hospitality and commercial interiors, preventive habits extend the interval between professional maintenance visits. Place walk-off mats at exterior entrances to trap sand and grit, add felt pads beneath metal trays, vessels and furniture legs, and use coasters and trivets on bars and dining tables. Never use scouring powders, bleach, ammonia or acidic tile cleaners on <a href="/products/category/finished-stonework/">finished stonework</a>. When heavily trafficked surfaces eventually develop dull traffic lanes or etch marks, a stone restoration specialist can re-hone or repolish the marble in place to restore uniform sheen.',
      },
      { type: "h2", text: "Factory surface preparation and project guidance" },
      {
        type: "p",
        html: 'Care begins with clean fabrication. Before export packing in Shuitou, slabs, tiles and custom fabricated components are inspected for finish uniformity, edge quality and clean resin backing where required, then crated with protective interleaving for safe transit. Whether you are specifying <a href="/blog/nero-marquina-marble-slab/">Nero Marquina marble slabs</a> or cut-to-size hospitality packages, <a href="/contact/">contact the factory</a> to request polished and honed finish samples and project-specific care guidance for your installation.',
      },
    ],
    seoTitle: "Nero Marquina Marble Care | Sealing, Cleaning & Maintenance",
    seoDescription:
      "Nero Marquina marble care guide for slabs, countertops and tiles: pH-neutral cleaning, penetrating sealers, honed vs. polished upkeep and stain prevention.",
  },
  {
    slug: "nero-marquina-marble-mosaic",
    title: "Nero Marquina Marble Mosaic: Chevron, Herringbone, Hexagon Patterns and Factory Supply",
    excerpt:
      "How to specify Nero Marquina marble mosaic tiles for luxury bathrooms, backsplashes and hotel floors: chevron, herringbone, hexagon and waterjet patterns, finish choices and Shuitou factory supply.",
    category: "Buying Guide",
    date: "2026-12-23",
    image: img("blog/nero-marquina-marble-mosaic-hero.webp"),
    imageAlt:
      "Luxury hotel bathroom feature wall clad in honed Nero Marquina black marble chevron mosaic tiles with crisp white calcite veining above a dark stone vanity",
    ogImage: img("blog/nero-marquina-marble-mosaic-og.jpg"),
    paragraphs: [
      "Nero Marquina marble mosaic tiles bring deep black natural stone and crisp white calcite veining into precision chevron, herringbone, hexagon and waterjet layouts for bathrooms, backsplashes and hospitality floors.",
    ],
    body: [
      {
        type: "p",
        html: "Nero Marquina marble mosaic transforms deep charcoal-black natural marble into crisp geometric textures for boutique hotel bathrooms, residential shower floors, kitchen backsplashes and architectural feature walls. While large slabs highlight sweeping vein movement, small-format mosaic chips introduce rhythm, shadow lines and dependable slip resistance in wet zones. From the factory in Shuitou, Nan'an, Fujian, mesh-mounted mosaic sheets and custom waterjet patterns are cut from selected Nero Marquina stone lots for designers, stone distributors and project contractors.",
      },
      { type: "h2", text: "Why architects choose Nero Marquina marble mosaic" },
      {
        type: "p",
        html: 'Small-format <a href="/products/nero-marquina-marble/">Nero Marquina marble</a> offers a different visual register from field tiles or full-height slabs. Tight grout joints break up large dark planes into tactile architectural surfaces that respond subtly to grazing wall lighting and natural daylight. Compared with standard <a href="/blog/nero-marquina-tiles/">Nero Marquina tiles</a>, mesh-backed mosaic sheets conform smoothly to sloped shower pans, curved niches and compact vanity alcoves without awkward field cuts.',
      },
      { type: "h2", text: "Popular Nero Marquina mosaic patterns for commercial and residential projects" },
      {
        type: "p",
        html: "Different chip geometries shift the character of the same black marble. Chevron and herringbone mosaics create strong directional movement on full-height bathroom walls and powder rooms, while hexagon and penny-round sheets provide classic balance on wet floors. For luxury lobbies, hospitality bars and feature backsplashes, precision waterjet cutting pairs Nero Marquina with white marble or brushed metal inlays to form custom borders, basketweave fields and geometric medallions.",
      },
      {
        type: "image",
        src: img("blog/nero-marquina-marble-mosaic-detail.webp"),
        alt: "Three mesh-mounted Nero Marquina black marble mosaic tile sheets showing chevron, hexagon and fine herringbone patterns with natural white calcite veining",
      },
      {
        type: "p",
        html: 'In practice, designers often pair a mosaic accent with larger matching stone formats in the same room—for example, a chevron mosaic feature wall alongside <a href="/blog/nero-marquina-bathroom/">Nero Marquina bathroom</a> vanities, a herringbone panel behind a range in a <a href="/blog/nero-marquina-backsplash/">Nero Marquina backsplash</a>, or a honed hexagon floor inside <a href="/blog/nero-marquina-shower-walls/">Nero Marquina shower walls</a>.',
      },
      { type: "h2", text: "Choosing honed, polished or brushed finishes" },
      {
        type: "p",
        html: 'Surface finish directly affects both appearance and function. A honed finish gives Nero Marquina mosaic a soft matte sheen that minimizes water-spot visibility and improves underfoot traction on shower floors and spa decks. A polished finish deepens the black background and sharpens the contrast of white calcite veins, making it ideal for dry feature walls, powder rooms and kitchen backsplashes. For full finish comparisons, see our guide to <a href="/blog/nero-marquina-marble-finishes/">Nero Marquina marble finishes</a> and <a href="/blog/nero-marquina-flooring/">Nero Marquina flooring</a>.',
      },
      { type: "h2", text: "Mesh backing, thickness and lot consistency" },
      {
        type: "p",
        html: 'Quality mosaic fabrication starts with consistent stone selection. Cutting chips from the same selected block or <a href="/blog/nero-marquina-marble-slab/">Nero Marquina marble slab</a> lot keeps background tone and veining density balanced from sheet to sheet. Standard interior mosaic sheets are typically supplied on durable fiberglass mesh with uniform joint spacing so installers can align interlocking chevron, herringbone or hexagon seams cleanly on site. Coordinating mosaic orders with <a href="/products/nero-marquina-tiles/">Nero Marquina tiles</a> from the same production batch helps adjacent walls and floors match seamlessly.',
      },
      { type: "h2", text: "Factory inspection, coordination and export packing" },
      {
        type: "p",
        html: 'Before export packing, factory quality checks verify chip thickness, mesh adhesion, interlocking sheet fit and color distribution across dry-laid sample panels. When a project requires matching vanity tops, shower curbs, thresholds or custom inlays from the same black marble lot, those pieces can be scheduled together under our <a href="/products/category/finished-stonework/">finished stonework</a> service.',
      },
      {
        type: "p",
        html: 'Finished mosaic sheets are boxed with protective interleaving and packed into seaworthy wooden crates for container or LCL shipment worldwide. To learn more about the stone itself, read <a href="/blog/what-is-nero-marquina-marble/">what Nero Marquina marble is</a>, or <a href="/contact/">contact the factory</a> with your pattern, finish and quantity requirements for current lot photos and a quotation.',
      },
    ],
    seoTitle: "Nero Marquina Marble Mosaic | Patterns, Finishes & Supply",
    seoDescription:
      "Specify Nero Marquina marble mosaic tiles for bathrooms, backsplashes and hotel floors: chevron, herringbone, hexagon, finish options and Shuitou factory supply.",
  },
  {
    slug: "nero-marquina-console-table",
    title: "Nero Marquina Console Table: Entryway Slabs, Waterfall Legs and Factory Fabrication",
    excerpt:
      "How a Nero Marquina console table is specified for hotel foyers, residential entryways and luxury corridors: 18mm–30mm slabs, mitered waterfall legs, finish choices and Shuitou factory supply.",
    category: "Buying Guide",
    date: "2026-12-22",
    image: img("blog/nero-marquina-console-table-hero.webp"),
    imageAlt:
      "Luxury hotel foyer featuring a Nero Marquina black marble console table with crisp white calcite veining and mitered waterfall legs against a warm backlit plaster wall",
    ogImage: img("blog/nero-marquina-console-table-og.jpg"),
    paragraphs: [
      "A Nero Marquina console table brings deep black natural marble and crisp white veining to hotel foyers, private entryways and luxury corridors, supplied as matched slabs or custom-fabricated waterfall and pedestal tables from Shuitou.",
    ],
    body: [
      {
        type: "p",
        html: "A Nero Marquina console table anchors hotel foyers, residential entryways, gallery corridors and executive lounges with an unmistakable architectural silhouette. Deep black natural marble crossed by vivid white calcite veining stands out immediately against plaster walls, warm timber paneling, travertine floors and brushed brass accents. From the factory in Shuitou, Nan'an, Fujian, matched slab lots and custom-fabricated console tops, mitered waterfall legs and stone pedestals are prepared to project drawings for interior designers, furniture brands, hospitality contractors and stone distributors.",
      },
      { type: "h2", text: "Why designers specify Nero Marquina marble for console tables" },
      {
        type: "p",
        html: 'Because a console table sits in a narrow circulation zone—along an entrance wall, behind a sofa or opposite an elevator bank—its proportions are slender and its stone surface is viewed at close range. <a href="/products/nero-marquina-marble/">Nero Marquina marble</a> delivers high visual contrast without relying on ornate profiles, letting clean geometry and natural vein movement carry the design. Many hospitality and residential schemes pair an entryway console with <a href="/blog/nero-marquina-coffee-tables/">Nero Marquina coffee tables</a>, <a href="/blog/nero-marquina-dining-tables/">Nero Marquina dining tables</a> or <a href="/blog/nero-marquina-reception-desks/">Nero Marquina reception desks</a> to keep the stone language cohesive across connected rooms.',
      },
      {
        type: "p",
        html: "Natural veining varies from block to block, ranging from restrained hairline streaks to bold diagonal white movement. Reviewing full-slab photos of the actual production lot before cutting allows buyers to decide whether a console should read as a quiet black architectural block or a dramatic veined centerpiece.",
      },
      { type: "h2", text: "Slab thickness, mitered waterfall legs and pedestal construction" },
      {
        type: "p",
        html: 'Console tables are commonly built from 18mm, 20mm or 30mm slabs, with 16mm or custom thicknesses available when drawings require lighter weight or slimmer profiles. For a monolithic architectural look without excessive dead load, fabricators frequently use 18mm or 20mm slabs with precision 45-degree mitered waterfall legs or boxed aprons that visually thicken the top and sides. Stone workshops and furniture makers can source selected bundles through <a href="/products/nero-marquina-slabs/">Nero Marquina slabs</a>, while project buyers can order fabricated tops and furniture components alongside <a href="/products/nero-marquina-countertops/">Nero Marquina countertops</a>.',
      },
      {
        type: "p",
        html: "When a console spans a wide foyer wall or uses an open bridge profile, shop drawings should confirm overall length, depth, leg spacing, underside reinforcement or steel sub-frame clearances, and wall-anchoring details where project safety requires them. Cutting the top panel and vertical legs in sequence from the same slab lets white calcite veins wrap smoothly across the mitered corners.",
      },
      {
        type: "image",
        src: img("blog/nero-marquina-console-table-detail.webp"),
        alt: "Close-up of a honed Nero Marquina black marble console table corner showing a precision 45-degree mitered waterfall edge with continuous white calcite veining",
      },
      { type: "h2", text: "Finish selection, edge profiles and vein matching" },
      {
        type: "p",
        html: 'Entryways and corridors often combine directional wall-wash lighting with daylight from nearby doors, so surface finish strongly affects how the marble reads. A honed finish provides a calm matte sheen that softens specular reflections and keeps the white veining crisp under grazing light, while a polished finish deepens the black background for formal lobbies. Polished, honed, leathered and brushed options are outlined in <a href="/blog/nero-marquina-marble-finishes/">Nero Marquina marble finishes</a>.',
      },
      {
        type: "p",
        html: 'For long double-pedestal consoles or matching console-and-wall compositions, <a href="/blog/nero-marquina-bookmatched-marble/">Nero Marquina bookmatched marble</a> allows symmetrical vein alignment across adjacent panels. Edge details—straight eased, 45-degree mitered, bevel or bullnose—should be specified clearly on CAD or PDF drawings before cutting begins.',
      },
      { type: "h2", text: "Factory dry-lay inspection and export packing" },
      {
        type: "p",
        html: 'Before packing, factory dry-lay inspection photos and video let buyers check miter tightnesses, vein flow across corners, finish uniformity and dimensional tolerances. Custom console tables, matching wall plinths and coordinated architectural pieces can be produced together from one selected lot under the <a href="/products/category/finished-stonework/">finished stonework</a> program.',
      },
      {
        type: "p",
        html: 'Finished console components and slab bundles are packed in strong seaworthy wooden crates with protective separation for international container or LCL shipment. For material background, see <a href="/blog/what-is-nero-marquina-marble/">what Nero Marquina marble is</a>, or <a href="/contact/">contact the factory</a> to review current slab photos or send console drawings for a quotation.',
      },
    ],
    seoTitle: "Nero Marquina Console Table | Entryway Slabs & Fabrication",
    seoDescription:
      "How to specify a Nero Marquina console table for foyers and hotel corridors: 18mm–30mm slabs, mitered waterfall legs, finish options and Shuitou factory supply.",
  },
  {
    slug: "nero-marquina-bar-top",
    title: "Nero Marquina Bar Top: Hospitality Slabs, Front Panels and Factory Fabrication",
    excerpt:
      "How a Nero Marquina bar top is specified for hotel lounges, restaurants and home bars: mitered aprons, 18mm–30mm slabs, honed or polished finishes and Shuitou factory supply.",
    category: "Buying Guide",
    date: "2026-12-21",
    image: img("blog/nero-marquina-bar-top-hero.webp"),
    imageAlt:
      "Luxury hotel cocktail lounge featuring a Nero Marquina black marble bar top, recessed warm edge lighting and matching veined black marble front panels",
    ogImage: img("blog/nero-marquina-bar-top-og.jpg"),
    paragraphs: [
      "A Nero Marquina bar top pairs deep black natural marble and crisp white veining across hospitality counters, hotel lounges and private home bars, supplied as matched slabs or custom-fabricated mitered panels from Shuitou.",
    ],
    body: [
      {
        type: "p",
        html: "A Nero Marquina bar top gives cocktail lounges, hotel lobbies, fine-dining restaurants and private residential bars a bold architectural centerpiece. Deep black natural marble crossed by crisp white calcite veining reads cleanly under low ambient lighting and pairs naturally with fluted walnut, dark oak, smoked glass and brushed brass. From the factory in Shuitou, Nan'an, Fujian, matched slab lots and custom-fabricated bar tops, aprons and front cladding panels are prepared to project drawings for fabricators, designers, hospitality contractors and stone distributors.",
      },
      { type: "h2", text: "Why designers specify Nero Marquina marble for bar counters" },
      {
        type: "p",
        html: 'In hospitality and luxury residential spaces, a bar counter is both a focal surface and a high-touch gathering point. <a href="/products/nero-marquina-marble/">Nero Marquina marble</a> brings dramatic black-and-white contrast without artificial print repetition, allowing every section of a long bar run to feel cohesive yet unmistakably natural. Designers often coordinate the bar with nearby architectural elements such as <a href="/blog/nero-marquina-reception-desks/">Nero Marquina reception desks</a> or a <a href="/blog/nero-marquina-kitchen-island/">Nero Marquina kitchen island</a> so the stone palette carries smoothly across open-plan interiors.',
      },
      {
        type: "p",
        html: "Because vein density and white calcite movement vary from block to block, reviewing full-slab photographs of the actual production lot before cutting is essential. Selecting sequential slabs from the same block ensures consistent black background depth across the main counter, return wings, back-bar splash and front cladding.",
      },
      { type: "h2", text: "Slab thickness, mitered aprons and waterfall front panels" },
      {
        type: "p",
        html: 'Bar tops are commonly fabricated from 18mm, 20mm or 30mm slabs, with 16mm or custom thicknesses available when project drawings require them. To achieve a substantial architectural profile without excessive dead load on bar framing, fabricators frequently use 18mm or 20mm slabs with crisp 45-degree mitered aprons that visually thicken the edge, or extend the stone down into full waterfall end legs and vertical front panels. Local stone shops and importers can source matched bundles through <a href="/products/nero-marquina-slabs/">Nero Marquina slabs</a>, while turnkey project buyers can order fabricated bar sections through <a href="/products/nero-marquina-countertops/">Nero Marquina countertops</a>.',
      },
      {
        type: "p",
        html: "Where a bar design incorporates recessed LED strip lighting beneath the counter overhang, keeping the top slab and lower front panels cut in sequence from the same lot helps the white veining stay balanced above and below the reveal. Edge profiles—whether eased, straight, mitered, bevel or chamfered—should be confirmed on shop drawings alongside overhang clearances for guest seating.",
      },
      {
        type: "image",
        src: img("blog/nero-marquina-bar-top-detail.webp"),
        alt: "Close-up of a honed Nero Marquina black marble bar top corner showing a crisp 45-degree mitered edge with continuous white calcite veining",
      },
      { type: "h2", text: "Finish selection, bookmatching and hospitality cutouts" },
      {
        type: "p",
        html: 'Surface finish shapes how a bar counter handles evening lighting and daily service. A honed finish offers a refined matte sheen that softens overhead glare and makes light surface wear less conspicuous in busy lounges, while a polished finish amplifies the deep black ground and high-contrast white veining. Polished, honed, leathered and brushed options are compared in <a href="/blog/nero-marquina-marble-finishes/">Nero Marquina marble finishes</a>.',
      },
      {
        type: "p",
        html: 'For long commercial bar fronts or statement back-bar walls behind bottle shelving, <a href="/blog/nero-marquina-bookmatched-marble/">Nero Marquina bookmatched marble</a> lets adjacent slabs mirror cleanly across vertical seams. Before cutting starts, CAD or PDF drawings should confirm total run length, seam positions, undermount bar sink and speed-rail clearances, ice well or glass-rinser cutouts, draft tower holes and structural support spacing.',
      },
      { type: "h2", text: "Dry-lay inspection, back-bar coordination and export packing" },
      {
        type: "p",
        html: 'Multi-piece hospitality bars benefit from factory dry-lay layout photos before packing so buyers can verify vein continuity across seams, mitered corners, edge work and finish consistency. Matching back-bar tops, vertical wall panels and custom trim can be produced together under the <a href="/products/category/finished-stonework/">finished stonework</a> program from one selected lot.',
      },
      {
        type: "p",
        html: 'Completed bar components and slab bundles are packed in export-ready wooden crates with protective separation for international shipping. For foundational material details, read <a href="/blog/what-is-nero-marquina-marble/">what Nero Marquina marble is</a>, or <a href="/contact/">contact the factory</a> to review current slab stock or share bar drawings for a quotation.',
      },
    ],
    seoTitle: "Nero Marquina Bar Top | Hospitality Slabs & Fabrication",
    seoDescription:
      "How to specify a Nero Marquina bar top for hospitality and luxury bars: mitered aprons, slab thickness, honed or polished finish and Shuitou factory supply.",
  },
  {
    slug: "nero-marquina-kitchen-island",
    title: "Nero Marquina Kitchen Island: Waterfall Slabs, Edges and Factory Fabrication",
    excerpt:
      "How a Nero Marquina kitchen island is specified: waterfall mitered drops, 18mm–30mm slab selection, polished or honed finish, vein continuity and factory supply from Shuitou.",
    category: "Buying Guide",
    date: "2026-12-20",
    image: img("blog/nero-marquina-kitchen-island-hero.webp"),
    imageAlt:
      "Modern dark oak kitchen featuring a waterfall Nero Marquina black marble kitchen island with white veining flowing across the top and vertical side panels",
    ogImage: img("blog/nero-marquina-kitchen-island-og.jpg"),
    paragraphs: [
      "A Nero Marquina kitchen island anchors an open kitchen with deep black natural marble and crisp white veining, supplied as matched slab sets or custom-fabricated waterfall panels from one factory selection.",
    ],
    body: [
      {
        type: "p",
        html: "A Nero Marquina kitchen island acts as the visual centerpiece of an open-plan kitchen, bringing deep black natural marble and crisp white veining into the middle of the room. Whether a project calls for a clean flat worktop, a thick mitered apron or full waterfall end panels that drop to the floor, planning the island from matched slabs keeps the veining and black tone consistent across every visible face. From the factory in Shuitou, Nan'an, Fujian, slabs and custom-fabricated island components are prepared to drawings for fabricators, designers, contractors and luxury residential or hospitality projects.",
      },
      { type: "h2", text: "Why a Nero Marquina kitchen island anchors modern kitchens" },
      {
        type: "p",
        html: 'The appeal of <a href="/products/nero-marquina-marble/">Nero Marquina marble</a> on a kitchen island comes from its high-contrast black ground crossed by white calcite veining that ranges from quiet, fine lines to bold architectural movement. Paired with dark oak, walnut, matte lacquered cabinetry or brushed metal hardware, the stone gives an island monolithic weight without relying on synthetic patterns. For how the island fits with perimeter worktops, backsplashes and floors, see the broader guide to a <a href="/blog/nero-marquina-kitchen/">Nero Marquina kitchen</a>.',
      },
      {
        type: "p",
        html: "Because natural marble varies from block to block and slab to slab, selecting an island surface from full-slab photographs of the actual lot is far more reliable than signing off from a small hand sample. Reviewing the full slab layout lets designers position the strongest veining on the primary worktop and waterfall faces before cutting begins.",
      },
      { type: "h2", text: "Waterfall drops, mitered aprons and slab thickness" },
      {
        type: "p",
        html: 'Standard slab thicknesses supplied for kitchen islands include 18mm, 20mm and 30mm, with 16mm or custom thicknesses available when a design requires them. For a dramatic waterfall island or a deep built-up edge profile, panels are typically cut from 18mm or 20mm slabs and joined at crisp 45-degree mitered corners so the stone appears thick and monolithic while keeping piece weight manageable for handling and installation. Wholesalers and local stone shops fabricating on site can source matched bundles through the <a href="/products/nero-marquina-slabs/">Nero Marquina slabs</a> program, while project buyers can order fabricated tops through <a href="/products/nero-marquina-countertops/">Nero Marquina countertops</a>.',
      },
      {
        type: "p",
        html: "Where the island uses a single slab top without waterfall legs, edge profiles can be finished as straight, eased, bevel, chamfered or custom details to match surrounding cabinetry. On mitered waterfall islands, keeping the top slab and vertical drop panels from the same slab—cut in sequence—allows the white veins to turn the 90-degree corner cleanly.",
      },
      {
        type: "image",
        src: img("blog/nero-marquina-kitchen-island-detail.webp"),
        alt: "Close-up of a honed Nero Marquina black marble kitchen island mitered corner edge with continuous white veining across the 90-degree joint",
      },
      { type: "h2", text: "Vein continuity, cutouts and finish options" },
      {
        type: "p",
        html: 'Finish choice shapes both the light reflection and daily feel of a kitchen island. A polished finish deepens the black background and brings out crisp contrast in the white veining, while a honed finish reduces glare for a softer, architectural matte surface. Polished, honed, leathered and brushed finishes are available and compared in detail in the guide to <a href="/blog/nero-marquina-marble-finishes/">Nero Marquina marble finishes</a>.',
      },
      {
        type: "p",
        html: 'On oversized islands that require a seam, or when two slabs meet along a long entertainment counter, bookmatching can be requested so the veining mirrors cleanly across the joint, as explained in the guide to <a href="/blog/nero-marquina-bookmatched-marble/">Nero Marquina bookmatched marble</a>. Before fabrication starts, CAD or PDF shop drawings should confirm overall length and depth, seating overhangs, undermount sink and faucet holes, cooktop or downdraft cutouts, and any pop-up power openings so clearances around structural supports remain clean.',
      },
      { type: "h2", text: "Coordinating the island with countertops, backsplashes and export packing" },
      {
        type: "p",
        html: 'When a kitchen pairs a Nero Marquina island with perimeter worktops or a vertical wall surface, ordering the material from the same factory lot keeps background tone, vein density and finish uniform across the room. Related specifications are covered in <a href="/blog/nero-marquina-marble-countertops/">Nero Marquina marble countertops</a> and <a href="/blog/nero-marquina-backsplash/">Nero Marquina backsplash</a>, and custom-cut pieces can be coordinated within the <a href="/products/category/finished-stonework/">finished stonework</a> category.',
      },
      {
        type: "p",
        html: 'Before packing, buyers can review photos of the selected slabs or finished island panels to verify dimensions, edge work, finish and vein balance. Fabricated island pieces and slabs are packed in export-ready crates with protective separation for international shipment. For a general material overview, read <a href="/blog/what-is-nero-marquina-marble/">what Nero Marquina marble is</a>, or <a href="/contact/">contact the factory</a> to review current slab lots or share island drawings.',
      },
    ],
    seoTitle: "Nero Marquina Kitchen Island | Waterfall Slabs & Fabrication",
    seoDescription:
      "How to specify a Nero Marquina kitchen island: waterfall mitered drops, slab thickness, polished or honed finish, vein matching and factory supply from Shuitou.",
  },
  {
    slug: "nero-marquina-backsplash",
    title: "Nero Marquina Backsplash: Slab Panels, Tiles, Finish and Layout",
    excerpt:
      "How Nero Marquina backsplashes are specified: full-height slab panels or cut-to-size tiles, polished or honed finish, countertop vein matching, and factory supply from Shuitou.",
    category: "Buying Guide",
    date: "2026-12-19",
    image: img("blog/nero-marquina-backsplash-hero.webp"),
    imageAlt:
      "Full-height Nero Marquina black marble slab backsplash with white veining behind a matching black marble kitchen countertop and brushed brass faucet",
    ogImage: img("blog/nero-marquina-backsplash-og.jpg"),
    paragraphs: [
      "A Nero Marquina backsplash brings deep black natural marble with white veining onto the vertical wall behind a kitchen counter or vanity, supplied as full-height slab panels or cut-to-size tiles from one factory selection.",
    ],
    body: [
      {
        type: "p",
        html: "A Nero Marquina backsplash turns the wall behind a kitchen counter, bar or vanity into a defined architectural surface in deep black marble with white veining. Depending on the wall length, cabinetry layout and joint preference, the stone can be supplied as full-height slab panels cut to drawings or as modular cut-to-size tiles. From the factory in Shuitou, Nan'an, Fujian, panels and tiles are cut and finished to project drawings so designers, contractors and project buyers can review the selection before packing.",
      },
      { type: "h2", text: "Why projects specify a Nero Marquina backsplash" },
      {
        type: "p",
        html: 'The visual strength of <a href="/products/nero-marquina-marble/">Nero Marquina marble</a> lies in its dark black field crossed by white veins that range from fine and restrained to bold and graphic. On a vertical backsplash under cabinet lighting or daylight, that contrast sits directly at eye level, anchoring dark wood, painted or metal cabinetry. Because natural marble varies from slab to slab, planning the backsplash from photos of the actual slab or batch is far more reliable than choosing from a small hand sample.',
      },
      {
        type: "p",
        html: 'In kitchen projects, the backsplash works together with islands, worktops and floors, which are covered in the broader guide to a <a href="/blog/nero-marquina-kitchen/">Nero Marquina kitchen</a>. This note focuses on specifying the backsplash itself—format, thickness, finish, cutouts and vein continuity—whether it runs behind a kitchen counter or a bathroom vanity.',
      },
      { type: "h2", text: "Full-height slab panels or backsplash tiles" },
      {
        type: "p",
        html: 'Full-height slab panels are often preferred when a design calls for an uninterrupted vertical plane with minimal joints. Slab thicknesses commonly supplied for vertical wall and backsplash work include 18mm and 20mm, with 16mm, 30mm or custom thicknesses also available when a project requires them. When local fabricators handle templating and cutting on site, sourcing bundles through a <a href="/products/nero-marquina-slabs/">Nero Marquina slab</a> program gives them matched material to work from.',
      },
      {
        type: "p",
        html: '<a href="/products/nero-marquina-tiles/">Nero Marquina tiles</a> suit modular backsplash layouts or smaller wall runs where handled piece sizes are preferred. Standard tile sizes include 300x300, 600x600 and 600x1200mm, with custom sizes available, in usual thicknesses of 10mm, 12mm, 15mm and 18mm. Edges can be straight, bevel, eased or custom, with a chamfered edge available as a detail. Larger formats such as 600x1200mm keep joint lines quieter than smaller modules.',
      },
      {
        type: "image",
        src: img("blog/nero-marquina-backsplash-detail.webp"),
        alt: "Close-up of a honed Nero Marquina black marble backsplash meeting a matching black marble countertop at a crisp 90-degree joint beside a brushed brass faucet",
      },
      { type: "h2", text: "Finish, cutouts and vein layout" },
      {
        type: "p",
        html: 'Under-cabinet lighting makes finish choice especially noticeable on a backsplash. A polished finish deepens the black ground and sharpens the white veining, reflecting light cleanly across the wall. A honed finish lowers surface glare for a quieter, matte architectural look. Polished, honed, leathered and brushed finishes are available, and their visual differences are compared in the guide to <a href="/blog/nero-marquina-marble-finishes/">Nero Marquina marble finishes</a>.',
      },
      {
        type: "p",
        html: 'Shop drawings, CAD or PDF elevations should mark panel lengths, seam locations, outlet and switch cutouts, wall-mounted fixture openings and clearances around hoods or shelving before cutting begins. On wide runs that require two or more panels, bookmatching can be requested so veining mirrors cleanly across the vertical joint, as detailed in the note on <a href="/blog/nero-marquina-bookmatched-marble/">Nero Marquina bookmatched marble</a>. Keeping the seam aligned with architectural features such as a range centerline or cabinet joint helps the wall read intentionally.',
      },
      { type: "h2", text: "Matching the backsplash with countertops from one lot" },
      {
        type: "p",
        html: 'When a Nero Marquina backsplash rises directly from <a href="/products/nero-marquina-countertops/">Nero Marquina countertops</a>, ordering both surfaces from the same factory selection keeps the black tone, vein density and finish consistent across the 90-degree joint. Details on countertop edge profiles and thickness are covered in the note on <a href="/blog/nero-marquina-marble-countertops/">Nero Marquina marble countertops</a>, and coordinated pieces can also be planned within the <a href="/products/category/finished-stonework/">finished stonework</a> category.',
      },
      {
        type: "p",
        html: 'Before shipment, buyers can review photos of the selected slabs or cut pieces to confirm finish, dimensions, edge work and overall vein balance. Cut tiles and fabricated panels are packed in export-ready crates with protective separation. For modular wall options, see <a href="/blog/nero-marquina-tiles/">Nero Marquina tiles</a>, or start with <a href="/blog/what-is-nero-marquina-marble/">what Nero Marquina marble is</a> for a material overview. To review current slab selection or send elevation drawings for a backsplash, <a href="/contact/">contact the factory</a>.',
      },
    ],
    seoTitle: "Nero Marquina Backsplash | Slab Panels, Tiles and Finish",
    seoDescription:
      "How Nero Marquina backsplashes are specified: full-height slab panels or tiles, polished or honed finish, countertop vein matching, and factory supply.",
  },
  {
    slug: "nero-marquina-shower-walls",
    title: "Nero Marquina Shower Walls: Panels, Tiles, Finish and Layout",
    excerpt:
      "How Nero Marquina shower walls are specified: large wall panels or cut-to-size tiles, polished or honed finish, joint and vein layout, and factory coordination from Shuitou.",
    category: "Buying Guide",
    date: "2026-12-17",
    image: img("blog/nero-marquina-shower-walls-hero.webp"),
    imageAlt:
      "Nero Marquina shower walls in polished black marble with white veining inside a glass shower enclosure with brass fittings",
    ogImage: img("blog/nero-marquina-shower-walls-og.jpg"),
    paragraphs: [
      "Nero Marquina shower walls use this deep black marble with white veining as large wall panels or cut-to-size tiles, planned from one factory selection so the enclosure reads as one lot.",
    ],
    body: [
      {
        type: "p",
        html: "Nero Marquina shower walls line the inside of a shower enclosure with this deep black natural marble with white veining. The stone can be supplied as large wall panels cut from slabs or as cut-to-size tiles, depending on the size of the shower and the number of joints the design allows. From the factory in Shuitou, Nan'an, Fujian, panels and tiles are made to drawings, so designers, contractors and project buyers can confirm sizes, finish and layout before production and packing.",
      },
      { type: "h2", text: "Why projects specify Nero Marquina shower walls" },
      {
        type: "p",
        html: 'The character of <a href="/products/nero-marquina-marble/">Nero Marquina marble</a> is contrast: a dark field crossed by white veins that may be fine and quiet or bold and graphic. Inside a shower, that contrast surrounds the user on two or three sides, so the walls become a strong part of the bathroom rather than a background. Because marble is a natural stone, the exact movement varies from slab to slab, so the layout of the shower walls should be planned from the actual slab or batch rather than from a small sample alone.',
      },
      {
        type: "p",
        html: 'A shower is usually part of a wider bathroom scheme. Basins, vanity tops, bathroom walls and floors are covered in the note on a <a href="/blog/nero-marquina-bathroom/">Nero Marquina bathroom</a>, while this note focuses on the shower enclosure itself. When the shower walls have to match a vanity top, a basin or the bathroom floor, ordering them from one factory selection makes it easier to review how the pieces read together.',
      },
      { type: "h2", text: "Wall panels or tiles for a shower" },
      {
        type: "p",
        html: 'Large wall panels, including faces cut from slabs, are often specified when a more continuous plane with fewer joints is preferred. Slab thicknesses commonly used for wall work include 18mm, 20mm and 30mm, and the material is also supplied at 16mm or a custom thickness when the project calls for it. When a project only needs material for later cutting by a local fabricator, a <a href="/products/nero-marquina-slabs/">Nero Marquina slab</a> program may be the better starting point.',
      },
      {
        type: "p",
        html: '<a href="/products/nero-marquina-tiles/">Nero Marquina tiles</a> are a common format for bathroom walls when the layout is modular. Standard sizes include 300x300, 600x600 and 600x1200mm, with custom sizes available, and usual tile thicknesses are 10mm, 12mm, 15mm and 18mm. Tile edges can be straight, bevel, eased or custom, and a chamfered edge can be supplied as a detail. Larger formats such as 600x1200mm reduce the number of joints on a shower wall compared with smaller tiles.',
      },
      {
        type: "image",
        src: img("blog/nero-marquina-shower-walls-detail.webp"),
        alt: "Close-up of a polished Nero Marquina shower wall panel, deep black marble with fine white veining, beside a brass shower fitting",
      },
      { type: "h2", text: "Finish, joints and vein layout" },
      {
        type: "p",
        html: 'Finish changes how the black field and the white veins read under bathroom light. A polished face deepens the color and sharpens the veining, which is often chosen for formal wall planes. A honed surface softens the reflection and is frequently specified for quieter residential work and for walls that should not glare. Polished, honed, leathered and brushed finishes are listed for the material, and how each one reads is compared in the note on <a href="/blog/nero-marquina-marble-finishes/">Nero Marquina marble finishes</a>.',
      },
      {
        type: "p",
        html: 'Shop drawings, CAD or PDF layouts can be used to plan panel sizes, joint positions and any openings or niches before production. Where the design calls for it, bookmatching can be requested so adjacent panels mirror the veining across a joint, as described in the note on <a href="/blog/nero-marquina-bookmatched-marble/">Nero Marquina bookmatched marble</a>. Inside corners, the return walls and the line where the shower wall meets the bathroom are best marked on the drawing, so the vein movement across each joint can be reviewed before the pieces are cut.',
      },
      { type: "h2", text: "Coordinating shower walls with the bathroom" },
      {
        type: "p",
        html: 'Shower walls can be specified together with a <a href="/products/nero-marquina-countertops/">vanity top</a>, a <a href="/products/nero-marquina-basin/">fabricated basin</a> and the bathroom floor from the same selection, so the black field and the white veins read as one lot. Related pieces in the <a href="/products/category/finished-stonework/">finished stonework</a> category can be planned together when a room mixes wall panels, tiles and basins. General wall formats and panel planning are covered in the note on <a href="/blog/nero-marquina-wall-cladding/">Nero Marquina wall cladding</a>.',
      },
      {
        type: "p",
        html: 'Before shipment, buyers can review photos of the selected material and agree the finish, sizes, edges and the visual blend of the batch, so the shower walls read as one selection. Tiles are packed in crates with protective separation. For modular formats, see the note on <a href="/blog/nero-marquina-tiles/">Nero Marquina tiles</a>, and for a broader introduction to the material, see <a href="/blog/what-is-nero-marquina-marble/">what Nero Marquina marble is</a>. To review current wall panel or tile selection, or to send drawings for shower walls, <a href="/contact/">contact the factory</a>.',
      },
    ],
    seoTitle: "Nero Marquina Shower Walls | Panels, Tiles and Finish",
    seoDescription:
      "How Nero Marquina shower walls are specified: large panels or cut-to-size tiles, polished or honed finish, joint and vein layout, and factory coordination.",
  },
  {
    slug: "nero-marquina-marble-finishes",
    title: "Nero Marquina Marble Finishes: Polished, Honed, Leathered and Brushed",
    excerpt:
      "How Nero Marquina marble finishes compare: polished, honed, leathered and brushed surfaces, plus tumbled tiles, and how to choose a finish by format and application.",
    category: "Buying Guide",
    date: "2026-12-16",
    image: img("blog/nero-marquina-marble-finishes-hero.webp"),
    imageAlt:
      "Polished Nero Marquina marble feature wall with crisp white veining beside a honed black marble console in a bright living room, showing Nero Marquina marble finishes",
    ogImage: img("blog/nero-marquina-marble-finishes-og.jpg"),
    paragraphs: [
      "Nero Marquina marble finishes change how the deep black field and white veining read: polished deepens the contrast, while honed, leathered and brushed surfaces soften the reflection.",
    ],
    body: [
      {
        type: "p",
        html: "Nero Marquina marble finishes decide how this deep black natural marble with white veining looks and feels once it is installed. The same slab can read differently depending on how its face is finished, so the finish is usually agreed together with the material selection, the format and the thickness. From the factory in Shuitou, Nan'an, Fujian, designers, contractors and project buyers can confirm the finish for slabs, tiles and fabricated pieces before production and packing.",
      },
      { type: "h2", text: "Why the finish matters for Nero Marquina marble" },
      {
        type: "p",
        html: 'The character of <a href="/products/nero-marquina-marble/">Nero Marquina marble</a> is contrast: a dark field crossed by white veins that may be fine and quiet or bold and graphic. A finish changes how that contrast is seen under interior light. A reflective face makes the black appear deeper and the veins sharper, while a softer face reduces glare and gives the surface a calmer look. Because marble is a natural stone, the exact movement varies from slab to slab, so the finish should be reviewed on the actual material rather than on a small sample alone.',
      },
      {
        type: "p",
        html: 'The signature marble page lists polished, honed, leathered and brushed finishes, with bookmatched selection available on request. Tiles can also be supplied tumbled or with a chamfered edge. The available finishes also depend on the format, which is why the finish is best confirmed alongside the choice between <a href="/products/nero-marquina-slabs/">slabs</a>, <a href="/products/nero-marquina-tiles/">tiles</a> and finished pieces.',
      },
      { type: "h2", text: "Polished and honed Nero Marquina marble" },
      {
        type: "p",
        html: "A polished finish is the classic look for Nero Marquina marble. It deepens the black and sharpens the white veining, and it is common in luxury interiors, formal lobbies, feature walls and statement pieces such as islands and reception desks. Polished and honed are the finishes listed for the slab program, so they are the usual starting point for distributors, fabricators and project contractors.",
      },
      {
        type: "p",
        html: 'A honed finish softens the reflection. It can feel more at ease in bathrooms and residential floors, and it is frequently specified for walls that should not glare. Honed material keeps the same black-and-white contrast, but with a quieter, more even surface. The choice between honed and polished floors is discussed in the note on <a href="/blog/nero-marquina-flooring/">Nero Marquina flooring</a>.',
      },
      {
        type: "image",
        src: img("blog/nero-marquina-marble-finishes-detail.webp"),
        alt: "Three Nero Marquina marble finish samples side by side: polished glossy, honed matte and leathered textured black marble with white veining",
      },
      { type: "h2", text: "Leathered, brushed and tumbled surfaces" },
      {
        type: "p",
        html: 'Leathered or brushed finishes can be discussed when a quieter touch is required, for example on a feature wall, a staircase or a matched set of panels. They are listed on the signature marble page, so buyers who want a softer surface than polished can raise them when the material is selected. The note on <a href="/blog/nero-marquina-wall-cladding/">Nero Marquina wall cladding</a> describes how finish and light work together on a wall plane.',
      },
      {
        type: "p",
        html: 'For <a href="/products/nero-marquina-tiles/">cut-to-size tiles</a>, the listed finishes are polished, honed and tumbled, with a chamfered edge available as a detail. Tumbled faces and chamfered edges suit projects that want a quieter, more tactile joint line. Standard tile sizes include 300x300, 600x600 and 600x1200mm, with custom sizes available, and usual tile thicknesses are 10mm, 12mm, 15mm and 18mm.',
      },
      { type: "h2", text: "Matching the finish to the format and application" },
      {
        type: "p",
        html: 'Slabs are offered in 18mm, 20mm and 30mm and can be resined and backed as required, while the material as a whole is also supplied at 16mm or a custom thickness. Fabricated pieces such as <a href="/products/nero-marquina-countertops/">countertops and islands</a> are made to drawings in 20mm or 30mm or with a laminated build-up. Whatever the format, the finish should be written into the specification together with the thickness and edge detail, so the quote and the production pieces match.',
      },
      {
        type: "p",
        html: 'Where several pieces belong to one room or one matched set, the finish should be the same across them so the surfaces read as one selection. For bookmatched work, for example, the finish is kept consistent across all pieces in the set, as described in the note on <a href="/blog/nero-marquina-bookmatched-marble/">Nero Marquina bookmatched marble</a>. Before shipment, buyers can review photos of the selected material to agree the finish and the visual blend of the batch. For a broader introduction to the material, see <a href="/blog/what-is-nero-marquina-marble/">what Nero Marquina marble is</a>, and for selection basics see <a href="/blog/how-to-select-nero-marquina-slabs/">how to select Nero Marquina slabs</a>.',
      },
      {
        type: "p",
        html: 'To review current material in a specific finish, or to send a finish and format brief for a project, <a href="/contact/">contact the factory</a>.',
      },
    ],
    seoTitle: "Nero Marquina Marble Finishes | Polished, Honed and More",
    seoDescription:
      "Compare Nero Marquina marble finishes: polished, honed, leathered and brushed surfaces, plus tumbled tiles, and how to match a finish to format and use.",
  },
  {
    slug: "nero-marquina-bookmatched-marble",
    title: "Nero Marquina Bookmatched Marble: Mirrored Vein Layouts for Feature Walls",
    excerpt:
      "How Nero Marquina bookmatched marble is planned: mirrored slab pairs, panel layout, finish, dry layout and factory selection for feature walls.",
    category: "Buying Guide",
    date: "2026-12-15",
    image: img("blog/nero-marquina-bookmatched-marble-hero.webp"),
    imageAlt:
      "Bookmatched Nero Marquina marble feature wall in a luxury lobby, polished black marble with mirrored white veining",
    ogImage: img("blog/nero-marquina-bookmatched-marble-og.jpg"),
    paragraphs: [
      "Nero Marquina bookmatched marble places adjoining black marble slabs so the white veining mirrors across the joint, creating a symmetrical feature surface.",
    ],
    body: [
      {
        type: "p",
        html: "Nero Marquina bookmatched marble is this deep black natural marble with white veining, arranged so that neighbouring pieces mirror each other across a shared joint. On the signature marble page, bookmatched selection is listed as available on request. From the factory in Shuitou, Nan'an, Fujian, bookmatched faces can be planned for designers, contractors and project buyers who want the veining on a wall, lobby or feature plane to read as one composed surface rather than a repeated pattern.",
      },
      { type: "h2", text: "What bookmatching means for Nero Marquina" },
      {
        type: "p",
        html: "In a bookmatched layout, two pieces cut from adjoining positions in the stone are opened like the pages of a book, so the white veins on one side continue and reflect on the other. Because the veins of Nero Marquina stand out sharply against the black field, a mirrored pair can give a wall a strong central axis. The exact result depends on the natural movement of the stone, so a bookmatched pair should be planned from the actual slabs rather than from a small sample alone.",
      },
      {
        type: "p",
        html: 'Bookmatched faces are most often discussed for walls. The note on <a href="/blog/nero-marquina-wall-cladding/">Nero Marquina wall cladding</a> describes cladding as modular tiles, larger cut-to-size panels or bookmatched slab faces, and the <a href="/blog/nero-marquina-bathroom/">Nero Marquina bathroom</a> note mentions bookmatched wall panels when a feature plane needs a mirrored vein layout. Other stones in the range, such as <a href="/products/grand-antique-marble/">Grand Antique marble</a>, also offer bookmatch discussion.',
      },
      { type: "h2", text: "Slab selection, panel size and layout" },
      {
        type: "p",
        html: 'A bookmatched layout starts with the slabs. A <a href="/products/nero-marquina-slabs/">Nero Marquina slab</a> program supports bundle selection, and slab thickness is offered in 18mm, 20mm and 30mm. For a wall, the pieces can then be cut to size as panels that fit the elevation. Shop drawings, CAD or PDF layouts can show the overall wall size, the position of the centre joint, openings and edges, so the mirror line sits where the design intends.',
      },
      {
        type: "p",
        html: "Processing includes cutting, polishing and dry layout. Dry layout is useful for bookmatched work because the paired pieces can be placed side by side before packing, letting the buyer review how the veins meet across the joint and how the colour reads from one piece to the next. Where a long wall uses more than one pair, the sequence of the pieces should be confirmed on the drawing and in the dry layout.",
      },
      {
        type: "image",
        src: img("blog/nero-marquina-bookmatched-marble-detail.webp"),
        alt: "Two bookmatched Nero Marquina marble panels in dry layout, polished black marble with white veining mirrored across the central joint",
      },
      { type: "h2", text: "Finish and how the mirrored veins read" },
      {
        type: "p",
        html: 'Finish changes how a bookmatched Nero Marquina surface reads. A polished face deepens the black and sharpens the white veining, which suits formal lobbies and feature walls. A honed surface softens the reflection, and leathered or brushed finishes can be discussed when a quieter touch is required. The finish should be the same across all pieces in a matched set, and it can be agreed together with the slab selection. The available finishes are listed on the <a href="/products/nero-marquina-marble/">Nero Marquina marble</a> page.',
      },
      { type: "h2", text: "Reviewing bookmatched pieces before shipment" },
      {
        type: "p",
        html: 'The slab program includes photos and video before loading, and packing uses strong seaworthy wooden bundles for slabs, while cut-to-size tiles use crates with protective separation. For bookmatched work, review photos of the dry layout so the mirrored joint and the piece sequence are clear before the order ships. The drawings-based route for custom pieces is described in the note on <a href="/blog/factory-fabrication-for-custom-stone-projects/">factory fabrication for custom stone projects</a>, and selection basics are covered in <a href="/blog/how-to-select-nero-marquina-slabs/">how to select Nero Marquina slabs</a>.',
      },
      {
        type: "p",
        html: 'To review current slab selection for a bookmatched feature wall, or to send an elevation drawing, <a href="/contact/">contact the factory</a>.',
      },
    ],
    seoTitle: "Nero Marquina Bookmatched Marble | Mirrored Feature Walls",
    seoDescription:
      "How Nero Marquina bookmatched marble is planned: mirrored slab pairs, panel layout, finish, dry layout and factory selection for feature walls.",
  },
  {
    slug: "nero-marquina-coffee-tables",
    title: "Nero Marquina Coffee Tables: Tops, Edges and Factory Fabrication",
    excerpt:
      "How Nero Marquina coffee tables are specified: top size and shape, edges, thickness, finish and factory fabrication from the Shuitou factory.",
    category: "Buying Guide",
    date: "2026-12-14",
    image: img("blog/nero-marquina-coffee-tables-hero.webp"),
    imageAlt:
      "Nero Marquina coffee table in a luxury living room, polished black marble top with white veining",
    ogImage: img("blog/nero-marquina-coffee-tables-og.jpg"),
    paragraphs: [
      "Nero Marquina coffee tables use this deep black marble with white veining for coffee table tops made to drawings at the Shuitou factory.",
    ],
    body: [
      {
        type: "p",
        html: "Nero Marquina coffee tables are coffee table tops fabricated from this deep black natural marble with white veining. Each top is planned from a selected slab, so the color, finish and vein movement across the surface can be reviewed before the order is packed. From the factory in Shuitou, Nan'an, Fujian, table surfaces are made to drawings, which lets designers, furniture makers, contractors and project buyers confirm the top size, shape, edge profile and thickness before production.",
      },
      { type: "h2", text: "Why projects specify Nero Marquina coffee tables" },
      {
        type: "p",
        html: "A coffee table is often the centrepiece of a living room, lounge, hotel suite or private villa. The contrast between the black field and the white veins gives the top a clear focal point, whether the veining is fine and quiet or bold and graphic. Because marble is a natural stone, the exact movement varies from slab to slab, so the layout of the top should be planned from the actual slab rather than from a small sample alone.",
      },
      {
        type: "p",
        html: 'Table surfaces are part of the fabricated range on the <a href="/products/nero-marquina-countertops/">Nero Marquina countertops and islands</a> page, alongside kitchen islands, vanity tops, reception desks and dining tables. When a project only needs material for later cutting by a local fabricator, a <a href="/products/nero-marquina-slabs/">Nero Marquina slab</a> program may be the better starting point. A finished coffee table top is the usual choice when the stone has to be cut and finished to a drawing before it ships.',
      },
      { type: "h2", text: "Top size, shape, edges and thickness" },
      {
        type: "p",
        html: 'The factory fabricates finished stonework to drawings, including edge profiles and custom dimensions. Shop drawings, CAD or PDF layouts can be used to set the length, width or diameter of the top and the edge detail, whether the top is rectangular, square, round or oval. Edge options include eased, bevel, bullnose, mitered or custom profiles, and a mitered edge or laminated build-up can be used when the edge of the coffee table top should look thicker. Finished pieces are offered in 20mm and 30mm thickness or with a laminated build-up. The same drawings-based route is described in the note on <a href="/blog/factory-fabrication-for-custom-stone-projects/">factory fabrication for custom stone projects</a>.',
      },
      {
        type: "p",
        html: "Processing includes cutting, polishing, drilling and dry layout. Where a set of coffee or side tables is ordered together, dry layout lets the tops be checked side by side before they leave the factory, so the veining across the set can be reviewed on the actual stone.",
      },
      {
        type: "image",
        src: img("blog/nero-marquina-coffee-tables-detail.webp"),
        alt: "Close-up of a Nero Marquina coffee table edge, polished black marble with white veining and a mitered profile",
      },
      { type: "h2", text: "Finish, vein movement and matching pieces" },
      {
        type: "p",
        html: "Finish changes how the black field and the white veins read on a coffee table. A polished face deepens the color and sharpens the veining, which suits formal living rooms and lobbies. A honed surface softens the reflection. The shape, finish and edge should be confirmed on the drawing, then reviewed on the actual production piece so the veining across the top reads as intended. The base is a separate decision from the stone top, so the drawing should show how the top will be supported before fabrication starts.",
      },
      {
        type: "p",
        html: 'A coffee table can sit with other finished pieces from the same selection, such as dining tables or reception desks, when a project wants the black-and-white movement to continue through adjoining rooms. Related tops are covered in the notes on <a href="/blog/nero-marquina-dining-tables/">Nero Marquina dining tables</a> and <a href="/blog/nero-marquina-reception-desks/">Nero Marquina reception desks</a>, and these pieces are part of the wider range of <a href="/products/category/finished-stonework/">finished stonework</a> made by the factory.',
      },
      { type: "h2", text: "Coordinating coffee tables from one factory" },
      {
        type: "p",
        html: 'Before production, the factory can quote project by project from CAD, PDF or shop drawings. Before shipment, buyers can review photos and agree the finish, thickness and edges, so the coffee table tops and any matching stone pieces read as one selection. For a broader introduction to the material, see <a href="/blog/what-is-nero-marquina-marble/">what Nero Marquina marble is</a>, or see <a href="/products/nero-marquina-marble/">Nero Marquina marble</a> for the signature stone. To review current slab selection or to send drawings for coffee tables, <a href="/contact/">contact the factory</a>.',
      },
    ],
    seoTitle: "Nero Marquina Coffee Tables | Tops, Edges and Fabrication",
    seoDescription:
      "How Nero Marquina coffee tables are specified: top size, shape, edges, thickness, finish and factory fabrication from the Shuitou factory in Fujian.",
  },
  {
    slug: "nero-marquina-reception-desks",
    title: "Nero Marquina Reception Desks: Tops, Front Panels and Factory Fabrication",
    excerpt:
      "How Nero Marquina reception desks are specified: desk size, front panels, edges, thickness, finish and factory fabrication from the Shuitou factory.",
    category: "Buying Guide",
    date: "2026-12-13",
    image: img("blog/nero-marquina-reception-desks-hero.webp"),
    imageAlt:
      "Nero Marquina reception desk in a luxury lobby, polished black marble counter with white veining and a matching stone front panel",
    ogImage: img("blog/nero-marquina-reception-desks-og.jpg"),
    paragraphs: [
      "Nero Marquina reception desks use this deep black marble with white veining for reception counters and front panels made to drawings at the Shuitou factory.",
    ],
    body: [
      {
        type: "p",
        html: "Nero Marquina reception desks are reception counters fabricated from this deep black natural marble with white veining. Each desk is planned from selected slabs, so the color, finish and vein movement across the top and front can be reviewed before the order is packed. From the factory in Shuitou, Nan'an, Fujian, reception desks are made to drawings, which lets architects, designers, contractors and project buyers confirm the desk size, front panel layout, edge profile and thickness before production.",
      },
      { type: "h2", text: "Why projects specify a Nero Marquina reception desk" },
      {
        type: "p",
        html: "A reception desk is often the first piece a visitor sees in a hotel lobby, office entrance, showroom or private club. The contrast between the black field and the white veins gives the counter a clear focal point, whether the veining is fine and quiet or bold and graphic. Because marble is a natural stone, the exact movement varies from slab to slab, so the layout of the top and the front panels should be planned from the actual slabs rather than from a small sample alone.",
      },
      {
        type: "p",
        html: 'Reception desks are listed among the fabricated pieces on the <a href="/products/nero-marquina-countertops/">Nero Marquina countertops and islands</a> page, alongside kitchen islands, vanity tops and dining tables. When a project only needs material for later cutting by a local fabricator, a <a href="/products/nero-marquina-slabs/">Nero Marquina slab</a> program may be the better starting point. A finished reception desk is the usual choice when the tops, front panels and edges have to be cut and finished to a drawing before they ship.',
      },
      { type: "h2", text: "Desk size, front panels, edges and thickness" },
      {
        type: "p",
        html: 'The factory fabricates finished stonework to drawings, including edge profiles and custom dimensions. Shop drawings, CAD or PDF layouts can be used to set the length and depth of the counter top, the height and division of the front panels, and the edge detail. Edge options include eased, bevel, bullnose, mitered or custom profiles, and a mitered edge or laminated build-up can be used when the front of the desk should look thicker or when the top and front panels should meet at a clean stone corner. Finished pieces are offered in 20mm and 30mm thickness or with a laminated build-up. The same drawings-based route is described in the note on <a href="/blog/factory-fabrication-for-custom-stone-projects/">factory fabrication for custom stone projects</a>.',
      },
      {
        type: "p",
        html: "Processing includes cutting, polishing, drilling and dry layout. Dry layout lets the pieces of a reception desk be set out and checked together before they leave the factory, so the position of joints and the run of the veining across adjoining panels can be reviewed on the actual stone. Custom cutouts, where a drawing calls for them, can be prepared with the same lot of stone.",
      },
      {
        type: "image",
        src: img("blog/nero-marquina-reception-desks-detail.webp"),
        alt: "Close-up of a Nero Marquina reception desk corner, polished black marble with white veining and a mitered edge",
      },
      { type: "h2", text: "Finish, vein movement and matching lobby stone" },
      {
        type: "p",
        html: "Finish changes how the black field and the white veins read on a reception desk. A polished face deepens the color and sharpens the veining, which suits formal lobbies and entrances. A honed surface softens the reflection. The finish should be confirmed on the drawing, then reviewed on the actual production pieces so the veining across the top and front reads as intended. The support structure under the stone is a separate decision from the marble itself, so the drawing should show how the top and panels will be carried before fabrication starts.",
      },
      {
        type: "p",
        html: 'A reception desk can also sit with other stone from the same selection when a lobby needs the black-and-white movement to continue across more than one surface. Reception walls and feature walls are discussed in the note on <a href="/blog/nero-marquina-wall-cladding/">Nero Marquina wall cladding</a>, floors in the note on <a href="/blog/nero-marquina-flooring/">Nero Marquina flooring</a>, and related worktops in the note on <a href="/blog/nero-marquina-marble-countertops/">Nero Marquina marble countertops</a>. These pieces are part of the wider range of <a href="/products/category/finished-stonework/">finished stonework</a> made by the factory.',
      },
      { type: "h2", text: "Coordinating a reception desk from one factory" },
      {
        type: "p",
        html: 'Before production, the factory aligns on material selection, finish, thickness, edge detail and packing, and buyers can send CAD, PDF or shop drawings for a project-by-project fabrication quote. Before shipment, buyers can review photos and agree the finish, thickness and edges, so the desk top, front panels and any matching wall or floor pieces read as one selection. For a broader introduction to the material, see <a href="/blog/what-is-nero-marquina-marble/">what Nero Marquina marble is</a>. To review current slab selection or to send drawings for a reception desk, <a href="/contact/">contact the factory</a>.',
      },
    ],
    seoTitle: "Nero Marquina Reception Desks | Tops, Edges and Fabrication",
    seoDescription:
      "How Nero Marquina reception desks are specified: desk size, front panels, edges, thickness, finish and factory fabrication from the Shuitou factory.",
  },
  {
    slug: "nero-marquina-dining-tables",
    title: "Nero Marquina Dining Tables: Tops, Edges and Factory Fabrication",
    excerpt:
      "How Nero Marquina dining tables are specified: top size, edges, thickness, finish and factory fabrication from the Shuitou factory.",
    category: "Buying Guide",
    date: "2026-12-12",
    image: img("blog/nero-marquina-dining-tables-hero.webp"),
    imageAlt:
      "Nero Marquina dining table in a luxury dining room, polished black marble top with white veining and a thick stone base",
    ogImage: img("blog/nero-marquina-dining-tables-og.jpg"),
    paragraphs: [
      "Nero Marquina dining tables use this deep black marble with white veining for dining tops made to drawings at the Shuitou factory.",
    ],
    body: [
      {
        type: "p",
        html: "Nero Marquina dining tables are dining tops fabricated from this deep black natural marble with white veining. Each top is planned from a selected slab, so the color, finish and vein movement across the surface can be reviewed before the order is packed. From the factory in Shuitou, Nan'an, Fujian, dining tables are made to drawings, which lets designers, contractors and project buyers confirm the top size, edge profile and thickness before production.",
      },
      { type: "h2", text: "Why projects specify Nero Marquina dining tables" },
      {
        type: "p",
        html: "A dining table is often the piece a guest sees first in a dining room, villa or private residence. The contrast between the black field and the white veins gives the top a clear focal point, whether the veining is fine and quiet or bold and graphic. Because marble is a natural stone, the exact movement varies from slab to slab, so the layout of the top should be planned from the actual slab rather than from a small sample alone.",
      },
      {
        type: "p",
        html: 'Dining tables are listed among the fabricated pieces on the <a href="/products/nero-marquina-countertops/">Nero Marquina countertops and islands</a> page, alongside kitchen islands, vanity tops and reception desks. When a project only needs material for later cutting by a local fabricator, a <a href="/products/nero-marquina-slabs/">Nero Marquina slab</a> program may be the better starting point. A finished dining top is the usual choice when the stone has to be cut and finished to a drawing before it ships.',
      },
      { type: "h2", text: "Top size, edges and thickness" },
      {
        type: "p",
        html: 'The factory fabricates finished stonework to drawings, including edge profiles and custom dimensions. Shop drawings, CAD or PDF layouts can be used to set the top size and the edge detail. Edge options include eased, bevel, bullnose, mitered or custom profiles, and a mitered edge or laminated build-up can be used when the edge of the dining top should look thicker. Finished pieces are offered in 20mm and 30mm thickness or with a laminated build-up. The same drawings-based route is described in the note on <a href="/blog/factory-fabrication-for-custom-stone-projects/">factory fabrication for custom stone projects</a>.',
      },
      {
        type: "image",
        src: img("blog/nero-marquina-dining-tables-detail.webp"),
        alt: "Close-up of a Nero Marquina dining table edge, polished black marble with white veining and a mitered corner",
      },
      { type: "h2", text: "Finish, shape and vein movement" },
      {
        type: "p",
        html: "Finish changes how the black field and the white veins read on a dining table. A polished face deepens the color and sharpens the veining. A honed surface softens the reflection. The shape and edge should be confirmed on the drawing, then reviewed on the actual production piece so the veining across the top reads as intended. The base is a separate decision from the stone top, so the drawing should show how the top will be supported before fabrication starts.",
      },
      {
        type: "p",
        html: 'A dining table can sit with other finished pieces from the same selection, such as a kitchen island or a reception desk, when a project wants the black-and-white movement to continue through adjoining rooms. Related worktops are covered in the note on <a href="/blog/nero-marquina-marble-countertops/">Nero Marquina marble countertops</a>.',
      },
      { type: "h2", text: "Coordinating a dining table from one factory" },
      {
        type: "p",
        html: 'Before shipment, buyers can review photos and agree the finish, thickness and edges, so the dining top and any matching stone pieces read as one selection. For a broader introduction to the material, see <a href="/blog/what-is-nero-marquina-marble/">what Nero Marquina marble is</a>. To review current slab selection or to send drawings for dining tables, <a href="/contact/">contact the factory</a>.',
      },
    ],
    seoTitle: "Nero Marquina Dining Tables | Tops, Edges and Fabrication",
    seoDescription:
      "How Nero Marquina dining tables are specified: top size, edges, thickness, finish and factory fabrication from the Shuitou factory in Fujian.",
  },
  {
    slug: "nero-marquina-vanity-tops",
    title: "Nero Marquina Vanity Tops: Sink Cutouts, Edges and Factory Fabrication",
    excerpt:
      "How Nero Marquina vanity tops are specified: sink cutouts, edges, thickness, finish and factory fabrication from the Shuitou factory.",
    category: "Buying Guide",
    date: "2026-12-11",
    image: img("blog/nero-marquina-vanity-tops-hero.webp"),
    imageAlt:
      "Nero Marquina vanity top in a luxury bathroom, polished black marble with white veining, undermount basin and brass faucet",
    ogImage: img("blog/nero-marquina-vanity-tops-og.jpg"),
    paragraphs: [
      "Nero Marquina vanity tops use this deep black marble with white veining for bathroom vanity surfaces made to drawings at the Shuitou factory.",
    ],
    body: [
      {
        type: "p",
        html: "Nero Marquina vanity tops are bathroom vanity surfaces fabricated from this deep black natural marble with white veining. Each top is planned from a selected slab, so the color, finish and vein movement across the surface can be reviewed before the order is packed. From the factory in Shuitou, Nan'an, Fujian, vanity tops are made to drawings, which lets designers, contractors and project buyers confirm dimensions, sink cutouts and edge details before production.",
      },
      { type: "h2", text: "Why projects specify Nero Marquina vanity tops" },
      {
        type: "p",
        html: "A vanity top is often the surface a guest sees first in a bathroom, powder room or hotel suite. The contrast between the black field and the white veins gives the piece a clear focal point, whether the veining is fine and quiet or bold and graphic. Because marble is a natural stone, the exact movement varies from slab to slab, so the layout of the top should be planned from the actual slab rather than from a small sample alone.",
      },
      {
        type: "p",
        html: 'Vanity tops are listed among the fabricated pieces on the <a href="/products/nero-marquina-countertops/">Nero Marquina countertops and islands</a> page, alongside kitchen islands, reception desks and dining tables. When a project only needs material for later cutting by a local fabricator, a <a href="/products/nero-marquina-slabs/">Nero Marquina slab</a> program may be the better starting point. A finished vanity top is the usual choice when the stone has to be cut, drilled and finished to a drawing before it ships.',
      },
      { type: "h2", text: "Sink cutouts, edges and thickness" },
      {
        type: "p",
        html: 'The factory fabricates finished stonework to drawings, including edge profiles, sink cutouts and matching backsplash pieces. Shop drawings, CAD or PDF layouts can be used to set the top size, the basin position, faucet holes and the backsplash height. Edge options include eased, bevel, bullnose, mitered or custom profiles, and a mitered edge or laminated build-up can be used when the front of the vanity should look thicker. Finished pieces are offered in 20mm and 30mm thickness or with a laminated build-up. The same drawings-based route is described in the note on <a href="/blog/factory-fabrication-for-custom-stone-projects/">factory fabrication for custom stone projects</a>.',
      },
      {
        type: "image",
        src: img("blog/nero-marquina-vanity-tops-detail.webp"),
        alt: "Close-up of a Nero Marquina vanity top edge and basin cutout, polished black marble with white veining",
      },
      { type: "h2", text: "Basin choice, finish and vein movement" },
      {
        type: "p",
        html: 'A vanity top can be planned with an undermount or top-mounted basin, or coordinated with a fabricated stone basin. Rectangular, round and custom basins, together with integrated vanity details, are described on the <a href="/products/nero-marquina-basin/">Nero Marquina basin</a> page. Ordering the top and the basin from one factory makes it easier to review how the two pieces sit together.',
      },
      {
        type: "p",
        html: "Finish changes how the black field and the white veins read on a vanity. A polished face deepens the color and sharpens the veining. A honed surface softens the reflection. The cutout position should be confirmed on the drawing, then reviewed on the actual production piece so the veining around the basin reads as intended.",
      },
      { type: "h2", text: "Coordinating a vanity from one factory" },
      {
        type: "p",
        html: 'Before shipment, buyers can review photos and agree the finish, thickness, edges and cutouts, so the vanity top, backsplash and any matching wall or floor pieces read as one selection. A vanity is usually part of a wider bathroom scheme; walls, floors and basins are covered in the note on <a href="/blog/nero-marquina-bathroom/">Nero Marquina bathrooms</a>. For a broader introduction to the material, see <a href="/blog/what-is-nero-marquina-marble/">what Nero Marquina marble is</a>. To review current slab selection or to send drawings for vanity tops, <a href="/contact/">contact the factory</a>.',
      },
    ],
    seoTitle: "Nero Marquina Vanity Tops | Sink Cutouts, Edges and Fabrication",
    seoDescription:
      "How Nero Marquina vanity tops are specified: sink cutouts, edges, thickness, finish and factory fabrication from the Shuitou factory in Fujian.",
  },
  {
    slug: "nero-marquina-stairs",
    title: "Nero Marquina Stairs: Treads, Risers and Factory Fabrication",
    excerpt:
      "How Nero Marquina stairs are specified: stair pieces cut to drawings, slab selection, finish and factory fabrication from the Shuitou factory.",
    category: "Buying Guide",
    date: "2026-12-10",
    image: img("blog/nero-marquina-stairs-hero.webp"),
    imageAlt:
      "Nero Marquina stairs in a luxury entrance hall, polished black marble treads and risers with white veining",
    ogImage: img("blog/nero-marquina-stairs-og.jpg"),
    paragraphs: [
      "Nero Marquina stairs use this deep black marble with white veining for stair pieces cut to drawings at the Shuitou factory.",
    ],
    body: [
      {
        type: "p",
        html: "Nero Marquina stairs are stair pieces — treads, risers and related cut-to-size stone — finished in this deep black natural marble with white veining. The pieces are planned from a selected slab, so a run of steps can be reviewed for color, finish and vein movement before the order is packed. From the factory in Shuitou, Nan'an, Fujian, stair pieces are made to drawings, which lets designers and project buyers confirm dimensions and the relationship between each tread and riser before production.",
      },
      { type: "h2", text: "Why projects specify Nero Marquina stairs" },
      {
        type: "p",
        html: "The visual character is the same as the stone in slab form: a dark field crossed by white veins that may be fine and quiet or bold and graphic. On a staircase, that contrast is seen step by step through an entrance hall, a villa or a hotel interior, which is why the movement across consecutive pieces matters as much as the color of a small sample. A sample is useful for tone, but the layout of the stair pieces should be planned from the actual slab movement.",
      },
      {
        type: "p",
        html: 'Stairs are listed among the finished pieces in the <a href="/products/category/finished-stonework/">finished stonework</a> category, alongside countertops, islands, basins and wall panels. When a project only needs material for later cutting, a <a href="/products/nero-marquina-slabs/">Nero Marquina slab</a> program may be the better starting point. Stair pieces are the usual choice when the stone has to be cut and finished to a drawing so the staircase reads as one selection.',
      },
      { type: "h2", text: "Stair pieces cut to drawings" },
      {
        type: "p",
        html: 'Slab thicknesses include 16mm, 18mm, 20mm, 30mm or a custom thickness. Stair pieces are prepared as cut-to-size work from the same selection, so the pieces in one staircase can be coordinated. Shop drawings, CAD or PDF layouts can be used to set piece sizes, joint positions and edge details before production. The same drawings-based route is described in the note on <a href="/blog/factory-fabrication-for-custom-stone-projects/">factory fabrication for custom stone projects</a>, which lists stair pieces among the work the factory supports.',
      },
      {
        type: "image",
        src: img("blog/nero-marquina-stairs-detail.webp"),
        alt: "Close-up of Nero Marquina stair treads, polished black marble with white veining across the front edges",
      },
      { type: "h2", text: "Finish, edges and vein movement" },
      {
        type: "p",
        html: "Finish changes how the black field and the white veins read on a staircase. A polished face deepens the color and sharpens the veining, which is often chosen for a formal entrance stair. A honed surface softens the reflection. Leathered or brushed finishes can also be discussed when a quieter touch is required, and bookmatching can be requested so adjacent pieces mirror the veining across a joint.",
      },
      {
        type: "p",
        html: "Because marble is a natural stone, the exact movement varies from slab to slab. Edge details on the front of each piece, and the joint between a tread and a riser, should be confirmed on the drawing, then reviewed on the actual production pieces rather than on a sample alone.",
      },
      { type: "h2", text: "Coordinating stairs from one factory" },
      {
        type: "p",
        html: 'Before shipment, buyers can review photos and agree the finish, thicknesses, edges and the visual blend of the batch, so a set of stair pieces reads as one selection. A staircase can be planned with matching floors from the same selection; floor formats are covered in the note on <a href="/blog/nero-marquina-flooring/">Nero Marquina flooring</a>. For a broader introduction to the material, see <a href="/blog/what-is-nero-marquina-marble/">what Nero Marquina marble is</a>. To review current slab selection or to send drawings for stair pieces, <a href="/contact/">contact the factory</a>.',
      },
    ],
    seoTitle: "Nero Marquina Stairs | Treads, Risers and Factory Fabrication",
    seoDescription:
      "How Nero Marquina stairs are specified: stair pieces cut to drawings, slab selection, finish and factory fabrication from the Shuitou factory.",
  },
  {
    slug: "nero-marquina-fireplace",
    title: "Nero Marquina Fireplace: Surrounds, Slabs and Factory Fabrication",
    excerpt:
      "How a Nero Marquina fireplace is specified: surround pieces, slab selection, finish and bookmatching, and factory fabrication from drawings at the Shuitou factory.",
    category: "Buying Guide",
    date: "2026-12-09",
    image: img("blog/nero-marquina-fireplace-hero.webp"),
    imageAlt:
      "Nero Marquina fireplace in a luxury living room, a polished black marble surround with white veining above a linear firebox",
    ogImage: img("blog/nero-marquina-fireplace-og.jpg"),
    paragraphs: [
      "A Nero Marquina fireplace uses this deep black marble with white veining as a surround, mantel or feature wall, cut to drawings at the Shuitou factory.",
    ],
    body: [
      {
        type: "p",
        html: "A Nero Marquina fireplace is a surround, mantel or feature wall finished in this deep black natural marble with white veining. The stone can be planned as a set of cut-to-size pieces — jambs, a lintel or mantel shelf, and a hearth — or as a larger slab face around the firebox. From the factory in Shuitou, Nan'an, Fujian, those pieces are made to drawings, so designers and project buyers can review the layout, the finish and the vein movement before the order is packed.",
      },
      { type: "h2", text: "Why projects specify a Nero Marquina fireplace" },
      {
        type: "p",
        html: "The visual character is the same as the stone in slab form: a dark field crossed by white veins that may be fine and quiet or bold and graphic. Around a fireplace, that contrast becomes the focal plane of a living room, a hotel lounge or a villa interior, which is why the movement across the surround matters as much as the color of a small sample. A sample is useful for tone, but the layout of the jambs, the mantel and any bookmatched faces should be planned from the actual slab movement.",
      },
      {
        type: "p",
        html: 'Fireplaces are listed among the applications on the <a href="/products/nero-marquina-marble/">Nero Marquina marble</a> product page, alongside feature walls, floors, bathrooms and hospitality interiors. When a project only needs material for later cutting, a <a href="/products/nero-marquina-slabs/">Nero Marquina slab</a> program may be the better starting point. A fireplace specification is the usual choice when the surround pieces have to be cut and finished to a drawing so the stone reads as one selection.',
      },
      { type: "h2", text: "Surrounds, slabs and cut-to-size pieces" },
      {
        type: "p",
        html: 'Slab thicknesses include 16mm, 18mm, 20mm, 30mm or a custom thickness. Fireplace surrounds are often prepared as cut-to-size pieces from the same selection, so the jambs, the shelf and the hearth can be coordinated. Shop drawings, CAD or PDF layouts can be used to set piece sizes, joint positions and edge details before production. Related cut-to-size work, including stair pieces and wall panels, follows the same drawings-based route described in the note on <a href="/blog/factory-fabrication-for-custom-stone-projects/">factory fabrication for custom stone projects</a>.',
      },
      {
        type: "image",
        src: img("blog/nero-marquina-fireplace-detail.webp"),
        alt: "Close-up of a Nero Marquina fireplace surround, polished black marble with white veining across the mantel and jamb",
      },
      { type: "h2", text: "Finish, veining and bookmatching" },
      {
        type: "p",
        html: "Finish changes how the black field and the white veins read under living-room light. A polished face deepens the color and sharpens the veining, which is often chosen for a formal fireplace wall. A honed surface softens the reflection. Leathered or brushed finishes can also be discussed when a quieter touch is required, and bookmatching can be requested so adjacent faces mirror the veining across a joint.",
      },
      {
        type: "p",
        html: "Because marble is a natural stone, the exact movement varies from slab to slab. The relationship between the firebox opening, the mantel and the surrounding wall should be confirmed on the drawing, then reviewed on the actual production pieces rather than on a sample alone.",
      },
      { type: "h2", text: "Coordinating a fireplace from one factory" },
      {
        type: "p",
        html: 'Before shipment, buyers can review photos and agree the finish, thicknesses, edges and the visual blend of the batch, so a set of surround pieces reads as one selection. Related pieces in the <a href="/products/category/finished-stonework/">finished stonework</a> category can be planned together when a project mixes a fireplace with wall cladding or other cut-to-size work. Larger wall planes are covered in the note on <a href="/blog/nero-marquina-wall-cladding/">Nero Marquina wall cladding</a>. For a broader introduction to the material, see <a href="/blog/what-is-nero-marquina-marble/">what Nero Marquina marble is</a>. To review current slab selection or to send drawings for a fireplace surround, <a href="/contact/">contact the factory</a>.',
      },
    ],
    seoTitle: "Nero Marquina Fireplace | Surrounds, Slabs and Factory Fabrication",
    seoDescription:
      "How a Nero Marquina fireplace is specified: surround pieces, slab selection, finish and bookmatching, and factory fabrication from drawings in Shuitou.",
  },
  {
    slug: "nero-marquina-basin",
    title: "Nero Marquina Basin: Shapes, Drainage and Factory Fabrication",
    excerpt:
      "How a Nero Marquina basin is specified as a fabricated piece: rectangular, round or custom shapes, drainage, finish, and individual crate packing from the Shuitou factory.",
    category: "Buying Guide",
    date: "2026-12-08",
    image: img("blog/nero-marquina-basin-hero.webp"),
    imageAlt:
      "Nero Marquina basin in a luxury bathroom, a polished black marble basin with white veining set into a matching vanity",
    ogImage: img("blog/nero-marquina-basin-og.jpg"),
    paragraphs: [
      "A Nero Marquina basin is a fabricated piece of this deep black natural marble with white veining, made for luxury bathrooms, powder rooms and hotel suites.",
    ],
    body: [
      {
        type: "p",
        html: "A Nero Marquina basin is a fabricated bathroom piece cut from this deep black natural marble with white veining. It can be a rectangular bowl, a round bowl or a custom shape, and it is often planned with the vanity top around it so the stone reads as one selection. From the factory in Shuitou, Nan'an, Fujian, basins are made to drawings, so designers, contractors and private projects can review the shape, the drainage and the finish before the piece is packed.",
      },
      { type: "h2", text: "Why projects specify a Nero Marquina basin" },
      {
        type: "p",
        html: "The visual character is the same as the stone in slab form: a dark field crossed by white veins that may be fine and quiet or bold and graphic. On a basin, that contrast becomes a sculptural detail in a bathroom, a powder room or a hotel suite, which is why the movement through the bowl matters as much as the color of a small sample. A sample is useful for tone, but the layout of the veins across the basin walls and the surrounding deck should be reviewed on the production piece.",
      },
      {
        type: "p",
        html: 'The <a href="/products/nero-marquina-basin/">Nero Marquina basin</a> product page describes these fabricated basins and vanity elements for luxury bathrooms and hospitality suites. When a project is planning the whole room — basin, vanity top, walls and floor together — the note on a <a href="/blog/nero-marquina-bathroom/">Nero Marquina bathroom</a> covers that coordinated specification. The <a href="/products/nero-marquina-marble/">Nero Marquina marble</a> product page summarizes the material itself, including the usual finish range and the other formats in which it is supplied.',
      },
      { type: "h2", text: "Shapes, CNC cutting and hand finishing" },
      {
        type: "p",
        html: "Shapes supplied for a Nero Marquina basin include rectangular, round or custom forms. Fabrication uses CNC cutting and hand finishing, and custom dimensions are accepted from drawings. CAD, PDF or clear dimensions can be used to set the bowl size, the rim and how the basin meets the deck before production starts.",
      },
      {
        type: "image",
        src: img("blog/nero-marquina-basin-detail.webp"),
        alt: "Close-up of a Nero Marquina basin bowl, deep black marble with white veining across the basin walls and rim",
      },
      { type: "h2", text: "Drainage, vanity details and finish" },
      {
        type: "p",
        html: 'Custom drainage and integrated vanity details can be prepared with the same stone as the deck, so the basin and the surrounding top can be planned together. Vanity tops follow the same fabrication route as other <a href="/products/nero-marquina-countertops/">Nero Marquina countertops</a>, including thickness, edge profiles and cutouts. Finish changes how the black field and the white veins read under bathroom light. A polished face deepens the color and sharpens the veining, which is often chosen for basins and vanity tops in formal interiors. A honed surface softens the reflection and is frequently specified when a quieter touch is required.',
      },
      {
        type: "p",
        html: "Because marble is a natural stone, the exact movement varies from piece to piece. The drainage position, the rim profile and the relationship between the bowl and the vanity deck should be confirmed on the drawing, then reviewed on the actual production basin rather than on a sample alone.",
      },
      { type: "h2", text: "Packing and coordinating the basin from one factory" },
      {
        type: "p",
        html: 'Basins are packed in an individual protective crate. Before shipment, buyers can review photos and agree the shape, finish and the visual blend of the stone, so the basin and any matching vanity or wall pieces read as one selection. Related pieces in the <a href="/products/category/finished-stonework/">finished stonework</a> category can be planned together when a project mixes a basin with vanity tops or cut-to-size cladding. Modular wall and floor formats are covered in the note on <a href="/blog/nero-marquina-tiles/">Nero Marquina tiles</a>, and vanity thickness, edges and cutouts are covered in the note on <a href="/blog/nero-marquina-marble-countertops/">Nero Marquina marble countertops</a>. For a broader introduction to the material, see <a href="/blog/what-is-nero-marquina-marble/">what Nero Marquina marble is</a>. To review current basin formats or to send drawings, <a href="/contact/">contact the factory</a>.',
      },
    ],
    seoTitle: "Nero Marquina Basin | Shapes, Drainage and Factory Fabrication",
    seoDescription:
      "How a Nero Marquina basin is specified: rectangular, round or custom shapes, drainage, finish and factory fabrication from Shuitou.",
  },
  {
    slug: "nero-marquina-wall-cladding",
    title: "Nero Marquina Wall Cladding: Panels, Finish and Project Specification",
    excerpt:
      "How Nero Marquina wall cladding is specified for lobbies, feature walls and interiors: tiles and panels, finish, bookmatching, and factory fabrication from Shuitou.",
    category: "Buying Guide",
    date: "2026-12-07",
    image: img("blog/nero-marquina-wall-cladding-hero.webp"),
    imageAlt:
      "Nero Marquina wall cladding on a luxury lobby feature wall, deep black marble with white veining",
    ogImage: img("blog/nero-marquina-wall-cladding-og.jpg"),
    paragraphs: [
      "Nero Marquina wall cladding uses this deep black marble with white veining as tiles or larger panels, selected and fabricated so a feature wall or lobby plane reads as one lot.",
    ],
    body: [
      {
        type: "p",
        html: "A Nero Marquina wall cladding program finishes a wall plane in this deep black natural marble with white veining — as modular tiles, larger cut-to-size panels, or bookmatched slab faces, depending on the scale of the surface. From the factory in Shuitou, Nan'an, Fujian, the pieces are made to drawings, so designers and project buyers can specify a coordinated wall rather than mixing unmatched lots on site.",
      },
      { type: "h2", text: "Why projects specify Nero Marquina wall cladding" },
      {
        type: "p",
        html: "The visual character is the same as the stone in slab form: a dark field crossed by white veins that may be fine and quiet or bold and graphic. On a wall, that contrast becomes a vertical plane in a lobby, a hotel corridor, a retail interior or a residential feature wall, which is why a consistent selection matters more than a single sample. A small sample is useful for color, but the layout of a bookmatched pair or a long run of panels should be planned from the actual slab movement.",
      },
      {
        type: "p",
        html: 'When a project only needs material for later cutting, a <a href="/products/nero-marquina-slabs/">Nero Marquina slab</a> program may be the better starting point. A wall-cladding specification is the usual choice when lobby walls, feature walls or cut-to-size panels have to read as one lot. The <a href="/products/nero-marquina-marble/">Nero Marquina marble</a> product page summarizes the material itself, including the usual finish range and the other formats in which it is supplied.',
      },
      { type: "h2", text: "Tiles, panels and formats" },
      {
        type: "p",
        html: '<a href="/products/nero-marquina-tiles/">Nero Marquina tiles</a> are a common format for wall cladding in bathrooms, corridors and boutique interiors. Standard sizes include 300x300, 600x600 and 600x1200mm, with custom sizes available. Usual tile thicknesses are 10mm, 12mm, 15mm and 18mm, with straight, bevel, eased or custom edges. Tolerance can be controlled to the project requirement before packing, and tiles are packed in crates with protective separation.',
      },
      {
        type: "p",
        html: "Larger wall panels, including faces cut from slabs, are often specified when a more continuous plane is required — hotel lobbies, reception walls and feature walls where fewer joints are preferred. Slab thicknesses commonly used for wall work include 18mm, 20mm and 30mm; the material is also supplied at 16mm or a custom thickness when the project calls for it. Shop drawings, CAD or PDF layouts can be used to plan panel sizes, joint layout and any bookmatched pairs before production.",
      },
      {
        type: "image",
        src: img("blog/nero-marquina-wall-cladding-panels.webp"),
        alt: "Close-up of bookmatched Nero Marquina wall cladding panels, deep black marble with mirrored white veining",
      },
      { type: "h2", text: "Finish, bookmatching and light" },
      {
        type: "p",
        html: "Finish changes how the black field and the white veins read under interior light. A polished face deepens the color and sharpens the veining, which is often chosen for formal lobbies and feature walls. A honed surface softens the reflection and is frequently specified for quieter residential work and for walls that should not glare. Leathered or brushed finishes can also be discussed when a softer touch is required; tiles may also be supplied tumbled, or with a chamfered edge, when that detail is part of the design.",
      },
      {
        type: "p",
        html: "Bookmatching can be requested so adjacent panels mirror the veining across a joint, which is often discussed for a single feature wall or a pair of large faces. Because marble is a natural stone, the exact movement varies from slab to slab, and the layout should be reviewed on the actual production pieces rather than on a sample alone.",
      },
      { type: "h2", text: "Coordinating a wall from one factory" },
      {
        type: "p",
        html: 'Before shipment, buyers can review photos and agree the finish, thicknesses, edges and the visual blend of the batch, so a run of wall tiles or panels reads as one selection. Related pieces in the <a href="/products/category/finished-stonework/">finished stonework</a> category can be planned together when a project mixes wall cladding with floors, basins or other cut-to-size work. Modular formats are covered in more detail in the note on <a href="/blog/nero-marquina-tiles/">Nero Marquina tiles</a>. For adjacent floors, see the guide to <a href="/blog/nero-marquina-flooring/">Nero Marquina flooring</a>, and for bathroom walls, the note on a <a href="/blog/nero-marquina-bathroom/">Nero Marquina bathroom</a>. For a broader introduction to the material, see <a href="/blog/what-is-nero-marquina-marble/">what Nero Marquina marble is</a>. To review current wall formats or to send drawings, <a href="/contact/">contact the factory</a>.',
      },
    ],
    seoTitle: "Nero Marquina Wall Cladding | Panels, Finish and Factory Supply",
    seoDescription:
      "How Nero Marquina wall cladding is specified: tiles and panels, finish, bookmatching, and factory fabrication from Shuitou for lobbies and feature walls.",
  },
  {
    slug: "nero-marquina-kitchen",
    title: "Nero Marquina Kitchen: Islands, Countertops, Backsplashes and Floors",
    excerpt:
      "How a Nero Marquina kitchen is specified as a coordinated room: islands, countertops, backsplashes and floors, finishes, and factory fabrication from drawings.",
    category: "Buying Guide",
    date: "2026-12-06",
    image: img("blog/nero-marquina-kitchen-hero.webp"),
    imageAlt:
      "Nero Marquina kitchen with a polished black marble island and white veining in a luxury interior",
    ogImage: img("blog/nero-marquina-kitchen-og.jpg"),
    paragraphs: [
      "Nero Marquina kitchens use this deep black marble with white veining across islands, countertops, backsplashes and floors, coordinated from one factory selection.",
    ],
    body: [
      {
        type: "p",
        html: "A Nero Marquina kitchen is a room finished in this deep black natural marble with white veining — worktops, islands, backsplashes and, where the layout calls for it, floors that can be coordinated from the same selection. From the factory in Shuitou, Nan'an, Fujian, the pieces are made to drawings, so designers and project buyers can specify a complete kitchen rather than sourcing each surface separately.",
      },
      { type: "h2", text: "Why projects specify a Nero Marquina kitchen" },
      {
        type: "p",
        html: "The visual character is the same as the stone in slab form: a dark field crossed by white veins that may be fine and quiet or bold and graphic. In a kitchen, that contrast becomes the main working surface and often the visual centre of the house or hospitality space, which is why a consistent selection matters more than a single sample. A small sample is useful for color, but the layout of an island, a long run of counters or a bookmatched pair should be planned from the actual slab movement.",
      },
      {
        type: "p",
        html: 'When a project only needs material for later cutting, a <a href="/products/nero-marquina-slabs/">Nero Marquina slab</a> program may be the better starting point. A full kitchen specification is the usual choice when islands, countertops and matching backsplash pieces have to read as one lot — villas, apartments, show kitchens and hospitality interiors. The <a href="/products/nero-marquina-marble/">Nero Marquina marble</a> product page summarizes the material itself, including the usual finish range and the other formats in which it is supplied.',
      },
      { type: "h2", text: "Islands, countertops and backsplashes" },
      {
        type: "p",
        html: '<a href="/products/nero-marquina-countertops/">Nero Marquina countertops and islands</a> are fabricated to drawings, including edge profiles, sink cutouts and matching backsplash pieces. Usual worktop thicknesses are 20mm and 30mm, with a laminated build-up when a thicker edge is required. Edges can be eased, bevel, bullnose, mitered or a custom profile. Waterfall and mitered edges are often discussed when an island needs the veining to turn down the sides. Processing includes cutting, polishing, drilling and dry layout, and CAD, PDF or shop drawings are accepted before production.',
      },
      {
        type: "image",
        src: img("blog/nero-marquina-kitchen-island.webp"),
        alt: "Close-up of a Nero Marquina kitchen island with a waterfall edge, deep black marble and white veining",
      },
      { type: "h2", text: "Floors and finish in a kitchen" },
      {
        type: "p",
        html: 'Kitchen floors, and wall planes next to the worktops, can be supplied as <a href="/products/nero-marquina-tiles/">Nero Marquina tiles</a> in standard or custom formats, or as larger panels when a more continuous plane is required. Finish changes how the black field and the white veins read under kitchen light. A polished face deepens the color and sharpens the veining, which is often chosen for islands, countertops and formal interiors. A honed surface softens the reflection and is frequently specified for quieter residential work and for floors. Leathered or brushed finishes can also be discussed when a softer touch is required.',
      },
      {
        type: "p",
        html: "Because marble is a natural stone, a kitchen still needs ordinary care around acid, oil and standing water. The choice of finish should be made with the use of the space in mind, then reviewed on the actual production slabs or tiles rather than on a single sample alone.",
      },
      { type: "h2", text: "Coordinating the room from one factory" },
      {
        type: "p",
        html: 'Before shipment, buyers can review photos and agree the finish, thicknesses, edges and the visual blend of the batch, so the island, surrounding counters and any kitchen floor or backsplash read as one selection. Related pieces in the <a href="/products/category/finished-stonework/">finished stonework</a> category can be planned together when a project mixes worktops with cut-to-size cladding. Thickness, edges and cutouts are covered in more detail in the note on <a href="/blog/nero-marquina-marble-countertops/">Nero Marquina marble countertops</a>. For kitchen or adjacent floors, see the guide to <a href="/blog/nero-marquina-flooring/">Nero Marquina flooring</a>, and for modular formats, the note on <a href="/blog/nero-marquina-tiles/">Nero Marquina tiles</a>. For a broader introduction to the material, see <a href="/blog/what-is-nero-marquina-marble/">what Nero Marquina marble is</a>. To review current kitchen formats or to send drawings, <a href="/contact/">contact the factory</a>.',
      },
    ],
    seoTitle: "Nero Marquina Kitchen | Islands, Countertops and Floors",
    seoDescription:
      "How a Nero Marquina kitchen is specified: islands, countertops, backsplashes and floors, finishes, and factory fabrication from Shuitou.",
  },
  {
    slug: "nero-marquina-flooring",
    title: "Nero Marquina Flooring: Tiles, Finish and Project Specification",
    excerpt:
      "How Nero Marquina flooring is specified for lobbies, hotels and homes: tile sizes, thickness, honed or polished finish, and factory packing from Shuitou.",
    category: "Buying Guide",
    date: "2026-12-05",
    image: img("blog/nero-marquina-flooring-hero.webp"),
    imageAlt:
      "Nero Marquina flooring in a luxury lobby, with large polished black marble tiles and white veining",
    ogImage: img("blog/nero-marquina-flooring-og.jpg"),
    paragraphs: [
      "Nero Marquina flooring uses this deep black marble with white veining as a floor surface, typically supplied as cut-to-size tiles from the factory in Shuitou.",
    ],
    body: [
      {
        type: "p",
        html: "Nero Marquina flooring is this deep black natural marble with white veining, used as a floor surface in lobbies, hotel corridors, retail interiors, bathrooms and homes. From the factory in Shuitou, Nan'an, Fujian, it is usually supplied as cut-to-size tiles in standard or custom formats, so designers and project buyers can specify a consistent module for a large floor rather than cutting on site from full slabs.",
      },
      { type: "h2", text: "Why projects specify Nero Marquina flooring" },
      {
        type: "p",
        html: "The visual character is the same as the stone in slab form: a dark field crossed by white veins that may be fine and quiet or bold and graphic. On a floor, that contrast becomes the base of the room, which is why the overall blend of a production batch matters as much as a single sample. A small sample is useful for color, but a lobby, corridor or open residential floor should be reviewed for how the veining reads across many tiles.",
      },
      {
        type: "p",
        html: 'When a project needs large, continuous planes or bookmatched feature surfaces, a <a href="/products/nero-marquina-slabs/">Nero Marquina slab</a> program may be the better starting point. Flooring is the usual choice when the layout is modular — hotel corridors, lobby floors, retail floors, bathroom floors and residential renovation — and when size, thickness, edge and finish have to stay consistent across a large area. The <a href="/products/nero-marquina-marble/">Nero Marquina marble</a> product page summarizes the material itself, including the usual finish range and the other formats in which it is supplied.',
      },
      { type: "h2", text: "Tile sizes, thickness and edges" },
      {
        type: "p",
        html: 'Most Nero Marquina flooring is fabricated as <a href="/products/nero-marquina-tiles/">Nero Marquina tiles</a>. Standard sizes include 300x300, 600x600 and 600x1200mm, with custom formats available when the drawing calls for them. Usual tile thicknesses are 10mm, 12mm, 15mm and 18mm. Edges can be straight, bevel, eased or a custom profile, and packing is in crates with protective separation. Project-specific tolerance can be agreed before the crates leave the factory.',
      },
      {
        type: "image",
        src: img("blog/nero-marquina-flooring-tiles.webp"),
        alt: "Close-up of Nero Marquina flooring tiles with deep black marble, white veining and tight joints",
      },
      { type: "h2", text: "Honed or polished floors" },
      {
        type: "p",
        html: "Finish changes how the black field and the white veins read underfoot, and how much the floor reflects light. A polished face deepens the color and sharpens the veining, which is often chosen for formal lobbies and luxury interiors where a reflective floor is part of the design. A honed surface softens the reflection and is frequently specified for bathroom floors, residential work and quieter circulation spaces. Tumbled finishes can also be discussed when a softer edge and a less formal floor are required.",
      },
      {
        type: "p",
        html: "Because marble is a natural stone, a floor still needs ordinary care in wet rooms and high-traffic interiors. The choice of finish should be made with the use of the space in mind, then reviewed on the actual production batch rather than on a single sample tile alone.",
      },
      { type: "h2", text: "Coordinating floors with walls and rooms" },
      {
        type: "p",
        html: 'A floor can be specified with matching wall cladding or bathroom pieces from the same selection, so the black field and the white veins read as one lot. Related pieces in the <a href="/products/category/finished-stonework/">finished stonework</a> category can be planned together when a room mixes floors, wall tiles, vanity tops or basins. For a complete wet-room specification, see our guide to a <a href="/blog/nero-marquina-bathroom/">Nero Marquina bathroom</a>. Tile formats and packing are covered in more detail in the note on <a href="/blog/nero-marquina-tiles/">Nero Marquina tiles</a>. For a broader introduction to the material, see <a href="/blog/what-is-nero-marquina-marble/">what Nero Marquina marble is</a>. To review current flooring formats or to send a layout, <a href="/contact/">contact the factory</a>.',
      },
    ],
    seoTitle: "Nero Marquina Flooring | Tiles, Finish and Factory Supply",
    seoDescription:
      "How Nero Marquina flooring is specified for lobbies, hotels and homes: tile sizes, honed or polished finish, thickness and factory packing from Shuitou.",
  },
  {
    slug: "nero-marquina-bathroom",
    title: "Nero Marquina Bathroom: Vanities, Basins, Walls and Floors",
    excerpt:
      "How a Nero Marquina bathroom is specified as a coordinated room: custom basins, vanity tops, wall and floor tiles, finishes, and factory fabrication from drawings.",
    category: "Buying Guide",
    date: "2026-12-04",
    image: img("blog/nero-marquina-bathroom-hero.webp"),
    imageAlt:
      "Nero Marquina bathroom with a polished black marble vanity and white veining in a luxury interior",
    ogImage: img("blog/nero-marquina-bathroom-og.jpg"),
    paragraphs: [
      "Nero Marquina bathrooms use this deep black marble with white veining across basins, vanity tops, wall cladding and floors, coordinated from one factory selection.",
    ],
    body: [
      {
        type: "p",
        html: "Nero Marquina bathrooms are rooms finished in this deep black natural marble with white veining — basins, vanity tops, wall planes and floors that can be coordinated from the same selection. From the factory in Shuitou, Nan'an, Fujian, the pieces are made to drawings, so designers and project buyers can specify a complete bathroom rather than sourcing each element separately.",
      },
      { type: "h2", text: "Why projects specify Nero Marquina bathrooms" },
      {
        type: "p",
        html: "The visual character is the same as the stone in slab form: a dark field crossed by white veins that may be fine and quiet or bold and graphic. In a bathroom, that contrast becomes the room itself — a vanity top, a basin, a shower wall or a floor — which is why a consistent selection matters more than a single sample tile. A small sample is useful for color, but the layout of a long vanity, a feature wall or a bookmatched pair should be planned from the actual slab or batch movement.",
      },
      {
        type: "p",
        html: 'When a project only needs modular wall or floor coverage, a <a href="/products/nero-marquina-tiles/">Nero Marquina tiles</a> program may be the more direct starting point. A full bathroom specification is the usual choice when basins, vanity tops and cladding have to read as one lot — luxury bathrooms, hotel suites, powder rooms and showroom displays. The <a href="/products/nero-marquina-marble/">Nero Marquina marble</a> product page summarizes the material itself, including the usual finish range and the other formats in which it is supplied.',
      },
      { type: "h2", text: "Basins and vanity tops" },
      {
        type: "p",
        html: '<a href="/products/nero-marquina-basin/">Nero Marquina basins</a> are fabricated pieces — rectangular, round or a custom shape — cut by CNC and finished by hand, with custom dimensions accepted from drawings. Custom drainage and integrated vanity details can be prepared with the same stone as the deck. Vanity tops follow the same fabrication route as other <a href="/products/nero-marquina-countertops/">Nero Marquina countertops</a>, including thickness, edge profiles and cutouts, so the basin and the surrounding top can be planned together.',
      },
      {
        type: "image",
        src: img("blog/nero-marquina-bathroom-basin.webp"),
        alt: "Custom Nero Marquina basin cut into a matching black marble vanity top, showing white veining through the bowl",
      },
      { type: "h2", text: "Walls, floors and finish" },
      {
        type: "p",
        html: 'Wall cladding and bathroom floors are typically supplied as <a href="/products/nero-marquina-tiles/">Nero Marquina tiles</a> in standard or custom formats, or as larger panels when a more continuous plane is required. Finish changes how the black field and the white veins read in a wet room. A polished face deepens the color and sharpens the veining, which is often chosen for vanity tops, basins and formal wall planes. A honed surface softens the reflection and is frequently specified for bathroom floors and quieter residential work.',
      },
      {
        type: "p",
        html: 'Standard tile sizes include 300x300, 600x600 and 600x1200mm, with custom formats available when the drawing calls for them. Usual tile thicknesses are 10mm, 12mm, 15mm and 18mm. These formats, and the usual polished, honed and tumbled finishes, are set out on the tile product page. Bookmatched wall panels can be discussed when a feature plane needs a mirrored vein layout rather than a repeating tile module. Related pieces in the <a href="/products/category/finished-stonework/">finished stonework</a> category can be specified together when a room mixes basins, vanity tops and cut-to-size cladding.',
      },
      { type: "h2", text: "Coordinating the room from one factory" },
      {
        type: "p",
        html: 'Before shipment, buyers can review photos and agree the finish, sizes and the visual blend of the batch, so the basin, vanity and surrounding tiles read as one selection. For modular wall and floor formats, see our guide to <a href="/blog/nero-marquina-tiles/">Nero Marquina tiles</a>. Vanity thickness, edges and cutouts are covered in the note on <a href="/blog/nero-marquina-marble-countertops/">Nero Marquina marble countertops</a>. For a broader introduction to the material, see <a href="/blog/what-is-nero-marquina-marble/">what Nero Marquina marble is</a>. To review current basin and bathroom formats or to send drawings, <a href="/contact/">contact the factory</a>.',
      },
    ],
    seoTitle: "Nero Marquina Bathroom | Vanities, Basins and Walls",
    seoDescription:
      "How Nero Marquina bathrooms are specified: custom basins, vanity tops, wall and floor tiles, finishes and factory coordination from Shuitou.",
  },
  {
    slug: "nero-marquina-blocks",
    title: "Nero Marquina Blocks: Selection, Cutting Plans and Export Supply",
    excerpt:
      "How Nero Marquina blocks are specified for slab processors and large-volume buyers: selection, cutting plans, documentation, and loading before shipment.",
    category: "Buying Guide",
    date: "2026-12-03",
    image: img("blog/nero-marquina-blocks-hero.webp"),
    imageAlt:
      "Nero Marquina blocks of deep black marble with white veining staged in a factory yard for inspection",
    ogImage: img("blog/nero-marquina-blocks-og.jpg"),
    paragraphs: [
      "Nero Marquina blocks are selected black marble blocks and quarry material supplied to slab processors and large-volume buyers who want upstream control of the stone.",
    ],
    body: [
      {
        type: "p",
        html: "Nero Marquina blocks are selected pieces of this deep black natural marble with white veining, offered as raw or saw-cut blocks rather than finished slabs or tiles. From the factory in Shuitou, Nan'an, Fujian, they are discussed by available selection, cutting plan and project target, so stone factories and importers can review material before it is sawn into slabs.",
      },
      { type: "h2", text: "Why buyers source Nero Marquina blocks" },
      {
        type: "p",
        html: "The visual character is the same as the stone in slab form: a dark field crossed by white veins that may be fine and quiet or bold and graphic. Buying in block form gives processors and large-volume buyers earlier control over how that movement is opened, how slabs are planned, and how inventory is built for later fabrication.",
      },
      {
        type: "p",
        html: 'Block supply is the usual starting point when the buyer will cut the stone themselves — slab production, wholesale inventory, large projects, or a local fabrication yard. When the project already needs finished surfaces, a <a href="/products/nero-marquina-slabs/">Nero Marquina slab</a> program may be the more direct route. The <a href="/products/nero-marquina-marble/">Nero Marquina marble</a> product page summarizes the material itself, including the other formats in which it is supplied.',
      },
      { type: "h2", text: "Selection, stock and cutting plans" },
      {
        type: "p",
        html: 'Selection of <a href="/products/nero-marquina-blocks/">Nero Marquina blocks</a> is subject to available quarry and factory stock. The usual points to align on are the visual target, the cutting plan, and the intended use of the material after sawing. A raw block keeps the stone closed until it is opened at the buyer\'s yard or a nominated saw; saw-cut faces can be prepared when a buyer wants to inspect the field and the veins before committing to a production run.',
      },
      {
        type: "p",
        html: 'Because the stone is natural, the movement inside a block cannot be judged from a small tile sample alone. Inspection photos — and, where useful, videos — of the available blocks are part of the usual review, especially when a cutting plan has to match a later slab or project requirement. Related material in the <a href="/products/category/slabs-and-blocks/">slabs and blocks</a> category can be discussed together when an order mixes upstream blocks with finished slab bundles.',
      },
      {
        type: "image",
        src: img("blog/nero-marquina-blocks-sawcut.webp"),
        alt: "Saw-cut face of a Nero Marquina block showing the black marble field and white veins before slab production",
      },
      { type: "h2", text: "Documentation and loading" },
      {
        type: "p",
        html: "Before shipment, buyers can review photos, videos and loading details. Loading can be discussed as container or bulk shipment, depending on the volume and the receiving yard. Direct communication before purchase is the usual way to confirm which blocks are available and how they will be packed and documented for export from Shuitou.",
      },
      { type: "h2", text: "When finished slabs may be the better starting point" },
      {
        type: "p",
        html: 'Blocks suit processors and importers who will saw the stone themselves. If the next step is already a polished or honed bundle for a project or a distributor warehouse, see our guide to <a href="/blog/nero-marquina-marble-slab/">Nero Marquina marble slabs</a>, or the earlier note on <a href="/blog/how-to-select-nero-marquina-slabs/">how to select Nero Marquina slabs</a>. For a broader introduction to the material, see <a href="/blog/what-is-nero-marquina-marble/">what Nero Marquina marble is</a>. To review current block availability or to send a cutting plan and target, <a href="/contact/">contact the factory</a>.',
      },
    ],
    seoTitle: "Nero Marquina Blocks | Selection, Cutting Plans and Export",
    seoDescription:
      "Nero Marquina blocks for slab processors and importers: how selection, cutting plans, photos and loading are reviewed before factory shipment from Shuitou.",
  },
  {
    slug: "nero-marquina-marble-countertops",
    title: "Nero Marquina Marble Countertops: Edges, Thickness and Factory Fabrication",
    excerpt:
      "How Nero Marquina marble countertops are specified for kitchens, islands and vanities: thickness, edge profiles, finish, and factory fabrication from drawings.",
    category: "Buying Guide",
    date: "2026-12-02",
    image: img("blog/nero-marquina-marble-countertops-hero.webp"),
    imageAlt:
      "Nero Marquina marble countertops as a polished kitchen island, with deep black stone and white veining in a luxury interior",
    ogImage: img("blog/nero-marquina-marble-countertops-og.jpg"),
    paragraphs: [
      "Nero Marquina marble countertops are fabricated pieces of this deep black marble with white veining, cut and finished for kitchens, islands, vanity tops and reception desks.",
    ],
    body: [
      {
        type: "p",
        html: "Nero Marquina marble countertops are fabricated pieces of this deep black natural marble with white veining, cut and finished for kitchens, islands, vanity tops and reception desks. From the factory in Shuitou, Nan'an, Fujian, they are made to drawings — including edge profiles, sink cutouts and matching backsplash pieces — so designers and project buyers can specify a finished worktop rather than only a slab bundle.",
      },
      { type: "h2", text: "Why projects specify Nero Marquina marble countertops" },
      {
        type: "p",
        html: "The visual character is the same as the stone in slab form: a dark field crossed by white veins that may be fine and quiet or bold and graphic. On a worktop, that contrast becomes the main surface of a kitchen or bathroom, which is why a full slab review still matters before fabrication. A small sample is useful for color, but the layout of an island or a long run of counters should be planned from the actual slab movement, especially when a waterfall edge or a bookmatched pair is part of the design.",
      },
      {
        type: "p",
        html: 'When a project only needs material for later cutting, a <a href="/products/nero-marquina-slabs/">Nero Marquina slab</a> program may be the better starting point. Finished countertops are the usual choice when the drawing is already set — kitchen islands, vanity tops, reception desks and dining tables — and when edge work, sink openings and thickness have to be controlled at the factory. The <a href="/products/nero-marquina-marble/">Nero Marquina marble</a> product page summarizes the material itself, including the usual finish range and the other formats in which it is supplied.',
      },
      { type: "h2", text: "Thickness, edges and finish" },
      {
        type: "p",
        html: 'For fabricated <a href="/products/nero-marquina-countertops/">Nero Marquina countertops</a>, the usual thicknesses are 20mm and 30mm, with a laminated build-up when the design calls for a thicker edge. Edge work can be eased, bevel, bullnose, mitered or a custom profile, including waterfall and mitered edges. Sink cutouts and matching backsplash pieces can be prepared with the same lot of stone.',
      },
      {
        type: "p",
        html: 'Finish changes how the black field and the white veins read on a horizontal surface. A polished face deepens the color and sharpens the veining, which is why polished countertops are often chosen for kitchens and formal interiors. A honed surface softens the reflection and is frequently specified for bathrooms and quieter residential work. Because marble is a natural stone, the surface still needs ordinary care in a kitchen or wet room; the choice between Nero Marquina and a harder stone for heavy-use counters is covered in our note on <a href="/blog/marble-vs-granite-for-black-stone-countertops/">marble versus granite for black stone countertops</a>.',
      },
      {
        type: "image",
        src: img("blog/nero-marquina-marble-countertops-edge.webp"),
        alt: "Custom Nero Marquina marble countertop with a waterfall edge on a factory work table, showing the black marble field and white veins",
      },
      { type: "h2", text: "Islands, vanities and other finished pieces" },
      {
        type: "p",
        html: 'Typical applications include kitchen islands, countertops, vanity tops, reception desks and dining tables. A worktop can also sit alongside other <a href="/products/category/finished-stonework/">finished stonework</a> from the same factory — <a href="/products/nero-marquina-tiles/">tiles</a> or <a href="/products/nero-marquina-basin/">basins</a> — when a room needs the same black marble across more than one element.',
      },
      { type: "h2", text: "How the factory works from drawings" },
      {
        type: "p",
        html: 'Buyers can send CAD, PDF or shop drawings for a project-by-project fabrication quote. Before production, the usual points to align on are material selection, finish, thickness, edge detail, cutouts and packing. Processing includes cutting, polishing, drilling and dry layout, so joints and openings can be checked before the pieces leave the factory in Shuitou.',
      },
      {
        type: "p",
        html: 'For a broader introduction to the material, see <a href="/blog/what-is-nero-marquina-marble/">what Nero Marquina marble is</a>. If you are still selecting raw material, see our guide to <a href="/blog/nero-marquina-marble-slab/">Nero Marquina marble slabs</a>, or the earlier note on <a href="/blog/how-to-select-nero-marquina-slabs/">how to select Nero Marquina slabs</a>. For other custom pieces, see <a href="/blog/factory-fabrication-for-custom-stone-projects/">what the factory can fabricate</a>. To review current countertop work or to send drawings, <a href="/contact/">contact the factory</a>.',
      },
    ],
    seoTitle: "Nero Marquina Marble Countertops | Edges, Thickness and Fabrication",
    seoDescription:
      "Custom Nero Marquina marble countertops, kitchen islands and vanity tops, fabricated to drawings in Shuitou with specified thickness, edges and finish.",
  },


  {
    slug: "nero-marquina-tiles",
    title: "Nero Marquina Tiles: Sizes, Finishes and Project Uses",
    excerpt:
      "How Nero Marquina tiles are specified for floors, bathrooms and wall cladding: sizes, thickness, edges, finishes and factory packing.",
    category: "Buying Guide",
    date: "2026-12-01",
    image: img("blog/nero-marquina-tiles-hero.webp"),
    imageAlt:
      "Nero Marquina tiles stacked on a factory work table, showing deep black marble with white veining and cut edges",
    ogImage: img("blog/nero-marquina-tiles-og.jpg"),
    paragraphs: [
      "Nero Marquina tiles are cut-to-size black marble with white veining, fabricated for floors, bathrooms, wall cladding and retail interiors.",
    ],
    body: [
      {
        type: "p",
        html: "Nero Marquina tiles are cut-to-size pieces of this deep black natural marble with white veining, fabricated for floors, bathrooms, wall cladding and retail interiors. From the factory in Shuitou, Nan'an, Fujian, they are made in standard or custom formats with controlled edges, so designers and project buyers can specify a consistent module rather than cutting on site from full slabs.",
      },
      { type: "h2", text: "Why projects specify Nero Marquina tiles" },
      {
        type: "p",
        html: "The visual character is the same as the stone in slab form: a dark field crossed by white veins that may be fine and quiet or bold and graphic. Tiles turn that character into a repeatable format for large floors, corridors and wall planes, where a consistent size, thickness and finish matter as much as the movement in a single piece. A small sample is useful for color, but a production run should be reviewed for the overall blend of veining across the batch.",
      },
      {
        type: "p",
        html: 'When a project needs large, continuous surfaces or bookmatched feature planes, a <a href="/products/nero-marquina-slabs/">Nero Marquina slab</a> program may be the better starting point. Tiles are the usual choice when the layout is modular — bathroom floors, hotel corridors, lobby walls, retail floors and residential renovation — and when installation needs controlled edges and a tighter thickness range. The <a href="/products/nero-marquina-marble/">Nero Marquina marble</a> product page summarizes the material itself, including the usual finish range and the other formats in which it is supplied.',
      },
      { type: "h2", text: "Sizes, thickness and edges" },
      {
        type: "p",
        html: 'Standard sizes for <a href="/products/nero-marquina-tiles/">Nero Marquina tiles</a> include 300x300, 600x600 and 600x1200mm, with custom formats available when the drawing calls for them. Usual thicknesses are 10mm, 12mm, 15mm and 18mm. Edge work can be straight, bevel, eased or a custom profile, with project-specific tolerance checked before packing.',
      },
      {
        type: "p",
        html: "Choosing a size is a layout decision as well as an aesthetic one. Larger modules such as 600x1200mm reduce joint lines on a lobby wall or a long corridor. Smaller 300x300mm tiles can be easier to handle in tighter rooms or in renovation work where existing falls and edges have to be respected.",
      },
      {
        type: "image",
        src: img("blog/nero-marquina-tiles-bathroom.webp"),
        alt: "Luxury bathroom floor and wall clad in Nero Marquina tiles, with a matching black marble basin and white veining",
      },
      { type: "h2", text: "Finishes for floors, walls and wet rooms" },
      {
        type: "p",
        html: "Finish changes how the black field and the white veins read, and how the surface feels underfoot. A polished face deepens the color and sharpens the veining, which is why polished tiles are often chosen for feature walls and formal interiors. A honed surface softens the reflection and is frequently specified for bathrooms and residential floors. Tumbled faces and chamfered edges are available when the project wants a quieter, more tactile joint line.",
      },
      { type: "h2", text: "Typical uses and how tiles are packed" },
      {
        type: "p",
        html: 'Typical applications include bathroom floors, hotel corridors, lobby walls, retail floors and residential renovation. Tiles can also sit alongside other <a href="/products/category/finished-stonework/">finished stonework</a> from the same factory — <a href="/products/nero-marquina-countertops/">vanity tops and countertops</a> or <a href="/products/nero-marquina-basin/">basins</a> — when a room needs the same black marble across more than one element.',
      },
      {
        type: "p",
        html: 'Export orders are packed in crates with protective separation. Before shipment, buyers can review photos and agree the finish, size and the visual blend of the batch. For a broader introduction to the material, see <a href="/blog/what-is-nero-marquina-marble/">what Nero Marquina marble is</a>. If you are still deciding between tiles and full slabs, see our guide to <a href="/blog/how-to-select-nero-marquina-slabs/">selecting Nero Marquina slabs</a>. To review current tile formats or to send a size list and finish, <a href="/contact/">contact the factory</a>.',
      },
    ],
    seoTitle: "Nero Marquina Tiles | Sizes, Finishes and Factory Supply",
    seoDescription:
      "Nero Marquina tiles are cut to standard or custom sizes in 10mm to 18mm, polished, honed or tumbled, with crate packing from the Shuitou factory.",
  },


  {
    slug: "nero-marquina-marble-slab",
    title: "Nero Marquina Marble Slab: Thickness, Finish and Export Supply",
    excerpt:
      "How a Nero Marquina marble slab is specified for export: thickness, finish, bundle packing, and what project buyers usually review before loading.",
    category: "Buying Guide",
    date: "2026-11-30",
    image: img("blog/nero-marquina-marble-slab-hero.webp"),
    imageAlt:
      "Nero Marquina marble slab bundles standing in a factory warehouse, with deep black surfaces and white veining",
    ogImage: img("blog/nero-marquina-marble-slab-og.jpg"),
    paragraphs: [
      "A Nero Marquina marble slab is the usual export format for this deep black marble with white veining, supplied in bundles for distributors, fabricators and project contractors.",
    ],
    body: [
      {
        type: "p",
        html: "A Nero Marquina marble slab is the usual export format for this deep black natural marble with white veining. Distributors, fabricators and project contractors typically reserve slabs in bundles, then cut them for countertops, wall panels, floors or other finished stonework. From the factory in Shuitou, Nan'an, Fujian, polished and honed material can be selected with bundle photos, packing details and loading confirmation before shipment.",
      },
      { type: "h2", text: "What a Nero Marquina marble slab shows you" },
      {
        type: "p",
        html: 'The character of the stone is contrast: a dark field crossed by white veins that may be fine and quiet or bold and graphic. A full <a href="/products/nero-marquina-slabs/">Nero Marquina slab</a> makes that movement easier to judge than a small sample, which is why slab selection is the usual starting point for luxury interiors and architectural details. Some projects need a calmer field for large wall planes or floors, while a feature wall, fireplace or island may call for stronger vein movement.',
      },
      {
        type: "p",
        html: 'Size is described as random slabs or project-selected dimensions, depending on the stock and the layout the buyer needs. The <a href="/products/nero-marquina-marble/">Nero Marquina marble</a> product page summarizes the material itself, including the usual finish range and the other formats in which it is supplied.',
      },
      { type: "h2", text: "Thickness and finish" },
      {
        type: "p",
        html: "For slab supply, the usual thicknesses are 18mm, 20mm and 30mm. Finish changes how the black field and the white veins read. A polished surface deepens the color and sharpens the veining, which is why polished slabs are common in luxury interiors. A honed surface softens the reflection and can feel more at ease in bathrooms and residential floors. Slabs can also be resined and backed as required, depending on the piece and the project.",
      },
      {
        type: "image",
        src: img("blog/nero-marquina-marble-slab-island.webp"),
        alt: "Nero Marquina marble slab used as a polished kitchen island, showing a deep black surface with white veining",
      },
      { type: "h2", text: "How slabs are packed and reviewed" },
      {
        type: "p",
        html: 'Export orders are packed in strong seaworthy wooden bundles, ready for container loading. Before loading, buyers can review photos and video of the selected bundles. That pre-shipment record helps both the buyer and the factory agree on the visual target, the finish and the pieces that will ship. For buyers who want upstream material control, <a href="/products/nero-marquina-blocks/">Nero Marquina blocks</a> can also be discussed by available selection and cutting plan.',
      },
      { type: "h2", text: "What slabs are typically used for" },
      {
        type: "p",
        html: 'A slab program is often used for distributor inventory, hotel projects, <a href="/products/nero-marquina-countertops/">countertops and islands</a>, wall panels and further cut-to-size production. When a project needs finished floor or wall formats instead of full slabs, <a href="/products/nero-marquina-tiles/">cut-to-size tiles</a> can be fabricated in standard or custom sizes. Companion dramatic stones from the same factory are sometimes specified alongside Nero Marquina when a project needs a broader palette.',
      },
      { type: "h2", text: "Starting a factory slab order" },
      {
        type: "p",
        html: 'A reliable purchase starts with the visual target, then thickness, finish and the number of bundles required. If you are comparing movement, finish and packing in more detail, see our guide to <a href="/blog/how-to-select-nero-marquina-slabs/">selecting Nero Marquina slabs</a>. For a broader introduction to the material, see <a href="/blog/what-is-nero-marquina-marble/">what Nero Marquina marble is</a>. To review current <a href="/products/category/slabs-and-blocks/">slabs and blocks</a>, or to send a project brief, <a href="/contact/">contact the factory</a>.',
      },
    ],
    seoTitle: "Nero Marquina Marble Slab | Thickness, Finish and Factory Supply",
    seoDescription:
      "A Nero Marquina marble slab is supplied in 18mm, 20mm or 30mm, polished or honed, with bundle photos and export packing from the Shuitou factory.",
  },
  {
    slug: "what-is-nero-marquina-marble",
    title: "What Is Nero Marquina Marble?",
    excerpt:
      "A clear introduction to Nero Marquina marble: color, veining, supply formats, finishes and how project buyers typically source it.",
    category: "Buying Guide",
    date: "2026-11-29",
    image: img("blog/what-is-nero-marquina-marble-hero.webp"),
    imageAlt:
      "Nero Marquina marble slabs with deep black surfaces and vivid white veining in a stone factory warehouse",
    ogImage: img("blog/what-is-nero-marquina-marble-og.jpg"),
    paragraphs: [
      "Nero Marquina marble is a deep black natural marble with vivid white veining, supplied as slabs, tiles, blocks and finished stonework for luxury interiors.",
    ],
    body: [
      {
        type: "p",
        html: "Nero Marquina marble is a deep black natural marble with vivid white veining. On this site it is the signature stone of the collection, specified for luxury interiors and architectural details, and supplied as slabs, tiles, blocks and fabricated pieces from the factory in Shuitou, Nan'an, Fujian.",
      },
      { type: "h2", text: "Color, veining and finish" },
      {
        type: "p",
        html: "The visual character of Nero Marquina marble comes from contrast: a dark field crossed by white veins that can be fine and quiet or bold and graphic. Some projects need a calmer surface for large floors or wall planes, while a feature wall, fireplace or island may call for stronger movement.",
      },
      {
        type: "p",
        html: "Finish changes how that contrast reads. A polished surface deepens the black and sharpens the veining, which is why polished material is common in luxury interiors. Honed, leathered or brushed finishes soften the reflection and can feel more at ease in bathrooms and residential floors. Bookmatched layouts can be prepared on request when a project needs a mirrored vein pattern.",
      },
      { type: "h2", text: "The formats buyers usually specify" },
      {
        type: "p",
        html: 'Buyers rarely purchase a marble in the abstract. They specify a format that fits the project stage. <a href="/products/nero-marquina-slabs/">Nero Marquina slabs</a> are selected in bundles for distributors, fabricators and project contractors, typically in 18mm, 20mm or 30mm thicknesses, with polished or honed finishes and export packing. <a href="/products/nero-marquina-tiles/">Cut-to-size tiles</a> are fabricated in standard or custom sizes for floors, bathrooms, wall cladding and retail interiors.',
      },
      {
        type: "p",
        html: '<a href="/products/nero-marquina-blocks/">Blocks</a> are discussed with processors and large-volume buyers who want upstream material control. Finished stonework includes <a href="/products/nero-marquina-countertops/">countertops and islands</a>, <a href="/products/nero-marquina-basin/">basins</a>, stairs, wall panels and other cut-to-size pieces made from drawings. The <a href="/products/nero-marquina-marble/">Nero Marquina marble</a> product page summarizes the material itself, including usual thickness options and finish range.',
      },
      {
        type: "image",
        src: img("blog/nero-marquina-marble-interior.webp"),
        alt: "Nero Marquina marble feature wall and table in a luxury interior, showing deep black stone with white veining",
      },
      { type: "h2", text: "Where Nero Marquina marble is used" },
      {
        type: "p",
        html: "The stone is chosen when a space needs a clear black field and white movement. Typical applications include feature walls, floors, bathrooms, fireplaces, hospitality interiors, kitchen islands, vanity tops and reception desks. Companion dramatic stones from the same factory, such as Grand Antique or St. Laurent, are sometimes used alongside it when a project needs a broader palette.",
      },
      { type: "h2", text: "How a factory order usually proceeds" },
      {
        type: "p",
        html: "A reliable purchase starts with the visual target, then the format, finish and thickness. For export slab orders, bundle photos, close-up surface images, packing details and loading confirmation help both the buyer and the factory. For fabricated pieces, CAD, PDF or clear dimensions are enough to begin a quote, after which material selection, edge detail and packing can be aligned before production.",
      },
      {
        type: "p",
        html: 'If you are comparing slabs for a specific project, see our guide to <a href="/blog/how-to-select-nero-marquina-slabs/">selecting Nero Marquina slabs</a>. For custom <a href="/products/category/finished-stonework/">finished stonework</a>, or to review current material, <a href="/contact/">contact the factory</a>.',
      },
    ],
    seoTitle: "What Is Nero Marquina Marble? | Black Marble with White Veins",
    seoDescription:
      "Nero Marquina marble is a deep black natural marble with vivid white veining. See how slabs, tiles, blocks and finished pieces are specified for luxury projects.",
  },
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
