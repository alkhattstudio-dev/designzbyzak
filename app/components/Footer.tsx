import Link from "next/link";
import { navLinks, siteConfig } from "../lib/siteConfig";
import { getFooter } from "../lib/data";

export default async function Footer() {
  const footer = await getFooter();

  return (
    <footer className="bg-lapis px-[clamp(24px,4vw,64px)] py-20 text-paper">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-12 md:flex-row md:justify-between">
        <div className="max-w-sm">
          <Link
            href="/"
            className="text-lg uppercase text-paper"
            style={{ fontFamily: "var(--font-wordmark)", fontWeight: 400, letterSpacing: "0.26em" }}
          >
            {siteConfig.wordmark}
          </Link>
          <p className="mt-3 text-sm text-paper/65">{footer.blurb}</p>
          <p className="mt-2 text-sm text-paper/65">{footer.location}</p>
        </div>

        <div className="flex gap-16">
          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.14em] text-gold">Menu</p>
            <ul className="space-y-2 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-paper/80 hover:text-paper">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.14em] text-gold">Contact</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a href={`mailto:${footer.email}`} className="text-paper/80 hover:text-paper">
                  {footer.email}
                </a>
              </li>
              {footer.socials.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-paper/80 hover:text-paper"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-[1600px] flex-col gap-3 border-t border-paper/15 pt-6 text-sm text-paper/60 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {footer.copyrightName}. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <Link href="/privacy" className="hover:text-paper">
            Privacy
          </Link>
          <a href="#top" className="hover:text-paper">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
