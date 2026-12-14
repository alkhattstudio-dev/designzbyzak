// Editorial pairing: Cormorant Garamond (Light) for headlines, Montserrat for
// body + labels. Loaded from Google Fonts (visually identical to the Typekit
// kit, with no external kit dependency).
import { Cormorant_Garamond, Montserrat } from "next/font/google";

export const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

export const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});
