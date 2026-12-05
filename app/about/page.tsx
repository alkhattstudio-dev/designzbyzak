import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "../components/SectionHeading";
import ImageSlot from "../components/ImageSlot";
import Reveal from "../components/Reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "designzbyzak is a design studio creating luxury surface pattern, typography and Arabic calligraphy for interiors, textiles and brands, rooted in the classical Islamic arts.",
};

export default function AboutPage() {
  return (
    <>
      {/* Studio intro */}
      <section className="mx-auto max-w-[1280px] px-6 pb-16 pt-36 md:px-10 md:pb-24 md:pt-48">
        <SectionHeading
          eyebrow="designzbyzak"
          title="Pattern, lettering and calligraphy, rooted in Islamic art."
        />
        <div className="mt-8 max-w-2xl space-y-5">
          <p className="text-lg leading-relaxed text-ink/80">
            designzbyzak is a design studio creating luxury surface pattern, typography and Arabic
            calligraphy for interiors, textiles and the brands that shape how people live and gift.
          </p>
          <p className="leading-relaxed text-ink/80">
            Every piece is built on the foundations of the classical Islamic arts: the proportions of
            the written letter, the ornament of tezhip illumination and the order of geometric
            pattern. The studio works from these foundations rather than from trends, translating
            them into contemporary design for interiors, textiles and packaging.
          </p>
          <p className="leading-relaxed text-ink/80">
            From interiors to packaging and campaigns, the studio offers pattern, lettering and
            calligraphy shaped to each brand and each surface.
          </p>
          <Link
            href="/for-brands"
            className="inline-block text-sm text-ink underline decoration-gold decoration-2 underline-offset-4"
          >
            Explore our services →
          </Link>
        </div>
      </section>

      {/* The founder */}
      <section className="mx-auto max-w-[1280px] px-6 py-16 md:px-10 md:py-24">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-[1fr_1.4fr]">
          <ImageSlot ratio="4/5" label="Portrait" className="md:max-w-sm" />
          <div>
            <SectionHeading eyebrow="The founder" title="Meet Zakariyya" />
            <p className="mt-6 max-w-xl leading-relaxed text-ink/80">
              designzbyzak was founded by Zakariyya, an Arabic calligrapher, artist and designer
              based in the UK, whose practice brings years of study in classical Arabic calligraphy
              into contemporary design. He is also the founder of{" "}
              <a
                href="https://alkhattstudio.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink underline decoration-gold decoration-2 underline-offset-4"
              >
                Al Khatt Studio
              </a>
              , devoted to teaching and preserving the traditional Islamic arts.
            </p>
          </div>
        </div>
      </section>

      {/* Work with the studio */}
      <section className="mx-auto max-w-[1280px] px-6 pb-24 md:px-10 md:pb-32">
        <Reveal>
          <div className="border-t border-ink/15 pt-10">
            <SectionHeading eyebrow="Work with the studio" title="Craft, heritage and lasting design." />
            <p className="mt-6 max-w-xl leading-relaxed text-ink/80">
              designzbyzak partners with brands that value craft, heritage and lasting design,
              through commissions, collaborations and licensing.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-block bg-ink px-8 py-4 text-sm uppercase tracking-widest text-paper transition hover:bg-gold"
            >
              Start a project →
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
