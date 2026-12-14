import Link from "next/link";
import { Service } from "../lib/content";
import ImageSlot from "./ImageSlot";
import Reveal from "./Reveal";

// One numbered service, image + text, alternating sides. Used on the Services page.
export default function BrandSection({ service, index }: { service: Service; index: number }) {
  const flip = index % 2 === 1;

  return (
    <Reveal>
      <section className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-14">
        <div className={flip ? "md:order-2" : ""}>
          <ImageSlot src={service.image} alt={service.title} ratio="16/9" label={service.title} />
        </div>
        <div className={flip ? "md:order-1" : ""}>
          <p className="text-xs uppercase tracking-widest text-stone">{service.number}</p>
          <h3 className="mt-2 font-display text-3xl font-light leading-tight text-ink md:text-4xl">
            {service.title}
          </h3>
          <p className="mt-3 max-w-md leading-relaxed text-stone">{service.description}</p>
          <div className="mt-5 flex gap-6 text-sm">
            <Link
              href={service.link}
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
