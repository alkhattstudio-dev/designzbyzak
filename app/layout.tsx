import type { Metadata } from "next";
import "./globals.css";
import { cormorant, montserrat } from "./fonts";
import SmoothScroll from "./components/SmoothScroll";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { siteConfig } from "./lib/siteConfig";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.wordmark} — Design rooted in Islamic art`,
    template: `%s — ${siteConfig.wordmark}`,
  },
  description:
    "Contemporary design rooted in Islamic art, for luxury brands — surface pattern, typography and Arabic calligraphy.",
  openGraph: {
    type: "website",
    siteName: siteConfig.wordmark,
    url: siteConfig.url,
    title: `${siteConfig.wordmark} — Design rooted in Islamic art`,
    description:
      "Contemporary design rooted in Islamic art, for luxury brands — surface pattern, typography and Arabic calligraphy.",
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.wordmark} — Design rooted in Islamic art`,
    description:
      "Contemporary design rooted in Islamic art, for luxury brands — surface pattern, typography and Arabic calligraphy.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" id="top" className={`${cormorant.variable} ${montserrat.variable}`}>
      <body className="antialiased">
        {/* Faint site-wide background motif (placeholder). */}
        <div className="site-motif" aria-hidden="true" />
        <SmoothScroll>
          <Header />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
