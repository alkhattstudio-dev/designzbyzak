import type { Metadata } from "next";
import Link from "next/link";
import { getCollections } from "../lib/data";
import SectionHeading from "../components/SectionHeading";
import ImageSlot from "../components/ImageSlot";
import Reveal from "../components/Reveal";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Artworks",
  description:
    "Original Arabic calligraphy and artwork — collections and series, from The Awakening to traditional pieces, commissions and studies.",
};

export default async function ArtworksPage() {
  const collections = await getCollections();
  const featured = collections.filter((c) => c.featured);
  const rest = collections.filter((c) => !c.featured);

  return (
    <div className="min-h-screen bg-ink-dark text-paper-dark">
      <section className="mx-auto max-w-[1280px] px-6 pb-12 pt-36 md:px-10 md:pb-16 md:pt-48">
        <SectionHeading light eyebrow="Artworks" title="Collections">
          Original calligraphy and artwork, grouped into series. Open a collection to see each piece.
        </SectionHeading>
      </section>

      {/* Featured collections — large */}
      {featured.length > 0 && (
        <section className="mx-auto max-w-[1280px] space-y-16 px-6 pb-16 md:px-10 md:pb-20">
          {featured.map((c) => (
            <Reveal key={c.slug}>
              <Link href={`/artworks/${c.slug}`} className="group block">
                <ImageSlot
                  src={c.cover}
                  alt={c.title}
                  ratio="16/9"
                  label={c.title}
                  dark
                  sizes="100vw"
                  className="transition-opacity duration-500 group-hover:opacity-90"
                />
                <div className="mt-5">
                  <h2 className="font-display text-3xl font-medium md:text-4xl">{c.title}</h2>
                  <p className="mt-2 max-w-2xl text-paper-dark/70">{c.intro}</p>
                  <span className="mt-4 inline-block text-sm underline decoration-gold decoration-2 underline-offset-4">
                    View collection →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </section>
      )}

      {/* The rest — grid */}
      {rest.length > 0 && (
        <section className="mx-auto max-w-[1280px] px-6 pb-28 md:px-10 md:pb-36">
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 3) * 80}>
                <Link href={`/artworks/${c.slug}`} className="group block">
                  <ImageSlot
                    src={c.cover}
                    alt={c.title}
                    ratio="4/5"
                    label={c.title}
                    dark
                    className="transition-opacity duration-500 group-hover:opacity-90"
                  />
                  <h3 className="mt-3 font-display text-xl text-paper-dark">{c.title}</h3>
                  <p className="mt-1 text-sm text-paper-dark/60">{c.intro}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
