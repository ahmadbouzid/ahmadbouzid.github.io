"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useState } from "react";

export function BackToTop() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 900));

  return (
    <AnimatePresence>
      {visible ? (
        <motion.a
          href="#top"
          aria-label="Back to top"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          whileHover={{ y: -3 }}
          className="fixed right-5 bottom-5 z-30 grid size-12 place-items-center rounded-full border border-line bg-bg-elevated/90 text-fg shadow-(--shadow) backdrop-blur sm:right-8 sm:bottom-8"
        >
          <ArrowUp className="size-5" aria-hidden="true" />
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}
