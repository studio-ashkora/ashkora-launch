"use client";

import { Command } from "cmdk";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { ArrowRight, Copy, Play, Hash, FileText } from "lucide-react";
import { useUi, copyText, INSTALL_COMMAND } from "@/lib/ui-store";
import { NAV_LINKS } from "./links";

const SECTIONS = [
  { id: "plan", label: "Plan: the plan editor" },
  { id: "act", label: "Act: tool permissions" },
  { id: "approve", label: "Approve: the approval inbox" },
  { id: "audit", label: "Audit: the action log" },
];

const RUNS = [
  { id: "invoices", label: "Run: reconcile supplier invoices" },
  { id: "support", label: "Run: triage the support queue" },
  { id: "contract", label: "Run: review a supplier agreement" },
] as const;

export function CommandMenu() {
  const open = useUi((s) => s.commandOpen);
  const setOpen = useUi((s) => s.setCommandOpen);
  const requestRun = useUi((s) => s.requestRun);
  const router = useRouter();
  const pathname = usePathname();
  const opener = useRef<HTMLElement | null>(null);
  const wasOpen = useRef(false);
  const leaving = useRef(false);

  // Remember what had focus when the menu opened, and give it back when the menu closes without navigating.
  useEffect(() => {
    if (open && !wasOpen.current) {
      opener.current = document.activeElement instanceof HTMLElement && document.activeElement !== document.body ? document.activeElement : null;
      leaving.current = false;
    }
    if (!open && wasOpen.current && !leaving.current) {
      const el = opener.current;
      requestAnimationFrame(() => (el && el.isConnected ? el.focus({ preventScroll: true }) : null));
    }
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && !e.altKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!useUi.getState().commandOpen);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  const go = (href: string) => {
    leaving.current = true;
    setOpen(false);
    router.push(href);
  };

  const jump = (id: string) => {
    leaving.current = true;
    setOpen(false);
    if (pathname === "/") {
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        el?.scrollIntoView({ block: "start" });
        el?.focus({ preventScroll: true });
        history.replaceState(null, "", `#${id}`);
      });
    } else router.push(`/#${id}`);
  };

  const run = (task: (typeof RUNS)[number]["id"]) => {
    leaving.current = true;
    setOpen(false);
    requestRun(task);
    if (pathname !== "/") router.push("/#run");
    else document.getElementById("run")?.scrollIntoView({ block: "start" });
  };

  const copyInstall = async () => {
    setOpen(false);
    const ok = await copyText(INSTALL_COMMAND);
    if (ok) toast.success("Install command copied", { description: INSTALL_COMMAND });
    else toast.error("Couldn't reach the clipboard", { description: `Copy it by hand: ${INSTALL_COMMAND}` });
  };

  return (
    <Command.Dialog open={open} onOpenChange={setOpen} label="Command menu" loop>
      <Command.Input placeholder="Search pages, sections and actions" aria-label="Search pages, sections and actions" />
      <Command.List>
        <Command.Empty>Nothing matches. Try “docs”, “approve” or “install”.</Command.Empty>
        <Command.Group heading="Actions">
          <Command.Item value="request access early" onSelect={() => go("/request-access")}>
            <ArrowRight size={16} aria-hidden="true" /> Request access
          </Command.Item>
          <Command.Item value="copy the install command npm sdk" onSelect={copyInstall}>
            <Copy size={16} aria-hidden="true" /> Copy the install command
            <span className="cmd-hint ml-auto font-mono text-xs text-[var(--mute)]">{INSTALL_COMMAND}</span>
          </Command.Item>
          {RUNS.map((r) => (
            <Command.Item key={r.id} value={r.label} onSelect={() => run(r.id)}>
              <Play size={16} aria-hidden="true" /> {r.label}
            </Command.Item>
          ))}
        </Command.Group>
        <Command.Group heading="Pages">
          {[{ href: "/", label: "Home" }, ...NAV_LINKS, { href: "/request-access", label: "Request access form" }].map((l) => (
            <Command.Item key={l.href} value={`page ${l.label}`} onSelect={() => go(l.href)}>
              <FileText size={16} aria-hidden="true" /> {l.label}
            </Command.Item>
          ))}
        </Command.Group>
        <Command.Group heading="On the launch page">
          {SECTIONS.map((s) => (
            <Command.Item key={s.id} value={`section ${s.label}`} onSelect={() => jump(s.id)}>
              <Hash size={16} aria-hidden="true" /> {s.label}
            </Command.Item>
          ))}
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
}
