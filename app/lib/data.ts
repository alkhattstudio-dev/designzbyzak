// Server-side data access. Each function queries Sanity and, if Sanity has
// nothing yet (or errors), returns the placeholder data from content.ts — so
// the site always renders, before and during content entry.
import { sanityClient, imageUrl } from "./sanity";
import {
  Project,
  Service,
  Artwork,
  LiveEvent,
  LivePage,
  SiteSettings,
  projects as fallbackProjects,
  fallbackServices,
  fallbackArtworks,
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

// All artworks (flat). The Art page shows the grid; the bespoke ones also
// feed the bespoke-commissions section.
export async function getArtworks(): Promise<Artwork[]> {
  return safe(async () => {
    const data: Raw[] = await sanityClient.fetch(
      `*[_type=="artwork"]|order(order asc){ "slug": slug.current, title, description, bespoke, image }`
    );
    if (!data || !data.length) return fallbackArtworks;
    return data.map((d: Raw) => ({
      slug: d.slug,
      title: d.title,
      description: d.description ?? undefined,
      bespoke: !!d.bespoke,
      src: imageUrl(d.image, 1200),
    }));
  }, fallbackArtworks);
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
      `*[_type=="siteSettings"][0]{ heroMedia, positioningLine, statement }`
    );
    if (!d) return fallbackSiteSettings;
    return {
      heroImage: imageUrl(d.heroMedia, 2000),
      tagline: d.positioningLine ?? fallbackSiteSettings.tagline,
      statement: d.statement ?? fallbackSiteSettings.statement,
    };
  }, fallbackSiteSettings);
}
