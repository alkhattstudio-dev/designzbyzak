import type { Metadata } from "next";
import { getPrivacyPage } from "../lib/data";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPrivacyPage();
  return { title: seo.title, description: seo.description };
}

// Minimal Portable Text block shape (we only render paragraphs + sub-headings).
type Span = { _type?: string; text?: string };
type Block = { _key?: string; _type?: string; style?: string; children?: Span[] };

function blockText(block: Block): string {
  return (block.children ?? []).map((c) => c.text ?? "").join("");
}

export default async function PrivacyPage() {
  const page = await getPrivacyPage();
  const blocks = page.body as Block[];

  return (
    <section className="mx-auto max-w-[760px] px-[clamp(24px,4vw,64px)] pb-28 pt-36 md:pb-36 md:pt-48">
      <h1 className="font-display text-5xl font-light leading-[1.05] text-ink md:text-6xl">
        {page.heading}
      </h1>
      <div className="mt-8 space-y-5">
        {blocks.map((b, i) => {
          const text = blockText(b);
          if (!text) return null;
          if (b.style === "h2" || b.style === "h3") {
            return (
              <h2 key={b._key ?? i} className="font-display text-2xl font-light text-ink">
                {text}
              </h2>
            );
          }
          return (
            <p key={b._key ?? i} className="leading-relaxed text-ink/80">
              {text}
            </p>
          );
        })}
      </div>
    </section>
  );
}
