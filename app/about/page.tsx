import type { Metadata } from "next";
import Link from "next/link";
import { getAbout } from "../lib/data";
import SectionHeading from "../components/SectionHeading";
import ImageSlot from "../components/ImageSlot";
import Reveal from "../components/Reveal";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About",
  description: "Calligrapher, artist and designer — the story, the three roles, and the approach.",
};

export default async function AboutPage() {
  const about = await getAbout();
  return (
    <>
      {/* Portrait + lead */}
      <section className="mx-auto max-w-[1280px] px-6 pb-16 pt-36 md:px-10 md:pb-24 md:pt-48">
        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-[1fr_1.4fr]">
          <ImageSlot ratio="4/5" label="Portrait" className="md:max-w-sm" />
          <div>
            <SectionHeading eyebrow="About" title={about.lead} />
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80">{about.approach}</p>
          </div>
        </div>
      </section>

      {/* Three roles */}
      <section className="mx-auto max-w-[1280px] px-6 py-16 md:px-10 md:py-24">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {about.roles.map((role, i) => (
            <Reveal key={role} delay={i * 80}>
              <div className="border-t border-ink/15 pt-6">
                <h3 className="font-display text-xl text-ink">{role}</h3>
                <p className="mt-2 text-stone">{about.roleBlurbs[role]}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Quotes — not a testimonials wall */}
      <section className="mx-auto max-w-[1280px] px-6 py-16 md:px-10 md:py-24">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          {about.quotes.map((q, i) => (
            <Reveal key={i} delay={i * 80}>
              <figure className="border-l-2 border-gold pl-6">
                <blockquote className="font-display text-xl italic leading-relaxed text-ink">
                  {q.quote}
                </blockquote>
                <figcaption className="mt-3 text-sm text-stone">— {q.attribution}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Soft CTA */}
      <section className="mx-auto max-w-[1280px] px-6 pb-24 md:px-10 md:pb-32">
        <div className="flex flex-wrap items-center gap-6 border-t border-ink/15 pt-10">
          <Link
            href="/portfolio"
            className="bg-ink px-8 py-4 text-sm uppercase tracking-widest text-paper transition hover:bg-gold"
          >
            See the work
          </Link>
          <Link href="/contact" className="text-sm text-ink underline decoration-gold decoration-2 underline-offset-4">
            Get in touch →
          </Link>
          {about.showCv && (
            <a
              href={about.cvHref}
              className="border border-ink px-6 py-3 text-sm uppercase tracking-widest text-ink transition hover:bg-ink hover:text-paper"
            >
              Download CV
            </a>
          )}
        </div>
      </section>
    </>
  );
}
