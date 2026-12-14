import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArtwork } from "../../lib/data";
import ImageSlot from "../../components/ImageSlot";
import Reveal from "../../components/Reveal";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = await getArtwork(slug);
  if (!a) return { title: "Artwork not found" };
  return { title: a.title, description: a.meaning };
}

export default async function ArtworkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const art = await getArtwork(slug);
  if (!art) notFound();

  const flat = art.images?.[0]?.src ?? "";
  // Sacred-text works show the flat artwork only — never the mockups.
  const extra = art.sacredText ? [] : (art.images ?? []).slice(1);
  const details: [string, string | undefined][] = [
    ["Category", art.category],
    ["Medium", art.medium],
    ["Size", art.size],
    ["Year", art.year],
    ["Availability", art.availability],
  ];

  return (
    <section className="mx-auto max-w-[1280px] px-6 pb-28 pt-36 md:px-10 md:pb-36 md:pt-44">
      <Link href="/artworks" className="text-xs uppercase tracking-widest text-stone hover:text-ink">
        ← Art
      </Link>

      <div className="mt-8 grid grid-cols-1 items-start gap-10 md:grid-cols-[1.3fr_1fr] md:gap-16">
        {/* Flat artwork — the piece */}
        <ImageSlot src={flat} alt={art.images?.[0]?.alt ?? art.title} ratio="4/5" label={art.title} sizes="(max-width: 768px) 100vw, 60vw" />

        {/* Details */}
        <div className="md:sticky md:top-28">
          <h1 className="font-display text-4xl font-light leading-tight text-ink md:text-5xl">
            {art.title}
          </h1>
          {art.arabic && (
            <p className="mt-3 font-display text-3xl font-light text-stone" dir="rtl">
              {art.arabic}
            </p>
          )}
          {art.meaning && <p className="mt-4 max-w-md text-ink/80">{art.meaning}</p>}

          <dl className="mt-8 space-y-3 border-t border-ink/15 pt-6">
            {details
              .filter(([, v]) => v)
              .map(([label, value]) => (
                <div key={label} className="flex justify-between gap-6 text-sm">
                  <dt className="uppercase tracking-widest text-stone">{label}</dt>
                  <dd className="text-ink">{value}</dd>
                </div>
              ))}
          </dl>

          <Link
            href={`/contact?piece=${encodeURIComponent(art.title)}`}
            className="mt-8 inline-block bg-ink px-8 py-4 text-sm uppercase tracking-widest text-paper transition hover:bg-gold"
          >
            Enquire about this piece
          </Link>
        </div>
      </div>

      {/* Mockups (hidden for sacred-text works) */}
      {extra.length > 0 && (
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {extra.map((img, i) => (
            <Reveal key={i} delay={(i % 2) * 80}>
              <ImageSlot src={img.src} alt={img.alt ?? art.title} ratio="4/5" label={art.title} />
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
