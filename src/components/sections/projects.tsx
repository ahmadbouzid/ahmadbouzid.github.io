"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check, Lock, Maximize2 } from "lucide-react";
import Image from "next/image";
import type { MouseEvent } from "react";
import { profile, projects, type Project } from "@/content/profile";
import { layoutIdFor, useCaseStudy } from "../case-study/context";
import { GitHubIcon } from "../icons";
import { ProjectArt } from "../project-art";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

export function Projects() {
  const [featured, ...rest] = projects;

  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-6xl px-5 py-28 sm:px-8 md:py-40">
      <SectionHeading
        id="work-title"
        index="03"
        label="Selected work"
        title={
          <>
            Projects where data had to <span className="font-serif font-normal italic">earn</span> a decision.
          </>
        }
        intro="Real problems from my internships: what was built, how, and the result it produced."
      />

      <Reveal>
        <ProjectCard project={featured} featured />
      </Reveal>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {rest.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.1} className="h-full">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-14 flex justify-center">
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 rounded-full border border-line-strong px-6 py-3.5 font-medium transition-colors duration-300 hover:border-fg hover:bg-fg hover:text-bg"
        >
          <GitHubIcon className="size-4" />
          More on GitHub
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </a>
      </Reveal>
    </section>
  );
}

function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const titleId = `${project.id}-title`;
  const { open } = useCaseStudy();
  const study = project.caseStudy;
  const openStudy = study
    ? (event: MouseEvent<HTMLElement>) => {
        // The thumbnail is hidden from assistive tech, so focus returns to the card's main button.
        const cta = event.currentTarget.closest("article")?.querySelector<HTMLElement>("[data-case-study-cta]");
        open(study.slug, "project", cta ?? event.currentTarget);
      }
    : undefined;

  return (
    <motion.article
      layoutId={study ? layoutIdFor(study.slug, "project") : undefined}
      style={study ? { borderRadius: 32 } : undefined}
      aria-labelledby={titleId}
      className={`group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-line bg-bg-elevated shadow-(--shadow) transition-[transform,border-color] duration-700 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1.5 hover:border-line-strong ${
        featured ? "lg:flex-row" : ""
      }`}
    >
      <div
        className={`relative flex flex-col overflow-hidden border-line bg-surface ${featured ? "border-b lg:w-[55%] lg:border-r lg:border-b-0" : "border-b"}`}
      >
        {/* The illustration shows the idea; the screenshot below it shows the real product. */}
        <div className={`aspect-[16/10] overflow-hidden ${featured ? "lg:aspect-auto lg:min-h-56 lg:flex-1" : ""}`}>
          <ProjectArt kind={project.art} />
        </div>
        {project.cover ? (
          <button
            type="button"
            onClick={openStudy}
            tabIndex={-1}
            aria-hidden="true"
            className="block w-full shrink-0 cursor-pointer px-5 pb-5 sm:px-8 sm:pb-8"
          >
            <div className="overflow-hidden rounded-xl border border-line-strong bg-bg shadow-(--shadow) transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.02] group-hover:-rotate-1">
              <Image
                src={project.cover.src}
                alt=""
                width={project.cover.width}
                height={project.cover.height}
                sizes="(min-width: 1024px) 600px, 95vw"
                className="h-auto w-full"
              />
            </div>
          </button>
        ) : null}
        <span className="absolute top-4 left-4 rounded-full bg-bg/85 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-fg uppercase backdrop-blur">
          {featured ? "Featured · " : ""}
          {project.period}
        </span>
      </div>

      <div className={`flex flex-1 flex-col p-7 sm:p-9 ${featured ? "lg:w-[45%]" : ""}`}>
        <p className="mb-3 font-mono text-[11px] tracking-[0.16em] text-accent uppercase">{project.context}</p>
        <h3 id={titleId} className="text-2xl font-medium tracking-tight text-balance sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-4 text-pretty text-muted">{project.summary}</p>

        <ul className="mt-6 space-y-2.5">
          {project.features.map((feature) => (
            <li key={feature} className="flex gap-3 text-sm text-fg-soft">
              <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <ul className="mt-7 flex flex-wrap gap-1.5" aria-label="Technologies used">
          {project.stack.map((tech) => (
            <li key={tech} className="rounded-full bg-surface px-2.5 py-1 font-mono text-[11px] text-fg-soft">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
          {openStudy ? (
            <button
              type="button"
              onClick={openStudy}
              data-case-study-cta
              aria-label={`View the ${project.title} case study`}
              className="group/cta inline-flex cursor-pointer items-center gap-2 rounded-full bg-accent py-2.5 pr-2.5 pl-5 text-sm font-medium text-accent-fg transition-transform duration-300 hover:-translate-y-0.5"
            >
              View case study
              <span className="grid size-6 place-items-center rounded-full bg-accent-fg/20 transition-transform duration-300 group-hover/cta:scale-110">
                <Maximize2 className="size-3" aria-hidden="true" />
              </span>
            </button>
          ) : null}
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} source code on GitHub (opens in a new tab)`}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-transform duration-300 hover:-translate-y-0.5 ${
                openStudy ? "border border-line-strong hover:border-fg" : "bg-fg text-bg"
              }`}
            >
              <GitHubIcon className="size-4" />
              View code
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          ) : null}
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-medium transition-colors hover:border-fg"
            >
              Live demo
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          ) : null}
          {project.privateNote ? (
            <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-line-strong px-4 py-2.5 text-sm text-muted">
              <Lock className="size-3.5" aria-hidden="true" />
              {project.privateNote}
            </span>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}
