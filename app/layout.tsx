import type { Metadata } from "next";
import site from "@/content/site.json";
import "@fontsource-variable/inter";
import "@fontsource-variable/inter-tight";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Brennan Haynes — Built Through Iteration", template: "%s — Brennan Haynes" },
  description: "Industrial engineering at Georgia Tech, personal projects, weightlifting, running and travel. Explore Brennan Haynes’s work and journal.",
  ...(site.url ? { metadataBase: new URL(site.url) } : { robots: { index: false, follow: false } }),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
