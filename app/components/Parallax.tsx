"use client";

import { useEffect, useRef, useState, ReactNode } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

// Moves its child slightly slower than the scroll for depth. Used behind the
// home hero and full-bleed project images. Disabled for reduced-motion AND on
// small screens (md and below) for performance. Transform-only (GPU-friendly).
export default function Parallax({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    // Read the current media-query state once on mount (intended external read).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsDesktop(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const enabled = isDesktop && !reduce;

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{ y: enabled ? y : 0 }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
}
