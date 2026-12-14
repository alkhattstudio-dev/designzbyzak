// Server-side data access. Each function queries Sanity and, if Sanity has
// nothing yet (or errors), returns the placeholder data from content.ts — so
// the site always renders, before and during content entry.
import { sanityClient, imageUrl } from "./sanity";
import {
  Project,
  Service,
  Artwork,
  Collection,
  ArtPage,
  LiveEvent,
  LivePage,
  SiteSettings,
  projects as fallbackProjects,
  fallbackServices,
  fallbackArtworks,
  fallbackCollections,
  fallbackArtPage,
  fallbackLiveEvents,
  fallbackLivePage,
  about as fallbackAbout,
  fallbackSiteSettings,
} from "./content";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Raw = any;

async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch {
    return fallback;
  }
}

const PROJECT_FIELDS = `
  "slug": slug.current, title, category, accent, concept,
  summary, story, order, featured,
  cover, images[]{image, layout, caption}
`;

function mapProject(d: Raw): Project {
  return {
    slug: d.slug,
    title: d.title,
    category: d.category,
    accent: d.accent || "#B0884E",
    concept: !!d.concept,
    summary: d.summary ?? "",
    story: d.story ?? "",
    order: typeof d.order === "number" ? d.order : 999,
    featured: !!d.featured,
    cover: imageUrl(d.cover, 1400),
    images: (d.images ?? []).map((b: Raw) => ({
      src: imageUrl(b.image, b.layout === "full" ? 1800 : 1000),
      layout: b.layout === "pair" ? "pair" : "full",
      caption: b.caption ?? undefined,
    })),
  };
}

const sortedFallback = [...fallbackProjects].sort((a, b) => a.order - b.order);

export async function getAllProjects(): Promise<Project[]> {
  return safe(async () => {
    const data: Raw[] = await sanityClient.fetch(
      `*[_type=="project"]|order(order asc){${PROJECT_FIELDS}}`
    );
    return data && data.length ? data.map(mapProject) : sortedFallback;
  }, sortedFallback);
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const all = await getAllProjects();
  return all.filter((p) => p.featured);
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const fb = fallbackProjects.find((p) => p.slug === slug) ?? null;
  return safe(async () => {
    const d: Raw = await sanityClient.fetch(
      `*[_type=="project" && slug.current==$slug][0]{${PROJECT_FIELDS}}`,
      { slug }
    );
    return d ? mapProject(d) : fb;
  }, fb);
}

export async function getAdjacent(slug: string) {
  const list = await getAllProjects();
  const i = list.findIndex((p) => p.slug === slug);
  if (i === -1) return { prev: undefined, next: undefined };
  return {
    prev: list[(i - 1 + list.length) % list.length],
    next: list[(i + 1) % list.length],
  };
}

// The three numbered services (home + Services page). Stored under the
// "brandSection" type (titled "Services (homepage)" in the Studio).
export async function getServices(): Promise<Service[]> {
  return safe(async () => {
    const data: Raw[] = await sanityClient.fetch(
      `*[_type=="brandSection"]|order(number asc){ number, title, description, link, image }`
    );
    if (!data || !data.length) return fallbackServices;
    return data.map((d: Raw) => ({
      number: d.number ?? "",
      title: d.title,
      description: d.description ?? "",
      link: d.link ?? "/work",
      image: imageUrl(d.image, 1200),
    }));
  }, fallbackServices);
}

const ARTWORK_FIELDS = `
  "slug": slug.current, title, arabic, meaning, category, medium, size, year,
  availability, sacredText, "collectionSlug": collection->slug.current,
  images[]{image, alt}
`;

function mapArtwork(d: Raw): Artwork {
  return {
    slug: d.slug,
    title: d.title,
    arabic: d.arabic ?? undefined,
    meaning: d.meaning ?? undefined,
    collectionSlug: d.collectionSlug ?? undefined,
    category: d.category ?? "Original",
    medium: d.medium ?? undefined,
    size: d.size ?? undefined,
    year: d.year ?? undefined,
    availability: d.availability ?? undefined,
    sacredText: !!d.sacredText,
    images: (d.images ?? []).map((i: Raw) => ({ src: imageUrl(i.image, 1600), alt: i.alt ?? undefined })),
  };
}

// All artworks (for the Art grid + filters).
export async function getArtworks(): Promise<Artwork[]> {
  return safe(async () => {
    const data: Raw[] = await sanityClient.fetch(
      `*[_type=="artwork"]|order(order asc){${ARTWORK_FIELDS}}`
    );
    return data && data.length ? data.map(mapArtwork) : fallbackArtworks;
  }, fallbackArtworks);
}

// A single artwork (detail page).
export async function getArtwork(slug: string): Promise<Artwork | null> {
  const fb = fallbackArtworks.find((a) => a.slug === slug) ?? null;
  return safe(async () => {
    const d: Raw = await sanityClient.fetch(
      `*[_type=="artwork" && slug.current==$slug][0]{${ARTWORK_FIELDS}}`,
      { slug }
    );
    return d ? mapArtwork(d) : fb;
  }, fb);
}

const COLLECTION_FIELDS = `"slug": slug.current, title, arabicTitle, story, year, cover`;

// All collections (for the Collections tab).
export async function getCollections(): Promise<Collection[]> {
  return safe(async () => {
    const data: Raw[] = await sanityClient.fetch(
      `*[_type=="collection"]|order(order asc){${COLLECTION_FIELDS}}`
    );
    if (!data || !data.length) return fallbackCollections;
    return data.map((d: Raw) => ({
      slug: d.slug,
      title: d.title,
      arabicTitle: d.arabicTitle ?? undefined,
      story: d.story ?? undefined,
      year: d.year ?? undefined,
      cover: imageUrl(d.cover, 1400),
    }));
  }, fallbackCollections);
}

// A single collection + its artworks (collection page).
export async function getCollection(slug: string): Promise<{ collection: Collection; works: Artwork[] } | null> {
  const fbCol = fallbackCollections.find((c) => c.slug === slug) ?? null;
  const fb = fbCol
    ? { collection: fbCol, works: fallbackArtworks.filter((a) => a.collectionSlug === slug) }
    : null;
  return safe(async () => {
    const d: Raw = await sanityClient.fetch(
      `*[_type=="collection" && slug.current==$slug][0]{
        ${COLLECTION_FIELDS},
        "works": *[_type=="artwork" && references(^._id)]|order(order asc){${ARTWORK_FIELDS}}
      }`,
      { slug }
    );
    if (!d) return fb;
    return {
      collection: {
        slug: d.slug,
        title: d.title,
        arabicTitle: d.arabicTitle ?? undefined,
        story: d.story ?? undefined,
        year: d.year ?? undefined,
        cover: imageUrl(d.cover, 1600),
      },
      works: (d.works ?? []).map(mapArtwork),
    };
  }, fb);
}

// The Art page text.
export async function getArtPage(): Promise<ArtPage> {
  return safe(async () => {
    const d: Raw = await sanityClient.fetch(`*[_type=="artPage"][0]{ heading, intro }`);
    if (!d) return fallbackArtPage;
    return { heading: d.heading ?? fallbackArtPage.heading, intro: d.intro ?? fallbackArtPage.intro };
  }, fallbackArtPage);
}

// Live-calligraphy events — list of cards for the Live page.
export async function getLiveEvents(): Promise<LiveEvent[]> {
  return safe(async () => {
    const data: Raw[] = await sanityClient.fetch(
      `*[_type=="liveEvent"]|order(order asc){ "slug": slug.current, title, description, cover }`
    );
    if (!data || !data.length) return fallbackLiveEvents;
    return data.map((d: Raw) => ({
      slug: d.slug,
      title: d.title,
      description: d.description ?? undefined,
      cover: imageUrl(d.cover, 1200),
      images: [],
    }));
  }, fallbackLiveEvents);
}

// A single event (its gallery + video) for /live/[slug].
export async function getLiveEvent(slug: string): Promise<LiveEvent | null> {
  const fb = fallbackLiveEvents.find((e) => e.slug === slug) ?? null;
  return safe(async () => {
    const d: Raw = await sanityClient.fetch(
      `*[_type=="liveEvent" && slug.current==$slug][0]{
        "slug": slug.current, title, description, video, cover, images
      }`,
      { slug }
    );
    if (!d) return fb;
    return {
      slug: d.slug,
      title: d.title,
      description: d.description ?? undefined,
      video: d.video ?? undefined,
      cover: imageUrl(d.cover, 1600),
      images: (d.images ?? []).map((img: Raw) => imageUrl(img, 1600)),
    };
  }, fb);
}

// The Live page hero + intro text.
export async function getLivePage(): Promise<LivePage> {
  return safe(async () => {
    const d: Raw = await sanityClient.fetch(`*[_type=="livePage"][0]{ heroImage, heading, intro }`);
    if (!d) return fallbackLivePage;
    return {
      heroImage: imageUrl(d.heroImage, 2000),
      heading: d.heading ?? fallbackLivePage.heading,
      intro: d.intro ?? fallbackLivePage.intro,
    };
  }, fallbackLivePage);
}

export async function getAbout(): Promise<typeof fallbackAbout> {
  return safe(async () => {
    const d: Raw = await sanityClient.fetch(
      `*[_type=="about"][0]{
        tagline, studioIntro, founderHeading, founderTextBefore,
        linkLabel, linkUrl, founderTextAfter, workHeading, workText
      }`
    );
    if (!d) return fallbackAbout;
    return {
      tagline: d.tagline ?? fallbackAbout.tagline,
      studioIntro: d.studioIntro ?? fallbackAbout.studioIntro,
      founderHeading: d.founderHeading ?? fallbackAbout.founderHeading,
      founderTextBefore: d.founderTextBefore ?? fallbackAbout.founderTextBefore,
      linkLabel: d.linkLabel ?? fallbackAbout.linkLabel,
      linkUrl: d.linkUrl ?? fallbackAbout.linkUrl,
      founderTextAfter: d.founderTextAfter ?? fallbackAbout.founderTextAfter,
      workHeading: d.workHeading ?? fallbackAbout.workHeading,
      workText: d.workText ?? fallbackAbout.workText,
    };
  }, fallbackAbout);
}

export async function getSiteSettings(): Promise<SiteSettings> {
  return safe(async () => {
    const d: Raw = await sanityClient.fetch(
      `*[_type=="siteSettings"][0]{
        heroMedia, positioningLine, statement,
        breakImage, liveHeading, liveText, ctaLine
      }`
    );
    if (!d) return fallbackSiteSettings;
    return {
      heroImage: imageUrl(d.heroMedia, 2000),
      tagline: d.positioningLine ?? fallbackSiteSettings.tagline,
      statement: d.statement ?? fallbackSiteSettings.statement,
      breakImage: imageUrl(d.breakImage, 2000),
      liveHeading: d.liveHeading ?? fallbackSiteSettings.liveHeading,
      liveText: d.liveText ?? fallbackSiteSettings.liveText,
      ctaLine: d.ctaLine ?? fallbackSiteSettings.ctaLine,
    };
  }, fallbackSiteSettings);
}

// The live event chosen to appear on the home page (its cover feeds the
// home Live calligraphy block). Falls back to the first/latest event.
export async function getFeaturedLiveEvent(): Promise<LiveEvent | null> {
  return safe(async () => {
    const d: Raw = await sanityClient.fetch(
      `*[_type=="liveEvent" && featured==true]|order(order asc)[0]{
        "slug": slug.current, title, description, cover
      }`
    );
    if (!d) return null;
    return {
      slug: d.slug,
      title: d.title,
      description: d.description ?? undefined,
      cover: imageUrl(d.cover, 1600),
      images: [],
      featured: true,
    };
  }, null);
}
