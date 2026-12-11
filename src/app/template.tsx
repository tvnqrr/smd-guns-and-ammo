"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/components/ui/Reveal";

/** Route transition: every navigation re-mounts this and fades the page up. */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: reduced ? 0 : 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
