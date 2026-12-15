"use client";

import { useState } from "react";
import { Project, ProjectCategory, PROJECT_CATEGORIES } from "../lib/content";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

// The Work index. Two filters: discipline chips (Pattern / Lettering…) and a
// service filter that arrives from /services via ?service=<slug> (passed in as
// the resolved label). Both apply together; "All work" clears everything.
export default function WorkGrid({
  projects,
  serviceLabel = "",
}: {
  projects: Project[];
  serviceLabel?: string;
}) {
  const [active, setActive] = useState<"All" | ProjectCategory>("All");
  const [service, setService] = useState<string>(serviceLabel);
  const options: ("All" | ProjectCategory)[] = ["All", ...PROJECT_CATEGORIES];

  const filtered = projects.filter(
    (p) =>
      (service === "" || (p.services ?? []).includes(service)) &&
      (active === "All" || p.category === active)
  );

  function resetAll() {
    setService("");
    setActive("All");
  }

  return (
    <div>
      {/* Active service filter (from /services) */}
      {service && (
        <div className="mb-4 flex flex-wrap items-center gap-3 text-xs uppercase tracking-widest">
          <span className="text-stone">Service:</span>
          <span className="text-ink">{service}</span>
          <button onClick={resetAll} className="text-stone underline underline-offset-4 hover:text-ink">
            All work
          </button>
        </div>
      )}

      {/* Discipline chips */}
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
        <div className="mt-12">
          <p className="text-stone">Nothing here yet.</p>
          <button
            onClick={resetAll}
            className="mt-3 text-xs uppercase tracking-widest text-ink underline underline-offset-4"
          >
            Show all work
          </button>
        </div>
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
