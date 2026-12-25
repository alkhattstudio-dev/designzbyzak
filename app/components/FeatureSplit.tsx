import Link from "next/link";
import { ReactNode } from "react";
import ImageSlot from "./ImageSlot";
import ImageReveal from "./ImageReveal";
import Reveal from "./Reveal";

// A reusable 50/50 feature band: a text panel on one side (subtle stone ground)
// and a full-height image flush to the opposite edge. `flip` swaps the sides so
// successive blocks alternate. Used for Services / "work with me", the craft
// teaser, or a featured project.
export default function FeatureSplit({
  eyebrow,
  title,
  children,
  linkHref,
  linkLabel,
  image,
  imageAlt,
  flip = false,
  tone = "stone",
}: {
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  linkHref?: string;
  linkLabel?: string;
  image?: string;
  imageAlt?: string;
  flip?: boolean;
  tone?: "stone" | "paper";
}) {
  const panelBg = tone === "stone" ? "bg-[var(--color-stone-bg)]" : "bg-paper";
  return (
    <section className="grid grid-cols-1 md:grid-cols-2">
      {/* Text panel */}
      <div
        className={`flex items-center ${panelBg} px-[clamp(24px,4vw,64px)] py-20 md:py-32 ${
          flip ? "md:order-2" : "md:order-1"
        }`}
      >
        <Reveal className="max-w-md">
          {eyebrow && (
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-gold">{eyebrow}</p>
          )}
          <h2 className="mt-4 font-display text-4xl leading-[1.05] text-ink">{title}</h2>
          {children && <div className="mt-5 space-y-4 text-base leading-relaxed text-ink/75">{children}</div>}
          {linkHref && linkLabel && (
            <Link
              href={linkHref}
              className="link-underline mt-7 inline-block text-xs uppercase tracking-[0.14em] text-ink"
            >
              {linkLabel} →
            </Link>
          )}
        </Reveal>
      </div>

      {/* Image, full height, flush to the edge */}
      <div className={`${flip ? "md:order-1" : "md:order-2"}`}>
        <ImageReveal className="h-full min-h-[320px]">
          <ImageSlot
            src={image}
            alt={imageAlt ?? ""}
            ratio="4/5"
            label="Image"
            sizes="(max-width: 768px) 100vw, 50vw"
            className="h-full"
          />
        </ImageReveal>
      </div>
    </section>
  );
}
