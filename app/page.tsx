import Link from "next/link";
import type { Metadata } from "next";
import { getHomepage, getHomeServices } from "./lib/data";
import Hero from "./components/Hero";
import ProjectCard from "./components/ProjectCard";
import ServiceTile from "./components/ServiceTile";
import ImageSlot from "./components/ImageSlot";
import Reveal from "./components/Reveal";

export const dynamic = "force-dynamic";

// Page <title>, meta description and social share image — from the Homepage
// document's SEO fields (with built-in fallbacks).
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
  const h = await getHomepage();
  const homeServices = await getHomeServices();

  return (
    <>
      {/* Hero */}
      <Hero
        mediaType={h.heroMediaType}
        image={h.heroImage}
        imageAlt={h.heroAlt}
        video={h.heroVideo}
        poster={h.heroPoster}
        headline={h.positioningLine}
        subLine={h.subLine}
      />

      {/* Everything below layers over the sticky hero (opaque paper ground). */}
      <div className="relative z-10 bg-paper">
      {/* Selected work — first, so the work leads */}
      <section className="mx-auto max-w-[1280px] px-6 py-10 md:px-10 md:py-14">
        <div className="flex items-end justify-between gap-6 border-t border-ink/15 pt-6">
          <p className="text-xs uppercase tracking-widest text-stone">Selected work</p>
          <Link href="/work" className="text-xs uppercase tracking-widest text-ink hover:text-gold">
            View all →
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {h.selectedWork.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 80}>
              <ProjectCard project={p} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Services — slim: the priority tiles + one CTA. Full offer on /services */}
      <section className="mx-auto max-w-[1280px] px-6 py-10 md:px-10 md:py-14">
        <div className="flex items-end justify-between gap-6 border-t border-ink/15 pt-6">
          <p className="text-xs uppercase tracking-widest text-stone">Services</p>
          <Link href="/services" className="text-xs uppercase tracking-widest text-ink hover:text-gold">
            View all →
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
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
        <Link
          href="/contact"
          className="mt-10 inline-block bg-ink px-8 py-4 text-sm uppercase tracking-widest text-paper transition hover:bg-gold"
        >
          Discuss a project →
        </Link>
      </section>

      {/* Live calligraphy strip (image from the chosen live event) */}
      <section className="mx-auto max-w-[1280px] px-6 py-10 md:px-10 md:py-14">
        <p className="mb-6 border-t border-ink/15 pt-6 text-xs uppercase tracking-widest text-stone">
          Live calligraphy
        </p>
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16">
          <Reveal>
            <ImageSlot
              src={h.liveEvent?.cover ?? ""}
              alt={h.liveEvent?.title ?? ""}
              ratio="16/9"
              label="Live calligraphy"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </Reveal>
          <Reveal delay={80}>
            <div>
              <h2 className="font-display text-3xl font-light leading-tight text-ink md:text-4xl">
                {h.liveHeading}
              </h2>
              <p className="mt-4 max-w-md text-stone">{h.liveText}</p>
              <Link
                href="/live"
                className="mt-6 inline-block bg-ink px-8 py-4 text-sm uppercase tracking-widest text-paper transition hover:bg-gold"
              >
                {h.liveButtonText}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Short studio paragraph */}
      <section className="mx-auto max-w-[1280px] px-6 py-8 md:px-10 md:py-12">
        <Reveal>
          <p className="max-w-3xl font-display text-2xl font-light italic leading-snug text-ink md:text-3xl">
            {h.studioStatement}
          </p>
        </Reveal>
      </section>

      {/* Start a project */}
      <section className="mx-auto max-w-[1280px] px-6 pb-24 md:px-10 md:pb-32">
        <div className="flex flex-col items-start gap-6 border-t border-ink/15 pt-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-xl font-display text-2xl font-light leading-snug text-ink md:text-3xl">
            {h.ctaParagraph}
          </p>
          <Link
            href={h.ctaButtonLink}
            className="shrink-0 bg-ink px-8 py-4 text-sm uppercase tracking-widest text-paper transition hover:bg-gold"
          >
            {h.ctaButtonText} →
          </Link>
        </div>
      </section>
      </div>
    </>
  );
}
