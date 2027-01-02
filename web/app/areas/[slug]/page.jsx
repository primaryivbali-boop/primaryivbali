import Area from "@/views/Area";
import C from "@/data/content.json";
import { JsonLd } from "@/components/ui";
import { meta, graph } from "@/lib/seo";
import { SITE } from "@/lib/site";

const find = (slug) => C.areas.find((a) => a.slug === slug);
export const generateStaticParams = () => C.areas.map((a) => ({ slug: a.slug }));
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const a = find(slug);
  return meta(`/areas/${slug}/`, `IV Drip ${a.name}: Bali Belly and Hangover Drips`, `Bali Belly, hangover and vitamin IV drips at your villa or hotel in ${a.name}, from Rp 950,000${slug === "ubud" ? " plus Rp 150,000 travel" : ""}. Book on WhatsApp.`);
}
export default async function Page({ params }) {
  const { slug } = await params;
  const a = find(slug);
  const service = { "@type": "Service", name: `IV drip in ${a.name}`, serviceType: "IV drip home visit", provider: { "@id": SITE + "/#business" }, areaServed: `${a.name}, Bali` };
  return <><JsonLd json={graph([service], [["/#areas", "Areas"], [`/areas/${slug}/`, a.name]])} /><Area slug={slug} /></>;
}
