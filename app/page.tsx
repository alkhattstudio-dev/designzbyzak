import Link from "next/link";
import { getFeaturedProjects, getSiteSettings } from "./lib/data";
import { kindLabel } from "./lib/content";
import Hero from "./components/Hero";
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
      {/* 1 — Hero (image right, fades into ivory on the left) */}
      <Hero />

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
