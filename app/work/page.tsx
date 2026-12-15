import type { Metadata } from "next";
import { getAllProjects, getWorkPage } from "../lib/data";
import { SERVICE_OPTIONS } from "../lib/content";
import WorkGrid from "../components/WorkGrid";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getWorkPage();
  return {
    title: seo.title,
    description: seo.description,
    openGraph: {
      title: seo.title,
      description: seo.description,
      images: seo.shareImage ? [{ url: seo.shareImage }] : undefined,
    },
  };
}

export default async function WorkPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const [projects, page] = await Promise.all([getAllProjects(), getWorkPage()]);

  // Resolve the ?service=<slug> param to its label (what projects are tagged with).
  const serviceLabel = service
    ? SERVICE_OPTIONS.find((o) => o.slug === service)?.title ?? ""
    : "";

  return (
    <section className="mx-auto max-w-[1280px] px-6 pb-28 pt-36 md:px-10 md:pb-36 md:pt-48">
      <p className="text-xs uppercase tracking-widest text-stone">{page.eyebrow}</p>
      <h1 className="mt-3 max-w-2xl font-display text-5xl font-light leading-[1.05] text-ink md:text-6xl">
        {page.heading}
      </h1>
      <p className="mt-4 max-w-xl text-stone">{page.intro}</p>
      <div className="mt-12">
        <WorkGrid key={serviceLabel || "all"} projects={projects} serviceLabel={serviceLabel} />
      </div>
    </section>
  );
}
