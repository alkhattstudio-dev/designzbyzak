import Link from "next/link";
import { Project } from "../lib/content";
import ImageSlot from "./ImageSlot";

// A numbered editorial tile for the Work grid and home selected-work.
export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const n = String(index + 1).padStart(2, "0");
  return (
    <Link href={`/work/${project.slug}`} className="group block">
      <div className="overflow-hidden">
        <div className="transition-transform duration-[600ms] ease-out group-hover:scale-[1.04]">
          <ImageSlot
            src={project.cover}
            alt={project.title}
            ratio="4/5"
            label={project.title}
            sizes="(max-width: 768px) 100vw, 44vw"
          />
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-[0.14em] text-stone">
        <span>{n}</span>
        <span className="h-px w-4 bg-stone/50" />
        <span>{project.category}</span>
        {project.concept && (
          <span style={{ color: project.accent }}>Concept</span>
        )}
      </div>
      <h3 className="mt-2 font-display text-2xl font-normal leading-[1.1] text-ink transition-transform duration-[600ms] ease-out group-hover:translate-x-1 group-hover:text-lapis">
        {project.title}
      </h3>
      {project.summary && <p className="mt-1 text-[15px] leading-relaxed text-stone">{project.summary}</p>}
      <span className="mt-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-ink">
        View project
        <span className="transition-transform duration-[600ms] ease-out group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
}
