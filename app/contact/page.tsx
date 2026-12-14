import type { Metadata } from "next";
import { siteConfig } from "../lib/siteConfig";
import SectionHeading from "../components/SectionHeading";
import ContactForm from "../components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Enquire about a brand project, a calligraphy commission, or something else.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ piece?: string }>;
}) {
  const { piece } = await searchParams;
  const initialProject = piece ? `Enquiry about this piece: ${piece}` : "";
  return (
    <section className="mx-auto max-w-[1280px] px-6 pb-24 pt-36 md:px-10 md:pb-32 md:pt-48">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_1.3fr]">
        <div>
          <SectionHeading eyebrow="Contact" title="Let’s talk." className="mb-6" />
          <p className="max-w-sm text-stone">
            A brand project, a calligraphy commission, or something else entirely — tell me a
            little and I&rsquo;ll be in touch.
          </p>

          <div className="mt-8 space-y-4 text-sm">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-stone">Email</p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-1 inline-block text-ink underline decoration-gold decoration-2 underline-offset-4"
              >
                {siteConfig.email}
              </a>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-stone">Instagram</p>
              <a
                href={`https://instagram.com/${siteConfig.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-ink hover:text-gold"
              >
                @{siteConfig.instagram}
              </a>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-stone">Based in</p>
              <p className="mt-1 text-ink">{siteConfig.location}</p>
            </div>
          </div>
        </div>

        <ContactForm initialProject={initialProject} />
      </div>
    </section>
  );
}
