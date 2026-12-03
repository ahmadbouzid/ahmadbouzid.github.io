"use client";

import { motion, useMotionValue, useSpring, useTransform, type Variants } from "framer-motion";
import { ArrowDownRight, ArrowDownToLine, MapPin } from "lucide-react";
import Image from "next/image";
import type { PointerEvent } from "react";
import { marquee, profile } from "@/content/profile";
import { useIntroDone } from "@/lib/intro";

const ease = [0.22, 1, 0.36, 1] as const;

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.9, delay: 0.1 + i * 0.08, ease } }),
};

const line: Variants = {
  hidden: { y: "105%" },
  show: (i: number) => ({ y: 0, transition: { duration: 1.1, delay: i * 0.1, ease } }),
};

const pipeline = ["Extract", "Validate", "Match", "Decide"];

export function Hero() {
  const ready = useIntroDone();
  const state = ready ? "show" : "hidden";

  // Gentle 3D tilt of the portrait following the pointer.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 18 });
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 18 });

  function handlePointer(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width - 0.5);
    py.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-32 sm:pt-36">
      <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute top-[-10%] right-[-10%] -z-10 size-[42rem] rounded-full bg-accent/15 blur-[120px] dark:bg-accent/10"
      />

      <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <motion.p
            data-hero-item
            variants={item}
            custom={0}
            initial="hidden"
            animate={state}
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-line bg-bg-elevated/70 py-1.5 pr-4 pl-2 text-sm text-fg-soft backdrop-blur"
          >
            <span className="relative flex size-2.5 items-center justify-center">
              <span className="animate-pulse-dot size-2.5 rounded-full bg-accent" />
            </span>
            {profile.availability}
          </motion.p>

          <h1 id="hero-title" className="text-[clamp(3.6rem,11vw,8.6rem)] leading-[0.92] font-medium tracking-[-0.055em]">
            <span className="block overflow-hidden pb-[0.06em]">
              <motion.span data-hero-item className="block" variants={line} custom={0} initial="hidden" animate={state}>
                {profile.firstName}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span
                data-hero-item
                className="block font-serif font-normal tracking-[-0.03em] italic"
                variants={line}
                custom={1}
                initial="hidden"
                animate={state}
              >
                {profile.lastName}
                <span className="text-accent">.</span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            data-hero-item
            variants={item}
            custom={2}
            initial="hidden"
            animate={state}
            className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs tracking-[0.18em] text-muted uppercase"
          >
            <span className="text-fg">{profile.title}</span>
            <span aria-hidden="true">/</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5" aria-hidden="true" />
              {profile.location}, {profile.relocation.toLowerCase()}
            </span>
          </motion.p>

          <motion.p
            data-hero-item
            variants={item}
            custom={3}
            initial="hidden"
            animate={state}
            className="mt-6 max-w-xl text-xl leading-snug text-balance text-fg sm:text-2xl"
          >
            I build data pipelines and AI systems that turn messy documents and raw data into{" "}
            <em className="font-serif text-[1.15em] text-accent">decisions</em> people can trust.
          </motion.p>

          <motion.p
            data-hero-item
            variants={item}
            custom={4}
            initial="hidden"
            animate={state}
            className="mt-5 max-w-xl text-pretty text-muted"
          >
            {profile.heroDescription}
          </motion.p>

          <motion.div
            data-hero-item
            variants={item}
            custom={5}
            initial="hidden"
            animate={state}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-3 rounded-full bg-fg py-3.5 pr-3.5 pl-6 font-medium text-bg transition-transform duration-300 hover:-translate-y-0.5"
            >
              View my work
              <span className="grid size-8 place-items-center rounded-full bg-accent text-accent-fg transition-transform duration-500 group-hover:-rotate-45">
                <ArrowDownRight className="size-4" aria-hidden="true" />
              </span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-line-strong px-6 py-3.5 font-medium transition-colors duration-300 hover:border-fg hover:bg-fg hover:text-bg"
            >
              Contact me
            </a>
            <a
              href={profile.cv}
              download="Ahmad_Bouzid_CV.pdf"
              className="inline-flex items-center gap-2 px-3 py-3.5 text-sm text-fg-soft underline-offset-4 hover:text-fg hover:underline"
            >
              <ArrowDownToLine className="size-4" aria-hidden="true" />
              Download CV
            </a>
          </motion.div>
        </div>

        <motion.div
          data-hero-item
          className="relative mx-auto w-full max-w-sm [perspective:1000px] lg:col-span-5 lg:max-w-none lg:pt-6"
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          animate={ready ? { opacity: 1, scale: 1, y: 0 } : undefined}
          transition={{ duration: 1.2, delay: 0.25, ease }}
          onPointerMove={handlePointer}
          onPointerLeave={() => {
            px.set(0);
            py.set(0);
          }}
        >
          <motion.figure style={{ rotateX, rotateY }} className="relative [transform-style:preserve-3d]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-surface shadow-(--shadow)">
              <Image
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 420px, 90vw"
                className="object-cover object-[50%_30%] grayscale-[25%] transition duration-700 hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              <figcaption className="absolute top-4 left-4 rounded-full bg-black/35 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-white uppercase backdrop-blur">
                INSAT · Class of 2027
              </figcaption>
            </div>

            {/* "Pipeline" card: the way I like to think about data work. */}
            <div
              className="absolute -bottom-8 left-1/2 w-[92%] -translate-x-1/2 rounded-2xl border border-line bg-bg-elevated/90 p-4 shadow-(--shadow) backdrop-blur-xl sm:-left-10 sm:w-[105%] sm:translate-x-0 lg:-left-16"
              style={{ transform: "translateZ(40px)" }}
            >
              <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-muted uppercase">
                <span>pipeline.run()</span>
                <span className="flex items-center gap-1.5 text-accent">
                  <span className="size-1.5 rounded-full bg-accent" /> live
                </span>
              </div>
              <div className="relative flex items-center justify-between">
                <div className="absolute inset-x-3 top-1/2 h-px -translate-y-1/2 bg-line-strong" aria-hidden="true" />
                <motion.span
                  aria-hidden="true"
                  className="absolute top-1/2 left-3 size-2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]"
                  animate={{ left: ["3%", "94%"] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.4 }}
                />
                {pipeline.map((step) => (
                  <span
                    key={step}
                    className="relative rounded-full border border-line bg-bg px-2.5 py-1 text-[11px] font-medium sm:text-xs"
                  >
                    {step}
                  </span>
                ))}
              </div>
            </div>
          </motion.figure>
        </motion.div>
      </div>

      <div className="mt-24 border-y border-line py-5 sm:mt-28">
        <div className="marquee-mask flex overflow-hidden" aria-label="Core technologies">
          <ul className="animate-marquee flex shrink-0 items-center gap-10 pr-10 hover:[animation-play-state:paused]">
            {[...marquee, ...marquee].map((tech, index) => (
              <li
                key={`${tech}-${index}`}
                aria-hidden={index >= marquee.length ? true : undefined}
                className="flex items-center gap-10 font-mono text-sm whitespace-nowrap text-muted"
              >
                {tech}
                <span className="text-accent" aria-hidden="true">
                  ✦
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
