"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { Fragment, useEffect, useRef, useState } from "react";
import type { PipelineStep } from "@/content/profile";

const kindLabel: Record<PipelineStep["kind"], string> = {
  io: "Input / output",
  llm: "LLM · probabilistic",
  ml: "ML model · learned",
  rules: "Rules · deterministic",
};

/** Architecture as a live pipeline: a pulse walks through each stage while it is on screen. */
export function Pipeline({ steps }: { steps: PipelineStep[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-15% 0px" });
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return;
    const timer = window.setInterval(() => setActive((index) => (index + 1) % steps.length), 1300);
    return () => window.clearInterval(timer);
  }, [inView, reduced, steps.length]);

  return (
    <div ref={ref}>
      <div className="flex flex-col items-stretch lg:flex-row">
        {steps.map((step, index) => {
          const isActive = !reduced && index === active;
          const passed = !reduced && index < active;
          return (
            <Fragment key={step.title}>
              <div className="relative lg:flex-1">
                <motion.div
                  animate={{ scale: isActive ? 1.03 : 1 }}
                  transition={{ duration: 0.4 }}
                  className={`relative h-full rounded-2xl border p-4 transition-colors duration-500 ${
                    step.kind === "llm" || step.kind === "ml" ? "border-dashed" : ""
                  } ${
                    isActive
                      ? "border-accent bg-accent-soft"
                      : step.kind === "rules"
                        ? "border-line-strong bg-bg"
                        : "border-line bg-bg"
                  }`}
                >
                  <p
                    className={`mb-2 font-mono text-[9px] tracking-[0.16em] uppercase ${
                      step.kind === "llm" || step.kind === "ml" ? "text-fg" : step.kind === "rules" ? "text-accent" : "text-muted"
                    }`}
                  >
                    {kindLabel[step.kind]}
                  </p>
                  <p className="font-medium tracking-tight">{step.title}</p>
                  <p className="mt-1 text-xs text-pretty text-muted">{step.detail}</p>
                </motion.div>
                {step.side ? (
                  <div className="mt-2 flex items-center gap-2 lg:absolute lg:inset-x-0 lg:top-full lg:mt-0 lg:flex-col lg:gap-0">
                    <span className="h-px w-4 border-t border-dashed border-line-strong lg:h-4 lg:w-px lg:border-t-0 lg:border-l" aria-hidden="true" />
                    <span className="rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[10px] text-fg-soft">
                      {step.side}
                    </span>
                  </div>
                ) : null}
              </div>
              {index < steps.length - 1 ? (
                <div
                  aria-hidden="true"
                  className="relative mx-auto h-6 w-px overflow-hidden bg-line-strong lg:mx-0 lg:h-px lg:w-5 lg:self-center"
                >
                  <motion.div
                    className="absolute inset-0 origin-top bg-accent lg:origin-left"
                    initial={false}
                    animate={{ opacity: passed || isActive ? 1 : 0 }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
              ) : null}
            </Fragment>
          );
        })}
      </div>
      {/* Space for the side chips hanging under the row on wide screens. */}
      <div className="hidden h-14 lg:block" aria-hidden="true" />
    </div>
  );
}
