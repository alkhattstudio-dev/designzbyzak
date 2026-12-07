import Link from "next/link";
import Image from "next/image";
import { getFeaturedProjects, getSiteSettings } from "./lib/data";
import Parallax from "./components/Parallax";
import Reveal from "./components/Reveal";
import ProjectList from "./components/ProjectList";

// Read live content from Sanity on each request.
export const dynamic = "force-dynamic";

export default async function Home() {
  const settings = await getSiteSettings();
  const selected = (await getFeaturedProjects()).slice(0, 6);

  return (
    <>
      {/* Immersive full-viewport hero */}
      <section className="relative flex h-screen min-h-[620px] items-end overflow-hidden bg-ink-dark text-paper-dark">
        {/* Parallax background — the Site settings "Home hero image" drops in here. */}
        <Parallax className="absolute inset-0">
          {settings.heroImage ? (
            <div className="relative h-[115%] w-full">
              <Image src={settings.heroImage} alt="" fill priority sizes="100vw" className="object-cover" />
            </div>
          ) : (
            <div className="flex h-[115%] w-full items-center justify-center border-b border-dashed border-paper-dark/15">
              <span className="flex items-center gap-2 text-paper-dark/40">
                <span className="h-2 w-2 rotate-45 bg-gold" />
                <span className="text-xs uppercase tracking-widest">Hero image</span>
              </span>
            </div>
          )}
        </Parallax>

        {/* Legibility veil */}
        <div className="absolute inset-0 bg-ink-dark/40" />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 pb-16 md:px-10 md:pb-24">
          <h1 className="max-w-3xl font-display text-5xl font-medium leading-[1.03] md:text-6xl">
            {settings.tagline}
          </h1>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link
              href="/for-brands"
              className="border border-paper-dark/40 px-6 py-3 text-sm uppercase tracking-widest transition hover:border-gold hover:text-gold"
            >
              For brands
            </Link>
            <Link
              href="/artworks"
              className="border border-paper-dark/40 px-6 py-3 text-sm uppercase tracking-widest transition hover:border-gold hover:text-gold"
            >
              Artworks
            </Link>
          </div>
          <p className="mt-10 text-xs uppercase tracking-widest text-paper-dark/50">Scroll ↓</p>
        </div>
      </section>

      {/* Selected Work — tile grid */}
      <section className="mx-auto max-w-[1280px] px-6 py-20 md:px-10 md:py-28">
        <div className="mb-10 flex items-end justify-between gap-6">
          <p className="text-xs font-medium uppercase tracking-widest text-gold">Selected work</p>
          <Link
            href="/portfolio"
            className="text-sm text-ink underline decoration-gold decoration-2 underline-offset-4"
          >
            All work →
          </Link>
        </div>
        <ProjectList projects={selected} />
      </section>

      {/* One-line studio statement */}
      <section className="mx-auto max-w-[1280px] px-6 pb-24 md:px-10 md:pb-32">
        <Reveal>
          <p className="max-w-3xl font-display text-2xl italic leading-snug text-ink md:text-3xl">
            {settings.statement}
          </p>
        </Reveal>
      </section>
    </>
  );
}
