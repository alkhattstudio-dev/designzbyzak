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

  return (
    <div className="min-h-screen bg-ink-dark text-paper-dark">
      <section className="mx-auto max-w-[1280px] px-6 pb-12 pt-36 md:px-10 md:pb-16 md:pt-48">
        <SectionHeading light eyebrow="Artworks" title="Collections">
          Original calligraphy and artwork, grouped into series. Open a collection to see each piece.
        </SectionHeading>
      </section>

      <section className="mx-auto max-w-[1280px] px-6 pb-28 md:px-10 md:pb-36">
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 3) * 80}>
              <Link href={`/artworks/${c.slug}`} className="group block">
                <div className="overflow-hidden">
                  <div className="transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                    <ImageSlot src={c.cover} alt={c.title} ratio="4/5" label={c.title} dark />
                  </div>
                </div>
                <h3 className="mt-3 font-display text-xl text-paper-dark transition-colors group-hover:text-gold">
                  {c.title}
                </h3>
                {c.intro && <p className="mt-1 text-sm text-paper-dark/60">{c.intro}</p>}
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
