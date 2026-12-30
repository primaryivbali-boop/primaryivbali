import Drip from "@/views/Drip";
import C from "@/data/content.json";
import { JsonLd } from "@/components/ui";
import { meta, graph, faqLd, offers } from "@/lib/seo";
import { DRIPS, drip, SITE } from "@/lib/site";

export const generateStaticParams = () => DRIPS.map((d) => ({ slug: d.slug }));
export async function generateMetadata({ params }) {
  const { slug } = await params;
  return meta(`/drips/${slug}/`, C.dripPages[slug].title, C.dripPages[slug].desc);
}
export default async function Page({ params }) {
  const { slug } = await params;
  const d = drip(slug), p = C.dripPages[slug];
  const service = { "@type": "Service", name: p.eyebrow + " in Bali", serviceType: "IV drip home visit", provider: { "@id": SITE + "/#business" }, areaServed: "Bali, Indonesia", offers: offers(d) };
  return <><JsonLd json={graph([service, faqLd(p.faq)], [[`/drips/${slug}/`, d.name]])} /><Drip slug={slug} /></>;
}
