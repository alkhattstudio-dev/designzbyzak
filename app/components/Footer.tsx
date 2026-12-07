import Link from "next/link";
import { siteConfig, navLinks } from "../lib/siteConfig";

export default function Footer() {
  return (
    <footer className="border-t border-ink/15 bg-paper px-6 py-16 md:px-10">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-12 md:flex-row md:justify-between">
        <div className="max-w-sm">
          <Link href="/" className="font-display text-2xl tracking-wide text-ink">
            {siteConfig.wordmark}
          </Link>
          <p className="mt-3 text-sm text-stone">Calligrapher, artist and designer.</p>
        </div>

        <div className="flex gap-16">
          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-widest text-stone">Menu</p>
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
            <p className="mb-3 text-xs font-medium uppercase tracking-widest text-stone">Contact</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-ink/80 hover:text-ink"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={`https://instagram.com/${siteConfig.instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink/80 hover:text-ink"
                >
                  @{siteConfig.instagram}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-[1280px] flex-col gap-3 border-t border-ink/15 pt-6 text-sm text-stone sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
        <a href="#top" className="hover:text-ink">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
