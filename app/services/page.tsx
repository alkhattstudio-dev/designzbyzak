import type { Metadata } from "next";
import Link from "next/link";
import { getServices } from "../lib/data";
import ServiceTile from "../components/ServiceTile";
import Reveal from "../components/Reveal";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Ways to work with the studio — collaborations, spaces, licensing and commissions, brand identity and live calligraphy.",
};

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <section className="mx-auto max-w-[1280px] px-6 pb-28 pt-36 md:px-10 md:pb-36 md:pt-48">
      <p className="text-xs uppercase tracking-widest text-stone">Services</p>
      <h1 className="mt-3 max-w-3xl font-display text-5xl font-light leading-[1.05] text-ink md:text-6xl">
        Ways to work with the studio
      </h1>
      <p className="mt-4 max-w-xl text-stone">
        From a single installation to a full identity — hand-led work for brands and spaces that
        value craft. Choose a service to see the work behind it.
      </p>

      <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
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
      <div className="mt-20 flex flex-col items-start gap-6 border-t border-ink/15 pt-12 md:flex-row md:items-end md:justify-between">
        <p className="max-w-xl font-display text-2xl font-light leading-snug text-ink md:text-3xl">
          Have something in mind for your brand?
        </p>
        <Link
          href="/contact"
          className="shrink-0 bg-ink px-8 py-4 text-sm uppercase tracking-widest text-paper transition hover:bg-gold"
        >
          Discuss a project →
        </Link>
      </div>
    </section>
  );
}
