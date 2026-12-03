"use client";

import { AnimatePresence, motion, useScroll } from "framer-motion";
import { ArrowUpRight, Briefcase, GraduationCap } from "lucide-react";
import { useRef, useState } from "react";
import { timeline, type TimelineEntry } from "@/content/profile";
import { layoutIdFor, useCaseStudy } from "../case-study/context";
import { SectionHeading } from "../section-heading";

const filters = [
  { id: "all", label: "All" },
  { id: "work", label: "Experience" },
  { id: "education", label: "Education" },
] as const;

type Filter = (typeof filters)[number]["id"];

export function Experience() {
  const [filter, setFilter] = useState<Filter>("all");
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const entries = timeline.filter((entry) => filter === "all" || entry.kind === filter);

  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-line bg-bg-elevated/40">
      <div className="mx-auto max-w-6xl px-5 py-28 sm:px-8 md:py-40">
        <SectionHeading
          id="experience-title"
          index="04"
          label="Experience & Education"
          title={
            <>
              Four roles, one <span className="font-serif font-normal italic">direction</span>.
            </>
          }
          intro="From web development to machine learning and LLM systems, alongside an engineering degree in automation and computer science."
        />

        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-32">
              <div role="group" aria-label="Filter timeline" className="inline-flex rounded-full border border-line bg-bg p-1">
                {filters.map((item) => {
                  const selected = filter === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setFilter(item.id)}
                      className={`relative cursor-pointer rounded-full px-4 py-2 text-sm transition-colors ${
                        selected ? "text-bg" : "text-fg-soft hover:text-fg"
                      }`}
                    >
                      {selected ? (
                        <motion.span
                          layoutId="timeline-filter"
                          className="absolute inset-0 rounded-full bg-fg"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      ) : null}
                      <span className="relative">{item.label}</span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-6 max-w-xs text-sm text-pretty text-muted">
                Final-year engineering student at INSAT, graduating in 2027. Looking for a 4–6 month end-of-studies internship starting February 2027.
              </p>
            </div>
          </div>

          <div className="relative md:col-span-8">
            {/* Timeline rail, filled as you scroll through it. */}
            <div aria-hidden="true" className="absolute top-2 bottom-2 left-[19px] w-px bg-line-strong">
              <motion.div className="h-full w-full origin-top bg-accent" style={{ scaleY: scrollYProgress }} />
            </div>

            <ol id="timeline-list" ref={listRef} className="space-y-6" aria-live="polite">
              <AnimatePresence mode="popLayout" initial={false}>
                {entries.map((entry) => (
                  <TimelineItem key={entry.id} entry={entry} />
                ))}
              </AnimatePresence>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ entry }: { entry: TimelineEntry }) {
  const Icon = entry.kind === "work" ? Briefcase : GraduationCap;
  const { open } = useCaseStudy();
  const slug = entry.caseStudy;

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative pl-16"
    >
      <span className="absolute top-6 left-0 grid size-10 place-items-center rounded-full border border-line-strong bg-bg text-fg">
        <Icon className="size-4" aria-hidden="true" />
      </span>

      <motion.div
        layoutId={slug ? layoutIdFor(slug, "timeline") : undefined}
        style={slug ? { borderRadius: 24 } : undefined}
        className="group rounded-3xl border border-line bg-bg-elevated p-6 transition-[border-color,translate] duration-500 hover:translate-x-1 hover:border-line-strong sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p className="font-mono text-xs tracking-[0.14em] text-accent uppercase">{entry.period}</p>
          <p className="text-xs text-muted">{entry.location}</p>
        </div>
        <h3 className="mt-3 text-xl font-medium tracking-tight text-balance sm:text-2xl">{entry.role}</h3>
        <p className="mt-1 text-fg-soft">{entry.org}</p>
        <ul className="mt-5 space-y-2 text-sm text-pretty text-muted">
          {entry.points.map((point) => (
            <li key={point} className="relative pl-4 before:absolute before:top-[0.6em] before:left-0 before:size-1.5 before:rounded-full before:bg-line-strong">
              {point}
            </li>
          ))}
        </ul>
        {entry.tags ? (
          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Key skills">
            {entry.tags.map((tag) => (
              <li key={tag} className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-fg-soft">
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
        {slug ? (
          <button
            type="button"
            onClick={(event) => open(slug, "timeline", event.currentTarget)}
            className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
          >
            View the project
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </button>
        ) : null}
      </motion.div>
    </motion.li>
  );
}
