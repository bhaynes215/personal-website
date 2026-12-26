import Link from "next/link";
import site from "@/content/site.json";
import { Prompt } from "./(inside)/article";

const contacts = [
  ["email", "Email", site.email && "mailto:" + site.email, site.email, "Add your email address."],
  ["instagram", "Instagram", site.instagram, site.instagramHandle, "Add your Instagram URL."],
  ["linkedin", "LinkedIn", site.linkedin, "View profile", "Add your LinkedIn profile URL."],
  ["github", "GitHub", site.github, "View repositories", "Add your GitHub profile URL."],
  ["resume", "Résumé", site.resume, "Open PDF", "Add the PDF path or résumé URL."],
];

export function Chevron() {
  return <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 3 5 8l5 5" />
  </svg>;
}

/** Top bar. The homepage shows initials because the full name sits right below. */
export function Mast({ initials = false }: { initials?: boolean }) {
  return <header className="mast wrap">
    {initials
      ? <Link href="/" className="initials" aria-label="BRH, Brennan Haynes home">BRH</Link>
      : <Link href="/">Brennan Haynes</Link>}
    <nav aria-label="Explore">
      <Link href="/#about">About Me</Link>
      <Link href="/#contact">Contact</Link>
    </nav>
  </header>;
}

/** Pill links to profiles and the résumé, shown in the homepage header. */
export function Utilities() {
  return <nav aria-label="More" className="pills">
    <a href={site.github || "#github"}>GitHub</a>
    <a href={site.instagram || "#instagram"}>Instagram</a>
    <a href={site.linkedin || "#linkedin"}>LinkedIn</a>
    <a href={site.resume || "#resume"}>Résumé</a>
  </nav>;
}

export function Contacts() {
  return <div className="group">
    {contacts.map(([id, label, href, text, hint]) =>
      href ? <a id={id} key={id} className="row" href={href}>
        <h3>{label}</h3><span>{text}</span>
      </a> : <div id={id} key={id} className="row">
        <h3>{label}</h3><Prompt>{hint} Edit content/site.json</Prompt>
      </div>)}
  </div>;
}
