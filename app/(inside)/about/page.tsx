import Image from "next/image";
import runner from "@/assets/plates/run.png";
import { about } from "@/lib/content";
import { Article } from "../article";

export const metadata = { title: "About" };

export default function About() {
  return <>
    <div className="study"><Image src={runner} alt="" sizes="100vw" preload /></div>
    <Article entry={about()} />
  </>;
}
