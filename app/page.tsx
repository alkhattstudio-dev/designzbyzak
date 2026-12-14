import Link from "next/link";
import {
  getFeaturedProjects,
  getSiteSettings,
  getServices,
  getFeaturedLiveEvent,
} from "./lib/data";
import Hero from "./components/Hero";
import ProjectCard from "./components/ProjectCard";
import ImageSlot from "./components/ImageSlot";
import Reveal from "./components/Reveal";

export const dynamic = "force-dynamic";

export default async function Home() {
  const settings = await getSiteSettings();
  const services = await getServices();
  const featured = (await getFeaturedProjects()).slice(0, 6);
  const liveEvent = await getFeaturedLiveEvent();

  return (
    <>
      {/* Hero */}
      <Hero image={settings.heroImage} headline={settings.tagline} />

      {/* 01 — Services */}
      <section className="mx-auto max-w-[1280px] px-6 py-20 md:px-10 md:py-28">
        <p className="text-xs uppercase tracking-widest text-stone">01 — What we do</p>
        <div className="mt-10 grid grid-cols-1 gap-y-10 md:grid-cols-3 md:gap-x-12">
          {services.map((s) => (
            <Reveal key={s.number}>
              <Link href={s.link} className="group block border-t border-ink/15 pt-6">
                <p className="text-xs tracking-widest text-stone">{s.number}</p>
                <h2 className="mt-3 font-display text-3xl font-light text-ink group-hover:text-gold">
                  {s.title}
                </h2>
                <p className="mt-3 text-stone">{s.description}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 02 — Selected work */}
      <section className="mx-auto max-w-[1280px] px-6 py-16 md:px-10 md:py-24">
        <div className="flex items-end justify-between gap-6 border-t border-ink/15 pt-6">
          <p className="text-xs uppercase tracking-widest text-stone">02 — Selected work</p>
          <Link href="/work" className="text-xs uppercase tracking-widest text-ink hover:text-gold">
            View all →
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 80}>
              <ProjectCard project={p} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Full-width calligraphy break */}
      <section className="w-full py-6">
        <ImageSlot src={settings.breakImage} alt="" ratio="21/9" label="Calligraphy" sizes="100vw" />
      </section>

      {/* 03 — Live calligraphy strip (image from the featured live event; no video) */}
      <section className="mx-auto max-w-[1280px] px-6 py-16 md:px-10 md:py-24">
        <p className="mb-6 border-t border-ink/15 pt-6 text-xs uppercase tracking-widest text-stone">
          03 — Live calligraphy
        </p>
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16">
          <Reveal>
            <ImageSlot
              src={liveEvent?.cover ?? ""}
              alt={liveEvent?.title ?? ""}
              ratio="16/9"
              label="Live calligraphy"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </Reveal>
          <Reveal delay={80}>
            <div>
              <h2 className="font-display text-3xl font-light leading-tight text-ink md:text-4xl">
                {settings.liveHeading}
              </h2>
              <p className="mt-4 max-w-md text-stone">{settings.liveText}</p>
              <Link
                href="/live"
                className="mt-6 inline-block bg-ink px-8 py-4 text-sm uppercase tracking-widest text-paper transition hover:bg-gold"
              >
                Book for events
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Short studio paragraph */}
      <section className="mx-auto max-w-[1280px] px-6 py-16 md:px-10 md:py-24">
        <Reveal>
          <p className="max-w-3xl font-display text-2xl font-light italic leading-snug text-ink md:text-3xl">
            {settings.statement}
          </p>
        </Reveal>
      </section>

      {/* Start a project */}
      <section className="mx-auto max-w-[1280px] px-6 pb-24 md:px-10 md:pb-32">
        <div className="flex flex-col items-start gap-6 border-t border-ink/15 pt-12 md:flex-row md:items-end md:justify-between">
          <p className="max-w-xl font-display text-2xl font-light leading-snug text-ink md:text-3xl">
            {settings.ctaLine}
          </p>
          <Link
            href="/contact"
            className="shrink-0 bg-ink px-8 py-4 text-sm uppercase tracking-widest text-paper transition hover:bg-gold"
          >
            Start a project →
          </Link>
        </div>
      </section>
    </>
  );
}
