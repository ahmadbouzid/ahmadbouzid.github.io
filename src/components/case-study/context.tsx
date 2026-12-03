"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { caseStudies } from "@/content/profile";

/** Where the case study was opened from: decides which element it morphs out of. */
export type CaseStudyOrigin = "project" | "timeline" | "direct";
type OpenState = { slug: string; origin: CaseStudyOrigin } | null;

type CaseStudyContextValue = {
  state: OpenState;
  open: (slug: string, origin: CaseStudyOrigin, trigger?: HTMLElement | null) => void;
  close: () => void;
  /** Element that opened the case study, to return focus to it on close. */
  takeTrigger: () => HTMLElement | null;
};

const CaseStudyContext = createContext<CaseStudyContextValue | null>(null);
const slugs = new Set(caseStudies.map(({ study }) => study.slug));

function slugFromHash(): string | null {
  const hash = decodeURIComponent(window.location.hash.slice(1));
  return slugs.has(hash) ? hash : null;
}

export function layoutIdFor(slug: string, origin: CaseStudyOrigin) {
  return `case-study-${slug}-${origin}`;
}

export function CaseStudyProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<OpenState>(null);
  // True when we added a history entry, so closing can step back instead of stacking entries.
  const pushedEntry = useRef(false);
  const trigger = useRef<HTMLElement | null>(null);

  useEffect(() => {
    // Deep link (e.g. /#medical-tender-ai): open once the page is interactive.
    const frame = requestAnimationFrame(() => {
      const slug = slugFromHash();
      if (slug) setState({ slug, origin: "direct" });
    });
    const onPopState = () => {
      pushedEntry.current = false;
      const slug = slugFromHash();
      setState(slug ? { slug, origin: "direct" } : null);
    };
    window.addEventListener("popstate", onPopState);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  const open = useCallback((slug: string, origin: CaseStudyOrigin, from?: HTMLElement | null) => {
    trigger.current = from ?? null;
    setState({ slug, origin });
    if (window.location.hash !== `#${slug}`) {
      window.history.pushState({ caseStudy: slug }, "", `#${slug}`);
      pushedEntry.current = true;
    }
  }, []);

  const close = useCallback(() => {
    if (pushedEntry.current) {
      // popstate will clear the state.
      window.history.back();
      return;
    }
    setState(null);
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
  }, []);

  const takeTrigger = useCallback(() => {
    const element = trigger.current;
    trigger.current = null;
    return element;
  }, []);

  const value = useMemo(() => ({ state, open, close, takeTrigger }), [state, open, close, takeTrigger]);
  return <CaseStudyContext.Provider value={value}>{children}</CaseStudyContext.Provider>;
}

export function useCaseStudy() {
  const context = useContext(CaseStudyContext);
  if (!context) throw new Error("useCaseStudy must be used inside CaseStudyProvider");
  return context;
}
