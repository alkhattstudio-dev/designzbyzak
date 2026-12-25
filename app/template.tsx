"use client";

import { motion, useReducedMotion } from "framer-motion";

// Route transition. A template.tsx re-mounts on every navigation, so this
// runs its entrance each time the route changes: a --paper panel that covers
// the viewport and slides up to reveal the page, with the content fading in
// underneath (~0.5s). Reduced-motion users get the page with no animation.
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();

  if (reduce) return <>{children}</>;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[60] bg-paper"
        initial={{ y: 0 }}
        animate={{ y: "-100%" }}
        transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.12 }}
      >
        {children}
      </motion.div>
    </>
  );
}
