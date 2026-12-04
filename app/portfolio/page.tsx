import type { Metadata } from "next";
import { allProjects } from "../lib/content";
import SectionHeading from "../components/SectionHeading";
import ProjectList from "../components/ProjectList";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Selected work — typography, pattern, brand and illustration.",
};

export default function PortfolioPage() {
  return (
    <section className="mx-auto max-w-[1280px] px-6 pb-24 pt-36 md:px-10 md:pb-32 md:pt-48">
      <SectionHeading eyebrow="Portfolio" title="Selected work" className="mb-16 md:mb-24">
        Typography, pattern, brand and illustration — client, collaborative and self-initiated.
      </SectionHeading>
      <ProjectList projects={allProjects()} />
    </section>
  );
}
