"use client";

import Link from "next/link";
import { AppLink } from "@studio/core/links";
import { STUDIO } from "@studio/core";
import { Wordmark } from "./logo";
import { NAV_LINKS, GA_DATE_SHORT } from "./links";

export function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--ink)] text-[var(--fg)]">
      <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-10 py-14 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-4">
          <Wordmark />
          <p className="max-w-[38ch] text-[0.9375rem] text-[var(--mute)]">
            Operational work, planned and done in your own tools, with a person signing off where it counts.
          </p>
          <p className="label tnum">Quillon 1.0 · generally available {GA_DATE_SHORT}</p>
        </div>
        <nav aria-label="Footer">
          <p className="label mb-3">Quillon</p>
          <ul className="m-0 grid list-none gap-0 p-0">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="foot-link inline-flex min-h-11 min-w-11 items-center text-[0.9375rem] text-[var(--mute)] no-underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="label mb-3">Early access</p>
          <ul className="m-0 grid list-none gap-0 p-0">
            <li>
              <Link href="/request-access" className="foot-link inline-flex min-h-11 min-w-11 items-center text-[0.9375rem] text-[var(--mute)] no-underline">Request access</Link>
            </li>
            <li>
              <Link href="/docs#quickstart" className="foot-link inline-flex min-h-11 min-w-11 items-center text-[0.9375rem] text-[var(--mute)] no-underline">Quickstart</Link>
            </li>
            <li>
              <Link href="/security#data" className="foot-link inline-flex min-h-11 min-w-11 items-center text-[0.9375rem] text-[var(--mute)] no-underline">Data handling</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--line)]">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-4 pb-[max(16px,env(safe-area-inset-bottom))]">
          <p className="label tnum">© 2026 Quillon</p>
          <AppLink slug="hub" className="foot-link label inline-flex min-h-11 min-w-11 items-center no-underline">
            {STUDIO.name}
          </AppLink>
        </div>
      </div>
      <style>{`@media (hover: hover) and (pointer: fine) { .foot-link:hover { color: var(--fg); } }`}</style>
    </footer>
  );
}
