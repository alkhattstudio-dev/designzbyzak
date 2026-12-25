import Link from "next/link";
import ImageSlot from "./ImageSlot";

// A small square tile — same visual language as the Selected Work cards.
// Square image + number + title + one short line. Links wherever `href` points.
export default function ServiceTile({
  href,
  image,
  number,
  title,
  line,
}: {
  href: string;
  image: string;
  number?: string;
  title: string;
  line?: string;
}) {
  return (
    <Link href={href} className="group block">
      <div className="overflow-hidden">
        <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
          <ImageSlot
            src={image}
            alt={title}
            ratio="1/1"
            label={title}
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
      </div>
      {number && (
        <div className="mt-4 flex items-center gap-x-3 text-xs uppercase tracking-[0.14em] text-stone">
          <span>{number}</span>
          <span className="h-px w-4 bg-stone/50" />
        </div>
      )}
      <h3 className="mt-2 font-display text-2xl font-light text-ink transition-colors group-hover:text-gold">
        {title}
      </h3>
      {line && <p className="mt-1 text-sm text-stone">{line}</p>}
    </Link>
  );
}
