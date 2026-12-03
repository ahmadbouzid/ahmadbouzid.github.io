import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { profile } from "@/content/profile";
import { ContactForm } from "../contact-form";
import { CopyEmail } from "../copy-email";
import { GitHubIcon, LinkedInIcon } from "../icons";
import { Reveal } from "../reveal";

const channels = [
  { label: "LinkedIn", value: `in/${profile.linkedinHandle}`, href: profile.linkedin, Icon: LinkedInIcon },
  { label: "GitHub", value: `@${profile.githubHandle}`, href: profile.github, Icon: GitHubIcon },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="absolute bottom-[-30%] left-[-15%] -z-10 size-[40rem] rounded-full bg-accent/10 blur-[140px]" />
      <div className="mx-auto max-w-6xl px-5 py-28 sm:px-8 md:py-40">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="mb-5 flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-muted uppercase">
                <span className="text-accent">05</span>
                <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
                Contact
              </p>
              <h2 id="contact-title" className="text-5xl leading-[1] font-medium tracking-[-0.04em] text-balance sm:text-6xl md:text-7xl">
                Let&apos;s talk <span className="font-serif font-normal italic">data</span>.
              </h2>
              <p className="mt-6 max-w-md text-lg text-pretty text-muted">
                Hiring for a data engineering or AI/ML internship starting February 2027, or working on a problem where data should drive the decision? I&apos;d love to hear about it.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-10 space-y-3">
              <div className="flex items-center gap-3 rounded-2xl border border-line bg-bg-elevated p-3 pl-4">
                <Mail className="size-4 shrink-0 text-accent" aria-hidden="true" />
                <a href={`mailto:${profile.email}`} className="min-w-0 flex-1 truncate font-medium underline-offset-4 hover:underline">
                  {profile.email}
                </a>
                <CopyEmail email={profile.email} />
              </div>
              {channels.map(({ label, value, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-2xl border border-line bg-bg-elevated p-3 pl-4 transition-colors hover:border-line-strong"
                >
                  <Icon className="size-4 shrink-0 text-accent" />
                  <span className="flex-1">
                    <span className="block font-mono text-[10px] tracking-[0.18em] text-muted uppercase">{label}</span>
                    <span className="font-medium">{value}</span>
                  </span>
                  <span className="grid size-10 place-items-center rounded-full border border-line transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ))}
              <p className="flex items-center gap-2 pt-3 pl-1 text-sm text-muted">
                <MapPin className="size-4" aria-hidden="true" /> {profile.location} · {profile.relocation}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="lg:col-span-6 lg:col-start-7">
            <div className="rounded-[2rem] border border-line bg-bg-elevated p-6 shadow-(--shadow) sm:p-9">
              <h3 className="mb-1 text-xl font-medium tracking-tight">Send a message</h3>
              <p className="mb-7 text-sm text-muted">It goes straight to my inbox.</p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
