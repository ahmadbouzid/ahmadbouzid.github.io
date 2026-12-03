import type { ReactNode } from "react";

/** Minimal browser chrome around a product screenshot. */
export function BrowserFrame({
  url = "medical-tender-ai.app",
  children,
  className = "",
}: {
  url?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-line-strong bg-bg-elevated shadow-(--shadow) ${className}`}>
      <div className="flex items-center gap-3 border-b border-line bg-surface/70 px-4 py-2.5" aria-hidden="true">
        <span className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
        </span>
        <span className="mx-auto max-w-[60%] truncate rounded-full bg-bg px-4 py-0.5 font-mono text-[10px] text-muted">
          {url}
        </span>
        <span className="w-[42px]" />
      </div>
      {children}
    </div>
  );
}
