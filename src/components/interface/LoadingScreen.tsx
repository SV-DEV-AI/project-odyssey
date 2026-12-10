"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useOdysseyStore } from "@/store/useOdysseyStore";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

export function LoadingScreen() {
  const isBooting = useOdysseyStore((s) => s.isBooting);
  const finishBoot = useOdysseyStore((s) => s.finishBoot);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    const delay = prefersReduced ? 50 : 550;
    const timer = window.setTimeout(() => {
      finishBoot();
    }, delay);
    return () => window.clearTimeout(timer);
  }, [finishBoot, prefersReduced]);

  return (
    <AnimatePresence>
      {isBooting && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Initializing Project Odyssey"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.01 : 0.4, ease: "easeOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-void px-6 text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-gold-400">
            Project Odyssey
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink-primary sm:text-4xl">
            Initializing Universe Shell
          </h2>
          <div className="mt-6 h-0.5 w-48 overflow-hidden rounded-full bg-surface-elevated">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              transition={{ duration: prefersReduced ? 0.01 : 0.5, ease: "easeInOut" }}
              className="h-full w-full bg-gold-500"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
