// The four Cinematic projects, derived from the studio's single list of work (work.ts) so names and facts never drift.
// Mobile and Cinematic still read this shape; everything else should read WORK.

import { WORK } from "./work";

export interface Project {
  slug: "meridian" | "vesper" | "northgate" | "aster";
  name: string;
  kind: string;
  year: number;
  services: readonly string[];
  oneLine: string;
}

const SLUGS = ["meridian", "vesper", "northgate", "aster"] as const;

export const PROJECTS: readonly Project[] = SLUGS.map((slug) => {
  const w = WORK.find((x) => x.slug === slug)!;
  return { slug, name: w.name, kind: w.kind, year: w.year, services: w.services, oneLine: w.oneLine };
});
