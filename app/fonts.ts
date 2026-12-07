// Fonts (matching the anaritasoares.com pairing). Each is exposed as a CSS
// variable and wired onto <html> in layout.tsx.
import { Cormorant, Montserrat } from "next/font/google";

// Display — wordmark + all headings/headlines (italic included for statements).
export const cormorant = Cormorant({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

// Body — paragraphs, nav, labels, buttons, meta.
export const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});
