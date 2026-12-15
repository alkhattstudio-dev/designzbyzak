import type { Metadata } from "next";
import Link from "next/link";
import { getLiveEvents, getLivePage } from "../lib/data";
import ImageSlot from "../components/ImageSlot";
import Reveal from "../components/Reveal";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getLivePage();
  return {
    title: seo.title,
    description: seo.description,
    openGraph: {
      title: seo.title,
      description: seo.description,
      images: seo.shareImage ? [{ url: seo.shareImage }] : undefined,
    },
  };
}

export default async function LivePage() {
  const page = await getLivePage();
  const events = await getLiveEvents();

  return (
    <>
      {/* Hero image — full bleed */}
      <section className="w-full">
        <ImageSlot src={page.heroImage} alt="Live calligraphy" ratio="21/9" label="Live hero image" sizes="100vw" />
      </section>

      {/* Editable intro text */}
      <section className="mx-auto max-w-[1280px] px-6 py-16 md:px-10 md:py-24">
        <p className="text-xs uppercase tracking-widest text-stone">Live calligraphy</p>
        <h1 className="mt-3 max-w-2xl font-display text-5xl font-light leading-[1.05] text-ink md:text-6xl">
          {page.heading}
        </h1>
        <p className="mt-4 max-w-xl text-stone">{page.intro}</p>
        <Link
          href="/contact"
          className="mt-8 inline-block bg-ink px-8 py-4 text-sm uppercase tracking-widest text-paper transition hover:bg-gold"
        >
          {page.ctaText}
        </Link>
      </section>

      {/* How it works — 3 numbered steps */}
      {page.howItWorks.length > 0 && (
        <section className="mx-auto max-w-[1280px] px-6 pb-8 md:px-10 md:pb-12">
          <p className="border-t border-ink/15 pt-6 text-xs uppercase tracking-widest text-stone">
            How it works
          </p>
          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
            {page.howItWorks.map((step, i) => (
              <Reveal key={i} delay={i * 80}>
                <div>
                  <p className="text-xs tracking-widest text-stone">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-light text-ink">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-stone">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Events — as cards, each opening its own page */}
      <section className="mx-auto max-w-[1280px] px-6 pb-28 pt-12 md:px-10 md:pb-36">
        <p className="border-t border-ink/15 pt-6 text-xs uppercase tracking-widest text-stone">Events</p>
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((e, i) => (
            <Reveal key={e.slug} delay={(i % 3) * 80}>
              <Link href={`/live/${e.slug}`} className="group block">
                <div className="overflow-hidden">
                  <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                    <ImageSlot src={e.cover} alt={e.title} ratio="4/5" label={e.title} />
                  </div>
                </div>
                <h3 className="mt-3 font-display text-2xl font-light text-ink transition-colors group-hover:text-gold">
                  {e.title}
                </h3>
                {e.description && <p className="mt-1 text-sm text-stone">{e.description}</p>}
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
