// ── All site content, typed (single source) ────────────────────────
// Mirrors the future Sanity schema so moving to a CMS later needs no layout
// changes. Put real images in /public/images and reference like
// "/images/yaprak-01.jpg". Leave "" to show a dashed placeholder.

export type ImageBlock = { src: string; layout: "full" | "half"; caption?: string };
export type ProjectKind = "self-initiated" | "client" | "collaboration";
export type Discipline = "typography" | "pattern" | "brand" | "illustration";

export type Project = {
  slug: string;
  title: string;
  kind: ProjectKind;
  year?: string;
  client?: string;
  discipline: Discipline;
  cover: string;
  summary: string;
  description: string;
  blocks: ImageBlock[];
  featured?: boolean;
  date: string; // ISO (YYYY-MM-DD); newest sorts first
};

// Human-readable label for the project kind (shown as a small tag).
export const kindLabel: Record<ProjectKind, string> = {
  "self-initiated": "Self-initiated",
  client: "Client",
  collaboration: "Collaboration",
};

export const projects: Project[] = [
  {
    slug: "yaprak",
    title: "Yaprak",
    kind: "self-initiated",
    year: "2025",
    discipline: "pattern",
    cover: "",
    summary: "A self-initiated surface-pattern system drawn from Ottoman motif.",
    description:
      "Yaprak (“leaf”) is a self-initiated exploration of surface pattern — taking the rhythm of classical illumination and rebuilding it as a modern, repeatable system for ceramics, textiles and print. The showcase piece for the studio.",
    blocks: [
      { src: "", layout: "full", caption: "The core repeat" },
      { src: "", layout: "half" },
      { src: "", layout: "half" },
      { src: "", layout: "full", caption: "Applied to ceramic" },
      { src: "", layout: "half" },
      { src: "", layout: "half" },
    ],
    featured: true,
    date: "2025-09-01",
  },
  {
    slug: "mihrab-campaign",
    title: "Mihrab",
    kind: "client",
    year: "2025",
    client: "Mihrab",
    discipline: "typography",
    cover: "",
    summary: "A campaign built around original Arabic lettering.",
    description:
      "A seasonal brand campaign led by hand-drawn Arabic lettering, with a restrained editorial system around it so the letterforms always lead across poster, social and large-format.",
    blocks: [
      { src: "", layout: "full", caption: "Key visual" },
      { src: "", layout: "half" },
      { src: "", layout: "half" },
    ],
    featured: true,
    date: "2025-05-15",
  },
  {
    slug: "noor-identity",
    title: "Noor",
    kind: "client",
    year: "2024",
    client: "Noor Studio",
    discipline: "brand",
    cover: "",
    summary: "A calm, light-led bilingual identity for a wellbeing studio.",
    description:
      "Noor means light. The identity centres on a single luminous mark and a quiet palette, with a wordmark balancing Arabic and Latin with equal care.",
    blocks: [
      { src: "", layout: "half" },
      { src: "", layout: "half" },
      { src: "", layout: "full", caption: "Bilingual lockup" },
    ],
    featured: true,
    date: "2024-11-20",
  },
  {
    slug: "divan-editorial",
    title: "Divan",
    kind: "collaboration",
    year: "2024",
    client: "with Atlas Press",
    discipline: "typography",
    cover: "",
    summary: "A bilingual poetry anthology, set in collaboration with a small press.",
    description:
      "A poetry anthology running Arabic and English side by side. The grid gives each language its own voice while keeping the reading rhythm unified — a quiet study in bilingual typesetting.",
    blocks: [
      { src: "", layout: "full" },
      { src: "", layout: "half" },
      { src: "", layout: "half" },
    ],
    featured: false,
    date: "2024-03-10",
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
  tagline: "Contemporary design rooted in Islamic art, for luxury brands.",
  statement:
    "DesignzbyZak is a studio working where the classical Islamic arts meet a contemporary eye — surface pattern, typography and Arabic calligraphy for the brands that shape how people live and gift.",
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
    href: "/portfolio",
  },
  {
    key: "campaigns",
    title: "Brand campaigns",
    blurb:
      "Campaign art direction led by original Arabic lettering — distinctive, ownable, built to scale.",
    images: ["", ""],
    ratio: "16/9",
    href: "/portfolio/mihrab-campaign",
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
    href: "/portfolio/yaprak",
  },
  {
    key: "identity",
    title: "Brand identity",
    blurb:
      "Logos, wordmarks and full visual systems — bilingual by default, balancing Arabic and Latin with equal care.",
    images: [""],
    ratio: "4/5",
    href: "/portfolio",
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
