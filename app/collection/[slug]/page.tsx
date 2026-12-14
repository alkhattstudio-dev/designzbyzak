import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCollection } from "../../lib/data";
import ArtCard from "../../components/ArtCard";
import Reveal from "../../components/Reveal";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await getCollection(slug);
  if (!data) return { title: "Collection not found" };
  return { title: data.collection.title, description: data.collection.story };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await getCollection(slug);
  if (!data) notFound();
  const { collection, works } = data;

  return (
    <section className="mx-auto max-w-[1280px] px-6 pb-28 pt-36 md:px-10 md:pb-36 md:pt-48">
      <Link href="/artworks" className="text-xs uppercase tracking-widest text-stone hover:text-ink">
        ← Art
      </Link>
      <p className="mt-8 text-xs uppercase tracking-widest text-stone">Collection</p>
      <h1 className="mt-3 font-display text-5xl font-light leading-[1.05] text-ink md:text-6xl">
        {collection.title}
        {collection.arabicTitle ? (
          <span className="ml-3 text-stone" dir="rtl">
            {collection.arabicTitle}
          </span>
        ) : null}
      </h1>
      {collection.story && <p className="mt-4 max-w-2xl text-lg font-light text-ink/80">{collection.story}</p>}

      {works.length > 0 && (
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {works.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 3) * 80}>
              <ArtCard artwork={a} />
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
