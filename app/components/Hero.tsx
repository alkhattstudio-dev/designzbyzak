import Image from "next/image";

// ⚠️ SET THIS to the exact background colour of YOUR hero image, so the fade is seamless.
// (This is what the image dissolves into — it is NOT the site's ivory.)
const HERO_BG = "#FCFBF7"; // <-- change to your hero image's own background colour

// The image fades to transparent (revealing HERO_BG) — left on desktop, top on mobile.
const MASK_DESKTOP = "linear-gradient(to left, #000 0%, #000 38%, transparent 72%)"; // right→left
const MASK_MOBILE = "linear-gradient(to top, #000 0%, #000 45%, transparent 82%)"; // bottom→top

export default function Hero() {
  return (
    <section
      className="relative min-h-[100svh] w-full overflow-hidden"
      style={{ backgroundColor: HERO_BG }}
    >
      {/* Image anchored BOTTOM-RIGHT: its bottom-right corner meets the screen's bottom-right.
          It fades out toward the left (desktop) / top (mobile) via a mask. */}
      <div className="hero-img absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="Typography piece by DesignzbyZak"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "right bottom" }}
        />
      </div>

      <style>{`
        .hero-img { -webkit-mask-image: ${MASK_MOBILE}; mask-image: ${MASK_MOBILE}; }
        @media (min-width: 768px) {
          .hero-img { -webkit-mask-image: ${MASK_DESKTOP}; mask-image: ${MASK_DESKTOP}; }
        }
      `}</style>

      {/* Name + headline on the faded side: top on mobile, left-centre on desktop */}
      <div className="relative z-10 flex min-h-[100svh] items-start px-6 pt-24 md:items-center md:px-16 md:pt-0 lg:px-20">
        <div className="max-w-md">
          <h1
            className="text-5xl leading-[1.0] tracking-wide md:text-6xl lg:text-7xl"
            style={{ fontFamily: "var(--font-cormorant)", fontWeight: 500, color: "var(--color-ink)" }}
          >
            DesignzbyZak
          </h1>
          <p
            className="mt-5 max-w-sm text-lg"
            style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300, color: "var(--color-stone)" }}
          >
            Contemporary design rooted in Islamic art, for luxury brands.
          </p>
        </div>
      </div>
    </section>
  );
}
