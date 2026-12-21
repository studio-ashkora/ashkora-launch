import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroShader } from "./hero-shader";
import { RunWindow } from "@/features/run/run-window";
import { GA_DATE_SHORT } from "@/components/site/links";

export function Hero() {
  return (
    <section aria-labelledby="hero-h" className="relative -mt-16 overflow-hidden bg-[var(--ink)] pt-16">
      <HeroShader />
      <div className="wrap relative pb-16 pt-8 sm:pt-12 lg:pb-24 lg:pt-10">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-end">
          <h1 id="hero-h" className="display hero-h max-w-[15ch]">
            The work between your systems, done.
          </h1>
          <div className="lg:pb-2">
            <p className="lede">
              Quillon plans operational work, does it in your own tools and stops for a person at the steps that matter. Every action lands in the audit trail.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href="/request-access" className="btn btn-primary">
                Request access <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/docs" className="btn btn-ghost">Read the docs</Link>
            </div>
          </div>
        </div>
        <div className="mt-8 lg:mt-10">
          <RunWindow />
        </div>
        <p className="label tnum mt-5 flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="size-1.5 rounded-full bg-[var(--signal-fill)]" aria-hidden="true" />
          Quillon 1.0 · generally available {GA_DATE_SHORT} · early access open now
        </p>
      </div>
      <style>{`.hero-h { font-size: clamp(2.6rem, 5vw, 5.25rem); line-height: 1; padding-bottom: 0.06em; }`}</style>
    </section>
  );
}
