import Landing from "@/views/Landing";
import { JsonLd } from "@/components/ui";
import { meta, graph, faqLd } from "@/lib/seo";
import { LANDING, landing } from "@/data/landing";
import { SITE } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => LANDING.map((p) => ({ page: p.slug }));
export async function generateMetadata({ params }) {
  const p = landing((await params).page);
  return meta(`/${p.slug}/`, p.title, p.desc);
}
export default async function Page({ params }) {
  const p = landing((await params).page);
  const service = { "@type": "Service", name: p.crumb + " in Bali", serviceType: "IV drip home visit", provider: { "@id": SITE + "/#business" }, areaServed: "Bali, Indonesia" };
  return <><JsonLd json={graph([service, faqLd(p.faq)], [[`/${p.slug}/`, p.crumb]])} /><Landing slug={p.slug} /></>;
}
