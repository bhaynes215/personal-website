import Link from "next/link";
import { Chevron, Mast } from "./shared";
export default function NotFound() {
  return <>
    <Mast />
    <main id="content" className="wrap page">
      <h1 className="title">Page not found</h1>
      <Link className="back" href="/"><Chevron /> Back to Brennan Haynes</Link>
    </main>
  </>;
}
