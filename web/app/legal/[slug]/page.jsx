import Legal from "@/views/Legal";
import C from "@/data/content.json";
import { JsonLd } from "@/components/ui";
import { meta, graph } from "@/lib/seo";

const find = (slug) => C.legal.find((l) => l.slug === slug);
export const generateStaticParams = () => C.legal.map((l) => ({ slug: l.slug }));
export async function generateMetadata({ params }) {
  const { slug } = await params;
  return meta(`/legal/${slug}/`, `${find(slug).h1} | Primary IV Bali`, find(slug).desc);
}
export default async function Page({ params }) {
  const { slug } = await params;
  return <><JsonLd json={graph([], [[`/legal/${slug}/`, find(slug).h1]])} /><Legal slug={slug} /></>;
}
