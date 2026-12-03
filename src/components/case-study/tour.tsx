"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Maximize2 } from "lucide-react";
import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { Screen } from "@/content/profile";
import { BrowserFrame } from "../browser-frame";

/** Step-by-step product tour over real screenshots. */
export function ProductTour({ screens, url }: { screens: Screen[]; url: string }) {
  const id = useId();
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const screen = screens[index];
  // The frame takes the tallest screenshot's shape, so no screen is ever cropped.
  const tallest = screens.reduce((a, b) => (b.height / b.width > a.height / a.width ? b : a));
  const aspectRatio = `${tallest.width} / ${tallest.height}`;

  function go(next: number, focus = false) {
    const wrapped = (next + screens.length) % screens.length;
    setDirection(wrapped > index ? 1 : -1);
    setIndex(wrapped);
    if (focus) tabRefs.current[wrapped]?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(index + 1, true);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(index - 1, true);
    }
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Product tour steps"
        onKeyDown={onKeyDown}
        className="-mx-1 mb-6 flex gap-1 overflow-x-auto px-1 pb-1 [scrollbar-width:none]"
      >
        {screens.map((item, i) => {
          const selected = i === index;
          return (
            <button
              key={item.src}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-selected={selected}
              aria-controls={`${id}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => go(i)}
              className={`relative flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm whitespace-nowrap transition-colors ${
                selected ? "text-bg" : "text-fg-soft hover:bg-surface hover:text-fg"
              }`}
            >
              {selected ? (
                <motion.span
                  layoutId={`${id}-pill`}
                  className="absolute inset-0 rounded-full bg-fg"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              ) : null}
              <span className={`relative font-mono text-[10px] ${selected ? "opacity-70" : "text-muted"}`}>0{i + 1}</span>
              <span className="relative">{item.label}</span>
            </button>
          );
        })}
      </div>

      <div
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${index}`}
        className="grid gap-8 lg:grid-cols-12 lg:items-center"
      >
        <BrowserFrame url={url} className="lg:col-span-8">
          <div className="relative overflow-hidden bg-surface" style={{ aspectRatio }}>
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={screen.src}
                custom={direction}
                initial={{ opacity: 0, x: direction * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -60 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={screen.src}
                  alt={screen.title}
                  width={screen.width}
                  height={screen.height}
                  sizes="(min-width: 1024px) 720px, 95vw"
                  className="h-full w-full object-contain object-top"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </BrowserFrame>

        <div className="lg:col-span-4">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={screen.src}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <p className="mb-3 font-mono text-xs text-accent">
                Step 0{index + 1} / 0{screens.length}
              </p>
              <h4 className="text-2xl font-medium tracking-tight text-balance">{screen.title}</h4>
              <p className="mt-3 text-pretty text-muted">{screen.caption}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex items-center gap-2">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous screen"
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-line-strong transition-colors hover:border-fg hover:bg-fg hover:text-bg"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next screen"
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-line-strong transition-colors hover:border-fg hover:bg-fg hover:text-bg"
            >
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
            <a
              href={screen.src}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 inline-flex items-center gap-2 text-sm text-fg-soft underline-offset-4 hover:text-fg hover:underline"
            >
              <Maximize2 className="size-3.5" aria-hidden="true" />
              Full screenshot
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
