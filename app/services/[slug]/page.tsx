import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getService, getServices } from "../../lib/data";
import PageHeader from "../../components/PageHeader";
import ProjectCard from "../../components/ProjectCard";
import Reveal from "../../components/Reveal";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await getService(slug);
  if (!data) return { title: "Service not found" };
  return {
    title: data.service.title,
    description: data.service.intro || data.service.blurb,
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await getService(slug);
  if (!data) notFound();
  const { service, projects } = data;

  return (
    <section className="pb-28 md:pb-36">
      <PageHeader eyebrow="Service" title={service.title} intro={service.intro}>
        {service.ctaLabel && service.ctaLink && (
          <Link
            href={service.ctaLink}
            className="mt-8 inline-block bg-lapis px-8 py-4 text-sm uppercase tracking-[0.14em] text-paper transition hover:bg-ink"
          >
            {service.ctaLabel} →
          </Link>
        )}
      </PageHeader>

      <div className="mx-auto max-w-[1600px] px-[clamp(24px,4vw,64px)]">
        {projects.length > 0 ? (
          <>
            <p className="mt-16 text-xs uppercase tracking-[0.14em] text-stone">Selected work</p>
            <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-4">
              {projects.map((p, i) => (
                <Reveal key={p.slug} delay={(i % 4) * 80}>
                  <ProjectCard project={p} />
                </Reveal>
              ))}
            </div>
          </>
        ) : (
          <p className="mt-16 text-stone">New work in this area is on its way.</p>
        )}

        <div className="mt-20 border-t border-ink/12 pt-10">
          <Link href="/work" className="link-underline text-sm uppercase tracking-[0.14em] text-ink">
            View all work →
          </Link>
        </div>
      </div>
    </section>
  );
}

// Pre-build the known service slugs (still dynamic for fresh Sanity edits).
export async function generateStaticParams() {
  const services = await getServices();
  return services.map((s) => ({ slug: s.slug }));
}
