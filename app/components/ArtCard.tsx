import Link from "next/link";
import { Artwork } from "../lib/content";
import ImageSlot from "./ImageSlot";

// An artwork tile — flat image, title, with the meaning revealed on hover.
export default function ArtCard({ artwork }: { artwork: Artwork }) {
  const cover = artwork.images?.[0]?.src ?? "";
  return (
    <Link href={`/artworks/${artwork.slug}`} className="group block">
      <div className="relative overflow-hidden">
        <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
          <ImageSlot src={cover} alt={artwork.images?.[0]?.alt ?? artwork.title} ratio="4/5" label={artwork.title} />
        </div>
        {artwork.meaning && (
          <div className="pointer-events-none absolute inset-0 flex items-end bg-ink/0 p-4 opacity-0 transition-all duration-500 group-hover:bg-ink/45 group-hover:opacity-100">
            <span className="text-sm text-paper">{artwork.meaning}</span>
          </div>
        )}
      </div>
      <h3 className="mt-3 font-display text-xl text-ink transition-colors group-hover:text-gold">
        {artwork.title}
      </h3>
      {artwork.availability && (
        <p className="mt-1 text-xs uppercase tracking-[0.14em] text-stone">{artwork.availability}</p>
      )}
    </Link>
  );
}
