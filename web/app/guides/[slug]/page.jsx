import { Guide } from "@/views/Guides";
import C from "@/data/content.json";
import { JsonLd } from "@/components/ui";
import { meta, graph } from "@/lib/seo";
import { SITE, UPDATED } from "@/lib/site";

const find = (slug) => C.guides.find((g) => g.slug === slug);
export const generateStaticParams = () => C.guides.map((g) => ({ slug: g.slug }));
export async function generateMetadata({ params }) {
  const { slug } = await params;
  return meta(`/guides/${slug}/`, find(slug).title, find(slug).desc);
}
export default async function Page({ params }) {
  const { slug } = await params;
  const g = find(slug), path = `/guides/${slug}/`, org = { "@id": SITE + "/#business" };
  const article = { "@type": "Article", headline: g.h1, description: g.desc, datePublished: g.published, dateModified: UPDATED, author: org, publisher: org, mainEntityOfPage: SITE + path };
  return <><JsonLd json={graph([article], [["/guides/", "Guides"], [path, g.h1]])} /><Guide slug={slug} /></>;
}
