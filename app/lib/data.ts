// Server-side data access. Each function queries Sanity and, if Sanity has
// nothing yet (or errors), returns the placeholder data from content.ts — so
// the site always renders, before and during content entry.
import { sanityClient, imageUrl } from "./sanity";
import {
  Project,
  BrandSectionData,
  ArtItem,
  SiteSettings,
  projects as fallbackProjects,
  forBrands as fallbackForBrands,
  artworks as fallbackArtworks,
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

export async function getArtworks(): Promise<typeof fallbackArtworks> {
  return safe(async () => {
    const data: Raw[] = await sanityClient.fetch(
      `*[_type=="artwork"]|order(order asc){ section, title, meta, ratio, image }`
    );
    if (!data || !data.length) return fallbackArtworks;
    const inSection = (s: string) => data.filter((d) => d.section === s);
    const toItem = (d: Raw): ArtItem => ({
      title: d.title,
      meta: d.meta ?? undefined,
      ratio: d.ratio ?? "4/5",
      src: imageUrl(d.image, 1000),
    });
    const awakening = inSection("awakening");
    const traditional = inSection("traditional");
    const commissions = inSection("commissions");
    const studies = inSection("studies");
    return {
      awakening: {
        ...fallbackArtworks.awakening,
        images: awakening.length ? awakening.map((d) => imageUrl(d.image, 1400)) : fallbackArtworks.awakening.images,
      },
      traditional: {
        ...fallbackArtworks.traditional,
        items: traditional.length ? traditional.map(toItem) : fallbackArtworks.traditional.items,
      },
      commissions: {
        ...fallbackArtworks.commissions,
        images: commissions.length ? commissions.map((d) => imageUrl(d.image, 1000)) : fallbackArtworks.commissions.images,
      },
      studies: {
        ...fallbackArtworks.studies,
        items: studies.length ? studies.map(toItem) : fallbackArtworks.studies.items,
      },
    };
  }, fallbackArtworks);
}

export async function getAbout(): Promise<typeof fallbackAbout> {
  return safe(async () => {
    const d: Raw = await sanityClient.fetch(`*[_type=="about"][0]{ lead, approach, roles, quotes }`);
    if (!d) return fallbackAbout;
    return {
      ...fallbackAbout,
      lead: d.lead ?? fallbackAbout.lead,
      approach: d.approach ?? fallbackAbout.approach,
      roles: d.roles && d.roles.length ? d.roles : fallbackAbout.roles,
      quotes:
        d.quotes && d.quotes.length
          ? d.quotes.map((q: Raw) => ({ quote: q.quote, attribution: q.attribution }))
          : fallbackAbout.quotes,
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
