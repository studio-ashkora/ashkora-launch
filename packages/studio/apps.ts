// App registry. `url` is only the server-render fallback; see links.tsx for how links are really built.
export type AppSlug = "hub" | "cinematic" | "lab" | "mobile" | "showcase" | "xray" | "insurance" | "care" | "book" | "benares" | "dhamma" | "science" | "alps" | "launch";

export interface AppEntry {
  slug: AppSlug;
  title: string;
  port: number;
  /** Production URL. Defaults to localhost; replace on deploy. */
  url: string;
  blurb: string;
}

export const APPS: readonly AppEntry[] = [
  { slug: "hub", title: "Studio Hub", port: 3000, url: "http://localhost:3000", blurb: "The studio site." },
  { slug: "cinematic", title: "Cinematic Sites", port: 3001, url: "http://localhost:3001", blurb: "Four sites, paced like film." },
  { slug: "lab", title: "Motion Lab", port: 3002, url: "http://localhost:3002", blurb: "Live interaction pieces with variants." },
  { slug: "mobile", title: "Mobile App Portfolio", port: 3003, url: "http://localhost:3003", blurb: "A portfolio that feels installed." },
  { slug: "showcase", title: "Product Showcase", port: 3004, url: "http://localhost:3004", blurb: "Three products, fully designed." },
  { slug: "xray", title: "X-Ray Portfolio", port: 3005, url: "http://localhost:3005", blurb: "A site that dissects itself." },
  { slug: "insurance", title: "Consumer Insurance", port: 3006, url: "http://localhost:3006", blurb: "Home, belongings and motor cover." },
  { slug: "care", title: "Patient Care", port: 3007, url: "http://localhost:3007", blurb: "A care-team console and a patient app." },
  { slug: "book", title: "Book Launch", port: 3008, url: "http://localhost:3008", blurb: "A novel's launch site, read like the book." },
  { slug: "benares", title: "Benares Guide", port: 3009, url: "http://localhost:3009", blurb: "A tourism site for the oldest living city." },
  { slug: "dhamma", title: "Buddhist Society", port: 3010, url: "http://localhost:3010", blurb: "A Buddhist theology society, set for slow reading." },
  { slug: "science", title: "Science Learning", port: 3011, url: "http://localhost:3011", blurb: "Advanced science, taught with live models." },
  { slug: "alps", title: "Alpine Adventure", port: 3012, url: "http://localhost:3012", blurb: "Adventure sports in the Swiss Alps." },
  { slug: "launch", title: "AI Product Launch", port: 3013, url: "http://localhost:3013", blurb: "An enterprise AI product, launched." },
] as const;
