import type { Metadata } from "next";
import Link from "next/link";
import { getServices } from "../lib/data";
import ServiceRows from "../components/ServiceRows";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Ways to work with the studio — collaborations, spaces, licensing and commissions, brand identity and live calligraphy.",
};

export default async function ServicesPage() {
  const { sectionLabel, services } = await getServices();
  return (
    <>
      <section className="mx-auto max-w-[1280px] px-6 pb-10 pt-36 md:px-10 md:pb-12 md:pt-48">
        <p className="text-xs uppercase tracking-widest text-stone">{sectionLabel}</p>
        <h1 className="mt-3 max-w-3xl font-display text-5xl font-light leading-[1.05] text-ink md:text-6xl">
          Ways to work with the studio
        </h1>
        <p className="mt-4 max-w-xl text-stone">
          From a single installation to a full identity — hand-led work for brands and spaces that
          value craft.
        </p>
      </section>

      <div className="mx-auto max-w-[1280px] px-6 pb-24 md:px-10 md:pb-32">
        <ServiceRows services={services} />
      </div>

      {/* Enquiry CTA */}
      <section className="mx-auto max-w-[1280px] px-6 pb-28 md:px-10 md:pb-36">
        <div className="flex flex-col items-start gap-6 border-t border-ink/15 pt-12 md:flex-row md:items-end md:justify-between">
          <p className="max-w-xl font-display text-2xl font-light leading-snug text-ink md:text-3xl">
            Have something in mind for your brand?
          </p>
          <Link
            href="/contact"
            className="shrink-0 bg-ink px-8 py-4 text-sm uppercase tracking-widest text-paper transition hover:bg-gold"
          >
            Make an enquiry →
          </Link>
        </div>
      </section>
    </>
  );
}
