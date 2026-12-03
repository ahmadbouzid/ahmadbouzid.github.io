"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Renders the visitor's current year, so the footer never goes stale on a static build. */
export function CurrentYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => null,
  );
  return <span suppressHydrationWarning>{year ?? ""}</span>;
}
