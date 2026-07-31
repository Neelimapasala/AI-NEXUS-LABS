"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu } from "lucide-react";

export function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-navy"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.span
            className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-royal to-electric"
            animate={{ rotate: 360 }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
          >
            <Cpu className="h-7 w-7 text-white" />
          </motion.span>
          <span className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-ink-muted">
            AI Nexus Labs
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
