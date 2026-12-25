import Link from "next/link";
import { Project } from "../lib/content";
import ImageSlot from "./ImageSlot";
import Reveal from "./Reveal";
import Parallax from "./Parallax";

// Caption style shared across the page — small, uppercase, tracked.
const caption = "mt-3 text-[11px] uppercase tracking-[0.18em] text-stone";

// Editorial case study, light throughout, read top to bottom:
// header → cover → brief → process (the making) → where it's used →
// Collection block (patterns only) → CTA → next project.
export default function ProjectDetail({ project, next }: { project: Project; next?: Project }) {
  const isCollection = project.projectType === "Collection";

  // Eyebrow: category · (Concept | client) · projectType · year
  const meta = [
    project.category,
    project.concept ? "Concept" : project.client,
    project.projectType,
    project.year,
  ].filter(Boolean);

  const colourways = (project.colourways ?? []).filter(Boolean);

  return (
    <article>
      {/* 1 — Short header (no tall hero; visible immediately) */}
      <header className="mx-auto max-w-[1600px] px-[clamp(24px,4vw,64px)] pb-10 pt-32 md:pb-12 md:pt-40">
        <Link href="/work" className="text-xs uppercase tracking-[0.14em] text-stone hover:text-ink">
          ← Work
        </Link>
        <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-[0.14em] text-stone">
          {meta.map((m, i) => (
            <span key={i} className="flex items-center gap-3">
              {i > 0 && <span className="h-px w-4 bg-stone/40" />}
              <span className={m === "Concept" ? "" : ""} style={m === "Concept" ? { color: project.accent } : undefined}>
                {m}
              </span>
            </span>
          ))}
        </div>
        <h1 className="mt-5 font-display text-5xl font-light leading-[1.02] text-ink md:text-7xl">
          {project.title}
        </h1>
        {project.summary && (
          <p className="mt-5 max-w-2xl text-lg font-light leading-relaxed text-ink/80">
            {project.summary}
          </p>
        )}
        <span className="mt-8 block h-px w-24" style={{ backgroundColor: project.accent }} />
      </header>

      {/* 2 — Hero (the cover), full width */}
      <section className="w-full">
        <Parallax>
          <ImageSlot src={project.cover} alt={project.title} ratio="16/9" label={project.title} sizes="100vw" />
        </Parallax>
      </section>

      {/* 3 — The brief: narrow measure, generous margin */}
      {(project.brief || project.story) && (
        <section className="mx-auto max-w-[1600px] px-[clamp(24px,4vw,64px)] py-20 md:py-28">
          <Reveal>
            <div className="max-w-[46ch]">
              <p className="text-xs uppercase tracking-[0.14em] text-stone">The brief</p>
              <p className="mt-5 whitespace-pre-line text-xl font-light leading-relaxed text-ink md:text-2xl">
                {project.brief || project.story}
              </p>
              {(project.role || project.whereUsed) && (
                <dl className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {project.role && (
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.18em] text-stone">Role</dt>
                      <dd className="mt-1 text-ink/80">{project.role}</dd>
                    </div>
                  )}
                  {project.whereUsed && (
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.18em] text-stone">Where it’s used</dt>
                      <dd className="mt-1 text-ink/80">{project.whereUsed}</dd>
                    </div>
                  )}
                </dl>
              )}
            </div>
          </Reveal>
        </section>
      )}

      {/* 4 — Process: the making, sketch → tile → colourways */}
      {project.process.length > 0 && (
        <section className="mx-auto max-w-[1600px] px-[clamp(24px,4vw,64px)] pb-20 md:pb-28">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.14em] text-stone">Process</p>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {project.process.map((step, i) => (
              <Reveal key={i} delay={(i % 3) * 80}>
                <figure>
                  <ImageSlot
                    src={step.src}
                    alt={step.caption ?? `${project.title} — process ${i + 1}`}
                    ratio="4/5"
                    label={`Process ${i + 1}`}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <figcaption className={caption}>
                    {String(i + 1).padStart(2, "0")}
                    {step.caption ? ` · ${step.caption}` : ""}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* 5 — Where it's used: application gallery, full + half mix */}
      {project.images.length > 0 && (
        <section className="mx-auto max-w-[1600px] px-[clamp(24px,4vw,64px)] pb-24 md:pb-32">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.14em] text-stone">Where it’s used</p>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {project.images.map((img, i) => (
              <Reveal key={i} className={img.layout === "full" ? "md:col-span-2" : "md:col-span-1"}>
                <figure>
                  {img.layout === "full" ? (
                    <ImageSlot
                      src={img.src}
                      alt={img.caption ?? project.title}
                      ratio="16/9"
                      label={`${project.title} — full`}
                      sizes="100vw"
                    />
                  ) : (
                    <ImageSlot
                      src={img.src}
                      alt={img.caption ?? project.title}
                      ratio="4/5"
                      label={`${project.title} — half`}
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  )}
                  {img.caption && <figcaption className={caption}>{img.caption}</figcaption>}
                </figure>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* 6 — Collection block (pattern projects only) */}
      {isCollection && (project.repeatTile || colourways.length > 0 || project.spec || project.availableToLicense) && (
        <section className="mx-auto max-w-[1600px] border-t border-ink/12 px-[clamp(24px,4vw,64px)] py-20 md:py-28">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs uppercase tracking-[0.14em] text-stone">The collection</p>
              {project.availableToLicense && (
                <span
                  className="border px-3 py-1 text-[10px] uppercase tracking-[0.18em]"
                  style={{ color: project.accent, borderColor: project.accent }}
                >
                  Available to license
                </span>
              )}
            </div>
          </Reveal>

          {project.repeatTile && (
            <Reveal className="mt-8">
              <figure>
                <ImageSlot
                  src={project.repeatTile}
                  alt={`${project.title} — repeat`}
                  ratio="16/9"
                  label="The repeat"
                  sizes="100vw"
                />
                <figcaption className={caption}>The flat repeat</figcaption>
              </figure>
            </Reveal>
          )}

          {colourways.length > 0 && (
            <div className="mt-8 grid grid-cols-2 gap-6 lg:grid-cols-3">
              {colourways.map((src, i) => (
                <Reveal key={i} delay={(i % 3) * 80}>
                  <ImageSlot
                    src={src}
                    alt={`${project.title} — colourway ${i + 1}`}
                    ratio="4/5"
                    label={`Colourway ${i + 1}`}
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />
                </Reveal>
              ))}
            </div>
          )}

          {project.spec && (
            <p className="mt-8 text-[11px] uppercase tracking-[0.18em] text-stone">{project.spec}</p>
          )}
        </section>
      )}

      {/* 7 — Close / CTA */}
      <section className="mx-auto max-w-[1600px] border-t border-ink/12 px-[clamp(24px,4vw,64px)] py-20 text-center md:py-28">
        <Reveal>
          <Link
            href="/contact"
            className="inline-block border px-8 py-4 text-xs uppercase tracking-[0.18em] transition-colors"
            style={{ color: project.accent, borderColor: project.accent }}
          >
            {project.ctaLabel || "Enquire"}
          </Link>
        </Reveal>
      </section>

      {/* Next project */}
      {next && (
        <section className="mx-auto max-w-[1600px] border-t border-ink/12 px-[clamp(24px,4vw,64px)] py-12">
          <Link href={`/work/${next.slug}`} className="group block text-right">
            <p className="text-xs uppercase tracking-[0.14em] text-stone">Next project</p>
            <p className="mt-1 font-display text-2xl font-light text-ink group-hover:text-gold">
              {next.title}
            </p>
          </Link>
        </section>
      )}
    </article>
  );
}
