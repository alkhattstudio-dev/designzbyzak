import type { Metadata } from "next";
import "./globals.css";
import { prata, jost, montserrat } from "./fonts";
import SmoothScroll from "./components/SmoothScroll";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { siteConfig } from "./lib/siteConfig";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.wordmark} — Contemporary Islamic art`,
    template: `%s · ${siteConfig.wordmark}`,
  },
  description:
    "Contemporary Islamic art: pattern and Arabic lettering for interiors, hospitality and brands.",
  openGraph: {
    type: "website",
    siteName: siteConfig.wordmark,
    url: siteConfig.url,
    title: `${siteConfig.wordmark} — Contemporary Islamic art`,
    description:
      "Contemporary Islamic art: pattern and Arabic lettering for interiors, hospitality and brands.",
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.wordmark} — Contemporary Islamic art`,
    description:
      "Contemporary Islamic art: pattern and Arabic lettering for interiors, hospitality and brands.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" id="top" className={`${prata.variable} ${jost.variable} ${montserrat.variable}`}>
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
