import Link from "next/link";
import { Project } from "../lib/content";
import ImageSlot from "./ImageSlot";
import ImageReveal from "./ImageReveal";
import Reveal from "./Reveal";

// A large, offset feature row for the homepage selected-work section. Odd rows
// put the image left / text right; even rows flip. The image does the signature
// settle (ImageReveal) and zooms on hover; the title nudges to lapis.
export default function FeatureProject({
  project,
  index,
  flip = false,
}: {
  project: Project;
  index: number;
  flip?: boolean;
}) {
  const n = String(index + 1).padStart(2, "0");

  return (
    <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12">
      {/* Image */}
      <Link
        href={`/work/${project.slug}`}
        className={`group block md:col-span-8 ${flip ? "md:order-2 md:col-start-5" : "md:order-1"}`}
      >
        <ImageReveal>
          <div className="transition-transform duration-[600ms] ease-out group-hover:scale-[1.04]">
            <ImageSlot
              src={project.cover}
              alt={project.title}
              ratio="3/2"
              label={project.title}
              sizes="(max-width: 768px) 100vw, 66vw"
            />
          </div>
        </ImageReveal>
      </Link>

      {/* Text */}
      <div className={`md:col-span-4 ${flip ? "md:order-1 md:col-start-1 md:row-start-1" : "md:order-2"}`}>
        <Reveal>
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.14em] text-stone">
            <span>{n}</span>
            <span className="h-px w-6 bg-stone/50" />
            <span>{project.category}</span>
          </div>
          <h3 className="mt-4 font-display text-4xl font-light leading-[1.05] text-ink md:text-5xl">
            <Link href={`/work/${project.slug}`} className="transition-colors hover:text-lapis">
              {project.title}
            </Link>
          </h3>
          {project.summary && (
            <p className="mt-4 max-w-sm text-base font-light leading-relaxed text-ink/70">
              {project.summary}
            </p>
          )}
          <Link
            href={`/work/${project.slug}`}
            className="link-underline mt-6 inline-block text-xs uppercase tracking-[0.14em] text-ink"
          >
            View project →
          </Link>
        </Reveal>
      </div>
    </div>
  );
}
