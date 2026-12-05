// Server-side data access. Each function queries Sanity and, if Sanity has
// nothing yet (or errors), returns the placeholder data from content.ts — so
// the site always renders, before and during content entry.
import { sanityClient, imageUrl } from "./sanity";
import {
  Project,
  BrandSectionData,
  Collection,
  ArtworkPiece,
  SiteSettings,
  projects as fallbackProjects,
  forBrands as fallbackForBrands,
  fallbackCollections,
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
  "slug": slug.current, title, kind, discipline, year, client,
  summary, description, featured, "date": date,
  cover, blocks[]{image, layout, caption}
`;

function mapProject(d: Raw): Project {
  return {
    slug: d.slug,
    title: d.title,
    kind: d.kind,
    discipline: d.discipline,
    year: d.year ?? undefined,
    client: d.client ?? undefined,
    summary: d.summary ?? "",
    description: d.description ?? "",
    featured: !!d.featured,
    date: d.date ?? "",
    cover: imageUrl(d.cover, 1200),
    blocks: (d.blocks ?? []).map((b: Raw) => ({
      src: imageUrl(b.image, b.layout === "full" ? 1600 : 900),
      layout: b.layout === "half" ? "half" : "full",
      caption: b.caption ?? undefined,
    })),
  };
}

const sortedFallback = [...fallbackProjects].sort((a, b) => b.date.localeCompare(a.date));

export async function getAllProjects(): Promise<Project[]> {
  return safe(async () => {
    const data: Raw[] = await sanityClient.fetch(
      `*[_type=="project"]|order(date desc){${PROJECT_FIELDS}}`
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

export async function getForBrands(): Promise<BrandSectionData[]> {
  return safe(async () => {
    const data: Raw[] = await sanityClient.fetch(
      `*[_type=="brandSection"]|order(order asc){ "key": _id, title, blurb, ratio, href, images }`
    );
    if (!data || !data.length) return fallbackForBrands;
    return data.map((d: Raw) => ({
      key: d.key,
      title: d.title,
      blurb: d.blurb ?? "",
      ratio: d.ratio ?? "4/5",
      href: d.href ?? "/portfolio",
      images: (d.images ?? []).map((img: Raw) => imageUrl(img, d.ratio === "16/9" ? 1400 : 1000)),
    }));
  }, fallbackForBrands);
}

const COLLECTION_FIELDS = `
  "slug": slug.current, title, intro, featured, ctaLabel, ctaHref, cover
`;

function mapPiece(d: Raw): ArtworkPiece {
  return {
    title: d.title,
    meta: d.meta ?? undefined,
    description: d.description ?? undefined,
    ratio: d.ratio ?? "4/5",
    src: imageUrl(d.image, 1200),
  };
}

// All collections (for the Artworks index). No pieces needed here.
export async function getCollections(): Promise<Collection[]> {
  return safe(async () => {
    const data: Raw[] = await sanityClient.fetch(
      `*[_type=="collection"]|order(order asc){${COLLECTION_FIELDS}}`
    );
    if (!data || !data.length) return fallbackCollections;
    return data.map((d: Raw) => ({
      slug: d.slug,
      title: d.title,
      intro: d.intro ?? "",
      featured: !!d.featured,
      ctaLabel: d.ctaLabel ?? undefined,
      ctaHref: d.ctaHref ?? undefined,
      cover: imageUrl(d.cover, 1400),
      pieces: [],
    }));
  }, fallbackCollections);
}

// A single collection plus its pieces (for the collection page).
export async function getCollection(slug: string): Promise<Collection | null> {
  const fb = fallbackCollections.find((c) => c.slug === slug) ?? null;
  return safe(async () => {
    const d: Raw = await sanityClient.fetch(
      `*[_type=="collection" && slug.current==$slug][0]{
        ${COLLECTION_FIELDS},
        "pieces": *[_type=="artwork" && references(^._id)]|order(order asc){
          title, meta, description, ratio, image
        }
      }`,
      { slug }
    );
    if (!d) return fb;
    return {
      slug: d.slug,
      title: d.title,
      intro: d.intro ?? "",
      featured: !!d.featured,
      ctaLabel: d.ctaLabel ?? undefined,
      ctaHref: d.ctaHref ?? undefined,
      cover: imageUrl(d.cover, 1600),
      pieces: (d.pieces ?? []).map(mapPiece),
    };
  }, fb);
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
    const d: Raw = await sanityClient.fetch(`*[_type=="siteSettings"][0]{ heroImage, tagline, statement }`);
    if (!d) return fallbackSiteSettings;
    return {
      heroImage: imageUrl(d.heroImage, 2000),
      tagline: d.tagline ?? fallbackSiteSettings.tagline,
      statement: d.statement ?? fallbackSiteSettings.statement,
    };
  }, fallbackSiteSettings);
}
