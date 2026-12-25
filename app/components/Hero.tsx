"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

// Full-bleed hero: one large image (or muted loop) fills the viewport with a
// big Gilda worldview line over it — not the studio name (that's the small
// wordmark in the header). A soft bottom scrim keeps the light text legible on
// any image; the picture drifts up a little slower than the scroll (parallax).
// A #hero-sentinel at the base flips the header nav from light to ink.

const DEFAULT_HEADLINE =
  "Contemporary Islamic art, for the brands and spaces that value craft.";

type HeroProps = {
  mediaType?: "image" | "video";
  image?: string;
  imageAlt?: string;
  video?: string;
  poster?: string;
  headline?: string;
  subLine?: string;
};

export default function Hero({
  mediaType = "image",
  image,
  imageAlt,
  video,
  poster,
  headline,
  subLine,
}: HeroProps) {
  const useVideo = mediaType === "video" && !!video;
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  return (
    <section ref={ref} className="relative h-[100svh] w-full overflow-hidden bg-ink">
      {/* Media — slightly oversized so the parallax drift never shows an edge */}
      <motion.div className="absolute inset-0 h-[112%] w-full" style={{ y: reduce ? 0 : y }}>
        {useVideo ? (
          <video
            className="h-full w-full object-cover"
            src={video}
            poster={poster || undefined}
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <Image
            src={image || "/images/hero.jpg"}
            alt={imageAlt || "Contemporary Islamic art by DesignzbyZak"}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        )}
      </motion.div>

      {/* Scrim — dark at the base so the line reads, plus a faint top wash so
          the light nav stays legible even over a pale image */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/15 to-ink/10" />
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ink/35 to-transparent" />

      {/* Worldview line — bottom-left, large Gilda, paper */}
      <div className="relative z-10 flex h-full items-end px-6 pb-20 md:px-16 md:pb-28 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="max-w-4xl"
        >
          <h1 className="font-display text-4xl font-light leading-[1.06] text-paper sm:text-5xl md:text-6xl lg:text-7xl">
            {headline || DEFAULT_HEADLINE}
          </h1>
          {subLine && (
            <p className="mt-6 max-w-xl text-base font-light text-paper/75 md:text-lg">{subLine}</p>
          )}
        </motion.div>
      </div>

      {/* Quiet scroll cue */}
      <div className="absolute inset-x-0 bottom-6 z-10 flex justify-center">
        <div className="flex flex-col items-center gap-2 text-paper/70">
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <motion.span
            className="block h-8 w-px bg-paper/50"
            animate={reduce ? undefined : { scaleY: [0.4, 1, 0.4], opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "top" }}
          />
        </div>
      </div>

      {/* Base marker — header reads this to go light over the hero */}
      <span id="hero-sentinel" className="absolute bottom-0 left-0 h-px w-px" aria-hidden />
    </section>
  );
}
