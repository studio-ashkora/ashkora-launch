import type { Metadata, Viewport } from "next";
import { Funnel_Display, Funnel_Sans, JetBrains_Mono } from "next/font/google";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { CommandMenu } from "@/components/site/command-menu";
import { Toasts } from "@/components/site/toasts";
import "./globals.css";

const display = Funnel_Display({ subsets: ["latin"], variable: "--font-funnel-display", display: "swap", weight: "variable" });
const sans = Funnel_Sans({ subsets: ["latin"], variable: "--font-funnel-sans", display: "swap", weight: "variable" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap", weight: "variable" });

export const metadata: Metadata = {
  title: { default: "Quillon | The work between your systems, done", template: "%s | Quillon" },
  description:
    "Quillon plans operational work, does it in your own tools and stops for approval at the steps that matter, with every action in the audit trail. Version 1.0 is generally available from 2 February 2027.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#0A0B0D" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-md focus:bg-[var(--signal-fill)] focus:px-4 focus:py-3 focus:text-[var(--ink)]">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <CommandMenu />
        <Toasts />
      </body>
    </html>
  );
}
