"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { siteConfig, navLinks } from "../lib/siteConfig";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [overHero, setOverHero] = useState(false);
  const [open, setOpen] = useState(false);

  // Adaptive nav: light while over the home hero image, ink once scrolled past
  // it. We detect this from a #hero-sentinel element the hero renders at its
  // base (present only on pages with a dark image hero).
  useEffect(() => {
    function update() {
      setScrolled(window.scrollY > 16);
      const sentinel = document.getElementById("hero-sentinel");
      setOverHero(!!sentinel && sentinel.getBoundingClientRect().top > 64);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  const textColor = overHero ? "text-paper" : "text-ink";
  let bg = "bg-transparent";
  if (scrolled && !overHero) bg = "bg-paper/85 backdrop-blur-sm";
  const hairline = scrolled && !overHero ? "border-b border-ink/10" : "";

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${bg} ${hairline} ${textColor}`}>
      <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-[clamp(24px,4vw,64px)] py-5">
        <Link
          href="/"
          className="text-base uppercase"
          style={{ fontFamily: "var(--font-wordmark)", fontWeight: 400, letterSpacing: "0.26em" }}
        >
          {siteConfig.wordmark}
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="group relative text-sm font-light tracking-wide">
              {link.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu — always ink-on-paper (the site is light) */}
      {open && (
        <div className="flex flex-col gap-5 bg-paper px-[clamp(24px,4vw,64px)] pb-8 pt-4 text-ink md:hidden">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="text-lg">
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
