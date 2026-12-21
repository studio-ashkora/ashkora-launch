"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { lockers } from "@lucasmarkes/hairline";

/**
 * The inbox's empty state: a bank of lockers, one ajar. Decorative; the sentence beside it carries the state.
 * Its six colours are this app's own tokens, so it sits on the pane's surface and takes the signal for its one bright mark.
 */
export default function EmptyFigure() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    const figure = lockers(host, { theme: "dark", label: "A bank of lockers, one ajar" });
    return () => figure.destroy();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="mx-auto aspect-[5/4] w-[240px] max-w-full"
      style={
        {
          "--hairline-plate": "var(--s1)",
          "--hairline-hi": "var(--signal)",
          "--hairline-edge": "var(--mute)",
          "--hairline-mid": "color-mix(in oklab, var(--mute) 55%, var(--s1))",
          "--hairline-lo": "color-mix(in oklab, var(--mute) 28%, var(--s1))",
        } as CSSProperties
      }
    />
  );
}
