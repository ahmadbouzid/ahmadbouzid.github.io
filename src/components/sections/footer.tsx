import { ArrowUp } from "lucide-react";
import { navLinks, profile } from "@/content/profile";
import { CurrentYear } from "../current-year";
import { GitHubIcon, LinkedInIcon } from "../icons";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-10 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="text-3xl font-medium tracking-tight">
              {profile.firstName} <span className="font-serif font-normal italic">{profile.lastName}</span>
            </p>
            <p className="mt-2 text-muted">
              {profile.title} · {profile.subtitle}
            </p>
            <div className="mt-6 flex gap-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className="grid size-11 place-items-center rounded-full border border-line transition-colors hover:border-fg hover:bg-fg hover:text-bg"
              >
                <GitHubIcon className="size-4" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
                className="grid size-11 place-items-center rounded-full border border-line transition-colors hover:border-fg hover:bg-fg hover:text-bg"
              >
                <LinkedInIcon className="size-4" />
              </a>
            </div>
          </div>
          <nav aria-label="Footer" className="md:col-span-3">
            <p className="mb-4 font-mono text-[11px] tracking-[0.18em] text-muted uppercase">Navigate</p>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="text-fg-soft underline-offset-4 hover:text-fg hover:underline">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3">
            <p className="mb-4 font-mono text-[11px] tracking-[0.18em] text-muted uppercase">Elsewhere</p>
            <ul className="space-y-2">
              <li>
                <a href={`mailto:${profile.email}`} className="text-fg-soft underline-offset-4 hover:text-fg hover:underline">Email</a>
              </li>
              <li>
                <a href={profile.cv} download="Ahmad_Bouzid_CV.pdf" className="text-fg-soft underline-offset-4 hover:text-fg hover:underline">Download CV</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-sm text-muted">
          <p>
            © <CurrentYear /> {profile.name}. All rights reserved.
          </p>
          <a href="#top" className="group inline-flex items-center gap-2 hover:text-fg">
            Back to top
            <span className="grid size-8 place-items-center rounded-full border border-line transition-transform duration-300 group-hover:-translate-y-1">
              <ArrowUp className="size-3.5" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
