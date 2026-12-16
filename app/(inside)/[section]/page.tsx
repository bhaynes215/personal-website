import { notFound } from "next/navigation";
import Link from "next/link";
import { entries, sections, type Section } from "@/lib/content";
import { Arrow } from "@/app/shared";
import { EntryTitle, Prompt } from "../article";

type Props = { params: Promise<{ section: Section }> };
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(sections).map(section => ({ section }));
export async function generateMetadata({ params }: Props) {
  return { title: sections[(await params).section] };
}

export default async function Index({ params }: Props) {
  const { section } = await params;
  if (!Object.hasOwn(sections, section)) notFound();
  const items = entries(section);
  return <>
    <h1 className="index-title">{sections[section]}</h1>
    <div className="rows">
      {items.map(item =>
        <Link className="row" href={'/' + section + '/' + item.slug} key={item.slug}>
          <h2><EntryTitle entry={item} /></h2>
          <div>
            {item.status && <span className="status">{item.status}</span>}
            {item.date && <time dateTime={item.date}>{item.date}</time>}
            {section === 'projects'
              ? item.summary || <Prompt>Add a one-line project summary.</Prompt>
              : item.role || item.summary}
          </div>
          <Arrow />
        </Link>
      )}
      {!items.length && (section === "journal" ?
        <div className="empty">
          <h2>First entry coming soon.</h2>
          <p><Prompt>Add your first post in content/journal/first-entry.md and set draft to false.</Prompt></p>
        </div> : <p className="empty"><Prompt>Add an entry in content/{section}.</Prompt></p>)}
    </div>
  </>;
}
