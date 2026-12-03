"use client";

import { motion } from "framer-motion";
import type { ModelResults } from "@/content/profile";

/** Horizontal bars comparing the trained models on the same held-out projects. */
export function ModelChart({ results }: { results: ModelResults }) {
  const chosen = results.models.find((model) => model.chosen);

  return (
    <div className="rounded-3xl border border-line bg-bg p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">{results.metric}</p>
          {chosen ? (
            <p className="mt-2 text-3xl font-medium tracking-tight">
              {chosen.name} <span className="text-muted">· shipped</span>
            </p>
          ) : null}
        </div>
      </div>

      <ul className="mt-8 space-y-5">
        {results.models.map((model, index) => (
          <li key={model.name}>
            <div className="mb-2 flex items-baseline justify-between gap-4 text-sm">
              <span className={model.chosen ? "font-medium" : "text-fg-soft"}>{model.name}</span>
              <span className="flex items-baseline gap-3">
                <span className="hidden text-xs text-muted sm:inline">{model.detail}</span>
                <span className={`font-medium tabular-nums ${model.chosen ? "text-accent" : ""}`}>
                  {model.value.toFixed(1)}%
                </span>
              </span>
            </div>
            <div
              className="h-3 overflow-hidden rounded-full bg-surface"
              role="img"
              aria-label={`${model.name}: ${model.value.toFixed(1)}% precision, ${model.detail}`}
            >
              <motion.div
                className={`h-full rounded-full ${model.chosen ? "bg-accent" : "bg-fg/25"}`}
                initial={{ width: 0 }}
                whileInView={{ width: `${model.value}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, delay: 0.12 * index, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <p className="mt-1.5 text-xs text-muted sm:hidden">{model.detail}</p>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex justify-between font-mono text-[10px] text-muted" aria-hidden="true">
        <span>0%</span>
        <span>50%</span>
        <span>100%</span>
      </div>
    </div>
  );
}
