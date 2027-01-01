// ── All site content, typed (single source) ────────────────────────
// Mirrors the future Sanity schema so moving to a CMS later needs no layout
// changes. Put real images in /public/images and reference like
// "/images/yaprak-01.jpg". Leave "" to show a dashed placeholder.

// A single image in a project gallery — full-width, or half (two side by side).
export type ProjectImage = { src: string; layout: "full" | "half"; caption?: string };

// A step in the "making" sequence (sketch → tile → colourways).
export type ProcessStep = { src: string; caption?: string };

// How a project reads on its page (controls which blocks render).
export type ProjectType = "Collection" | "Spaces" | "Identity";

// The Work categories (also the Work-page filters). Lettering and Identity are
// independent; Art lives on the separate Art page, not in the Work filters.
export type ProjectCategory = "Pattern" | "Lettering" | "Identity" | "Packaging";
export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Pattern",
  "Lettering",
  "Identity",
  "Packaging",
];

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  projectType: ProjectType; // controls which page blocks render
  services: string[]; // service labels this project belongs to (SERVICE_OPTIONS titles)
  accent: string; // hex accent colour for this project's page
  concept?: boolean; // true → show a "Concept" label
  client: string; // empty for concept work
  year: string;
  role: string; // e.g. "Pattern & surface design"
  whereUsed: string; // e.g. "Counter, wall panels, menus"
  cover: string;
  summary: string; // one-line outcome, for the Work grid + under the title
  brief: string; // 2–3 lines: the problem / the idea
  story: string; // legacy paragraph (older projects)
  process: ProcessStep[]; // the making — sketch → tile → colourways
  images: ProjectImage[]; // where it's used — editorial mix of full + half
  // Collection-only
  repeatTile: string; // the flat repeat
  colourways: string[]; // same pattern in 2–3 palettes
  spec: string; // e.g. "53 cm half-drop · 2 colourways"
  availableToLicense?: boolean;
  ctaLabel: string; // e.g. "Commission this" / "License this collection"
  order: number; // manual order (lower = first)
  featured?: boolean; // show on the home selected-work grid
};

export const projects: Project[] = [
  {
    slug: "nafha",
    title: "NAFḤA",
    category: "Identity",
    services: ["Brand identity", "Collaborations"],
    accent: "#9A6B3F", // smoked amber
    concept: true,
    cover: "",
    summary: "Bilingual identity for a London house of pure perfume oils.",
    projectType: "Identity",
    client: "",
    year: "",
    role: "Brand identity & bespoke lettering",
    whereUsed: "",
    brief: "",
    process: [],
    repeatTile: "",
    colourways: [],
    spec: "",
    ctaLabel: "Enquire",
    story:
      "A London house of pure perfume oils, blending oud, amber and musk the old way — in oil and without alcohol — for people who want the depth of Arabian perfumery without the noise. The identity is built on a hand-drawn Arabic نَفْحَة, the ḥā held at its centre like the curve of a breath, with a letter-born pattern that drifts and interlocks like a trail of scent.",
    images: [
      { src: "", layout: "full", caption: "Bilingual wordmark lockup" },
      { src: "", layout: "half" },
      { src: "", layout: "half" },
      { src: "", layout: "full", caption: "Pattern from the letters" },
      { src: "", layout: "half" },
      { src: "", layout: "half" },
      { src: "", layout: "full", caption: "Flacon label & gift box" },
    ],
    order: 1,
    featured: true,
  },
  {
    slug: "yaprak",
    title: "Yaprak",
    category: "Pattern",
    services: ["Licensing & commissions", "Spaces"],
    accent: "#6B7A5A", // leaf green
    cover: "",
    summary: "A self-initiated surface-pattern system drawn from Ottoman motif.",
    projectType: "Collection",
    client: "",
    year: "",
    role: "Pattern & surface design",
    whereUsed: "",
    brief: "",
    process: [],
    repeatTile: "",
    colourways: [],
    spec: "",
    availableToLicense: true,
    ctaLabel: "License this collection",
    story:
      "Yaprak (“leaf”) takes the rhythm of classical illumination and rebuilds it as a modern, repeatable system for ceramics, textiles and print — the showcase piece for the studio.",
    images: [
      { src: "", layout: "full", caption: "The core repeat" },
      { src: "", layout: "half" },
      { src: "", layout: "half" },
      { src: "", layout: "full", caption: "Applied to ceramic" },
    ],
    order: 2,
    featured: true,
  },
  {
    slug: "mihrab",
    title: "Mihrab",
    category: "Lettering",
    services: ["Collaborations"],
    accent: "#7A4A3A", // terracotta
    cover: "",
    summary: "A campaign built around original Arabic lettering.",
    projectType: "Identity",
    client: "",
    year: "",
    role: "Lettering & art direction",
    whereUsed: "",
    brief: "",
    process: [],
    repeatTile: "",
    colourways: [],
    spec: "",
    ctaLabel: "Enquire",
    story:
      "A seasonal brand campaign led by hand-drawn Arabic lettering, with a restrained editorial system around it so the letterforms always lead — across poster, social and large-format.",
    images: [
      { src: "", layout: "full", caption: "Key visual" },
      { src: "", layout: "half" },
      { src: "", layout: "half" },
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
  subLine: string; // optional smaller line beneath
  selectedWork: Project[]; // [] → fall back to featured projects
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
  positioningLine: "Contemporary Islamic art.",
  subLine: "Arabic typography and surface pattern for luxury brands and interiors.",
  selectedWork: [],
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

// ── Services — tiles (home priority + full Services page) ───────────
// Each service links through to /work?service=<slug>. The `services` tag on
// projects stores the TITLE (label); SERVICE_OPTIONS maps slug ↔ label.
export type Service = {
  slug: string;
  title: string;
  blurb: string; // short line on the tile
  intro: string; // paragraph at the top of the service's own page
  ctaLabel: string; // button label ("" → no button)
  ctaLink: string; // where the button goes
  image: string; // "" → placeholder
  order: number;
  priorityOnHome: boolean;
};

// Canonical slug ↔ label map. Project.services stores the `title` values; the
// Work page resolves a ?service=<slug> back to its label with this.
export const SERVICE_OPTIONS: { slug: string; title: string }[] = [
  { slug: "collaborations", title: "Collaborations" },
  { slug: "spaces", title: "Spaces" },
  { slug: "licensing-commissions", title: "Licensing & commissions" },
  { slug: "brand-identity", title: "Brand identity" },
];

export const fallbackServices: Service[] = [
  {
    slug: "collaborations",
    title: "Collaborations",
    blurb: "Named, limited and seasonal editions for luxury houses.",
    intro:
      "Limited editions and seasonal collections with luxury houses: Arabic lettering and pattern made for your brand, from product and packaging to the campaign.",
    ctaLabel: "Now booking Ramadan & Eid 2027",
    ctaLink: "/contact?type=Collaboration",
    image: "",
    order: 1,
    priorityOnHome: true,
  },
  {
    slug: "spaces",
    title: "Spaces",
    blurb: "Commissioned artworks, murals and bespoke pattern for interiors.",
    intro:
      "Commissioned artworks, murals and bespoke surface pattern for interiors — lettering and pattern made for the room and the brand it belongs to.",
    ctaLabel: "Discuss a space",
    ctaLink: "/contact?type=Space / commission",
    image: "",
    order: 2,
    priorityOnHome: true,
  },
  {
    slug: "licensing-commissions",
    title: "Licensing & commissions",
    blurb: "Pattern and lettering licensed from collections or drawn to brief.",
    intro:
      "Pattern and lettering licensed from the studio’s collections, or drawn to brief for your product, packaging and print.",
    ctaLabel: "Enquire about licensing",
    ctaLink: "/contact?type=Licensing",
    image: "",
    order: 3,
    priorityOnHome: true,
  },
  {
    slug: "brand-identity",
    title: "Brand identity",
    blurb: "Arabic and bilingual logotypes and lettering, drawn by hand.",
    intro:
      "Arabic and bilingual logotypes, wordmarks and bespoke lettering, drawn by hand — a brand identity rooted in the classical arts.",
    ctaLabel: "Start an identity",
    ctaLink: "/contact?type=Brand identity",
    image: "",
    order: 4,
    priorityOnHome: false,
  },
];

// ── Shared SEO shape (per page) ─────────────────────────────────────
export type Seo = { title: string; description: string; shareImage: string };

// ── Work page (intro + SEO) ─────────────────────────────────────────
export type WorkPage = { eyebrow: string; heading: string; intro: string; seo: Seo };
export const fallbackWorkPage: WorkPage = {
  eyebrow: "Work",
  heading: "Selected work",
  intro: "Pattern, lettering and identity for interiors, hospitality and brands.",
  seo: {
    title: "Work",
    description: "Selected projects — pattern, lettering & identity, packaging and art.",
    shareImage: "",
  },
};

// ── Contact page (intro, form options, messages, SEO) ───────────────
export type ContactPage = {
  eyebrow: string;
  heading: string;
  intro: string;
  projectTypes: string[];
  budgetOptions: string[];
  timelineOptions: string[];
  privacyLine: string;
  successHeading: string;
  successMessage: string;
  seo: Seo;
};
export const fallbackContactPage: ContactPage = {
  eyebrow: "Contact",
  heading: "Let’s talk.",
  intro:
    "A brand project, a calligraphy commission, or something else entirely — tell me a little and I’ll be in touch.",
  projectTypes: [
    "Collaboration",
    "Space / commission",
    "Licensing",
    "Brand identity",
    "Other",
  ],
  budgetOptions: ["Under £1k", "£1k – £2.5k", "£2.5k – £5k", "£5k+", "Not set yet"],
  timelineOptions: [],
  privacyLine: "Your details are only used to reply to your enquiry and are never shared.",
  successHeading: "Thank you.",
  successMessage: "I’ll reply within 3 working days.",
  seo: {
    title: "Contact",
    description: "Enquire about a brand project, a calligraphy commission, or something else.",
    shareImage: "",
  },
};

// ── Footer ──────────────────────────────────────────────────────────
export type FooterSocial = { label: string; url: string };
export type FooterContent = {
  blurb: string;
  email: string;
  location: string;
  socials: FooterSocial[];
  copyrightName: string;
};
export const fallbackFooter: FooterContent = {
  blurb: "Calligrapher, artist and designer.",
  email: "hello@designzbyzak.com",
  location: "United Kingdom",
  socials: [{ label: "Instagram", url: "https://instagram.com/designzbyzak" }],
  copyrightName: "designzbyzak",
};

// ── Privacy policy ──────────────────────────────────────────────────
// body is Portable Text (array of blocks); rendered to paragraphs.
export type PrivacyPage = { heading: string; body: unknown[]; seo: Seo };
export const fallbackPrivacyPage: PrivacyPage = {
  heading: "Privacy policy",
  body: [],
  seo: { title: "Privacy policy", description: "How this site handles your details.", shareImage: "" },
};

// ── 404 page ────────────────────────────────────────────────────────
export type NotFoundPage = { heading: string; text: string; buttonText: string; buttonUrl: string };
export const fallbackNotFoundPage: NotFoundPage = {
  heading: "Page not found",
  text: "The page you’re looking for doesn’t exist or has moved.",
  buttonText: "Back home",
  buttonUrl: "/",
};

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

export type ArtPage = {
  heading: string;
  intro: string;
  commissionsTitle: string;
  commissionsText: string;
  commissionsButtonText: string;
  commissionsButtonUrl: string;
  seo: Seo;
};

export const fallbackArtPage: ArtPage = {
  heading: "Original artwork",
  intro:
    "Arabic calligraphy and letter-led pieces — original works, collections and bespoke commissions, each made by hand.",
  commissionsTitle: "Commission a piece",
  commissionsText:
    "Names, verses and bespoke compositions, written by hand for your home or as a gift. Tell me what you have in mind and I’ll guide you through it.",
  commissionsButtonText: "Commission a piece",
  commissionsButtonUrl: "/contact",
  seo: {
    title: "Art",
    description: "Original Arabic calligraphy and artwork — collections, individual works and commissions.",
    shareImage: "",
  },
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

// The Live page itself — hero, intro, a "How it works" trio, button + SEO.
export type HowItWorksStep = { title: string; text: string };
export type LivePage = {
  heroImage: string;
  heading: string;
  intro: string;
  ctaText: string;
  howItWorks: HowItWorksStep[];
  seo: Seo;
};

export const fallbackLivePage: LivePage = {
  heroImage: "",
  heading: "A hand at the table, in the moment.",
  intro:
    "Live Arabic calligraphy and personalisation — names and messages written by hand, there and then, for brand launches, store events, corporate iftars and weddings.",
  ctaText: "Enquire for your event",
  howItWorks: [
    {
      title: "Tell us about your event",
      text: "Share the date, place and the feel you’re after, and roughly how many guests.",
    },
    {
      title: "We plan the detail",
      text: "What’s written, the materials and the set-up — tailored to your brand or occasion.",
    },
    {
      title: "On the day",
      text: "Guests’ names and messages are written live in Arabic — a keepsake they take home.",
    },
  ],
  seo: {
    title: "Live calligraphy",
    description:
      "Live Arabic calligraphy and personalisation for brand launches, store events, corporate iftars and weddings.",
    shareImage: "",
  },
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
  founderPortrait: "",
  valuesLine: "Craft, heritage and lasting design — made by hand, built to last.",
  workHeading: "Craft, heritage and lasting design.",
  workText:
    "designzbyzak partners with brands that value craft, heritage and lasting design, through commissions, collaborations and licensing.",
  seo: {
    title: "Studio",
    description:
      "designzbyzak is a design studio creating luxury surface pattern, typography and Arabic calligraphy for interiors, textiles and brands, rooted in the classical Islamic arts.",
    shareImage: "",
  },
};
