import { notFound } from "next/navigation";
import Link from "next/link";
import { entries, sections, type Section } from "@/lib/content";
import { Arrow } from "@/app/shared";
import { Article } from "../../article";

type Route = { section: Section; slug: string };
type Props = { params: Promise<Route> };
export const dynamicParams = false;
export function generateStaticParams() {
  return (Object.keys(sections) as Section[]).flatMap(section =>
    entries(section).map(item => ({ section, slug: item.slug })));
}

function lookup({ section, slug }: Route) {
  if (!Object.hasOwn(sections, section)) notFound();
  const items = entries(section);
  const index = items.findIndex(item => item.slug === slug);
  if (index < 0) notFound();
  return { entry: items[index], next: items[index + 1] };
}

export async function generateMetadata({ params }: Props) {
  const { entry } = lookup(await params);
  return { title: entry.title, description: entry.summary || entry.role || undefined };
}

export default async function Detail({ params }: Props) {
  const route = await params;
  const { section } = route;
  const { entry, next } = lookup(route);
  return <>
    <Link className="back" href={'/' + section}><Arrow /> {sections[section]}</Link>
    <Article entry={entry} />
    {next && <Link className="next" href={'/' + section + '/' + next.slug}>
      <span>Next in {sections[section]}</span>
      <strong>{next.title} <Arrow /></strong>
    </Link>}
  </>;
}
