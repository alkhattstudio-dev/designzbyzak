import Link from "next/link";
import { Project } from "../lib/content";
import ImageSlot from "./ImageSlot";

// The one card used everywhere work/collections appear (home, Work, Collections).
// House of Hackney style: a portrait 3:4 image, then a small centred label —
// tiny category above, the name in Gilda beneath. Minimal; no index, summary or
// buttons. Hover gently zooms the image. The grid reads as one calm gallery —
// per-project accent only comes alive inside the project page, not here.
export default function ProjectCard({ project }: { project: Project; index?: number }) {
  const meta = [project.category, project.concept ? "Concept" : null].filter(Boolean).join(" · ");
  return (
    <Link href={`/work/${project.slug}`} className="group block text-center">
      <div className="overflow-hidden">
        <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
          <ImageSlot
            src={project.cover}
            alt={project.title}
            ratio="3/4"
            label={project.title}
            sizes="(max-width: 768px) 50vw, 24vw"
          />
        </div>
      </div>
      <p className="mt-4 text-[11px] uppercase tracking-[0.14em] text-stone">{meta}</p>
      <h3 className="mt-1 font-display text-lg leading-tight text-ink transition-colors group-hover:text-lapis md:text-xl">
        {project.title}
      </h3>
    </Link>
  );
}
