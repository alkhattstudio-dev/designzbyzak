"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { siteConfig, navLinks } from "../lib/siteConfig";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [open, setOpen] = useState(false);

  const isHome = pathname === "/";
  // Routes that render on a dark background.
  const isDarkRoute =
    pathname === "/artworks" || (pathname.startsWith("/portfolio/") && pathname !== "/portfolio");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      setPastHero(window.scrollY > window.innerHeight - 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // Light (paper) text when over a dark backdrop: dark routes, or the home
  // hero before you scroll past it. Otherwise ink text.
  const lightText = isDarkRoute || (isHome && !pastHero);

  // Background: transparent at the top; a translucent panel once scrolled,
  // matching the surface it sits over.
  let bg = "bg-transparent";
  if (scrolled) bg = isDarkRoute || (isHome && !pastHero) ? "bg-ink-dark/80 backdrop-blur-sm" : "bg-paper/85 backdrop-blur-sm";

  const textColor = lightText ? "text-paper-dark" : "text-ink";
  const hairline = scrolled ? (lightText ? "border-b border-paper-dark/15" : "border-b border-ink/15") : "";

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${bg} ${hairline} ${textColor}`}>
      <nav className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-5 md:px-10">
        <Link href="/" className="font-wordmark text-xl lowercase">
          {siteConfig.name}
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="group relative text-sm">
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

      {/* Mobile menu — inherits the light/dark variant */}
      {open && (
        <div
          className={`flex flex-col gap-5 px-6 pb-8 pt-4 md:hidden ${
            lightText ? "bg-ink-dark text-paper-dark" : "bg-paper text-ink"
          }`}
        >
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
