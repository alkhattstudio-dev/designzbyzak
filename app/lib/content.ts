// ── All site content, typed (single source) ────────────────────────
// Mirrors the future Sanity schema so moving to a CMS later needs no layout
// changes. Put real images in /public/images and reference like
// "/images/yaprak-01.jpg". Leave "" to show a dashed placeholder.

// A single image in a project story — full-width, or paired side by side.
export type ProjectImage = { src: string; layout: "full" | "pair"; caption?: string };

// The four work categories (also the Work-page filters).
export type ProjectCategory = "Pattern" | "Lettering & identity" | "Packaging" | "Art";
export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Pattern",
  "Lettering & identity",
  "Packaging",
  "Art",
];

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  accent: string; // hex accent colour for this project's page
  concept?: boolean; // true → show a "Concept" label
  cover: string;
  summary: string; // one-line, for the Work grid
  story: string; // one short paragraph on the project page
  images: ProjectImage[]; // editorial mix of full + pairs
  order: number; // manual order (lower = first)
  featured?: boolean; // show on the home selected-work grid
};

export const projects: Project[] = [
  {
    slug: "nafha",
    title: "NAFḤA",
    category: "Lettering & identity",
    accent: "#9A6B3F", // smoked amber
    concept: true,
    cover: "",
    summary: "Bilingual identity for a London house of pure perfume oils.",
    story:
      "A London house of pure perfume oils, blending oud, amber and musk the old way — in oil and without alcohol — for people who want the depth of Arabian perfumery without the noise. The identity is built on a hand-drawn Arabic نَفْحَة, the ḥā held at its centre like the curve of a breath, with a letter-born pattern that drifts and interlocks like a trail of scent.",
    images: [
      { src: "", layout: "full", caption: "Bilingual wordmark lockup" },
      { src: "", layout: "pair" },
      { src: "", layout: "pair" },
      { src: "", layout: "full", caption: "Pattern from the letters" },
      { src: "", layout: "pair" },
      { src: "", layout: "pair" },
      { src: "", layout: "full", caption: "Flacon label & gift box" },
    ],
    order: 1,
    featured: true,
  },
  {
    slug: "yaprak",
    title: "Yaprak",
    category: "Pattern",
    accent: "#6B7A5A", // leaf green
    cover: "",
    summary: "A self-initiated surface-pattern system drawn from Ottoman motif.",
    story:
      "Yaprak (“leaf”) takes the rhythm of classical illumination and rebuilds it as a modern, repeatable system for ceramics, textiles and print — the showcase piece for the studio.",
    images: [
      { src: "", layout: "full", caption: "The core repeat" },
      { src: "", layout: "pair" },
      { src: "", layout: "pair" },
      { src: "", layout: "full", caption: "Applied to ceramic" },
    ],
    order: 2,
    featured: true,
  },
  {
    slug: "mihrab",
    title: "Mihrab",
    category: "Lettering & identity",
    accent: "#7A4A3A", // terracotta
    cover: "",
    summary: "A campaign built around original Arabic lettering.",
    story:
      "A seasonal brand campaign led by hand-drawn Arabic lettering, with a restrained editorial system around it so the letterforms always lead — across poster, social and large-format.",
    images: [
      { src: "", layout: "full", caption: "Key visual" },
      { src: "", layout: "pair" },
      { src: "", layout: "pair" },
    ],
    order: 3,
    featured: true,
  },
];

// The Homepage (from the single "Homepage" document in Sanity). One document
// controls every block; empty images/refs fall back to the built-in content
// below, so the page always renders. Resolved shape used by the page:
export type Homepage = {
  heroMediaType: "image" | "video";
  heroImage: string; // "" → static /images/hero.jpg
  heroAlt: string;
  heroVideo: string; // "" → no video
  heroPoster: string;
  positioningLine: string; // hero line under the name
  services: Service[]; // [] → fall back to all Services
  selectedWork: Project[]; // [] → fall back to featured projects
  breakImage: string; // "" → placeholder
  breakAlt: string;
  breakCaption: string;
  liveEvent: LiveEvent | null; // null → fall back to latest event
  liveHeading: string;
  liveText: string;
  liveButtonText: string;
  studioStatement: string; // the italic line
  ctaParagraph: string;
  ctaButtonText: string;
  ctaButtonLink: string;
  seoTitle: string;
  seoDescription: string;
  shareImage: string;
};

export const fallbackHomepage: Homepage = {
  heroMediaType: "image",
  heroImage: "",
  heroAlt: "Typography piece by DesignzbyZak",
  heroVideo: "",
  heroPoster: "",
  positioningLine:
    "Contemporary Islamic art: pattern and Arabic lettering for interiors, hospitality and brands.",
  services: [],
  selectedWork: [],
  breakImage: "",
  breakAlt: "",
  breakCaption: "",
  liveEvent: null,
  liveHeading: "A hand at the table, in the moment.",
  liveText:
    "Live Arabic calligraphy and personalisation — names and messages written by hand, there and then — for brand launches, store events, corporate iftars and weddings.",
  liveButtonText: "Book for events",
  studioStatement:
    "DesignzbyZak is a studio working where the classical Islamic arts meet a contemporary eye — surface pattern, Arabic lettering and live calligraphy for the brands and spaces that value craft.",
  ctaParagraph: "Have a project, a commission or an event in mind?",
  ctaButtonText: "Start a project",
  ctaButtonLink: "/contact",
  seoTitle: "DesignzbyZak — Contemporary Islamic art, pattern & Arabic lettering",
  seoDescription:
    "Surface pattern, Arabic lettering and live calligraphy for interiors, hospitality and brands.",
  shareImage: "",
};

// ── Services (homepage) — the three numbered service blocks ─────────
export type Service = {
  number: string;
  title: string;
  description: string;
  image: string; // "" → placeholder
  link: string;
};

export const fallbackServices: Service[] = [
  {
    number: "01",
    title: "Pattern",
    description: "Surface pattern and motif systems for textiles, interiors and packaging.",
    image: "",
    link: "/work",
  },
  {
    number: "02",
    title: "Lettering & identity",
    description: "Arabic lettering, wordmarks and full bilingual brand identities.",
    image: "",
    link: "/work",
  },
  {
    number: "03",
    title: "Live calligraphy",
    description: "Live calligraphy and personalisation for launches, store events and weddings.",
    image: "",
    link: "/live",
  },
];

// ── Art system: collections + artworks ──────────────────────────────
export type ArtImage = { src: string; alt?: string };

export type Artwork = {
  slug: string;
  title: string;
  arabic?: string;
  meaning?: string;
  collectionSlug?: string; // set when category is "Collection"
  category: "Original" | "Collection" | "Commission"; // the tab it shows under
  medium?: string;
  size?: string;
  year?: string;
  availability?: string; // Available / Enquire / Sold / Private collection
  images: ArtImage[]; // flat artwork first, then mockups
  sacredText?: boolean; // true → show only the flat artwork, no mockups
};

export type Collection = {
  slug: string;
  title: string;
  arabicTitle?: string;
  story?: string;
  cover: string;
  year?: string;
};

export type ArtPage = { heading: string; intro: string };

export const fallbackArtPage: ArtPage = {
  heading: "Original artwork",
  intro:
    "Arabic calligraphy and letter-led pieces — original works, collections and bespoke commissions, each made by hand.",
};

export const fallbackCollections: Collection[] = [
  {
    slug: "the-awakening",
    title: "The Awakening",
    arabicTitle: "",
    story:
      "An ongoing series exploring movement and light in the Arabic letterform — large-scale works where script becomes gesture.",
    cover: "",
    year: "2025",
  },
];

export const fallbackArtworks: Artwork[] = [
  {
    slug: "awakening-i",
    title: "The Awakening I",
    meaning: "Movement and light in the letterform.",
    category: "Collection",
    collectionSlug: "the-awakening",
    medium: "Ink on paper",
    size: "50 × 70 cm",
    year: "2025",
    availability: "Available",
    images: [{ src: "" }],
  },
  {
    slug: "awakening-ii",
    title: "The Awakening II",
    category: "Collection",
    collectionSlug: "the-awakening",
    medium: "Ink on paper",
    year: "2025",
    availability: "Sold",
    images: [{ src: "" }],
  },
  {
    slug: "thuluth-study",
    title: "Thuluth study",
    meaning: "Classical script, composed by hand.",
    category: "Original",
    medium: "Ink & gold",
    year: "2024",
    availability: "Enquire",
    images: [{ src: "" }],
  },
  {
    slug: "name-commission",
    title: "Name commission",
    meaning: "A family name, rendered for a home.",
    category: "Commission",
    availability: "Private collection",
    images: [{ src: "" }],
  },
];

// ── Live calligraphy events (each opens as its own page) ────────────
export type LiveEvent = {
  slug: string;
  title: string;
  cover: string; // card image
  description?: string;
  images: string[]; // gallery on the event page
  video?: string;
};

export const fallbackLiveEvents: LiveEvent[] = [
  {
    slug: "store-launch",
    title: "Store launch",
    cover: "",
    description: "Live personalisation at a flagship opening — names written for guests as they arrived.",
    images: ["", ""],
  },
  {
    slug: "corporate-iftar",
    title: "Corporate iftar",
    cover: "",
    description: "Names and short duʿāʾ written by hand for guests at a Ramadan dinner.",
    images: ["", ""],
  },
];

// The Live page itself — hero image + editable intro text.
export type LivePage = { heroImage: string; heading: string; intro: string };

export const fallbackLivePage: LivePage = {
  heroImage: "",
  heading: "A hand at the table, in the moment.",
  intro:
    "Live Arabic calligraphy and personalisation — names and messages written by hand, there and then, for brand launches, store events, corporate iftars and weddings.",
};

// ── About ───────────────────────────────────────────────────────────
// Editable in Sanity (the "About page" document). The founder paragraph is
// split around the inline link so "Al Khatt Studio" stays a working link.
export const about = {
  tagline: "Pattern, lettering and calligraphy, rooted in Islamic art.",
  studioIntro: `designzbyzak is a design studio creating luxury surface pattern, typography and Arabic calligraphy for interiors, textiles and the brands that shape how people live and gift.

Every piece is built on the foundations of the classical Islamic arts: the proportions of the written letter, the ornament of tezhip illumination and the order of geometric pattern. The studio works from these foundations rather than from trends, translating them into contemporary design for interiors, textiles and packaging.

From interiors to packaging and campaigns, the studio offers pattern, lettering and calligraphy shaped to each brand and each surface.`,
  founderHeading: "Meet Zakariyya",
  founderTextBefore:
    "designzbyzak was founded by Zakariyya, an Arabic calligrapher, artist and designer based in the UK, whose practice brings years of study in classical Arabic calligraphy into contemporary design. He is also the founder of ",
  linkLabel: "Al Khatt Studio",
  linkUrl: "https://alkhattstudio.com",
  founderTextAfter: ", devoted to teaching and preserving the traditional Islamic arts.",
  workHeading: "Craft, heritage and lasting design.",
  workText:
    "designzbyzak partners with brands that value craft, heritage and lasting design, through commissions, collaborations and licensing.",
};
