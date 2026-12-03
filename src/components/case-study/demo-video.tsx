"use client";

import { useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { DemoVideo as DemoVideoData } from "@/content/profile";
import { BrowserFrame } from "../browser-frame";

/**
 * Muted highlight clip. It plays only while on screen, never on its own when the
 * visitor prefers reduced motion, and can always be paused.
 */
export function DemoVideo({ video, label, url }: { video: DemoVideoData; label: string; url: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || reduced || userPaused) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) element.play().catch(() => undefined);
        else element.pause();
      },
      { threshold: 0.2 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [reduced, userPaused]);

  function toggle() {
    const element = ref.current;
    if (!element) return;
    if (element.paused) {
      setUserPaused(false);
      element.play().catch(() => undefined);
    } else {
      setUserPaused(true);
      element.pause();
    }
  }

  return (
    <figure>
      <BrowserFrame url={url}>
        <div className="relative">
          <video
            ref={ref}
            src={video.src}
            poster={video.poster}
            width={video.width}
            height={video.height}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={label}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            className="block h-auto w-full bg-surface"
          />
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause demo" : "Play demo"}
            className="absolute right-2 bottom-2 inline-flex cursor-pointer items-center gap-2 rounded-full bg-fg/85 p-2 text-xs font-medium text-bg backdrop-blur transition-transform hover:-translate-y-0.5 sm:right-3 sm:bottom-3 sm:px-3.5"
          >
            {playing ? <Pause className="size-3.5" aria-hidden="true" /> : <Play className="size-3.5" aria-hidden="true" />}
            <span className="hidden sm:inline" aria-hidden="true">
              {playing ? "Pause" : "Play demo"}
            </span>
          </button>
        </div>
      </BrowserFrame>
      <figcaption className="mt-3 max-w-3xl text-sm text-pretty text-muted">{video.caption}</figcaption>
    </figure>
  );
}
