import Link from "next/link";
import { mainSections, sections } from "@/lib/content";
import { Footer, Utilities } from "../shared";

export default function Inside({ children }: { children: React.ReactNode }) {
  return <div className="inside">
    <a className="skip" href="#content">Skip to content</a>
    <header className="mast">
      <Link href="/">Brennan Haynes</Link>
      <Utilities />
    </header>
    <main id="content">{children}</main>
    <nav className="crosslinks" aria-label="Explore">
      {mainSections.map(key => <Link key={key} href={'/' + key}>{sections[key]}</Link>)}
    </nav>
    <Footer />
  </div>;
}
