import Link from "next/link";
import { Project } from "../lib/content";
import ImageSlot from "./ImageSlot";
import Reveal from "./Reveal";
import Parallax from "./Parallax";

// Editorial project page: full-bleed cover → category/concept + title + story
// → an editorial mix of full-width and paired images → next project.
export default function ProjectDetail({ project, next }: { project: Project; next?: Project }) {
  return (
    <article>
      {/* Cover — full bleed */}
      <section className="w-full">
        <ImageSlot src={project.cover} alt={project.title} ratio="16/9" label={project.title} sizes="100vw" />
      </section>

      {/* Title + one-paragraph story */}
      <section className="mx-auto max-w-[1280px] px-6 py-16 md:px-10 md:py-24">
        <Link href="/work" className="text-xs uppercase tracking-widest text-stone hover:text-ink">
          ← Work
        </Link>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <span className="text-xs uppercase tracking-widest text-stone">{project.category}</span>
          {project.concept && (
            <span
              className="border px-2 py-1 text-[10px] uppercase tracking-widest"
              style={{ color: project.accent, borderColor: project.accent }}
            >
              Concept
            </span>
          )}
        </div>
        <h1 className="mt-4 font-display text-5xl font-light leading-[1.02] text-ink md:text-7xl">
          {project.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-ink/80">{project.story}</p>
        <span className="mt-8 block h-px w-24" style={{ backgroundColor: project.accent }} />
      </section>

      {/* Images — editorial mix (full spans both columns, pairs sit two-up) */}
      <section className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 px-6 pb-24 md:grid-cols-2 md:px-10 md:pb-32">
        {project.images.map((img, i) => {
          const label = [project.concept ? "Concept" : null, img.caption].filter(Boolean).join(" · ");
          return (
            <Reveal key={i} className={img.layout === "full" ? "md:col-span-2" : "md:col-span-1"}>
              <figure>
                {img.layout === "full" ? (
                  <Parallax>
                    <ImageSlot
                      src={img.src}
                      alt={img.caption ?? project.title}
                      ratio="16/9"
                      label={`${project.title} — full`}
                      sizes="100vw"
                    />
                  </Parallax>
                ) : (
                  <ImageSlot
                    src={img.src}
                    alt={img.caption ?? project.title}
                    ratio="4/5"
                    label={`${project.title} — pair`}
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                )}
                {label && <figcaption className="mt-2 text-sm text-stone">{label}</figcaption>}
              </figure>
            </Reveal>
          );
        })}
      </section>

      {/* Next project */}
      {next && (
        <section className="mx-auto max-w-[1280px] border-t border-ink/15 px-6 py-12 md:px-10">
          <Link href={`/work/${next.slug}`} className="group block text-right">
            <p className="text-xs uppercase tracking-widest text-stone">Next project</p>
            <p className="mt-1 font-display text-2xl font-light text-ink group-hover:text-gold">
              {next.title}
            </p>
          </Link>
        </section>
      )}
    </article>
  );
}
