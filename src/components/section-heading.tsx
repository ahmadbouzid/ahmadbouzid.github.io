import type { ReactNode } from "react";
import { Reveal } from "./reveal";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
};

export function SectionHeading({ index, label, title, intro, id }: SectionHeadingProps) {
  return (
    <div className="mb-14 grid gap-6 md:mb-20 md:grid-cols-12 md:items-end">
      <Reveal className="md:col-span-7">
        <p className="mb-5 flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-muted uppercase">
          <span className="text-accent">{index}</span>
          <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
          {label}
        </p>
        <h2
          id={id}
          className="text-4xl leading-[1.05] font-medium tracking-[-0.03em] text-balance sm:text-5xl md:text-6xl"
        >
          {title}
        </h2>
      </Reveal>
      {intro ? (
        <Reveal delay={0.1} className="text-pretty text-muted md:col-span-5 md:pb-2 md:text-lg">
          {intro}
        </Reveal>
      ) : null}
    </div>
  );
}
