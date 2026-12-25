import type { Metadata } from "next";
import { getAllProjects, getWorkPage } from "../lib/data";
import { SERVICE_OPTIONS } from "../lib/content";
import WorkGrid from "../components/WorkGrid";
import PageHeader from "../components/PageHeader";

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
    <>
      <PageHeader eyebrow={page.eyebrow} title={page.heading} intro={page.intro} />
      <div className="mx-auto max-w-[1600px] px-[clamp(24px,4vw,64px)] pb-28 pt-12 md:pb-36">
        <WorkGrid key={serviceLabel || "all"} projects={projects} serviceLabel={serviceLabel} />
      </div>
    </>
  );
}
