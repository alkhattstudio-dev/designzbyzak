import Link from "next/link";
import Image from "next/image";
import { getFeaturedProjects, getSiteSettings } from "./lib/data";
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

      {/* Selected Work — large alternating blocks, newest first */}
      <section className="mx-auto max-w-[1280px] px-6 py-20 md:px-10 md:py-28">
        <p className="mb-12 text-xs font-medium uppercase tracking-widest text-gold">Selected work</p>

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
                      <p className="flex items-center gap-3 text-sm text-stone">
                        <span className="capitalize">{p.discipline}</span>
                        <span className="h-1 w-1 rotate-45 bg-gold" />
                        <span className="text-xs uppercase tracking-widest">{kindLabel[p.kind]}</span>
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
