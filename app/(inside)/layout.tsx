import { Mast } from "../shared";

export default function Inside({ children }: { children: React.ReactNode }) {
  return <>
    <Mast />
    <main id="content" className="wrap page">{children}</main>
  </>;
}
