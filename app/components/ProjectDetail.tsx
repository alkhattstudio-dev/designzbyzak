import Link from "next/link";
import { Project, kindLabel } from "../lib/content";
import ImageSlot from "./ImageSlot";
import Reveal from "./Reveal";
import Parallax from "./Parallax";

// Warm-dark case study. Image blocks lay out in a 2-col grid: "full" spans
// both columns (with a subtle Parallax), "half" takes one (halves pair up).
// prev/next are passed in by the page (computed from the live project list).
export default function ProjectDetail({
  project,
  prev,
  next,
}: {
  project: Project;
  prev?: Project;
  next?: Project;
}) {

  const meta: { label: string; value?: string }[] = [
    { label: "Kind", value: kindLabel[project.kind] },
    { label: "Client", value: project.client },
    { label: "Year", value: project.year },
    { label: "Discipline", value: project.discipline },
  ];

  return (
    <article className="min-h-screen bg-ink-dark text-paper-dark">
      <header className="mx-auto max-w-[1280px] px-6 pb-14 pt-32 md:px-10 md:pb-20 md:pt-40">
        <Link
          href="/portfolio"
          className="font-sans text-xs font-medium uppercase tracking-widest text-paper-dark/50 hover:text-gold"
        >
          ← Portfolio
        </Link>
        <h1 className="mt-8 font-display text-5xl font-medium leading-[1.02] md:text-6xl">
          {project.title}
        </h1>

        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-paper-dark/15 pt-8 sm:grid-cols-4">
          {meta
            .filter((m) => m.value)
            .map((m) => (
              <div key={m.label}>
                <p className="font-sans text-xs font-medium uppercase tracking-widest text-paper-dark/40">
                  {m.label}
                </p>
                <p className="mt-1 text-sm capitalize text-paper-dark/90">{m.value}</p>
              </div>
            ))}
        </div>

        <p className="mt-10 max-w-2xl text-lg leading-relaxed text-paper-dark/80">
          {project.description}
        </p>
      </header>

      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 px-6 pb-24 md:grid-cols-2 md:px-10 md:pb-32">
        {project.blocks.map((block, i) => (
          <Reveal key={i} className={block.layout === "full" ? "md:col-span-2" : "md:col-span-1"}>
            <figure>
              {block.layout === "full" ? (
                <Parallax>
                  <ImageSlot
                    src={block.src}
                    alt={block.caption ?? `${project.title} — image ${i + 1}`}
                    ratio="16/9"
                    label={`${project.title} — full`}
                    dark
                    sizes="100vw"
                  />
                </Parallax>
              ) : (
                <ImageSlot
                  src={block.src}
                  alt={block.caption ?? `${project.title} — image ${i + 1}`}
                  ratio="4/5"
                  label={`${project.title} — half`}
                  dark
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              )}
              {block.caption && (
                <figcaption className="mt-2 text-sm text-paper-dark/50">{block.caption}</figcaption>
              )}
            </figure>
          </Reveal>
        ))}
      </div>

      <nav className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 border-t border-paper-dark/15 px-6 py-10 md:px-10">
        {prev ? (
          <Link href={`/portfolio/${prev.slug}`} className="group">
            <p className="font-sans text-xs font-medium uppercase tracking-widest text-paper-dark/40">
              ← Previous
            </p>
            <p className="mt-1 font-display text-xl group-hover:text-gold">{prev.title}</p>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/portfolio/${next.slug}`} className="group text-right">
            <p className="font-sans text-xs font-medium uppercase tracking-widest text-paper-dark/40">
              Next →
            </p>
            <p className="mt-1 font-display text-xl group-hover:text-gold">{next.title}</p>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
