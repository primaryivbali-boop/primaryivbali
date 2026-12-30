import FaqPage from "@/views/FaqPage";
import C from "@/data/content.json";
import { JsonLd } from "@/components/ui";
import { meta, graph, faqLd } from "@/lib/seo";

export const metadata = meta("/faq/", "IV Drip in Bali: Questions Answered | Primary IV Bali", "Answers about booking an IV drip in Bali: prices, safety, insurance, areas, and when to go to hospital instead.");
export default function Page() {
  return <><JsonLd json={graph([faqLd(C.faqGroups.flatMap(([, q]) => q))], [["/faq/", "FAQ"]])} /><FaqPage /></>;
}
