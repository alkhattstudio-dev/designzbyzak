import { ReactNode } from "react";
import Reveal from "./Reveal";

// Every non-home page opens with this — identical eyebrow (gold, uppercase,
// tracked) + big Gilda title + optional one-line intro + thin rule, at the same
// top spacing everywhere, so the pages feel like one site.
export default function PageHeader({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="mx-auto max-w-[1280px] px-6 pt-36 md:px-10 md:pt-48">
      <Reveal>
        {eyebrow && (
          <p className="text-xs font-medium uppercase tracking-widest text-gold">{eyebrow}</p>
        )}
        <h1 className="mt-4 max-w-3xl font-display text-5xl font-normal leading-[1.04] text-ink md:text-7xl">
          {title}
        </h1>
        {intro && <p className="mt-6 max-w-xl text-base leading-relaxed text-stone">{intro}</p>}
        {children}
        <span className="mt-10 block h-px w-full bg-ink/15" />
      </Reveal>
    </header>
  );
}
