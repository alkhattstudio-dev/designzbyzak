import Link from "next/link";
import { navLinks, siteConfig } from "../lib/siteConfig";
import { getFooter } from "../lib/data";

export default async function Footer() {
  const footer = await getFooter();

  return (
    <footer className="border-t border-ink/12 bg-paper px-[clamp(24px,4vw,64px)] py-16">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-12 md:flex-row md:justify-between">
        <div className="max-w-sm">
          <Link
            href="/"
            className="text-lg uppercase text-ink"
            style={{ fontFamily: "var(--font-wordmark)", fontWeight: 400, letterSpacing: "0.26em" }}
          >
            {siteConfig.wordmark}
          </Link>
          <p className="mt-3 text-sm text-stone">{footer.blurb}</p>
          <p className="mt-2 text-sm text-stone">{footer.location}</p>
          <p className="mt-4 text-sm">
            <a
              href="https://alkhattstudio.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink/80 hover:text-ink"
            >
              Live calligraphy and artworks → Al Khatt Studio
            </a>
          </p>
        </div>

        <div className="flex gap-16">
          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.14em] text-stone">Menu</p>
            <ul className="space-y-2 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-ink/80 hover:text-ink">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.14em] text-stone">Contact</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a href={`mailto:${footer.email}`} className="text-ink/80 hover:text-ink">
                  {footer.email}
                </a>
              </li>
              {footer.socials.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink/80 hover:text-ink"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-[1600px] flex-col gap-3 border-t border-ink/12 pt-6 text-sm text-stone sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {footer.copyrightName}. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <Link href="/privacy" className="hover:text-ink">
            Privacy
          </Link>
          <a href="#top" className="hover:text-ink">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
