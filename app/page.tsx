import Image from "next/image";
import { about, entries, mainSections, sections } from "@/lib/content";
import { Contacts, Mast, Utilities } from "./shared";
import { EntryMeta, EntryTitle, Prose } from "./(inside)/article";

export default function Home() {
  const { portrait, ...intro } = about();
  return <>
  <Mast initials />
  <main id="content" className="wrap home">
    <header className="hero">
      <div>
        <h1>Brennan Haynes</h1>
        <p>Industrial Engineering at Georgia Tech</p>
        <Utilities />
      </div>
      {portrait && <Image src={portrait.src} alt={portrait.alt} width={portrait.width} height={portrait.height}
        sizes="(max-width: 700px) 92vw, 560px" preload fetchPriority="high" />}
    </header>
    {mainSections.map(key => <section key={key} aria-labelledby={key}>
      <h2 id={key} className="label">{sections[key]}</h2>
      <div className="group">
        {entries(key).map(item => <details key={item.slug}>
          <summary>
            <span className="row-text">
              <h3><EntryTitle entry={item} /></h3>
              <EntryMeta entry={item} />
            </span>
            <svg className="plus" aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
              <path d="M10 3v14M3 10h14" />
            </svg>
          </summary>
          <Prose body={item.body} nested />
        </details>)}
      </div>
    </section>)}
    <section id="about">
      <h2>{intro.title}</h2>
      <Prose body={intro.body} />
    </section>
    <section id="contact">
      <h2>Contact</h2>
      <Contacts />
    </section>
  </main>
  </>;
}
