// Fonts in one place. Each is exposed as a CSS variable and wired onto <html>
// in layout.tsx, so globals.css can map them to theme tokens.
import { Marcellus, Cormorant_Garamond, Jost } from "next/font/google";

// Wordmark / logo only.
export const marcellus = Marcellus({
  variable: "--font-marcellus",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

// Display — headings, pull-quotes (italic included for the statement style).
export const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

// Body — paragraphs, nav, buttons, labels.
export const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});
