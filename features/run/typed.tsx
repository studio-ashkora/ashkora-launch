"use client";

import { useEffect, useState } from "react";

/** Types text at a believable pace. Mount it keyed by the run so a restart starts from the first character. */
export function Typed({ text, cps = 80, instant = false, caret = false, onDone }: { text: string; cps?: number; instant?: boolean; caret?: boolean; onDone?: () => void }) {
  const [n, setN] = useState(instant ? text.length : 0);
  useEffect(() => {
    if (instant) {
      setN(text.length);
      return;
    }
    setN(0);
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const upto = Math.min(text.length, Math.floor(((now - t0) / 1000) * cps));
      setN(upto);
      if (upto < text.length) raf = requestAnimationFrame(tick);
      else onDone?.();
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, cps, instant]);
  const done = n >= text.length;
  return (
    <span className={caret && !done ? "caret" : undefined}>
      {text.slice(0, n)}
      {/* keeps the final width reserved so the line never reflows while it types */}
      <span aria-hidden="true" className="invisible">{text.slice(n)}</span>
    </span>
  );
}
