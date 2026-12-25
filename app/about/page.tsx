import type { Metadata } from "next";
import Link from "next/link";
import { getAbout } from "../lib/data";
import SectionHeading from "../components/SectionHeading";
import ImageSlot from "../components/ImageSlot";
import Reveal from "../components/Reveal";
import PageHeader from "../components/PageHeader";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getAbout();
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

export default async function AboutPage() {
  const about = await getAbout();
  const paragraphs = about.studioIntro.split(/\n\n+/).map((p) => p.trim()).filter(Boolean);

  return (
    <>
      {/* Studio intro */}
      <PageHeader eyebrow="The studio" title={about.tagline} />
      <section className="mx-auto max-w-[1600px] px-[clamp(24px,4vw,64px)] pb-16 pt-12 md:pb-24">
        <div className="max-w-2xl space-y-5">
          {paragraphs.map((p, i) => (
            <p key={i} className={`leading-relaxed text-ink/80 ${i === 0 ? "text-lg" : ""}`}>
              {p}
            </p>
          ))}
          <Link href="/services" className="link-underline inline-block text-sm uppercase tracking-[0.14em] text-ink">
            Explore our services →
          </Link>
        </div>
        {about.valuesLine && (
          <p className="mt-12 max-w-2xl font-display text-2xl font-normal leading-snug text-ink md:text-3xl">
            {about.valuesLine}
          </p>
        )}
      </section>

      {/* The founder */}
      <section className="mx-auto max-w-[1600px] px-[clamp(24px,4vw,64px)] py-16 md:py-24">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-[1fr_1.4fr]">
          <ImageSlot src={about.founderPortrait} ratio="4/5" label="Portrait" className="md:max-w-sm" />
          <div>
            <SectionHeading eyebrow="The founder" title={about.founderHeading} />
            <p className="mt-6 max-w-xl leading-relaxed text-ink/80">
              {about.founderTextBefore}
              <a
                href={about.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink underline decoration-gold decoration-2 underline-offset-4"
              >
                {about.linkLabel}
              </a>
              {about.founderTextAfter}
            </p>
          </div>
        </div>
      </section>

      {/* Work with the studio */}
      <section className="mx-auto max-w-[1600px] px-[clamp(24px,4vw,64px)] pb-24 md:pb-32">
        <Reveal>
          <div className="border-t border-ink/12 pt-10">
            <SectionHeading eyebrow="Work with the studio" title={about.workHeading} />
            <p className="mt-6 max-w-xl leading-relaxed text-ink/80">{about.workText}</p>
            <Link
              href="/contact"
              className="mt-8 inline-block bg-lapis px-8 py-4 text-sm uppercase tracking-[0.14em] text-paper transition hover:bg-ink"
            >
              Start a project →
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
