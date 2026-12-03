"use client";

import { useSyncExternalStore } from "react";

/** Tiny shared flag so the hero waits for the intro curtain before animating in. */
let done = false;
const listeners = new Set<() => void>();

export function markIntroDone() {
  if (done) return;
  done = true;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useIntroDone() {
  return useSyncExternalStore(subscribe, () => done, () => false);
}
