import Home from "@/views/Home";
import C from "@/data/content.json";
import { JsonLd } from "@/components/ui";
import { meta, graph, faqLd } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = meta("/", "IV Drip Bali: A Nurse at Your Villa or Hotel | Primary IV Bali", "IV drips in Bali for Bali Belly, hangovers and immunity, from Rp 950,000. A registered nurse comes to your villa or hotel. Book on WhatsApp.");
export default function Page() {
  return <><JsonLd json={graph([faqLd(C.homeFaq), { "@type": "WebSite", name: "Primary IV Bali", url: SITE + "/" }])} /><Home /></>;
}
