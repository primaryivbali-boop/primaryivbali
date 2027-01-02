import { GuideList } from "@/views/Guides";
import { JsonLd } from "@/components/ui";
import { meta, graph } from "@/lib/seo";

export const metadata = meta("/guides/", "Bali Health Guides for Travellers | Primary IV Bali", "Short, practical guides for travellers in Bali: treating Bali Belly, which medicine helps, when to see a doctor and claiming on travel insurance.");
export default function Page() {
  return <><JsonLd json={graph([], [["/guides/", "Guides"]])} /><GuideList /></>;
}
