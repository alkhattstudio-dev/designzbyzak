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

// Home hero / site-wide bits (from the "Site settings" document in Sanity).
export type SiteSettings = {
  heroImage: string; // "" → dashed placeholder
  tagline: string;
  statement: string;
};

export const fallbackSiteSettings: SiteSettings = {
  heroImage: "",
  tagline: "Contemporary Islamic art: pattern and Arabic lettering for interiors, hospitality and brands.",
  statement:
    "DesignzbyZak is a studio working where the classical Islamic arts meet a contemporary eye — surface pattern, Arabic lettering and live calligraphy for the brands and spaces that value craft.",
};

// ── For brands: six stacked sections, in this fixed order ───────────
export type BrandSectionData = {
  key: string;
  title: string;
  blurb: string;
  images: string[];
  ratio: string; // "4/5" or "16/9"
  href: string;
};

export const forBrands: BrandSectionData[] = [
  {
    key: "interiors",
    title: "Interiors & installations",
    blurb:
      "Large-scale calligraphy and pattern for walls, screens and spaces — artwork that turns a room into an experience.",
    images: ["", ""],
    ratio: "16/9",
    href: "/artworks",
  },
  {
    key: "collaborations",
    title: "Collaborations & objects",
    blurb: "Limited-run objects and product collaborations — lettering and motif on things people keep.",
    images: [""],
    ratio: "4/5",
    href: "/work",
  },
  {
    key: "campaigns",
    title: "Brand campaigns",
    blurb:
      "Campaign art direction led by original Arabic lettering — distinctive, ownable, built to scale.",
    images: ["", ""],
    ratio: "16/9",
    href: "/work/mihrab",
  },
  {
    key: "live",
    title: "Live experiences",
    blurb:
      "Live calligraphy, events and on-the-spot personalisation — a memorable, hand-made moment for guests.",
    images: [""],
    ratio: "4/5",
    href: "/contact",
  },
  {
    key: "surface",
    title: "Surface pattern & illustration",
    blurb:
      "Repeatable pattern and illustration systems for textiles, packaging and print — motif with range.",
    images: ["", ""],
    ratio: "16/9",
    href: "/work/yaprak",
  },
  {
    key: "identity",
    title: "Brand identity",
    blurb:
      "Logos, wordmarks and full visual systems — bilingual by default, balancing Arabic and Latin with equal care.",
    images: [""],
    ratio: "4/5",
    href: "/work",
  },
];

// ── Artworks: collections, each containing pieces ───────────────────
export type ArtworkPiece = {
  title: string;
  meta?: string;
  description?: string;
  src: string; // "" → placeholder
  ratio: string;
};

export type Collection = {
  slug: string;
  title: string;
  intro: string;
  cover: string; // "" → placeholder
  featured?: boolean;
  ctaLabel?: string;
  ctaHref?: string;
  pieces: ArtworkPiece[];
};

export const fallbackCollections: Collection[] = [
  {
    slug: "the-awakening",
    title: "The Awakening",
    intro:
      "An ongoing series exploring movement and light in the Arabic letterform — large-scale works where script becomes gesture.",
    cover: "",
    featured: true,
    pieces: [
      { title: "Awakening I", src: "", ratio: "4/5" },
      { title: "Awakening II", src: "", ratio: "4/5" },
      { title: "Awakening III", src: "", ratio: "4/5" },
    ],
  },
  {
    slug: "traditional-calligraphy",
    title: "Traditional calligraphy",
    intro: "Classical scripts, composed and rendered in the traditional manner.",
    cover: "",
    pieces: [
      { title: "Thuluth composition", meta: "Ink on paper", src: "", ratio: "4/5" },
      { title: "Diwani panel", meta: "Ink & gold", src: "", ratio: "4/5" },
      { title: "Naskh study", meta: "Ink on paper", src: "", ratio: "4/5" },
    ],
  },
  {
    slug: "commissions",
    title: "Commissions",
    intro:
      "Bespoke pieces for people and spaces — names, verses and dedications, rendered by hand.",
    cover: "",
    ctaLabel: "Commission a piece",
    ctaHref: "/contact",
    pieces: [
      { title: "Commission I", src: "", ratio: "4/5" },
      { title: "Commission II", src: "", ratio: "4/5" },
    ],
  },
  {
    slug: "studies",
    title: "Studies",
    intro: "Experimental and typographic pieces — quieter work, left a little rough.",
    cover: "",
    pieces: [
      { title: "Letter study I", src: "", ratio: "4/5" },
      { title: "Negative space", src: "", ratio: "4/5" },
    ],
  },
];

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
