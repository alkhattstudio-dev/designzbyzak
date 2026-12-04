import { ArtItem } from "../lib/content";
import ImageSlot from "./ImageSlot";
import Reveal from "./Reveal";

// A simple responsive gallery of artwork items (used on the warm-dark
// Artworks page). Titles/meta sit quietly beneath each piece.
export default function ArtworkGallery({ items }: { items: ArtItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => (
        <Reveal key={item.title + i} delay={(i % 3) * 80}>
          <figure>
            <ImageSlot src={item.src} alt={item.title} ratio={item.ratio} label={item.title} dark />
            <figcaption className="mt-3">
              <p className="font-display text-xl text-paper-dark">{item.title}</p>
              {item.meta && <p className="text-sm text-paper-dark/50">{item.meta}</p>}
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}
