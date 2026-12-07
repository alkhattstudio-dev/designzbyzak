import { Project } from "../lib/content";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

// A responsive grid of project tiles.
export default function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((p, i) => (
        <Reveal key={p.slug} delay={(i % 3) * 80}>
          <ProjectCard project={p} />
        </Reveal>
      ))}
    </div>
  );
}
