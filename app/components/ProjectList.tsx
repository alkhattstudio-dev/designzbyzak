import { Project } from "../lib/content";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

// The portfolio index: large stacked entries (newest / lead first).
export default function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <div className="space-y-20 md:space-y-28">
      {projects.map((p, i) => (
        <Reveal key={p.slug}>
          <ProjectCard project={p} index={i} />
        </Reveal>
      ))}
    </div>
  );
}
