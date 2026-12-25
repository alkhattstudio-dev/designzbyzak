import Link from "next/link";
import { Project } from "../lib/content";
import ImageSlot from "./ImageSlot";
import ImageReveal from "./ImageReveal";

// A large image + name tile for named pattern collections. The name sits over
// the base of the image on a soft scrim; the image zooms gently on hover.
export default function CollectionTile({ project }: { project: Project }) {
  return (
    <Link href={`/work/${project.slug}`} className="group relative block overflow-hidden">
      <ImageReveal>
        <div className="transition-transform duration-[600ms] ease-out group-hover:scale-[1.04]">
          <ImageSlot
            src={project.cover}
            alt={project.title}
            ratio="4/5"
            label={project.title}
            sizes="(max-width: 768px) 100vw, 44vw"
          />
        </div>
      </ImageReveal>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
        <h3 className="font-display text-2xl font-normal text-paper md:text-3xl">{project.title}</h3>
        <span className="text-xs uppercase tracking-[0.14em] text-paper/80">View →</span>
      </div>
    </Link>
  );
}
