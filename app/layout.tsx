import type { Metadata } from "next";
import "./globals.css";
import { marcellus, cormorant, jost } from "./fonts";
import SmoothScroll from "./components/SmoothScroll";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { siteConfig } from "./lib/siteConfig";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Calligrapher · Artist · Designer`,
    template: `%s — ${siteConfig.name}`,
  },
  description:
    "Arabic calligrapher, artist and designer — heritage-rooted work for brands and collectors.",
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    url: siteConfig.url,
    title: `${siteConfig.name} — Calligrapher · Artist · Designer`,
    description:
      "Arabic calligrapher, artist and designer — heritage-rooted work for brands and collectors.",
    images: ["/og.png"], // placeholder share image — add /public/og.png later
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Calligrapher · Artist · Designer`,
    description:
      "Arabic calligrapher, artist and designer — heritage-rooted work for brands and collectors.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      id="top"
      className={`${marcellus.variable} ${cormorant.variable} ${jost.variable}`}
    >
      <body className="antialiased">
        <SmoothScroll>
          <Header />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
