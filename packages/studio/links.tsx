"use client";

import { useSyncExternalStore, type AnchorHTMLAttributes, type ReactNode } from "react";
import { APPS, type AppSlug } from "./apps";

const noop = () => () => {};

/**
 * The address of another app, built from the address the visitor used to reach this one.
 * Open the hub as localhost, 192.168.1.20 or a machine name and every link follows that same host.
 * Different apps live on different ports, and no relative URL can change only the port, so the host is
 * read in the browser. Until then (server render, no JavaScript) it falls back to the registry URL.
 */
export function useAppUrl(slug: AppSlug, path = ""): string {
  const app = APPS.find((a) => a.slug === slug)!;
  return useSyncExternalStore(
    noop,
    () => `${window.location.protocol}//${window.location.hostname}:${app.port}${path}`,
    () => `${app.url}${path}`,
  );
}

type AppLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  slug: AppSlug;
  /** Optional path inside the other app, for example "/work/vesper". */
  path?: string;
  children?: ReactNode;
};

/** A plain anchor to another app. Use it for every link that leaves the current app. */
export function AppLink({ slug, path, children, ...rest }: AppLinkProps) {
  return (
    <a {...rest} href={useAppUrl(slug, path)}>
      {children}
    </a>
  );
}
