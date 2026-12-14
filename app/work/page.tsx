import type { Metadata } from "next";
import { getAllProjects } from "../lib/data";
import WorkGrid from "../components/WorkGrid";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected projects — pattern, lettering & identity, packaging and art.",
};

export default async function WorkPage() {
  const projects = await getAllProjects();
  return (
    <section className="mx-auto max-w-[1280px] px-6 pb-28 pt-36 md:px-10 md:pb-36 md:pt-48">
      <p className="text-xs uppercase tracking-widest text-stone">Work</p>
      <h1 className="mt-3 max-w-2xl font-display text-5xl font-light leading-[1.05] text-ink md:text-6xl">
        Selected work
      </h1>
      <p className="mt-4 max-w-xl text-stone">
        Pattern, lettering and identity for interiors, hospitality and brands.
      </p>
      <div className="mt-12">
        <WorkGrid projects={projects} />
      </div>
    </section>
  );
}
