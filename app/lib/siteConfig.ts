// ── Single source of brand truth ───────────────────────────────────
// Change the name, email or Instagram handle here — the whole site reads
// from this one file. (Colours live in app/globals.css.)

export const siteConfig = {
  name: "designzbyzak",
  // The wordmark as it should appear (logo placeholder until a real mark).
  wordmark: "DesignzbyZak",
  email: "hello@designzbyzak.com", // placeholder — swap for the real address
  instagram: "designzbyzak", // handle without the @
  location: "United Kingdom",
  url: "https://designzbyzak.vercel.app", // update to the real domain later
  // Web3Forms access key for the contact form (free key at web3forms.com).
  web3formsAccessKey: "YOUR_WEB3FORMS_ACCESS_KEY",
};

// Primary navigation — used by Header and Footer.
export const navLinks = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/live", label: "Live calligraphy" },
  { href: "/artworks", label: "Art" },
  { href: "/about", label: "Studio" },
  { href: "/contact", label: "Contact" },
];
