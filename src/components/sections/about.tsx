import { Compass, Rocket, Users } from "lucide-react";
import { about, profile } from "@/content/profile";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

const principleIcons = [Compass, Rocket, Users];

const facts = [
  { label: "Based in", value: profile.location },
  { label: "Open to", value: "France, Europe & Tunisia" },
  { label: "Availability", value: "PFE · 4–6 months · Feb 2027" },
  { label: "Focus", value: "Data Engineering · AI/ML" },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-6xl px-5 py-28 sm:px-8 md:py-40">
      <SectionHeading
        id="about-title"
        index="01"
        label="About"
        title={
          <>
            Engineer by training, <span className="font-serif font-normal italic">data person</span> by choice.
          </>
        }
      />

      <div className="grid gap-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <Reveal>
            <blockquote className="border-l-2 border-accent pl-6 font-serif text-3xl leading-[1.2] text-balance italic sm:text-4xl">
              “{about.statement}”
            </blockquote>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-12 divide-y divide-line border-y border-line">
              {facts.map((fact) => (
                <div key={fact.label} className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">{fact.label}</dt>
                  <dd className="text-right text-sm font-medium">{fact.value}</dd>
                </div>
              ))}
              <div className="flex items-baseline justify-between gap-6 py-4">
                <dt className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">Languages</dt>
                <dd className="flex flex-wrap justify-end gap-2">
                  {profile.languages.map((language) => (
                    <span key={language.name} className="rounded-full border border-line px-2.5 py-0.5 text-xs">
                      {language.name} <span className="text-muted">· {language.level}</span>
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <div className="space-y-6 text-lg leading-relaxed text-pretty text-fg-soft md:col-span-6 md:col-start-7">
          {about.paragraphs.map((paragraph, index) => (
            <Reveal key={index} delay={index * 0.08}>
              <p>{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-24">
        <Reveal>
          <h3 className="mb-8 font-mono text-xs tracking-[0.2em] text-muted uppercase">How I work</h3>
        </Reveal>
        <ol className="grid gap-4 md:grid-cols-3">
          {about.principles.map((principle, index) => {
            const Icon = principleIcons[index];
            return (
              <Reveal key={principle.title} delay={index * 0.1} className="h-full">
                <li className="group h-full rounded-3xl border border-line bg-bg-elevated p-7 transition-colors duration-500 hover:border-line-strong">
                  <div className="mb-10 flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-2xl bg-accent-soft text-accent transition-transform duration-500 group-hover:rotate-[-8deg]">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-muted">0{index + 1}</span>
                  </div>
                  <h4 className="mb-2 text-xl font-medium tracking-tight">{principle.title}</h4>
                  <p className="text-pretty text-muted">{principle.text}</p>
                </li>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
