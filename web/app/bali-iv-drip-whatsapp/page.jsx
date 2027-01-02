import Contact from "@/views/Contact";
import { JsonLd } from "@/components/ui";
import { meta, graph } from "@/lib/seo";
import { CONTACT, PHONE, SITE } from "@/lib/site";

export const metadata = meta(CONTACT, `Bali IV Drip WhatsApp Number: ${PHONE} | Primary IV Bali`, `WhatsApp ${PHONE} for an IV drip at your villa or hotel in Bali, 24 hours a day. Prices from Rp 950,000, areas covered and what to send.`);
export default function Page() {
  const page = { "@type": "ContactPage", name: "Primary IV Bali WhatsApp number", url: SITE + CONTACT, about: { "@id": SITE + "/#business" } };
  return <><JsonLd json={graph([page], [[CONTACT, "WhatsApp number"]])} /><Contact /></>;
}
