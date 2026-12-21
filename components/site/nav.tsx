"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { Menu as MenuIcon, X, Search } from "lucide-react";
import clsx from "clsx";
import { Wordmark } from "./logo";
import { NAV_LINKS } from "./links";
import { useUi } from "@/lib/ui-store";

export function Nav() {
  const pathname = usePathname();
  const [condensed, setCondensed] = useState(false);
  const [open, setOpen] = useState(false);
  const setCommandOpen = useUi((s) => s.setCommandOpen);
  const [isMac, setIsMac] = useState(true);

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
    const onScroll = () => setCondensed(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 h-16">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-16 origin-top border-b border-[#262a33] bg-[#0a0b0d]/95 transition-[opacity,transform] duration-200 ease-[var(--ease-out)] motion-reduce:transition-none"
        style={{ opacity: condensed ? 1 : 0, transform: condensed ? "scaleY(0.875)" : "none" }}
      />
      <div
        className="wrap relative flex h-16 items-center gap-6 transition-transform duration-200 ease-[var(--ease-out)] motion-reduce:transition-none"
        style={{ transform: condensed ? "translateY(-4px)" : "none" }}
      >
        <Link href="/" className="-ml-1 inline-flex min-h-11 items-center rounded-md px-1 text-[var(--fg)] no-underline" aria-label="Quillon home">
          <Wordmark />
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="m-0 flex list-none items-center gap-1 p-0">
            {NAV_LINKS.map((l) => {
              const active = pathname === l.href || pathname.startsWith(l.href + "/");
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={clsx(
                      "nav-link inline-flex min-h-11 items-center rounded-md px-3 text-[0.9375rem] no-underline transition-colors duration-150",
                      active ? "text-[var(--fg)]" : "text-[var(--mute)]",
                    )}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            className="btn btn-ghost hidden !px-3 text-[var(--mute)] sm:inline-flex"
            aria-label="Open the command menu"
            aria-keyshortcuts={isMac ? "Meta+K" : "Control+K"}
          >
            <Search size={16} aria-hidden="true" />
            <span className="kbd" aria-hidden="true">{isMac ? "⌘K" : "Ctrl K"}</span>
          </button>
          <Link href="/request-access" className="btn btn-primary hidden sm:inline-flex">
            Request access
          </Link>
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger className="btn btn-ghost !px-3 md:!hidden" aria-label="Open menu">
              <MenuIcon size={18} aria-hidden="true" />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Backdrop className="dlg-backdrop z-[60]" />
              <Dialog.Popup className="sheet-top fixed inset-x-0 top-0 z-[61] border-b border-[var(--line)] bg-[var(--s1)] pb-6 pt-[env(safe-area-inset-top)]">
                <div className="wrap flex h-16 items-center justify-between">
                  <Dialog.Title className="label m-0">Menu</Dialog.Title>
                  <Dialog.Close className="btn btn-ghost !px-3" aria-label="Close menu">
                    <X size={18} aria-hidden="true" />
                  </Dialog.Close>
                </div>
                <nav aria-label="Mobile" className="wrap">
                  <ul className="m-0 list-none p-0">
                    {[{ href: "/", label: "Home" }, ...NAV_LINKS].map((l) => (
                      <li key={l.href} className="border-b border-[var(--line)]">
                        <Link
                          href={l.href}
                          aria-current={pathname === l.href ? "page" : undefined}
                          className="flex min-h-14 items-center font-display text-2xl tracking-[-0.02em] text-[var(--fg)] no-underline"
                        >
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-3">
                    <Link href="/request-access" className="btn btn-primary">Request access</Link>
                    <button type="button" className="btn btn-ghost" onClick={() => { setOpen(false); setCommandOpen(true); }}>
                      <Search size={16} aria-hidden="true" /> Search and actions
                    </button>
                  </div>
                </nav>
              </Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
      <style>{`
        @media (hover: hover) and (pointer: fine) { .nav-link:hover { color: var(--fg); } }
        .sheet-top { transition: transform 240ms var(--ease-out), opacity 240ms var(--ease-out); }
        .sheet-top[data-starting-style], .sheet-top[data-ending-style] { transform: translateY(-16px); opacity: 0; }
        @media (prefers-reduced-motion: reduce) { .sheet-top[data-starting-style], .sheet-top[data-ending-style] { transform: none; } }
      `}</style>
    </header>
  );
}
