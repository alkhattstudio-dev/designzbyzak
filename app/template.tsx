"use client";

import { motion } from "framer-motion";

// A short fade between routes. A template.tsx re-mounts on every navigation,
// so this runs its entrance animation each time the route changes.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
