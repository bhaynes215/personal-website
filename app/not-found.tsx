import Link from "next/link";
import { Arrow } from "./shared";
export default function NotFound() {
  return <main className="inside">
    <h1 className="index-title">Page not found</h1>
    <Link className="back" href="/"><Arrow /> Back to Brennan Haynes</Link>
  </main>;
}
