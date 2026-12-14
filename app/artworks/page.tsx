import type { Metadata } from "next";
import Link from "next/link";
import { getArtworks } from "../lib/data";
import ImageSlot from "../components/ImageSlot";
import Reveal from "../components/Reveal";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Art",
  description: "Original Arabic calligraphy and artwork, and bespoke commissions.",
};

export default async function ArtPage() {
  const artworks = await getArtworks();
  const works = artworks.filter((a) => !a.bespoke);
  const bespoke = artworks.filter((a) => a.bespoke);

  return (
    <section className="mx-auto max-w-[1280px] px-6 pb-28 pt-36 md:px-10 md:pb-36 md:pt-48">
      <p className="text-xs uppercase tracking-widest text-stone">Art</p>
      <h1 className="mt-3 max-w-2xl font-display text-5xl font-light leading-[1.05] text-ink md:text-6xl">
        Original artwork
      </h1>
      <p className="mt-4 max-w-xl text-stone">
        Arabic calligraphy and letter-led pieces — and bespoke commissions made for people and spaces.
      </p>

      {/* Artworks grid */}
      <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {works.map((a, i) => (
          <Reveal key={a.slug} delay={(i % 3) * 80}>
            <figure>
              <ImageSlot src={a.src} alt={a.title} ratio="4/5" label={a.title} />
              <figcaption className="mt-3">
                <p className="font-display text-xl text-ink">{a.title}</p>
                {a.description && <p className="mt-1 text-sm text-stone">{a.description}</p>}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>

      {/* Bespoke commissions */}
      {bespoke.length > 0 && (
        <div className="mt-24 border-t border-ink/15 pt-12">
          <p className="text-xs uppercase tracking-widest text-stone">Bespoke</p>
          <h2 className="mt-3 max-w-xl font-display text-3xl font-light text-ink md:text-4xl">
            Commissions
          </h2>
          <p className="mt-3 max-w-xl text-stone">
            Names, verses and dedications, rendered by hand for a home, a gift or a space.
          </p>
          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {bespoke.map((a, i) => (
              <Reveal key={a.slug} delay={(i % 3) * 80}>
                <figure>
                  <ImageSlot src={a.src} alt={a.title} ratio="4/5" label={a.title} />
                  <figcaption className="mt-3">
                    <p className="font-display text-xl text-ink">{a.title}</p>
                    {a.description && <p className="mt-1 text-sm text-stone">{a.description}</p>}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <Link
            href="/contact"
            className="mt-10 inline-block bg-ink px-8 py-4 text-sm uppercase tracking-widest text-paper transition hover:bg-gold"
          >
            Commission a piece
          </Link>
        </div>
      )}
    </section>
  );
}
