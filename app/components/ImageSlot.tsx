import Image from "next/image";

// One image primitive for the whole site. If `src` is set it renders a
// next/image cropped to the given aspect ratio; if not, it shows a neat
// dashed placeholder at the SAME ratio, so layouts never shift when real
// images land. Use only the house ratios: 4/5 (portrait), 3/2 (landscape),
// 16/9 (wide/full-bleed). `priority` on the hero only — everything else is
// lazy by default. next/image serves AVIF/WebP automatically.
export default function ImageSlot({
  src,
  alt = "",
  ratio = "4/5",
  label = "Image",
  sizes = "(max-width: 768px) 100vw, 50vw",
  className = "",
  priority = false,
}: {
  src?: string;
  alt?: string;
  ratio?: string;
  label?: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div style={{ aspectRatio: ratio }} className={`relative w-full overflow-hidden ${className}`}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          loading={priority ? undefined : "lazy"}
          className="object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center gap-2 border border-dashed border-ink/20 text-stone">
          <span className="h-2 w-2 rotate-45 bg-gold" />
          <span className="text-[11px] uppercase tracking-[0.14em]">{label}</span>
        </div>
      )}
    </div>
  );
}
