import Link from "next/link";
import site from "@/content/site.json";

export function Arrow() {
  return <svg className="arrow" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5">
    <path d="M3 21 20 4M5 4h15v15" />
  </svg>;
}

export function Utilities() {
  return <nav aria-label="More">
    <Link href="/journal">Journal</Link>
    <a href={site.instagram}>Instagram <Arrow /></a>
    <a href={site.linkedin || "/contact#linkedin"}>LinkedIn <Arrow /></a>
    <a href={site.resume || "/contact#resume"}>Résumé <Arrow /></a>
  </nav>;
}

export function Footer() {
  return <footer>
    <Link href="/about">Built Through Iteration</Link>
    <Link href="/contact">Contact <Arrow /></Link>
  </footer>;
}
