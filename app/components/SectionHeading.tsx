import { ReactNode } from "react";

// Single source of truth for section headings so type sizes never drift.
// eyebrow = small gold label; title = H2 (Fraunces 600, text-3xl md:text-4xl).
export default function SectionHeading({
  eyebrow,
  title,
  children,
  light = false,
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode; // optional lead line under the title
  light?: boolean; // true on dark backgrounds
  className?: string;
}) {
  return (
    <div className={className}>
      {eyebrow && (
        <p className="mb-3 font-sans text-xs font-medium uppercase tracking-widest text-gold">
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-3xl font-medium leading-[1.1] md:text-4xl ${
          light ? "text-paper-dark" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {children && (
        <div className={`mt-4 max-w-xl text-lg ${light ? "text-paper-dark/70" : "text-stone"}`}>
          {children}
        </div>
      )}
    </div>
  );
}
