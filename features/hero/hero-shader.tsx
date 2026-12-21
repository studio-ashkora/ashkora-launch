"use client";

import dynamic from "next/dynamic";

const ShaderField = dynamic(() => import("./shader-field").then((m) => m.ShaderField), { ssr: false });

/** The CSS layer is in the server HTML, so the hero is finished before (or without) WebGL. */
export function HeroShader() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="shader-fallback absolute inset-0" />
      <ShaderField />
      <style>{`
        .shader-fallback {
          background:
            linear-gradient(to bottom, rgba(10,11,13,0) 55%, #0a0b0d 100%),
            repeating-linear-gradient(0deg, rgba(163,166,174,0.045) 0 1px, transparent 1px 56px),
            repeating-linear-gradient(90deg, rgba(163,166,174,0.045) 0 1px, transparent 1px 56px),
            radial-gradient(60% 70% at 78% 28%, rgba(159,232,255,0.10), transparent 70%),
            radial-gradient(40% 50% at 20% 10%, rgba(200,243,75,0.05), transparent 70%),
            #0a0b0d;
        }
      `}</style>
    </div>
  );
}
