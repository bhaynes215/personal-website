import Image from "next/image";
import Link from "next/link";
import runner from "@/assets/plates/run.png";
import { about, entries, mainSections, sections } from "@/lib/content";
import { Arrow, Footer, Utilities } from "./shared";
import { Article } from "./(inside)/article";

export default function Home() {
  return <>
  <div className="cover">
    <header className="mast">
      <Link href="/#about">Industrial Engineering at Georgia Tech</Link>
      <Utilities />
    </header>
    <main>
      <h1>Brennan Haynes</h1>
      <div className="study">
        <Image src={runner} sizes="(max-width: 700px) 200vw, 100vw" preload alt="Brennan running in six successive exposures" />
        <div aria-hidden="true" className="exposures">
          {mainSections.map(key => <span key={key} />)}
        </div>
      </div>
      <nav aria-label="Explore" className="directory">
        {mainSections.map(key => <section key={key}>
          <h2><Link href={'/' + key}>{sections[key]} <Arrow /></Link></h2>
          <ul>{entries(key).map(item =>
            <li key={item.slug}>
              <Link href={'/' + key + '/' + item.slug}>
                {item.title}{item.status === "Upcoming" && " (upcoming)"}
              </Link>
            </li>
          )}</ul>
        </section>)}
      </nav>
    </main>
    <Footer about={false} />
  </div>
  <section id="about" className="home-about" aria-label="About">
    <Article entry={about()} heading="h2" />
  </section>
  </>;
}
