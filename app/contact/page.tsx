import type { Metadata } from "next";
import { getContactPage, getFooter } from "../lib/data";
import SectionHeading from "../components/SectionHeading";
import ContactForm from "../components/ContactForm";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getContactPage();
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

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ piece?: string; type?: string }>;
}) {
  const { piece, type } = await searchParams;
  const initialProject = piece ? `Enquiry about this piece: ${piece}` : "";
  const initialTypes = type ? [type] : [];
  const [page, footer] = await Promise.all([getContactPage(), getFooter()]);
  const instagram = footer.socials.find((s) => s.label.toLowerCase().includes("instagram"));

  return (
    <section className="mx-auto max-w-[1600px] px-[clamp(24px,4vw,64px)] pb-24 pt-36 md:pb-32 md:pt-48">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_1.3fr]">
        <div>
          <SectionHeading eyebrow={page.eyebrow} title={page.heading} className="mb-6" />
          <p className="max-w-sm text-stone">{page.intro}</p>

          <div className="mt-8 space-y-4 text-sm">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-stone">Email</p>
              <a
                href={`mailto:${footer.email}`}
                className="mt-1 inline-block text-ink underline decoration-gold decoration-2 underline-offset-4"
              >
                {footer.email}
              </a>
            </div>
            {instagram && (
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-stone">Instagram</p>
                <a
                  href={instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-ink hover:text-gold"
                >
                  {instagram.label}
                </a>
              </div>
            )}
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-stone">Based in</p>
              <p className="mt-1 text-ink">{footer.location}</p>
            </div>
          </div>
        </div>

        <ContactForm
          initialProject={initialProject}
          initialTypes={initialTypes}
          projectTypes={page.projectTypes}
          budgetOptions={page.budgetOptions}
          successHeading={page.successHeading}
          successMessage={page.successMessage}
          privacyLine={page.privacyLine}
        />
      </div>
    </section>
  );
}
