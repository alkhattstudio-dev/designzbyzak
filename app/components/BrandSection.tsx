import Link from "next/link";
import { BrandSectionData } from "../lib/content";
import ImageSlot from "./ImageSlot";
import Reveal from "./Reveal";

// One reusable stacked section for the For-brands page. Image(s) + a short
// blurb, each linking through to relevant work. Alternates image side.
export default function BrandSection({ data, index }: { data: BrandSectionData; index: number }) {
  const flip = index % 2 === 1;

  return (
    <Reveal>
      <section className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-14">
        {/* Images */}
        <div className={`grid gap-4 ${data.images.length > 1 ? "grid-cols-2" : "grid-cols-1"} ${flip ? "md:order-2" : ""}`}>
          {data.images.map((src, i) => (
            <ImageSlot
              key={i}
              src={src}
              alt={data.title}
              ratio={data.images.length > 1 ? "4/5" : data.ratio}
              label={data.title}
            />
          ))}
        </div>

        {/* Text */}
        <div className={flip ? "md:order-1" : ""}>
          <p className="font-sans text-xs font-medium uppercase tracking-widest text-gold">
            {String(index + 1).padStart(2, "0")}
          </p>
          <h3 className="mt-2 font-display text-3xl font-medium leading-tight text-ink md:text-4xl">
            {data.title}
          </h3>
          <p className="mt-3 max-w-md text-base leading-relaxed text-stone">{data.blurb}</p>
          <div className="mt-5 flex gap-6 text-sm">
            <Link
              href={data.href}
              className="text-ink underline decoration-gold decoration-2 underline-offset-4"
            >
              See the work →
            </Link>
            <Link href="/contact" className="text-stone hover:text-ink">
              Enquire
            </Link>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
