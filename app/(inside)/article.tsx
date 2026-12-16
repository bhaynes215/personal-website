import Markdown from "react-markdown";
import Image from "next/image";
import type { ReactNode } from "react";
import type { Entry } from "@/lib/content";
import { Schedule } from "./schedule";

export function Prompt({ children }: { children: ReactNode }) {
  return <span className="prompt">{children}</span>;
}

/** Renders an entry title with its optional logo, or replaces its first letter when configured. */
export function EntryTitle({ entry }: { entry: Entry }) {
  if (!entry.logo) return entry.title;
  if (!entry.logoReplacesFirst) {
    return <><img className="logo" src={entry.logo} alt="" />{entry.title}</>;
  }
  return <span aria-label={entry.title}>
    <img className="logo logo-initial" src={entry.logo} alt="" />
    <span aria-hidden="true">{entry.title.slice(1)}</span>
  </span>;
}

export function Article({ entry, children, heading: Title = "h1" }: { entry: Entry; children?: ReactNode; heading?: "h1" | "h2" }) {
  return <article className="story">
    <header>
      <Title className="story-title"><EntryTitle entry={entry} /></Title>
      {entry.role && <p>{entry.role}</p>}
      {entry.status && <p className="status">{entry.status}</p>}
      {entry.date && <time dateTime={entry.date}>{entry.date}</time>}
    </header>
    <div className="prose">
      <Markdown components={{
        p: ({ children }) => {
          if (children === "[schedule]") return <Schedule />;
          if (typeof children === 'string' && children.startsWith('{{') && children.endsWith('}}')) {
            return <p><Prompt>{children.slice(2, -2)}</Prompt></p>;
          }
          return <p>{children}</p>;
        },
        img: ({ src, alt }) => typeof src === 'string' ?
          <Image src={src} alt={alt ?? ''} width={1280} height={800}
            sizes="(max-width: 760px) 92vw, 35vw" unoptimized={!src.startsWith('/')} /> : null,
      }}>{entry.body}</Markdown>
      {children}
    </div>
  </article>;
}
