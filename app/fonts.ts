// Type system:
//   Gilda Display (400) → headings & titles only (display face, never body)
//   Jost (400, 500)     → the wordmark / logo only
//   Montserrat (300–500)→ body, nav, labels, captions, buttons
import { Gilda_Display, Jost, Montserrat } from "next/font/google";

export const gilda = Gilda_Display({
  variable: "--font-gilda",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});
