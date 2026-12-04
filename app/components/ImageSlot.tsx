import Image from "next/image";

// One image primitive for the whole site. If `src` is set it renders a
// next/image cropped to the given aspect ratio; if not, it shows a neat
// dashed placeholder at the SAME ratio, so layouts never shift when real
// images land. Keep to a small set of ratios (4/5, 16/9).
export default function ImageSlot({
  src,
  alt = "",
  ratio = "4/5",
  label = "Image",
  dark = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  className = "",
}: {
  src?: string;
  alt?: string;
  ratio?: string;
  label?: string;
  dark?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div style={{ aspectRatio: ratio }} className={`relative w-full overflow-hidden ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      ) : (
        <div
          className={`flex h-full w-full items-center justify-center gap-2 border border-dashed ${
            dark ? "border-paper-dark/25 text-paper-dark/40" : "border-ink/20 text-stone"
          }`}
        >
          <span className="h-2 w-2 rotate-45 bg-gold" />
          <span className="text-[11px] uppercase tracking-widest">{label}</span>
        </div>
      )}
    </div>
  );
}
