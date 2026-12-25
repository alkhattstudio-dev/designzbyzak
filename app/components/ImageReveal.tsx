"use client";

import { ReactNode, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

// Signature move: the image sits inside a clipped frame and settles from
// 1.08 → 1.0 as it scrolls into view (once). The frame never moves, so the
// picture "arrives" into place — the look that reads designed, not templated.
// Disabled below md and for reduced-motion (child renders at rest).
export default function ImageReveal({
  children,
  className = "",
  duration = 1.1,
}: {
  children: ReactNode;
  className?: string;
  duration?: number;
}) {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    // One-time read of the current breakpoint on mount (intended external read).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEnabled(mq.matches && !reduce);
    const onChange = (e: MediaQueryListEvent) => setEnabled(e.matches && !reduce);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [reduce]);

  if (!enabled) return <div className={`overflow-hidden ${className}`}>{children}</div>;

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ scale: 1.08 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "-8%" }}
        transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
