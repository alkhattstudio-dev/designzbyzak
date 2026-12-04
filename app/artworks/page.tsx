import type { Metadata } from "next";
import Link from "next/link";
import { getArtworks } from "../lib/data";
import SectionHeading from "../components/SectionHeading";
import ImageSlot from "../components/ImageSlot";
import ArtworkGallery from "../components/ArtworkGallery";
import StudiesStrip from "../components/StudiesStrip";
import Reveal from "../components/Reveal";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Artworks",
  description:
    "Original Arabic calligraphy and artwork — The Awakening series, traditional pieces, commissions and studies.",
};

export default async function ArtworksPage() {
  const artworks = await getArtworks();
  return (
    <div className="min-h-screen bg-ink-dark text-paper-dark">
      {/* Featured series — The Awakening */}
      <section className="mx-auto max-w-[1280px] px-6 pb-16 pt-36 md:px-10 md:pb-24 md:pt-48">
        <SectionHeading light eyebrow="Featured series" title={artworks.awakening.title}>
          {artworks.awakening.blurb}
        </SectionHeading>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {artworks.awakening.images.map((src, i) => (
            <Reveal key={i} delay={(i % 3) * 80}>
              <ImageSlot src={src} alt={`${artworks.awakening.title} ${i + 1}`} ratio="4/5" label="The Awakening" dark />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Traditional calligraphy */}
      <section className="mx-auto max-w-[1280px] px-6 py-16 md:px-10 md:py-24">
        <SectionHeading light eyebrow="Classical" title={artworks.traditional.title} className="mb-10">
          {artworks.traditional.blurb}
        </SectionHeading>
        <ArtworkGallery items={artworks.traditional.items} />
      </section>

      {/* Commissions */}
      <section className="mx-auto max-w-[1280px] px-6 py-16 md:px-10 md:py-24">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          <div>
            <SectionHeading light eyebrow="Bespoke" title={artworks.commissions.title}>
              {artworks.commissions.blurb}
            </SectionHeading>
            <Link
              href="/contact"
              className="mt-6 inline-block bg-gold px-8 py-4 text-sm uppercase tracking-widest text-ink-dark transition hover:bg-paper-dark"
            >
              Commission a piece
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {artworks.commissions.images.map((src, i) => (
              <Reveal key={i} delay={i * 80}>
                <ImageSlot src={src} alt="Commission" ratio="4/5" label="Commission" dark />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Studies — quieter, at the very end */}
      <section className="mx-auto max-w-[1280px] px-6 py-16 pb-28 md:px-10 md:py-24 md:pb-36">
        <SectionHeading light eyebrow="Off to the side" title={artworks.studies.title} className="mb-10">
          {artworks.studies.blurb}
        </SectionHeading>
        <StudiesStrip items={artworks.studies.items} />
      </section>
    </div>
  );
}
