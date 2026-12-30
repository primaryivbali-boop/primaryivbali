import HowItWorks from "@/views/HowItWorks";
import { JsonLd } from "@/components/ui";
import { meta, graph } from "@/lib/seo";

export const metadata = meta("/how-it-works/", "How It Works: IV Drip Home Visits in Bali | Primary IV Bali", "How an IV drip visit works in Bali: message us, have a quick health check, then rest while a registered nurse looks after you.");
export default function Page() {
  return <><JsonLd json={graph([], [["/how-it-works/", "How it works"]])} /><HowItWorks /></>;
}
