"use client";

import { useState } from "react";
import { Project, ProjectCategory, PROJECT_CATEGORIES } from "../lib/content";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

// The Work index: category filters + a numbered grid.
export default function WorkGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<"All" | ProjectCategory>("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);
  const options: ("All" | ProjectCategory)[] = ["All", ...PROJECT_CATEGORIES];

  return (
    <div>
      <div className="flex flex-wrap gap-x-8 gap-y-2 border-y border-ink/15 py-4">
        {options.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`text-xs uppercase tracking-widest transition ${
              active === c ? "text-ink" : "text-stone hover:text-ink"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-12 text-stone">Nothing here yet.</p>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 80}>
              <ProjectCard project={p} index={i} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
