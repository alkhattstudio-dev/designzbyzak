import Link from "next/link";
import { Project, kindLabel } from "../lib/content";
import ImageSlot from "./ImageSlot";

// A large portfolio entry (not a thumbnail). Image and text sit side by side
// on desktop and alternate sides by index. Shows discipline + kind label.
export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1;

  return (
    <Link href={`/portfolio/${project.slug}`} className="group block">
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-14">
        <div className={flip ? "md:order-2" : ""}>
          <ImageSlot
            src={project.cover}
            alt={project.title}
            ratio="16/9"
            label={project.title}
            className="transition-opacity duration-500 group-hover:opacity-90"
          />
        </div>

        <div className={flip ? "md:order-1" : ""}>
          <p className="flex items-center gap-3 font-sans text-sm text-stone">
            <span className="capitalize">{project.discipline}</span>
            <span className="h-1 w-1 rotate-45 bg-gold" />
            <span className="text-xs uppercase tracking-widest">{kindLabel[project.kind]}</span>
          </p>
          <h3 className="mt-2 font-display text-3xl font-medium leading-tight text-ink md:text-4xl">
            {project.title}
          </h3>
          <p className="mt-3 max-w-md text-base leading-relaxed text-stone">{project.summary}</p>
          <span className="mt-5 inline-block text-sm text-ink underline decoration-gold decoration-2 underline-offset-4">
            View project →
          </span>
        </div>
      </div>
    </Link>
  );
}
