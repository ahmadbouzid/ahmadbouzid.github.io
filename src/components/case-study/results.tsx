"use client";

import { motion } from "framer-motion";
import type { CoverageResults } from "@/content/profile";

/** Stacked bar of the lines the company can supply, as the app's own matching view shows them. */
export function ResultsChart({ results }: { results: CoverageResults }) {
  const segments = [
    { label: "Compliant", value: results.compliant, className: "bg-accent" },
    {
      label: "To verify",
      value: results.toVerify,
      className: "bg-accent/35 bg-[repeating-linear-gradient(135deg,transparent_0_5px,rgb(255_255_255/0.35)_5px_8px)]",
    },
    { label: "Not compliant", value: results.notCompliant, className: "bg-fg" },
  ];
  const outside = results.total - results.covered;

  return (
    <div className="rounded-3xl border border-line bg-bg p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">Verdict given by the rules</p>
          <p className="mt-2 text-3xl font-medium tracking-tight">{results.verdict}</p>
        </div>
        <p className="text-sm text-muted">
          <span className="font-medium text-fg">{results.covered}</span> of {results.total} lines are in the catalogue
        </p>
      </div>

      <div
        className="mt-8 flex h-4 overflow-hidden rounded-full bg-surface"
        role="img"
        aria-label={segments.map((s) => `${s.label}: ${s.value}`).join(", ")}
      >
        {segments.map((segment, index) => (
          <motion.div
            key={segment.label}
            className={`h-full ${segment.className} ${index > 0 ? "border-l-2 border-bg" : ""}`}
            initial={{ width: 0 }}
            whileInView={{ width: `${(segment.value / results.covered) * 100}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: 0.15 * index, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {segments.map((segment) => (
          <div key={segment.label}>
            <dt className="flex items-center gap-2 text-xs text-muted">
              <span className={`size-2.5 rounded-full ${segment.className}`} aria-hidden="true" />
              {segment.label}
            </dt>
            <dd className="mt-1 text-2xl font-medium tabular-nums">{segment.value}</dd>
          </div>
        ))}
        <div>
          <dt className="flex items-center gap-2 text-xs text-muted">
            <span className="size-2.5 rounded-full border border-line-strong" aria-hidden="true" />
            Outside catalogue
          </dt>
          <dd className="mt-1 text-2xl font-medium text-muted tabular-nums">{outside}</dd>
        </div>
      </dl>
    </div>
  );
}
