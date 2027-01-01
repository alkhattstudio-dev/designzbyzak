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
  Homepage,
  WorkPage,
  ContactPage,
  FooterContent,
  PrivacyPage,
  NotFoundPage,
  projects as fallbackProjects,
  fallbackServices,
  fallbackArtworks,
  fallbackCollections,
  fallbackArtPage,
  fallbackLiveEvents,
  fallbackLivePage,
  about as fallbackAbout,
  fallbackHomepage,
  fallbackWorkPage,
  fallbackContactPage,
  fallbackFooter,
  fallbackPrivacyPage,
  fallbackNotFoundPage,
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
  "slug": slug.current, title, category, projectType, services, accent, concept,
  client, year, role, whereUsed,
  summary, brief, story, order, featured,
  cover,
  process[]{image, caption},
  images[]{image, layout, caption},
  repeatTile, colourways, spec, availableToLicense, ctaLabel
`;

function mapProject(d: Raw): Project {
  return {
    slug: d.slug,
    title: d.title,
    category: d.category,
    projectType: d.projectType === "Collection" || d.projectType === "Spaces" ? d.projectType : "Identity",
    services: Array.isArray(d.services) ? d.services : [],
    accent: d.accent || "#B0884E",
    concept: !!d.concept,
    client: d.client ?? "",
    year: d.year ?? "",
    role: d.role ?? "",
    whereUsed: d.whereUsed ?? "",
    summary: d.summary ?? "",
    brief: d.brief ?? "",
    story: d.story ?? "",
    order: typeof d.order === "number" ? d.order : 999,
    featured: !!d.featured,
    cover: imageUrl(d.cover, 1600),
    process: (d.process ?? []).map((b: Raw) => ({
      src: imageUrl(b.image, 1600),
      caption: b.caption ?? undefined,
    })),
    images: (d.images ?? []).map((b: Raw) => ({
      src: imageUrl(b.image, b.layout === "full" ? 2560 : 1400),
      layout: b.layout === "full" ? "full" : "half",
      caption: b.caption ?? undefined,
    })),
    repeatTile: imageUrl(d.repeatTile, 1600),
    colourways: (d.colourways ?? []).map((c: Raw) => imageUrl(c, 1200)).filter(Boolean),
    spec: d.spec ?? "",
    availableToLicense: !!d.availableToLicense,
    ctaLabel: d.ctaLabel ?? "",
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

// Pattern collections — projects set to the Collection type, falling back to
// Pattern-category work until projectType is filled in Sanity.
export async function getPatternCollections(): Promise<Project[]> {
  const all = await getAllProjects();
  const byType = all.filter((p) => p.projectType === "Collection");
  return byType.length ? byType : all.filter((p) => p.category === "Pattern");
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

// Services as tiles (home priority + full Services page). Each is a "service"
// document; falls back to the built-in five.
export async function getServices(): Promise<Service[]> {
  return safe(async () => {
    const data: Raw[] = await sanityClient.fetch(
      `*[_type=="service"]|order(order asc){
        "slug": slug.current, title, blurb, intro, ctaLabel, ctaLink, image, order, priorityOnHome
      }`
    );
    if (!data || !data.length) return fallbackServices;
    return data.map((d: Raw) => {
      // Fall back to the seeded copy (by slug) for any field left empty in Sanity,
      // so a service page is never blank before it's filled in.
      const fb = fallbackServices.find((s) => s.slug === d.slug);
      return {
        slug: d.slug ?? "",
        title: d.title ?? fb?.title ?? "",
        blurb: d.blurb ?? fb?.blurb ?? "",
        intro: d.intro ?? fb?.intro ?? "",
        ctaLabel: d.ctaLabel ?? fb?.ctaLabel ?? "",
        ctaLink: d.ctaLink ?? fb?.ctaLink ?? "",
        image: imageUrl(d.image, 900),
        order: typeof d.order === "number" ? d.order : 999,
        priorityOnHome: !!d.priorityOnHome,
      };
    });
  }, fallbackServices);
}

// A single service by slug, plus the projects tagged with it (for its page).
export async function getService(
  slug: string
): Promise<{ service: Service; projects: Project[] } | null> {
  const [services, projects] = await Promise.all([getServices(), getAllProjects()]);
  const service = services.find((s) => s.slug === slug);
  if (!service) return null;
  const tagged = projects.filter((p) => (p.services ?? []).includes(service.title));
  return { service, projects: tagged };
}

// The priority services shown on the home page (about three).
export async function getHomeServices(): Promise<Service[]> {
  const all = await getServices();
  const priority = all.filter((s) => s.priorityOnHome);
  return (priority.length ? priority : all).slice(0, 3);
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

function mapSeo(d: Raw, fb: { title: string; description: string; shareImage: string }) {
  const s = d?.seo ?? {};
  return {
    title: s.title ?? fb.title,
    description: s.description ?? fb.description,
    shareImage: imageUrl(s.shareImage, 1200),
  };
}

// The Art page text + commissions block + SEO.
export async function getArtPage(): Promise<ArtPage> {
  return safe(async () => {
    const d: Raw = await sanityClient.fetch(
      `*[_type=="artPage"][0]{
        heading, intro,
        commissionsTitle, commissionsText, commissionsButtonText, commissionsButtonUrl,
        seo{title, description, shareImage}
      }`
    );
    if (!d) return fallbackArtPage;
    return {
      heading: d.heading ?? fallbackArtPage.heading,
      intro: d.intro ?? fallbackArtPage.intro,
      commissionsTitle: d.commissionsTitle ?? fallbackArtPage.commissionsTitle,
      commissionsText: d.commissionsText ?? fallbackArtPage.commissionsText,
      commissionsButtonText: d.commissionsButtonText ?? fallbackArtPage.commissionsButtonText,
      commissionsButtonUrl: d.commissionsButtonUrl ?? fallbackArtPage.commissionsButtonUrl,
      seo: mapSeo(d, fallbackArtPage.seo),
    };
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

// The Live page hero, intro, "How it works" trio, button text + SEO.
export async function getLivePage(): Promise<LivePage> {
  return safe(async () => {
    const d: Raw = await sanityClient.fetch(
      `*[_type=="livePage"][0]{
        heroImage, heading, intro, ctaText,
        howItWorks[]{title, text},
        seo{title, description, shareImage}
      }`
    );
    if (!d) return fallbackLivePage;
    return {
      heroImage: imageUrl(d.heroImage, 2000),
      heading: d.heading ?? fallbackLivePage.heading,
      intro: d.intro ?? fallbackLivePage.intro,
      ctaText: d.ctaText ?? fallbackLivePage.ctaText,
      howItWorks:
        Array.isArray(d.howItWorks) && d.howItWorks.length
          ? d.howItWorks.map((s: Raw) => ({ title: s.title ?? "", text: s.text ?? "" }))
          : fallbackLivePage.howItWorks,
      seo: mapSeo(d, fallbackLivePage.seo),
    };
  }, fallbackLivePage);
}

export async function getAbout(): Promise<typeof fallbackAbout> {
  return safe(async () => {
    const d: Raw = await sanityClient.fetch(
      `*[_type=="about"][0]{
        tagline, studioIntro, valuesLine, founderHeading, founderTextBefore,
        linkLabel, linkUrl, founderTextAfter, founderPortrait, workHeading, workText,
        seo{title, description, shareImage}
      }`
    );
    if (!d) return fallbackAbout;
    return {
      tagline: d.tagline ?? fallbackAbout.tagline,
      studioIntro: d.studioIntro ?? fallbackAbout.studioIntro,
      valuesLine: d.valuesLine ?? fallbackAbout.valuesLine,
      founderHeading: d.founderHeading ?? fallbackAbout.founderHeading,
      founderTextBefore: d.founderTextBefore ?? fallbackAbout.founderTextBefore,
      linkLabel: d.linkLabel ?? fallbackAbout.linkLabel,
      linkUrl: d.linkUrl ?? fallbackAbout.linkUrl,
      founderTextAfter: d.founderTextAfter ?? fallbackAbout.founderTextAfter,
      founderPortrait: imageUrl(d.founderPortrait, 1200) || fallbackAbout.founderPortrait,
      workHeading: d.workHeading ?? fallbackAbout.workHeading,
      workText: d.workText ?? fallbackAbout.workText,
      seo: mapSeo(d, fallbackAbout.seo),
    };
  }, fallbackAbout);
}

// The Work listing page — intro + SEO.
export async function getWorkPage(): Promise<WorkPage> {
  return safe(async () => {
    const d: Raw = await sanityClient.fetch(
      `*[_type=="workPage"][0]{ eyebrow, heading, intro, seo{title, description, shareImage} }`
    );
    if (!d) return fallbackWorkPage;
    return {
      eyebrow: d.eyebrow ?? fallbackWorkPage.eyebrow,
      heading: d.heading ?? fallbackWorkPage.heading,
      intro: d.intro ?? fallbackWorkPage.intro,
      seo: mapSeo(d, fallbackWorkPage.seo),
    };
  }, fallbackWorkPage);
}

// The Contact page — intro, form dropdown options, messages + SEO.
export async function getContactPage(): Promise<ContactPage> {
  return safe(async () => {
    const d: Raw = await sanityClient.fetch(
      `*[_type=="contactPage"][0]{
        eyebrow, heading, intro, projectTypes, budgetOptions, timelineOptions,
        privacyLine, successHeading, successMessage, seo{title, description, shareImage}
      }`
    );
    if (!d) return fallbackContactPage;
    const arr = (v: Raw, fb: string[]) => (Array.isArray(v) && v.length ? v : fb);
    return {
      eyebrow: d.eyebrow ?? fallbackContactPage.eyebrow,
      heading: d.heading ?? fallbackContactPage.heading,
      intro: d.intro ?? fallbackContactPage.intro,
      projectTypes: arr(d.projectTypes, fallbackContactPage.projectTypes),
      budgetOptions: arr(d.budgetOptions, fallbackContactPage.budgetOptions),
      timelineOptions: Array.isArray(d.timelineOptions) ? d.timelineOptions : [],
      privacyLine: d.privacyLine ?? fallbackContactPage.privacyLine,
      successHeading: d.successHeading ?? fallbackContactPage.successHeading,
      successMessage: d.successMessage ?? fallbackContactPage.successMessage,
      seo: mapSeo(d, fallbackContactPage.seo),
    };
  }, fallbackContactPage);
}

// The footer — contact details, socials, copyright.
export async function getFooter(): Promise<FooterContent> {
  return safe(async () => {
    const d: Raw = await sanityClient.fetch(
      `*[_type=="footer"][0]{ blurb, email, location, socials[]{label, url}, copyrightName }`
    );
    if (!d) return fallbackFooter;
    return {
      blurb: d.blurb ?? fallbackFooter.blurb,
      email: d.email ?? fallbackFooter.email,
      location: d.location ?? fallbackFooter.location,
      socials:
        Array.isArray(d.socials) && d.socials.length
          ? d.socials.map((s: Raw) => ({ label: s.label ?? "", url: s.url ?? "#" }))
          : fallbackFooter.socials,
      copyrightName: d.copyrightName ?? fallbackFooter.copyrightName,
    };
  }, fallbackFooter);
}

// The privacy policy — heading + Portable Text body + SEO.
export async function getPrivacyPage(): Promise<PrivacyPage> {
  return safe(async () => {
    const d: Raw = await sanityClient.fetch(
      `*[_type=="privacyPage"][0]{ heading, body, seo{title, description, shareImage} }`
    );
    if (!d) return fallbackPrivacyPage;
    return {
      heading: d.heading ?? fallbackPrivacyPage.heading,
      body: Array.isArray(d.body) ? d.body : fallbackPrivacyPage.body,
      seo: mapSeo(d, fallbackPrivacyPage.seo),
    };
  }, fallbackPrivacyPage);
}

// Site-wide settings (brand name + default share image).
export type SiteSettings = { wordmark: string; defaultSeoDescription: string; defaultShareImage: string };
const fallbackSiteSettings: SiteSettings = {
  wordmark: "DesignzbyZak",
  defaultSeoDescription:
    "Contemporary Islamic art: pattern and Arabic lettering for interiors, hospitality and brands.",
  defaultShareImage: "",
};
export async function getSiteSettings(): Promise<SiteSettings> {
  return safe(async () => {
    const d: Raw = await sanityClient.fetch(
      `*[_type=="siteSettings"][0]{ wordmark, defaultSeoDescription, defaultShareImage }`
    );
    if (!d) return fallbackSiteSettings;
    return {
      wordmark: d.wordmark ?? fallbackSiteSettings.wordmark,
      defaultSeoDescription: d.defaultSeoDescription ?? fallbackSiteSettings.defaultSeoDescription,
      defaultShareImage: imageUrl(d.defaultShareImage, 1200),
    };
  }, fallbackSiteSettings);
}

// The 404 page.
export async function getNotFoundPage(): Promise<NotFoundPage> {
  return safe(async () => {
    const d: Raw = await sanityClient.fetch(
      `*[_type=="notFoundPage"][0]{ heading, text, buttonText, buttonUrl }`
    );
    if (!d) return fallbackNotFoundPage;
    return {
      heading: d.heading ?? fallbackNotFoundPage.heading,
      text: d.text ?? fallbackNotFoundPage.text,
      buttonText: d.buttonText ?? fallbackNotFoundPage.buttonText,
      buttonUrl: d.buttonUrl ?? fallbackNotFoundPage.buttonUrl,
    };
  }, fallbackNotFoundPage);
}

// The whole homepage, from the single "homepage" document. Each block that's
// left empty falls back to the site's built-in content, so nothing breaks
// before content is entered.
export async function getHomepage(): Promise<Homepage> {
  return safe(async (): Promise<Homepage> => {
    const d: Raw = await sanityClient.fetch(
      `*[_type=="homepage"][0]{
        heroMediaType,
        heroImage, "heroAlt": heroImage.alt,
        "heroVideo": heroVideo.asset->url,
        heroPoster,
        positioningLine, subLine,
        selectedWork[]->{ ${PROJECT_FIELDS} },
        liveEvent->{ "slug": slug.current, title, description, cover },
        liveHeading, liveText, liveButtonText,
        studioStatement,
        ctaParagraph, ctaButtonText, ctaButtonLink,
        seoTitle, seoDescription, shareImage
      }`
    );
    const fb = fallbackHomepage;
    if (!d) {
      return {
        ...fb,
        selectedWork: (await getFeaturedProjects()).slice(0, 6),
        liveEvent: (await getLiveEvents())[0] ?? null,
      };
    }

    // Selected work: use the chosen references, else featured projects.
    const selectedWork: Project[] =
      d.selectedWork && d.selectedWork.length
        ? d.selectedWork.map(mapProject).slice(0, 6)
        : (await getFeaturedProjects()).slice(0, 6);

    // Live strip: the chosen event, else the most recent one.
    let liveEvent: LiveEvent | null = null;
    if (d.liveEvent) {
      liveEvent = {
        slug: d.liveEvent.slug,
        title: d.liveEvent.title,
        description: d.liveEvent.description ?? undefined,
        cover: imageUrl(d.liveEvent.cover, 1600),
        images: [],
      };
    } else {
      liveEvent = (await getLiveEvents())[0] ?? null;
    }

    return {
      heroMediaType: d.heroMediaType === "video" ? "video" : "image",
      heroImage: imageUrl(d.heroImage, 2000),
      heroAlt: d.heroAlt ?? fb.heroAlt,
      heroVideo: d.heroVideo ?? "",
      heroPoster: imageUrl(d.heroPoster, 2000),
      positioningLine: d.positioningLine ?? fb.positioningLine,
      subLine: d.subLine ?? fb.subLine,
      selectedWork,
      liveEvent,
      liveHeading: d.liveHeading ?? fb.liveHeading,
      liveText: d.liveText ?? fb.liveText,
      liveButtonText: d.liveButtonText ?? fb.liveButtonText,
      studioStatement: d.studioStatement ?? fb.studioStatement,
      ctaParagraph: d.ctaParagraph ?? fb.ctaParagraph,
      ctaButtonText: d.ctaButtonText ?? fb.ctaButtonText,
      ctaButtonLink: d.ctaButtonLink ?? fb.ctaButtonLink,
      seoTitle: d.seoTitle ?? fb.seoTitle,
      seoDescription: d.seoDescription ?? fb.seoDescription,
      shareImage: imageUrl(d.shareImage, 1200),
    };
  }, fallbackHomepage);
}
