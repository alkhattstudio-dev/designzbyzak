import type { Metadata } from "next";
import Link from "next/link";
import { getPatternCollections } from "../lib/data";
import CollectionTile from "../components/CollectionTile";
import Reveal from "../components/Reveal";
import PageHeader from "../components/PageHeader";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Named pattern collections — surface designs available to license or commission, each shown across its applications and colourways.",
};

export default async function CollectionsPage() {
  const collections = await getPatternCollections();

  return (
    <section className="pb-32 md:pb-48">
      <PageHeader
        eyebrow="Collections"
        title="Pattern, drawn as a body of work"
        intro="Surface-pattern collections built on the classical Islamic arts — available to license or to commission, each shown across its applications and colourways."
      />

      <div className="mx-auto max-w-[1600px] px-[clamp(24px,4vw,64px)]">
        {collections.length === 0 ? (
          <p className="mt-16 text-stone">Collections are on their way.</p>
        ) : (
          <div className="mt-16 grid grid-cols-1 gap-6 md:mt-20 md:grid-cols-2">
            {collections.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 80}>
                <CollectionTile project={p} />
              </Reveal>
            ))}
          </div>
        )}

        <div className="mt-24 border-t border-ink/12 pt-10">
          <Link href="/contact?type=license" className="link-underline text-sm uppercase tracking-[0.14em] text-ink">
            Enquire about licensing →
          </Link>
        </div>
      </div>
    </section>
  );
}
