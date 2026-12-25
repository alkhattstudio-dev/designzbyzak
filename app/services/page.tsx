import type { Metadata } from "next";
import Link from "next/link";
import { getServices } from "../lib/data";
import ServiceTile from "../components/ServiceTile";
import Reveal from "../components/Reveal";
import PageHeader from "../components/PageHeader";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Ways to work with the studio — collaborations, spaces, licensing and commissions, brand identity and live calligraphy.",
};

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <section className="pb-28 md:pb-36">
      <PageHeader
        eyebrow="Services"
        title="Ways to work with the studio"
        intro="From a single installation to a full identity — hand-led work for brands and spaces that value craft. Choose a service to see the work behind it."
      />
      <div className="mx-auto mt-14 grid max-w-[1600px] grid-cols-1 gap-x-8 gap-y-12 px-[clamp(24px,4vw,64px)] sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.slug} delay={(i % 3) * 80}>
            <ServiceTile
              href={`/work?service=${s.slug}`}
              image={s.image}
              number={String(i + 1).padStart(2, "0")}
              title={s.title}
              line={s.blurb}
            />
          </Reveal>
        ))}
      </div>

      {/* One CTA at the end */}
      <div className="mx-auto mt-20 flex max-w-[1600px] flex-col items-start gap-6 border-t border-ink/12 px-[clamp(24px,4vw,64px)] pt-12 md:flex-row md:items-end md:justify-between">
        <p className="max-w-xl font-display text-2xl font-normal leading-snug text-ink md:text-3xl">
          Have something in mind for your brand?
        </p>
        <Link
          href="/contact"
          className="shrink-0 bg-lapis px-8 py-4 text-sm uppercase tracking-[0.14em] text-paper transition hover:bg-ink"
        >
          Discuss a project →
        </Link>
      </div>
    </section>
  );
}
