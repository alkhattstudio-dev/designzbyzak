import type { Metadata } from "next";
import Link from "next/link";
import { getArtworks, getCollections, getArtPage } from "../lib/data";
import ArtTabs from "../components/ArtTabs";
import Reveal from "../components/Reveal";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getArtPage();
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

export default async function ArtPage() {
  const [artworks, collections, page] = await Promise.all([
    getArtworks(),
    getCollections(),
    getArtPage(),
  ]);

  return (
    <section className="mx-auto max-w-[1280px] px-6 pb-28 pt-36 md:px-10 md:pb-36 md:pt-48">
      <p className="text-xs uppercase tracking-widest text-stone">Art</p>
      <h1 className="mt-3 max-w-2xl font-display text-5xl font-light leading-[1.05] text-ink md:text-6xl">
        {page.heading}
      </h1>
      <p className="mt-4 max-w-xl text-stone">{page.intro}</p>

      <div className="mt-12">
        <ArtTabs artworks={artworks} collections={collections} />
      </div>

      {/* Commissions block */}
      <Reveal>
        <div className="mt-20 border-t border-ink/15 pt-12 md:mt-28">
          <h2 className="max-w-xl font-display text-3xl font-light leading-tight text-ink md:text-4xl">
            {page.commissionsTitle}
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-stone">{page.commissionsText}</p>
          <Link
            href={page.commissionsButtonUrl}
            className="mt-6 inline-block bg-ink px-8 py-4 text-sm uppercase tracking-widest text-paper transition hover:bg-gold"
          >
            {page.commissionsButtonText} →
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
