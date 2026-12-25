import Link from "next/link";
import type { Metadata } from "next";
import { getHomepage, getHomeServices, getPatternCollections } from "./lib/data";
import Hero from "./components/Hero";
import FeatureProject from "./components/FeatureProject";
import CollectionTile from "./components/CollectionTile";
import ServiceTile from "./components/ServiceTile";
import ImageSlot from "./components/ImageSlot";
import ImageReveal from "./components/ImageReveal";
import Reveal from "./components/Reveal";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const h = await getHomepage();
  return {
    title: h.seoTitle,
    description: h.seoDescription,
    openGraph: {
      title: h.seoTitle,
      description: h.seoDescription,
      images: h.shareImage ? [{ url: h.shareImage }] : undefined,
    },
  };
}

export default async function Home() {
  const [h, homeServices, collections] = await Promise.all([
    getHomepage(),
    getHomeServices(),
    getPatternCollections(),
  ]);

  const selected = h.selectedWork.slice(0, 4);
  const craftImage = h.heroImage || selected[0]?.cover || "";

  return (
    <>
      {/* 1 — Full-bleed hero */}
      <Hero
        mediaType={h.heroMediaType}
        image={h.heroImage}
        imageAlt={h.heroAlt}
        video={h.heroVideo}
        poster={h.heroPoster}
        headline={h.positioningLine}
        subLine={h.subLine}
      />

      {/* 2 — Statement / intro */}
      <section className="mx-auto max-w-[1280px] px-6 py-32 text-center md:px-10 md:py-48">
        <Reveal>
          <span className="mx-auto block h-px w-16 bg-gold" />
          <p className="mx-auto mt-10 max-w-3xl font-display text-3xl font-light leading-[1.25] text-ink md:text-4xl">
            {h.studioStatement}
          </p>
        </Reveal>
      </section>

      {/* 3 — Selected work (the centrepiece) — large, alternating */}
      <section className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="flex items-end justify-between gap-6 border-t border-ink/15 pb-16 pt-6 md:pb-24">
          <p className="text-xs uppercase tracking-widest text-stone">Selected work</p>
          <Link href="/work" className="link-underline text-xs uppercase tracking-widest text-ink">
            View all work →
          </Link>
        </div>
        <div className="space-y-28 md:space-y-40">
          {selected.map((p, i) => (
            <FeatureProject key={p.slug} project={p} index={i} flip={i % 2 === 1} />
          ))}
        </div>
      </section>

      {/* 4 — Collections */}
      {collections.length > 0 && (
        <section className="mx-auto max-w-[1280px] px-6 py-32 md:px-10 md:py-48">
          <div className="flex items-end justify-between gap-6 border-t border-ink/15 pb-12 pt-6">
            <div>
              <p className="text-xs uppercase tracking-widest text-stone">Collections</p>
              <h2 className="mt-3 max-w-xl font-display text-4xl font-light leading-[1.05] text-ink md:text-5xl">
                Pattern, drawn as a body of work
              </h2>
            </div>
            <Link href="/collections" className="link-underline shrink-0 text-xs uppercase tracking-widest text-ink">
              All collections →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {collections.slice(0, 4).map((p) => (
              <CollectionTile key={p.slug} project={p} />
            ))}
          </div>
        </section>
      )}

      {/* 5 — Craft / heritage teaser */}
      <section className="relative">
        <ImageReveal className="h-[70vh] min-h-[420px] w-full md:h-[80vh]">
          <ImageSlot
            src={craftImage}
            alt="The studio's craft"
            ratio="16/9"
            label="The craft"
            sizes="100vw"
            className="h-full"
          />
        </ImageReveal>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/10 to-transparent" />
        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto w-full max-w-[1280px] px-6 pb-16 md:px-10 md:pb-24">
            <Reveal>
              <p className="max-w-2xl font-display text-3xl font-light leading-[1.15] text-paper md:text-4xl">
                A single dot — the nuqta — sets the proportion of every letter. The hand keeps the
                tradition; the eye makes it contemporary.
              </p>
              <Link
                href="/about"
                className="link-underline mt-6 inline-block text-xs uppercase tracking-widest text-paper"
              >
                The studio →
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6 — Services (slim) */}
      <section className="mx-auto max-w-[1280px] px-6 py-32 md:px-10 md:py-48">
        <div className="flex items-end justify-between gap-6 border-t border-ink/15 pb-12 pt-6">
          <p className="text-xs uppercase tracking-widest text-stone">Services</p>
          <Link href="/services" className="link-underline text-xs uppercase tracking-widest text-ink">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {homeServices.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 80}>
              <ServiceTile
                href={`/work?service=${s.slug}`}
                image={s.image}
                number={String(i + 1).padStart(2, "0")}
                title={s.title}
                line={s.blurb}
              />
            </Reveal>
          ))}
        </div>
        <Reveal>
          <Link
            href="/contact"
            className="link-underline mt-12 inline-block text-sm uppercase tracking-widest text-ink"
          >
            Discuss a project →
          </Link>
        </Reveal>
      </section>

      {/* 7 — Commission / Enquire band (the jewel accent in action) */}
      <section className="bg-lapis">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start gap-8 px-6 py-24 md:flex-row md:items-center md:justify-between md:px-10 md:py-32">
          <p className="max-w-2xl font-display text-3xl font-light leading-[1.12] text-paper md:text-4xl">
            {h.ctaParagraph}
          </p>
          <Link
            href={h.ctaButtonLink}
            className="shrink-0 border border-paper/40 px-8 py-4 text-sm uppercase tracking-widest text-paper transition-colors hover:bg-paper hover:text-lapis"
          >
            {h.ctaButtonText} →
          </Link>
        </div>
      </section>
    </>
  );
}
