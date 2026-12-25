// Type system:
//   Prata (400)        → headings & titles only (high-contrast display serif,
//                        closest free match to House of Hackney's "Winsel")
//   Jost (400, 500)    → the wordmark / logo only
//   Montserrat (300–500)→ body, nav, labels, captions, buttons
import { Prata, Jost, Montserrat } from "next/font/google";

export const prata = Prata({
  variable: "--font-prata",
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
