"use client";

import { useEffect, ReactNode } from "react";
import Lenis from "lenis";

// Smooth inertia scrolling (Lenis). Wraps the whole app in layout.tsx.
// Disabled entirely for anyone who prefers reduced motion.
export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // lerp 0.08 → long, momentum glide (the single biggest "premium" cue).
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
