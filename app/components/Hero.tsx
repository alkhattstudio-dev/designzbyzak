import Image from "next/image";

// Hero: image sits on the RIGHT and fills the section; its LEFT edge fades into the page
// background colour (--color-paper, the plain no-pattern ivory), and the name + headline sit on
// that faded left side.
//   • Desktop: fade runs left→right (solid paper on the left, clear over the image on the right).
//   • Mobile: fade runs top→bottom so the text up top stays legible over the image.
// Put your piece at:  public/images/hero.jpg
export default function Hero() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-[var(--color-paper)]">
      {/* Image fills, anchored to the right so the piece reads on that side */}
      <Image
        src="/images/hero.jpg"
        alt="Typography piece by DesignzbyZak"
        fill
        priority
        sizes="100vw"
        className="object-cover object-right"
      />

      {/* Fade to the background colour — mobile (top→bottom) */}
      <div
        className="absolute inset-0 md:hidden"
        style={{
          background:
            "linear-gradient(to bottom, var(--color-paper) 0%, color-mix(in srgb, var(--color-paper) 65%, transparent) 38%, transparent 72%)",
        }}
      />
      {/* Fade to the background colour — desktop (left→right) */}
      <div
        className="absolute inset-0 hidden md:block"
        style={{
          background:
            "linear-gradient(to right, var(--color-paper) 0%, var(--color-paper) 30%, color-mix(in srgb, var(--color-paper) 70%, transparent) 46%, transparent 64%)",
        }}
      />

      {/* Text on the faded side: top on mobile, left-centre on desktop */}
      <div className="relative z-10 flex min-h-[100svh] items-start px-6 pt-24 md:items-center md:px-16 md:pt-0 lg:px-20">
        <div className="max-w-md">
          <p
            className="mb-5 text-xs uppercase tracking-[0.2em] text-[var(--color-gold)]"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            DesignzbyZak
          </p>
          <h1
            className="text-4xl leading-[1.1] text-[var(--color-ink)] md:text-5xl lg:text-6xl"
            style={{ fontFamily: "var(--font-cormorant)", fontWeight: 500 }}
          >
            Contemporary design rooted in Islamic art, for luxury brands.
          </h1>
        </div>
      </div>
    </section>
  );
}
