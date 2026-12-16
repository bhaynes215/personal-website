import site from "@/content/site.json";
import { Arrow } from "@/app/shared";
import { Prompt } from "../article";

export const metadata = { title: "Contact" };
const contacts = [
  ["email", "Email", site.email && 'mailto:' + site.email, site.email, "Add your email address."],
  ["instagram", "Instagram", site.instagram, site.instagramHandle, "Add your Instagram URL."],
  ["linkedin", "LinkedIn", site.linkedin, "View profile", "Add your LinkedIn profile URL."],
  ["github", "GitHub", site.github, "View repositories", "Add your GitHub profile URL."],
  ["resume", "Résumé", site.resume, "Open PDF", "Add the PDF path or résumé URL."],
];

export default function Contact() {
  return <>
    <h1 className="index-title">Contact</h1>
    <div className="rows">
      {contacts.map(([id, label, href, text, hint]) =>
        href ? <a id={id} key={id} className="row" href={href}>
          <h2>{label}</h2><span>{text}</span><Arrow />
        </a> : <div id={id} key={id} className="row">
          <h2>{label}</h2><Prompt>{hint} Edit content/site.json</Prompt>
        </div>)}
    </div>
  </>;
}
