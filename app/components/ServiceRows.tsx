import Link from "next/link";
import { ServiceItem } from "../lib/content";
import Reveal from "./Reveal";

// Full-width numbered editorial rows. Desktop: two columns per row — left
// (~40%) holds number / title / audience; right (~60%) holds the description,
// deliverables on one line, then the link. Mobile stacks left above right.
export default function ServiceRows({ services }: { services: ServiceItem[] }) {
  return (
    <div>
      {services.map((s) => (
        <Reveal key={s.number + s.title}>
          <div className="grid grid-cols-1 gap-6 border-t border-ink/15 py-12 md:grid-cols-[2fr_3fr] md:gap-12 md:py-16">
            {/* Left */}
            <div>
              <p className="text-xs uppercase tracking-widest text-stone">{s.number}</p>
              <h3 className="mt-3 font-display text-3xl font-light leading-tight text-ink md:text-4xl">
                {s.title}
              </h3>
              {s.audience && (
                <p className="mt-3 text-xs uppercase tracking-[0.2em] text-stone">{s.audience}</p>
              )}
            </div>

            {/* Right */}
            <div>
              <p className="max-w-xl leading-relaxed text-ink/80">{s.description}</p>
              {s.deliverables.length > 0 && (
                <p className="mt-4 text-sm text-stone">{s.deliverables.join(" · ")}</p>
              )}
              <Link
                href={s.linkUrl}
                className="group mt-6 inline-flex items-center gap-2 text-sm text-ink"
              >
                <span className="underline decoration-gold decoration-2 underline-offset-4">
                  {s.linkText}
                </span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
