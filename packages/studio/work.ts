// Every project the studio shows, in one structure. The hub, the cross-links and any app that lists work read this,
// so a project's name, kind, year and where it opens never drift. `app` and `path` say where the live project is:
// the four sites inside Cinematic and the three products inside Showcase each open at their own path in the parent app.

import type { AppSlug } from "./apps";

export type WorkGroup = "sites" | "products" | "craft";

export interface Work {
  /** URL-safe and unique across all work; the hub's page for the project is /work/<slug>. */
  slug: string;
  name: string;
  /** What kind of thing it is, in a few plain words. */
  kind: string;
  year: number;
  group: WorkGroup;
  /** One sentence, no hype: what a visitor can do or see. */
  oneLine: string;
  /** What the studio made, in short noun phrases. */
  services: readonly string[];
  /** The app that serves it, and the path inside that app where the project starts. */
  app: AppSlug;
  path: string;
}

export const WORK_GROUPS: readonly { id: WorkGroup; title: string; note: string }[] = [
  { id: "sites", title: "Sites", note: "Websites for organisations, each paced around one signature moment." },
  { id: "products", title: "Products", note: "Interfaces people work in, with real data, states and edge cases designed." },
  { id: "craft", title: "Craft", note: "Studies of feel and motion, made to be tried by hand." },
] as const;

export const WORK: readonly Work[] = [
  // Sites
  { slug: "meridian", name: "Meridian Coast", kind: "Long-distance coastal trail", year: 2025, group: "sites", app: "cinematic", path: "/work/meridian",
    services: ["Trail site", "Interactive map", "Art direction"], oneLine: "A 300 km coastal path of black-sand beaches, basalt cliffs and lighthouses, planned by tide and light." },
  { slug: "vesper", name: "Vesper", kind: "Incense and fragrance house", year: 2025, group: "sites", app: "cinematic", path: "/work/vesper",
    services: ["E-commerce", "Product storytelling", "Motion design"], oneLine: "A small house of resin, smoke and amber glass, whose pages unfurl as you scroll." },
  { slug: "northgate", name: "Northgate Observatory", kind: "Science and visitor experience", year: 2024, group: "sites", app: "cinematic", path: "/work/northgate",
    services: ["Visitor site", "Ticketing", "Live sky view"], oneLine: "A mountain observatory that lets you plan a night under the real sky." },
  { slug: "aster", name: "Aster Seed House", kind: "Heirloom seed catalogue", year: 2024, group: "sites", app: "cinematic", path: "/work/aster",
    services: ["Catalogue site", "Plate art direction", "Ordering flow"], oneLine: "An heirloom seed house whose catalogue is told through botanical plates." },
  { slug: "tidewright", name: "The Tidewright", kind: "Novel launch", year: 2026, group: "sites", app: "book", path: "/",
    services: ["Launch site", "Scroll storytelling", "Chapter reader"], oneLine: "A launch site for a literary novel in which scrolling is a tide that rises through the book's five parts." },
  { slug: "ganga-hours", name: "Ganga Hours", kind: "City guide", year: 2026, group: "sites", app: "benares", path: "/",
    services: ["Tourism site", "Photography direction", "Booking flow"], oneLine: "A visitor guide to Benares in which the page turns from dawn to night as you travel the river from Assi to Rajghat." },
  { slug: "bodhi-lantern", name: "Bodhi Lantern Society", kind: "Learned society", year: 2026, group: "sites", app: "dhamma", path: "/",
    services: ["Society site", "Reading design", "Glossary"], oneLine: "A learned society's site for Buddhist texts, where the commentary sits in the margin beside each verse." },
  { slug: "firn", name: "Firn", kind: "Adventure operator", year: 2026, group: "sites", app: "alps", path: "/",
    services: ["Operator site", "Scroll storytelling", "Booking flow"], oneLine: "A Swiss alpine operator's site where scrolling is a climb from a 580 m gorge to the 4,478 m Matterhorn." },
  { slug: "quillon", name: "Quillon", kind: "Enterprise AI launch", year: 2026, group: "sites", app: "launch", path: "/",
    services: ["Launch site", "Live agent run", "Documentation"], oneLine: "A launch site for an enterprise AI product, with a live agent run that stops for approval in the first screen." },

  // Products
  { slug: "plotline", name: "Plotline", kind: "Traffic analytics", year: 2026, group: "products", app: "showcase", path: "/analytics",
    services: ["Dashboard", "Data visualisation", "Live stream"], oneLine: "Traffic and conversion analytics: a sessions chart with a measuring crosshair, a live stream, a funnel and a sortable events table." },
  { slug: "paperboard", name: "Paperboard", kind: "Project boards", year: 2026, group: "products", app: "showcase", path: "/collab",
    services: ["Collaboration app", "Drag and drop", "Command menu"], oneLine: "Project boards for small teams: drag cards between lanes by pointer or keyboard, jump to anything from a palette." },
  { slug: "anvil", name: "Anvil", kind: "Spending account", year: 2026, group: "products", app: "showcase", path: "/fintech",
    services: ["Fintech app", "Payment flow", "Card design"], oneLine: "A spending account with a balance, four metal cards, payments and a send-money flow confirmed with a one-time code." },
  { slug: "tern", name: "Tern", kind: "Consumer insurance", year: 2026, group: "products", app: "insurance", path: "/",
    services: ["Consumer app", "Quote flow", "Pricing dial"], oneLine: "Home, belongings and motor cover in plain words: a dial that prices the excess as you move it, and a claim you can follow." },
  { slug: "sedge", name: "Sedge", kind: "Patient care", year: 2026, group: "products", app: "care", path: "/",
    services: ["Care console", "Patient app", "Shared record"], oneLine: "A care-team console and a large-type patient app that read one shared record, with a reading dial in plain words." },
  { slug: "eigenhall", name: "Eigenhall", kind: "Science learning", year: 2026, group: "products", app: "science", path: "/",
    services: ["Learning product", "Live models", "Accessible maths"], oneLine: "Lessons in quantum mechanics, black-hole optics and statistical physics, each with an equation you can scrub." },

  // Craft
  { slug: "motion-lab", name: "Motion Lab", kind: "Interaction pieces", year: 2026, group: "craft", app: "lab", path: "/",
    services: ["Interaction design", "Spring motion", "Variants"], oneLine: "A live bench of nine interaction pieces, each with three variants and a note on why one ships." },
  { slug: "mobile-portfolio", name: "Mobile Portfolio", kind: "Installed-feeling web app", year: 2026, group: "craft", app: "mobile", path: "/",
    services: ["Mobile web", "Gestures", "Sheets"], oneLine: "A portfolio that behaves like an installed app: a sheet that follows your finger and a swipe back that follows the screen edge." },
  { slug: "x-ray", name: "X-Ray", kind: "Self-describing site", year: 2026, group: "craft", app: "xray", path: "/",
    services: ["Motion inspector", "Design tokens", "Reduced-motion study"], oneLine: "A site that dissects its own motion: an X-Ray overlay shows the real easings, durations and springs." },
] as const;

export const WORK_BY_SLUG: Readonly<Record<string, Work>> = Object.fromEntries(WORK.map((w) => [w.slug, w]));

/** The work in one group, in the order the registry lists it. */
export const workIn = (group: WorkGroup): Work[] => WORK.filter((w) => w.group === group);
