"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { copyText } from "@/lib/ui-store";

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [done, setDone] = useState(false);
  const t = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(t.current), []);
  return (
    <button
      type="button"
      className="btn btn-ghost !min-h-11 !border-transparent !px-3 text-[0.8125rem] text-[#f2f1ec]"
      aria-label={`Copy ${label}`}
      onClick={async () => {
        const ok = await copyText(text);
        window.clearTimeout(t.current);
        if (ok) {
          setDone(true);
          t.current = window.setTimeout(() => setDone(false), 1600);
          toast.success("Copied to the clipboard", { description: label });
        } else toast.error("Couldn't reach the clipboard", { description: "Select the code and copy it by hand." });
      }}
    >
      {done ? <Check size={15} aria-hidden="true" className="text-[#c8f34b]" /> : <Copy size={15} aria-hidden="true" />}
      {done ? "Copied" : "Copy"}
    </button>
  );
}
