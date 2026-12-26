import Markdown from "react-markdown";
import Image from "next/image";
import { Children, isValidElement, type ReactNode } from "react";
import { mediaSize, type Entry } from "@/lib/content";
import { Schedule } from "./schedule";

export function Prompt({ children }: { children: ReactNode }) {
  return <span className="prompt">{children}</span>;
}

/** Renders an entry title followed by its optional logo. */
export function EntryTitle({ entry }: { entry: Entry }) {
  return <>{entry.title}{entry.logo && <img className="logo" src={entry.logo} alt="" />}</>;
}

/** Renders the role, status and date that apply to an entry. */
export function EntryMeta({ entry }: { entry: Entry }) {
  if (!entry.role && !entry.status && !entry.date) return null;
  return <span className="meta">
    {entry.role && <span>{entry.role}</span>}
    {entry.status && <span>{entry.status}</span>}
    {entry.date && <time dateTime={entry.date}>{entry.date}</time>}
  </span>;
}

/** Lays out photos that share a paragraph. Four sit in one line and pair up on phones; five split into two and three; seven make a collage of two, three and two. */
function Photos({ photos }: { photos: ReactNode[] }) {
  const rows = photos.length === 7 ? [photos.slice(0, 2), photos.slice(2, 5), photos.slice(5)]
    : photos.length > 3 ? [photos.slice(0, 2), photos.slice(2)] : [photos];
  return <div className="photos" data-count={photos.length}>
    {rows.map((row, index) => <div className="photo-row" key={index}>{row}</div>)}
  </div>;
}

/** Renders Markdown. Nested prose sits under an entry title, so its headings drop two levels. */
export function Prose({ body, nested = false }: { body: string; nested?: boolean }) {
  return <div className="prose">
    <Markdown components={{
      ...(nested && {
        h2: ({ children }) => <h4>{children}</h4>,
        h3: ({ children }) => <h5>{children}</h5>,
      }),
      p: ({ children, node }) => {
        if (children === "[schedule]") return <Schedule />;
        if (typeof children === 'string' && children.startsWith('{{') && children.endsWith('}}')) {
          return <p><Prompt>{children.slice(2, -2)}</Prompt></p>;
        }
        const isPhoto = (child: { type: string; tagName?: string }) => child.type === 'element' && child.tagName === 'img';
        if (node?.children.some(isPhoto) && node.children.every(child =>
          isPhoto(child) || (child.type === 'text' && !child.value.trim()))) {
          return <Photos photos={Children.toArray(children).filter(isValidElement)} />;
        }
        return <p>{children}</p>;
      },
      img: ({ src, alt }) => {
        if (typeof src !== 'string') return null;
        const { width, height } = mediaSize(src);
        // Growing by aspect ratio gives every photo in a row the same height, uncropped.
        return <Image src={src} alt={alt ?? ''} width={width} height={height} style={{ flexGrow: width / height }}
          sizes="(max-width: 1000px) 92vw, 640px" unoptimized={!src.startsWith('/')} />;
      },
    }}>{body}</Markdown>
  </div>;
}
