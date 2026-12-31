import FaqPage from "@/views/FaqPage";
import C from "@/data/content.json";
import { JsonLd } from "@/components/ui";
import { meta, graph, faqLd } from "@/lib/seo";

export const metadata = meta("/faq/", "IV Drip in Bali: Questions Answered | Primary IV Bali", "Answers about booking an IV drip in Bali: safety, arrival time, the doctor’s screening and the areas we cover.");
export default function Page() {
  return <><JsonLd json={graph([faqLd(C.faq)], [["/faq/", "FAQ"]])} /><FaqPage /></>;
}
