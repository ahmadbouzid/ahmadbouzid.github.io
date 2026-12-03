"use client";

import { AnimatePresence, motion, useScroll } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useId, useRef, type KeyboardEvent } from "react";
import { caseStudies } from "@/content/profile";
import { lockScroll, unlockScroll } from "@/lib/scroll-lock";
import { GitHubIcon } from "../icons";
import { layoutIdFor, useCaseStudy, type CaseStudyOrigin } from "./context";
import { CaseStudyView } from "./view";

const morph = { type: "spring", stiffness: 210, damping: 30, mass: 0.9 } as const;

export function CaseStudyOverlay() {
  const { state, close, takeTrigger } = useCaseStudy();
  const entry = state ? caseStudies.find(({ study }) => study.slug === state.slug) : undefined;

  return (
    <AnimatePresence>
      {entry && state ? (
        <Dialog key={entry.study.slug} entry={entry} origin={state.origin} onClose={close} takeTrigger={takeTrigger} />
      ) : null}
    </AnimatePresence>
  );
}

function Dialog({
  entry,
  origin,
  onClose,
  takeTrigger,
}: {
  entry: (typeof caseStudies)[number];
  origin: CaseStudyOrigin;
  onClose: () => void;
  takeTrigger: () => HTMLElement | null;
}) {
  const { project, study } = entry;
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll({ container: scrollRef });

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    lockScroll();
    const timer = window.setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 350);
    return () => {
      window.clearTimeout(timer);
      unlockScroll();
      (takeTrigger() ?? previous)?.focus({ preventScroll: true });
    };
  }, [takeTrigger]);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.stopPropagation();
      onClose();
      return;
    }
    if (event.key !== "Tab" || !panelRef.current) return;
    // Keep keyboard focus inside the dialog.
    const focusable = panelRef.current.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  const sharedLayout = origin !== "direct";

  return (
    <div className="fixed inset-0 z-[65]" onKeyDown={onKeyDown}>
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-bg/70 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.35, delay: 0.1 } }}
        onClick={onClose}
      />

      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        layoutId={sharedLayout ? layoutIdFor(study.slug, origin) : undefined}
        initial={sharedLayout ? undefined : { opacity: 0, y: 60 }}
        animate={sharedLayout ? undefined : { opacity: 1, y: 0 }}
        exit={sharedLayout ? undefined : { opacity: 0, y: 60 }}
        transition={sharedLayout ? morph : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{ borderRadius: 28 }}
        className="absolute inset-x-0 top-0 bottom-0 mx-auto flex max-w-6xl flex-col overflow-hidden border border-line-strong bg-bg-elevated shadow-2xl sm:inset-x-4 sm:top-4"
      >
        <motion.div
          className="flex min-h-0 flex-1 flex-col"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { delay: sharedLayout ? 0.22 : 0, duration: 0.35 } }}
          exit={{ opacity: 0, transition: { duration: 0.12 } }}
        >
          {/* Sticky toolbar with reading progress */}
          <div className="relative z-10 flex items-center justify-between gap-4 border-b border-line bg-bg-elevated/85 px-5 py-3 backdrop-blur-xl sm:px-8">
            <p className="truncate text-sm font-medium">{project.title}</p>
            <div className="flex shrink-0 items-center gap-2">
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm transition-colors hover:border-fg sm:inline-flex"
                >
                  <GitHubIcon className="size-3.5" />
                  Code
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              ) : null}
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="grid size-10 cursor-pointer place-items-center rounded-full bg-fg text-bg transition-transform hover:rotate-90"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
            <motion.div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent"
              style={{ scaleX: scrollYProgress }}
            />
          </div>

          <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain pt-10 sm:pt-14">
            <CaseStudyView project={project} study={study} titleId={titleId} />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
