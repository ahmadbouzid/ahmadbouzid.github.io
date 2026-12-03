"use client";

import { motion } from "framer-motion";
import { Brain, Code2, Database, LayoutTemplate, Server, Workflow, Wrench, type LucideIcon } from "lucide-react";
import { skillGroups, type SkillGroup } from "@/content/profile";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";
import { SpotlightCard } from "../spotlight-card";

const icons: Record<SkillGroup["icon"], LucideIcon> = {
  code: Code2,
  workflow: Workflow,
  brain: Brain,
  database: Database,
  server: Server,
  layout: LayoutTemplate,
  wrench: Wrench,
};

// Bento layout: the data-focused groups get the larger tiles.
const spans: Record<string, string> = {
  languages: "md:col-span-2",
  data: "md:col-span-2",
  ai: "md:col-span-2 md:row-span-2",
  databases: "md:col-span-2",
  backend: "md:col-span-2",
  frontend: "md:col-span-2",
  tools: "md:col-span-4",
};

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative border-t border-line bg-bg-elevated/40">
      <div className="mx-auto max-w-6xl px-5 py-28 sm:px-8 md:py-40">
        <SectionHeading
          id="skills-title"
          index="02"
          label="Skills & Technologies"
          title={
            <>
              A toolbox built for the <span className="font-serif font-normal italic">whole</span> data path.
            </>
          }
          intro="From ingestion and orchestration to models, APIs and the interfaces people actually use. Hover a card to explore."
        />

        <div className="grid gap-4 md:auto-rows-fr md:grid-cols-6">
          {skillGroups.map((group, index) => {
            const Icon = icons[group.icon];
            return (
              <Reveal key={group.id} delay={(index % 3) * 0.08} className={spans[group.id]}>
                <SpotlightCard className="h-full">
                  <div className="flex h-full flex-col p-7">
                    <div className="mb-6 flex items-start justify-between gap-4">
                      <span className="grid size-11 place-items-center rounded-2xl border border-line bg-bg text-fg transition-colors duration-500 group-hover/spot:border-accent group-hover/spot:text-accent">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs text-muted">
                        {String(group.items.length).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="text-xl font-medium tracking-tight">{group.title}</h3>
                    <p className="mt-1.5 mb-6 text-sm text-pretty text-muted">{group.description}</p>
                    {group.id === "ai" ? <ModelGraph /> : null}
                    <ul className="mt-auto flex flex-wrap gap-2">
                      {group.items.map((skill, i) => (
                        <motion.li
                          key={skill}
                          initial={{ opacity: 0, scale: 0.9 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.2 + i * 0.04, duration: 0.4 }}
                          className="rounded-full border border-line bg-bg px-3 py-1 text-sm transition-colors duration-300 hover:border-accent hover:text-accent"
                        >
                          {skill}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Small animated layer diagram that fills the tall AI card on wide screens. */
function ModelGraph() {
  const layers = [
    [30, 60, 90],
    [20, 45, 70, 95],
    [35, 60, 85],
    [60],
  ];
  const xs = [20, 95, 170, 245];
  return (
    <svg viewBox="0 0 265 115" className="mb-6 hidden w-full md:block" aria-hidden="true">
      {layers.slice(0, -1).map((layer, li) =>
        layer.flatMap((y1) =>
          layers[li + 1].map((y2) => (
            <line key={`${li}-${y1}-${y2}`} x1={xs[li]} y1={y1} x2={xs[li + 1]} y2={y2} stroke="var(--line-strong)" strokeWidth="1" />
          )),
        ),
      )}
      {layers.map((layer, li) =>
        layer.map((y, ni) => (
          <motion.circle
            key={`${li}-${y}`}
            cx={xs[li]}
            cy={y}
            r={li === layers.length - 1 ? 7 : 5}
            fill={li === layers.length - 1 ? "var(--accent)" : "var(--bg)"}
            stroke={li === layers.length - 1 ? "var(--accent)" : "var(--fg)"}
            strokeWidth="1.5"
            animate={{ opacity: [0.45, 1, 0.45] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: li * 0.35 + ni * 0.12 }}
          />
        )),
      )}
    </svg>
  );
}
