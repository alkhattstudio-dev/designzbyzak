import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCollection } from "../../lib/data";
import SectionHeading from "../../components/SectionHeading";
import ImageSlot from "../../components/ImageSlot";
import Reveal from "../../components/Reveal";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = await getCollection(slug);
  if (!collection) return { title: "Collection not found" };
  return { title: collection.title, description: collection.intro };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = await getCollection(slug);
  if (!collection) notFound();

  return (
    <div className="min-h-screen bg-ink-dark text-paper-dark">
      {/* Header */}
      <section className="mx-auto max-w-[1280px] px-6 pb-12 pt-36 md:px-10 md:pb-16 md:pt-48">
        <Link
          href="/artworks"
          className="font-sans text-xs font-medium uppercase tracking-widest text-paper-dark/50 hover:text-gold"
        >
          ← Artworks
        </Link>
        <div className="mt-8">
          <SectionHeading light eyebrow="Collection" title={collection.title}>
            {collection.intro}
          </SectionHeading>
        </div>
      </section>

      {/* Pieces — image + description, alternating sides */}
      <section className="mx-auto max-w-[1280px] space-y-16 px-6 pb-16 md:space-y-24 md:px-10 md:pb-24">
        {collection.pieces.map((piece, i) => {
          const flip = i % 2 === 1;
          return (
            <Reveal key={i}>
              <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-14">
                <div className={flip ? "md:order-2" : ""}>
                  <ImageSlot
                    src={piece.src}
                    alt={piece.title}
                    ratio={piece.ratio}
                    label={piece.title}
                    dark
                  />
                </div>
                <div className={flip ? "md:order-1" : ""}>
                  <h2 className="font-display text-2xl text-paper-dark md:text-3xl">{piece.title}</h2>
                  {piece.meta && (
                    <p className="mt-1 text-sm text-paper-dark/50">{piece.meta}</p>
                  )}
                  {piece.description && (
                    <p className="mt-4 max-w-md leading-relaxed text-paper-dark/80">
                      {piece.description}
                    </p>
                  )}
                </div>
              </div>
            </Reveal>
          );
        })}
      </section>

      {/* Optional CTA (e.g. commissions) */}
      {collection.ctaLabel && collection.ctaHref && (
        <section className="mx-auto max-w-[1280px] px-6 pb-28 md:px-10 md:pb-36">
          <Link
            href={collection.ctaHref}
            className="inline-block bg-gold px-8 py-4 text-sm uppercase tracking-widest text-ink-dark transition hover:bg-paper-dark"
          >
            {collection.ctaLabel}
          </Link>
        </section>
      )}
    </div>
  );
}
