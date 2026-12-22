import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Sanity's image CDN — where uploaded images are served from.
      { protocol: "https", hostname: "cdn.sanity.io" },
    ],
  },
  async redirects() {
    // Live calligraphy and Art have moved to Al Khatt Studio.
    return [
      { source: "/live", destination: "https://alkhattstudio.com/live-calligraphy", permanent: true },
      { source: "/live/:path*", destination: "https://alkhattstudio.com/live-calligraphy", permanent: true },
      { source: "/live-calligraphy", destination: "https://alkhattstudio.com/live-calligraphy", permanent: true },
      { source: "/artworks", destination: "https://alkhattstudio.com/artworks", permanent: true },
      { source: "/artworks/:path*", destination: "https://alkhattstudio.com/artworks", permanent: true },
      { source: "/art", destination: "https://alkhattstudio.com/artworks", permanent: true },
      { source: "/art/:path*", destination: "https://alkhattstudio.com/artworks", permanent: true },
      { source: "/collection/:path*", destination: "https://alkhattstudio.com/artworks", permanent: true },
    ];
  },
};

export default nextConfig;
