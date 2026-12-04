import type { Metadata } from "next";
import Link from "next/link";
import { getForBrands } from "../lib/data";
import SectionHeading from "../components/SectionHeading";
import BrandSection from "../components/BrandSection";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "For brands",
  description:
    "How I work with brands — interiors, collaborations, campaigns, live experiences, surface pattern and identity.",
};

export default async function ForBrandsPage() {
  const forBrands = await getForBrands();
  return (
    <>
      <section className="mx-auto max-w-[1280px] px-6 pb-16 pt-36 md:px-10 md:pb-20 md:pt-48">
        <SectionHeading eyebrow="For brands" title="Ways to work together">
          From a single installation to a full identity — hand-led work that gives a brand something
          genuinely its own.
        </SectionHeading>
      </section>

      <div className="mx-auto max-w-[1280px] space-y-20 px-6 pb-24 md:space-y-28 md:px-10 md:pb-32">
        {forBrands.map((data, i) => (
          <BrandSection key={data.key} data={data} index={i} />
        ))}
      </div>

      {/* Enquiry CTA */}
      <section className="bg-ink-dark px-6 py-24 text-paper-dark md:px-10 md:py-32">
        <div className="mx-auto max-w-[1280px]">
          <SectionHeading light eyebrow="Start a project" title="Have something in mind?">
            Tell me what you&rsquo;re planning and I&rsquo;ll come back with how I can help.
          </SectionHeading>
          <Link
            href="/contact"
            className="mt-8 inline-block bg-gold px-8 py-4 text-sm uppercase tracking-widest text-ink-dark transition hover:bg-paper-dark"
          >
            Make an enquiry
          </Link>
        </div>
      </section>
    </>
  );
}
