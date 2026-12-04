import { ArtItem } from "../lib/content";
import ImageSlot from "./ImageSlot";
import Reveal from "./Reveal";

// A quieter, smaller strip for experimental / typographic studies — shown at
// the very end of the Artworks page. Horizontal scroll on small screens.
export default function StudiesStrip({ items }: { items: ArtItem[] }) {
  return (
    <div className="flex gap-6 overflow-x-auto pb-2">
      {items.map((item, i) => (
        <Reveal key={item.title + i} delay={(i % 4) * 60} className="w-48 shrink-0">
          <figure>
            <ImageSlot src={item.src} alt={item.title} ratio={item.ratio} label={item.title} dark />
            <figcaption className="mt-2 text-sm text-paper-dark/50">{item.title}</figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}
