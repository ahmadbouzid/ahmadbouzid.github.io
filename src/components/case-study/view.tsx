"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import type { CaseStudy, Heading, Project } from "@/content/profile";
import { BrowserFrame } from "../browser-frame";
import { GitHubIcon } from "../icons";
import { CountUp } from "./count-up";
import { DemoVideo } from "./demo-video";
import { ModelChart } from "./model-chart";
import { Pipeline } from "./pipeline";
import { ResultsChart } from "./results";
import { ProductTour } from "./tour";

const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

function Block({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.section
      variants={rise}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-8% 0px" }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

function Title({ heading }: { heading: Heading }) {
  return (
    <>
      {heading.text}
      <span className="font-serif font-normal italic">{heading.em}</span>
    </>
  );
}

function Label({ index, children }: { index: string; children: ReactNode }) {
  return (
    <p className="mb-6 flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-muted uppercase">
      <span className="text-accent">{index}</span>
      <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
      {children}
    </p>
  );
}

export function CaseStudyView({ project, study, titleId }: { project: Project; study: CaseStudy; titleId: string }) {
  const hero = study.hero ?? study.screens[0];

  return (
    <article className="px-5 pb-24 sm:px-10 lg:px-16">
      {/* Intro */}
      <motion.header initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.25 } } }}>
        <motion.p variants={rise} className="font-mono text-xs tracking-[0.18em] text-accent uppercase">
          Case study · {project.context}
        </motion.p>
        <motion.h2
          variants={rise}
          id={titleId}
          className="mt-4 text-5xl leading-[0.95] font-medium tracking-[-0.045em] text-balance sm:text-6xl lg:text-7xl"
        >
          {project.title}
        </motion.h2>
        <motion.p variants={rise} className="mt-6 max-w-3xl text-xl leading-snug text-pretty text-fg-soft sm:text-2xl">
          {study.headline}
        </motion.p>
        <motion.dl variants={rise} className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-line py-6 md:grid-cols-4">
          {study.meta.map((item) => (
            <div key={item.label}>
              <dt className="font-mono text-[10px] tracking-[0.18em] text-muted uppercase">{item.label}</dt>
              <dd className="mt-1.5 text-sm font-medium">{item.value}</dd>
            </div>
          ))}
        </motion.dl>
        <motion.div variants={rise} className="mt-10">
          {study.video ? (
            <DemoVideo video={study.video} url={study.appUrl} label={`${project.title} demo`} />
          ) : (
            <BrowserFrame url={study.appUrl}>
              <Image
                src={hero.src}
                alt={hero.title}
                width={hero.width}
                height={hero.height}
                priority
                sizes="(min-width: 1152px) 1050px, 95vw"
                className="h-auto w-full"
              />
            </BrowserFrame>
          )}
        </motion.div>
      </motion.header>

      {/* Numbers */}
      <Block className="mt-20">
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-5">
          {study.stats.map((stat) => (
            <li key={stat.label} className="bg-bg-elevated p-6">
              <p className="text-4xl font-medium tracking-tight sm:text-5xl">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-sm text-muted">{stat.label}</p>
            </li>
          ))}
        </ul>
      </Block>

      {/* Problem */}
      <Block className="mt-24 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Label index="01">The problem</Label>
          <h3 className="text-3xl font-medium tracking-tight text-balance">
            <Title heading={study.headings.problem} />
          </h3>
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-pretty text-fg-soft lg:col-span-7 lg:col-start-6">
          {study.problem.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Block>

      {/* Architecture */}
      <Block className="mt-24">
        <Label index="02">How it works</Label>
        <h3 className="mb-10 max-w-2xl text-3xl font-medium tracking-tight text-balance">
          <Title heading={study.headings.pipeline} />
        </h3>
        <Pipeline steps={study.pipeline} />
        <p className="mt-6 flex max-w-3xl gap-3 rounded-2xl border border-line bg-bg p-5 text-sm text-pretty text-fg-soft">
          <Sparkles className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
          {study.pipelineNote}
        </p>
      </Block>

      {/* Product tour */}
      <Block className="mt-24">
        <Label index="03">Product tour</Label>
        <h3 className="mb-10 max-w-2xl text-3xl font-medium tracking-tight text-balance">
          {study.headings.tour}
        </h3>
        <ProductTour screens={study.screens} url={study.appUrl} />
      </Block>

      {/* Engineering highlights */}
      <Block className="mt-24">
        <Label index="04">Engineering choices</Label>
        <div className="grid gap-4 md:grid-cols-2">
          {study.highlights.map((highlight) => (
            <div key={highlight.title} className="flex min-w-0 flex-col rounded-3xl border border-line bg-bg p-6 sm:p-8">
              <h4 className="text-xl font-medium tracking-tight">{highlight.title}</h4>
              <p className="mt-3 text-pretty text-muted">{highlight.text}</p>
              {highlight.code ? (
                <pre className="mt-6 overflow-x-auto rounded-2xl bg-fg p-5 font-mono text-[11.5px] leading-relaxed text-bg">
                  <code>{highlight.code}</code>
                </pre>
              ) : null}
            </div>
          ))}
        </div>
      </Block>

      {/* Results */}
      <Block className="mt-24 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Label index="05">{study.results.title}</Label>
          <div className="space-y-4 text-pretty text-fg-soft">
            {study.results.summary.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="lg:col-span-7">
          {study.results.kind === "coverage" ? (
            <ResultsChart results={study.results} />
          ) : (
            <ModelChart results={study.results} />
          )}
        </div>
      </Block>

      {/* Takeaways */}
      <Block className="mt-24">
        <Label index="06">What I take away</Label>
        <ol className="grid gap-4 md:grid-cols-3">
          {study.takeaways.map((takeaway, index) => (
            <li key={takeaway} className="rounded-3xl border border-line p-6">
              <span className="font-serif text-4xl text-accent italic">0{index + 1}</span>
              <p className="mt-4 text-pretty text-fg-soft">{takeaway}</p>
            </li>
          ))}
        </ol>
      </Block>

      {project.github ? (
        <Block className="mt-20 flex flex-col items-start justify-between gap-6 rounded-3xl bg-fg p-8 text-bg sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] uppercase opacity-60">Source code</p>
            <p className="mt-2 text-2xl font-medium tracking-tight">Read the code and the tests on GitHub.</p>
          </div>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-medium text-accent-fg transition-transform hover:-translate-y-0.5"
          >
            <GitHubIcon className="size-4" />
            View repository
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </Block>
      ) : null}
    </article>
  );
}
