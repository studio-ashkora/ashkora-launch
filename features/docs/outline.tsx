"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";

export type OutlineItem = { id: string; label: string };

/** The contents list. The active section is the last heading that has crossed the top third of the window. */
export function Outline({ items }: { items: OutlineItem[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    let raf = 0;
    const pick = () => {
      raf = 0;
      const line = window.innerHeight * 0.3;
      let cur = items[0]?.id;
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top - line <= 0) cur = it.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = items[items.length - 1].id;
      setActive(cur);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(pick);
    };
    pick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [items]);

  return (
    <nav aria-label="On this page">
      <p className="label mb-3">On this page</p>
      <ul className="m-0 grid list-none gap-0 border-l border-[var(--line)] p-0">
        {items.map((it) => (
          <li key={it.id}>
            <a
              href={`#${it.id}`}
              aria-current={active === it.id ? "location" : undefined}
              className={clsx(
                "outline-link -ml-px flex min-h-11 items-center border-l-2 pl-4 text-[0.9375rem] no-underline transition-colors duration-150",
                active === it.id ? "border-[var(--signal-fill)] text-[var(--fg)]" : "border-transparent text-[var(--mute)]",
              )}
            >
              {it.label}
            </a>
          </li>
        ))}
      </ul>
      <style>{`@media (hover: hover) and (pointer: fine) { .outline-link:hover { color: var(--fg); } }`}</style>
    </nav>
  );
}
