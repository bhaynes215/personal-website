import type { Metadata } from "next";
import site from "@/content/site.json";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Brennan Haynes", template: "%s — Brennan Haynes" },
  description: "Industrial Engineering at Georgia Tech, personal projects, lifting, stand-up comedy and travel. Explore Brennan Haynes’s work and journal.",
  ...(site.url ? { metadataBase: new URL(site.url) } : { robots: { index: false, follow: false } }),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>
    <a className="skip" href="#content">Skip to content</a>
    {children}
  </body></html>;
}
