"use client";

import { useState } from "react";
import Link from "next/link";
import { Artwork, Collection } from "../lib/content";
import ArtCard from "./ArtCard";
import ImageSlot from "./ImageSlot";
import Reveal from "./Reveal";

type Tab = "All" | "Collections" | "Individual works" | "Commissions";
const TABS: Tab[] = ["All", "Collections", "Individual works", "Commissions"];

export default function ArtTabs({
  artworks,
  collections,
}: {
  artworks: Artwork[];
  collections: Collection[];
}) {
  const [tab, setTab] = useState<Tab>("All");

  const shown =
    tab === "Individual works"
      ? artworks.filter((a) => !a.collectionSlug)
      : tab === "Commissions"
        ? artworks.filter((a) => a.type === "Commission")
        : artworks;

  return (
    <div>
      <div className="flex flex-wrap gap-x-8 gap-y-2 border-y border-ink/15 py-4">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`text-xs uppercase tracking-widest transition ${
              tab === t ? "text-ink" : "text-stone hover:text-ink"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "Collections" ? (
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 3) * 80}>
              <Link href={`/collection/${c.slug}`} className="group block">
                <div className="overflow-hidden">
                  <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                    <ImageSlot src={c.cover} alt={c.title} ratio="4/5" label={c.title} />
                  </div>
                </div>
                <h3 className="mt-3 font-display text-xl text-ink">
                  {c.title}
                  {c.arabicTitle ? <span className="ml-2 text-stone">{c.arabicTitle}</span> : null}
                </h3>
                <p className="mt-1 text-xs uppercase tracking-widest text-stone">Collection</p>
              </Link>
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 3) * 80}>
              <ArtCard artwork={a} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
