import Link from "next/link";
import { getNotFoundPage } from "./lib/data";

export const dynamic = "force-dynamic";

export default async function NotFound() {
  const page = await getNotFoundPage();
  return (
    <section className="mx-auto flex min-h-[70svh] max-w-[760px] flex-col items-start justify-center px-[clamp(24px,4vw,64px)] py-24">
      <h1 className="font-display text-6xl font-light leading-[1.0] text-ink md:text-7xl">
        {page.heading}
      </h1>
      <p className="mt-5 max-w-md text-stone">{page.text}</p>
      <Link
        href={page.buttonUrl}
        className="mt-8 inline-block bg-ink px-8 py-4 text-sm uppercase tracking-[0.14em] text-paper transition hover:bg-gold"
      >
        {page.buttonText} →
      </Link>
    </section>
  );
}
