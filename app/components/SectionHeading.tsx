import { ReactNode } from "react";

// Single source of truth for section headings so type sizes never drift.
// eyebrow = small gold label; title = H2 (Gilda Display 400, text-3xl md:text-4xl).
// (`light` is accepted for backward compatibility but no longer needed — the
// whole site is light.)
export default function SectionHeading({
  eyebrow,
  title,
  children,
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      {eyebrow && (
        <p className="mb-3 font-sans text-xs font-medium uppercase tracking-widest text-gold">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl font-normal leading-[1.1] text-ink md:text-4xl">
        {title}
      </h2>
      {children && <div className="mt-4 max-w-xl text-lg text-stone">{children}</div>}
    </div>
  );
}
