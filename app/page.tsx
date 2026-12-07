import Link from "next/link";
import Image from "next/image";
import { getFeaturedProjects, getSiteSettings } from "./lib/data";
import { siteConfig } from "./lib/siteConfig";
import { kindLabel } from "./lib/content";
import ImageSlot from "./components/ImageSlot";
import Parallax from "./components/Parallax";
import Reveal from "./components/Reveal";

// Read live content from Sanity on each request.
export const dynamic = "force-dynamic";

export default async function Home() {
  const settings = await getSiteSettings();
  const selected = (await getFeaturedProjects()).slice(0, 4);

  return (
    <>
      {/* 1 — Hero (full-viewport image; nav sits light over it) */}
      <section
        id="hero"
        className="relative flex h-screen min-h-[620px] items-end overflow-hidden bg-ink text-paper"
      >
        <Parallax className="absolute inset-0">
          {settings.heroImage ? (
            <div className="relative h-[115%] w-full">
              <Image src={settings.heroImage} alt="" fill priority sizes="100vw" className="object-cover" />
            </div>
          ) : (
            <div className="flex h-[115%] w-full items-center justify-center border-b border-dashed border-paper/20">
              <span className="flex items-center gap-2 text-paper/40">
                <span className="h-2 w-2 rotate-45 bg-gold" />
                <span className="text-xs uppercase tracking-widest">Hero image</span>
              </span>
            </div>
          )}
        </Parallax>

        {/* Legibility veil */}
        <div className="absolute inset-0 bg-ink/45" />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 pb-16 md:px-10 md:pb-24">
          <h1 className="font-display text-6xl leading-[0.95] tracking-wide md:text-8xl">
            {siteConfig.wordmark}
          </h1>
          <p className="mt-5 max-w-xl text-lg font-light text-paper/80">{settings.tagline}</p>
          <p className="mt-10 text-xs uppercase tracking-widest text-paper/50">Scroll ↓</p>
        </div>

        {/* Sentinel at the base of the hero — the Header watches this to flip
            the nav from light to ink once you scroll past the hero. */}
        <div id="hero-sentinel" aria-hidden="true" className="absolute bottom-0 left-0 h-px w-full" />
      </section>

      {/* 2 — Intro */}
      <section className="mx-auto max-w-[1280px] px-6 py-20 md:px-10 md:py-28">
        <Reveal>
          <p className="max-w-3xl font-display text-2xl font-light italic leading-snug text-ink md:text-3xl">
            {settings.statement}
          </p>
        </Reveal>
      </section>

      {/* 3 — Selected Work (large alternating blocks, newest first) */}
      <section className="mx-auto max-w-[1280px] px-6 py-16 md:px-10 md:py-24">
        <div className="mb-12 flex items-end justify-between gap-6">
          <p className="text-xs font-medium uppercase tracking-widest text-gold">Selected work</p>
          <Link
            href="/portfolio"
            className="text-sm text-ink underline decoration-gold decoration-2 underline-offset-4"
          >
            View all →
          </Link>
        </div>

        <div className="space-y-20 md:space-y-28">
          {selected.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <Reveal key={p.slug}>
                <Link href={`/portfolio/${p.slug}`} className="group block">
                  <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-14">
                    <div className={flip ? "md:order-2" : ""}>
                      <Parallax>
                        <ImageSlot
                          src={p.cover}
                          alt={p.title}
                          ratio="16/9"
                          label={p.title}
                          className="transition-opacity duration-500 group-hover:opacity-90"
                        />
                      </Parallax>
                    </div>
                    <div className={flip ? "md:order-1" : ""}>
                      <p className="flex items-center gap-3 text-xs uppercase tracking-widest text-stone">
                        <span className="capitalize">{p.discipline}</span>
                        <span className="h-1 w-1 rotate-45 bg-gold" />
                        <span>{kindLabel[p.kind]}</span>
                      </p>
                      <h2 className="mt-2 font-display text-3xl font-medium leading-tight text-ink md:text-4xl">
                        {p.title}
                      </h2>
                      <p className="mt-3 max-w-md text-stone">{p.summary}</p>
                      <span className="mt-5 inline-block text-sm text-ink underline decoration-gold decoration-2 underline-offset-4">
                        View project →
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 4 — For brands / Artworks (the two doors into the site) */}
      <section className="mx-auto max-w-[1280px] px-6 py-16 md:px-10 md:py-24">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {[
            { href: "/for-brands", eyebrow: "For brands", title: "Work with the studio", blurb: "Identity, campaigns, interiors, surface pattern and more — design led by the hand." },
            { href: "/artworks", eyebrow: "Artworks", title: "Collect the work", blurb: "Original calligraphy, series and commissions — the personal side of the practice." },
          ].map((d) => (
            <Reveal key={d.href}>
              <Link
                href={d.href}
                className="group flex h-full flex-col justify-between border border-ink/15 p-8 transition-colors hover:border-ink md:p-10"
              >
                <p className="text-xs font-medium uppercase tracking-widest text-gold">{d.eyebrow}</p>
                <div className="mt-20 md:mt-28">
                  <h3 className="font-display text-3xl font-medium text-ink md:text-4xl">{d.title}</h3>
                  <p className="mt-3 max-w-sm text-stone">{d.blurb}</p>
                  <span className="mt-5 inline-block text-sm text-ink underline decoration-gold decoration-2 underline-offset-4">
                    Explore →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 5 — Contact band → footer */}
      <section className="mx-auto max-w-[1280px] px-6 pb-24 md:px-10 md:pb-32">
        <Reveal>
          <div className="flex flex-col items-start gap-6 border-t border-ink/15 pt-12 md:flex-row md:items-end md:justify-between">
            <p className="max-w-2xl font-display text-2xl font-light italic leading-snug text-ink md:text-3xl">
              Have a project, a commission, or a collaboration in mind?
            </p>
            <Link
              href="/contact"
              className="shrink-0 bg-ink px-8 py-4 text-sm uppercase tracking-widest text-paper transition hover:bg-gold"
            >
              Start a project →
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
