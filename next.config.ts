import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Add your image host here later (e.g. a Notion/S3 CDN) when real
    // project images come from a CMS. Example:
    // remotePatterns: [{ protocol: "https", hostname: "cdn.example.com" }],
    remotePatterns: [],
  },
};

export default nextConfig;
