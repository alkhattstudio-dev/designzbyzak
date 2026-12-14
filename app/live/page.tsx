import type { Metadata } from "next";
import Link from "next/link";
import { getLiveEvents } from "../lib/data";
import ImageSlot from "../components/ImageSlot";
import Reveal from "../components/Reveal";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Live calligraphy",
  description:
    "Live Arabic calligraphy and personalisation for brand launches, store events, corporate iftars and weddings.",
};

const eventTypes = ["Brand launches", "Store events", "Corporate iftars", "Weddings"];
const steps = [
  { n: "01", title: "Enquire", blurb: "Tell me the date, place and the feel you're after." },
  { n: "02", title: "Plan", blurb: "We agree the setup, scripts and what guests take away." },
  { n: "03", title: "On the day", blurb: "I write by hand, live, for your guests." },
];

export default async function LivePage() {
  const events = await getLiveEvents();
  const video = events.find((e) => e.video)?.video;
  const gallery = events.flatMap((e) => e.images).filter(Boolean);

  return (
    <section className="mx-auto max-w-[1280px] px-6 pb-28 pt-36 md:px-10 md:pb-36 md:pt-48">
      <p className="text-xs uppercase tracking-widest text-stone">Live calligraphy</p>
      <h1 className="mt-3 max-w-2xl font-display text-5xl font-light leading-[1.05] text-ink md:text-6xl">
        A hand at the table, in the moment.
      </h1>
      <p className="mt-4 max-w-xl text-stone">
        Names and messages written by hand, there and then — a memorable, made-to-order moment for
        guests.
      </p>

      {/* Featured media: looping video if set, otherwise a placeholder */}
      <div className="mt-12">
        {video ? (
          <video
            src={video}
            autoPlay
            muted
            loop
            playsInline
            className="aspect-[16/9] w-full object-cover"
          />
        ) : (
          <ImageSlot src="" alt="" ratio="16/9" label="Live calligraphy clip" sizes="100vw" />
        )}
      </div>

      {/* Photo gallery */}
      {gallery.length > 0 && (
        <div className="mt-6 grid grid-cols-2 gap-6 md:grid-cols-3">
          {gallery.map((src, i) => (
            <Reveal key={i} delay={(i % 3) * 60}>
              <ImageSlot src={src} alt="Live calligraphy" ratio="4/5" label="Event" />
            </Reveal>
          ))}
        </div>
      )}

      {/* Event types */}
      <div className="mt-16 border-t border-ink/15 pt-6">
        <p className="text-xs uppercase tracking-widest text-stone">Event types</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {eventTypes.map((e) => (
            <span key={e} className="border border-ink/20 px-4 py-2 text-sm text-ink">
              {e}
            </span>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div className="mt-16 border-t border-ink/15 pt-6">
        <p className="text-xs uppercase tracking-widest text-stone">How it works</p>
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 80}>
              <div>
                <p className="text-xs tracking-widest text-stone">{s.n}</p>
                <h3 className="mt-2 font-display text-2xl font-light text-ink">{s.title}</h3>
                <p className="mt-2 text-stone">{s.blurb}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-16">
        <Link
          href="/contact"
          className="inline-block bg-ink px-8 py-4 text-sm uppercase tracking-widest text-paper transition hover:bg-gold"
        >
          Enquire for your event
        </Link>
      </div>
    </section>
  );
}
