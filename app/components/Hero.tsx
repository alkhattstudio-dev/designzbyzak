import Image from "next/image";

// The hero image has a BLACK background, so the section + fade are black and the
// text is white. The image sits bottom-right and dissolves toward the left
// (desktop) / top (mobile) into HERO_BG via a mask.
const HERO_BG = "#000000"; // matches the image's own background

const MASK_DESKTOP = "linear-gradient(to left, #000 0%, #000 38%, transparent 72%)"; // right→left
const MASK_MOBILE = "linear-gradient(to bottom, #000 0%, #000 45%, transparent 82%)"; // top→bottom (text sits on black at the bottom)

type HeroProps = {
  mediaType?: "image" | "video";
  image?: string; // Sanity hero image URL; falls back to the static file
  imageAlt?: string;
  video?: string; // Sanity hero video (mp4) URL
  poster?: string; // poster shown while the video loads
  headline?: string; // the line under the name; falls back to the default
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
}: HeroProps) {
  const useVideo = mediaType === "video" && !!video;

  return (
    <section
      className="relative min-h-[100svh] w-full overflow-hidden"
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

      {/* Name + headline — bottom-left, white on the black ground */}
      <div className="relative z-10 flex min-h-[100svh] items-end px-6 pb-16 md:px-16 md:pb-24 lg:px-20">
        <div className="max-w-md">
          <h1
            className="text-5xl leading-[1.0] tracking-wide md:text-6xl lg:text-7xl"
            style={{ fontFamily: "var(--font-cormorant)", fontWeight: 500, color: "#FFFFFF" }}
          >
            DesignzbyZak
          </h1>
          <p
            className="mt-5 max-w-md text-lg"
            style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300, color: "rgba(255,255,255,0.75)" }}
          >
            {headline || DEFAULT_HEADLINE}
          </p>
        </div>
      </div>

      {/* Sentinel — the Header watches this to keep the nav light over the dark
          hero, then flip it to ink once you scroll past. */}
      <div id="hero-sentinel" aria-hidden="true" className="absolute bottom-0 left-0 h-px w-full" />
    </section>
  );
}
