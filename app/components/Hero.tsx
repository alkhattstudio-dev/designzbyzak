import Image from "next/image";

// Light hero: the media sits bottom-right and dissolves toward the left
// (desktop) / top (mobile) into the site background (paper) via a mask, with
// dark (ink) text. The section is sticky — it pins to the top of the viewport
// while the page content below scrolls up and layers over it.
const HERO_BG = "var(--color-paper)"; // fades into the site background

const MASK_DESKTOP = "linear-gradient(to left, #000 0%, #000 38%, transparent 72%)"; // right→left
const MASK_MOBILE = "linear-gradient(to bottom, #000 0%, #000 45%, transparent 82%)"; // top→bottom

type HeroProps = {
  mediaType?: "image" | "video";
  image?: string; // Sanity hero image URL; falls back to the static file
  imageAlt?: string;
  video?: string; // Sanity hero video (mp4) URL
  poster?: string; // poster shown while the video loads
  headline?: string; // the line under the name; falls back to the default
  subLine?: string; // optional smaller line beneath the headline
};

const DEFAULT_HEADLINE =
  "Contemporary Islamic art: pattern and Arabic lettering for interiors, hospitality and brands.";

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

  return (
    <section
      className="sticky top-0 z-0 h-[100svh] w-full overflow-hidden"
      style={{ backgroundColor: HERO_BG }}
    >
      {/* Media anchored bottom-right; fades out toward the left/top via a mask. */}
      <div className="hero-img absolute inset-0">
        {useVideo ? (
          <video
            className="absolute inset-0 h-full w-full"
            style={{ objectFit: "cover", objectPosition: "right bottom" }}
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
            alt={imageAlt || "Typography piece by DesignzbyZak"}
            fill
            priority
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: "right bottom" }}
          />
        )}
      </div>

      <style>{`
        .hero-img { -webkit-mask-image: ${MASK_MOBILE}; mask-image: ${MASK_MOBILE}; }
        @media (min-width: 768px) {
          .hero-img { -webkit-mask-image: ${MASK_DESKTOP}; mask-image: ${MASK_DESKTOP}; }
        }
      `}</style>

      {/* Name + headline — bottom-left, ink on the light ground */}
      <div className="relative z-10 flex h-full items-end px-6 pb-16 md:px-16 md:pb-24 lg:px-20">
        <div className="max-w-md">
          <h1
            className="text-5xl leading-[1.0] tracking-wide md:text-6xl lg:text-7xl"
            style={{ fontFamily: "var(--font-cormorant)", fontWeight: 500, color: "var(--color-ink)" }}
          >
            DesignzbyZak
          </h1>
          <p
            className="mt-5 max-w-md text-lg"
            style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300, color: "rgba(26,26,26,0.72)" }}
          >
            {headline || DEFAULT_HEADLINE}
          </p>
          {subLine && (
            <p
              className="mt-3 max-w-md text-sm"
              style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300, color: "rgba(26,26,26,0.55)" }}
            >
              {subLine}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
