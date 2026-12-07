import Link from "next/link";
import { Project, kindLabel } from "../lib/content";
import ImageSlot from "./ImageSlot";

// A clean image tile: cover (4:5), with a gentle zoom on hover, and the
// discipline / kind + title beneath. Used in the Portfolio and home grids.
export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/portfolio/${project.slug}`} className="group block">
      <div className="overflow-hidden">
        <div className="transition-transform duration-700 ease-out group-hover:scale-[1.04]">
          <ImageSlot
            src={project.cover}
            alt={project.title}
            ratio="4/5"
            label={project.title}
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
      </div>
      <p className="mt-3 flex items-center gap-2 text-xs uppercase tracking-widest text-stone">
        <span className="capitalize">{project.discipline}</span>
        <span className="h-1 w-1 rotate-45 bg-gold" />
        <span>{kindLabel[project.kind]}</span>
      </p>
      <h3 className="mt-1 font-display text-xl text-ink transition-colors group-hover:text-gold">
        {project.title}
      </h3>
    </Link>
  );
}
