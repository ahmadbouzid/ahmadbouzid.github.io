"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { markIntroDone } from "@/lib/intro";

/**
 * Short branded intro (about one second), shown once per browser session.
 * The page is already rendered underneath, so it never blocks content for crawlers.
 */
export function Loader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const seen = sessionStorage.getItem("ab-intro-seen") === "1";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    sessionStorage.setItem("ab-intro-seen", "1");
    const timer = window.setTimeout(
      () => {
        setVisible(false);
        markIntroDone();
      },
      seen || reduced ? 0 : 1300,
    );
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="loader"
          aria-hidden="true"
          data-loader=""
          className="loader-failsafe fixed inset-0 z-[70] grid place-items-center bg-fg text-bg"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex flex-col items-center gap-6">
            <div className="overflow-hidden">
              <motion.p
                className="font-serif text-6xl italic sm:text-7xl"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                Ahmad Bouzid
              </motion.p>
            </div>
            <div className="h-px w-48 overflow-hidden bg-bg/20">
              <motion.div
                className="h-full bg-accent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                style={{ originX: 0 }}
                transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
              />
            </div>
            <motion.p
              className="font-mono text-[11px] tracking-[0.3em] uppercase opacity-60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.3 }}
            >
              Data &amp; AI Engineer
            </motion.p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
