import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLiveEvent } from "../../lib/data";
import ImageSlot from "../../components/ImageSlot";
import Reveal from "../../components/Reveal";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = await getLiveEvent(slug);
  if (!event) return { title: "Event not found" };
  return { title: event.title, description: event.description };
}

export default async function LiveEventPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = await getLiveEvent(slug);
  if (!event) notFound();

  return (
    <>
      {/* Cover — full bleed */}
      <section className="w-full">
        <ImageSlot src={event.cover} alt={event.title} ratio="16/9" label={event.title} sizes="100vw" />
      </section>

      <section className="mx-auto max-w-[1280px] px-6 py-16 md:px-10 md:py-24">
        <Link href="/live" className="text-xs uppercase tracking-widest text-stone hover:text-ink">
          ← Live calligraphy
        </Link>
        <h1 className="mt-8 font-display text-5xl font-light leading-[1.02] text-ink md:text-7xl">
          {event.title}
        </h1>
        {event.description && (
          <p className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-ink/80">
            {event.description}
          </p>
        )}

        {/* Optional video */}
        {event.video && (
          <video
            src={event.video}
            autoPlay
            muted
            loop
            playsInline
            className="mt-10 aspect-[16/9] w-full object-cover"
          />
        )}
      </section>

      {/* Gallery */}
      {event.images.length > 0 && (
        <section className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 px-6 pb-28 sm:grid-cols-2 md:px-10 md:pb-36">
          {event.images.map((src, i) => (
            <Reveal key={i} delay={(i % 2) * 80}>
              <ImageSlot src={src} alt={`${event.title} — ${i + 1}`} ratio="4/5" label={event.title} />
            </Reveal>
          ))}
        </section>
      )}
    </>
  );
}
