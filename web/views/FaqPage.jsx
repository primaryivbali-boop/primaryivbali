import { Faq, Final, PageHead } from "@/components/ui";
import C from "@/data/content.json";

export default function FaqPage() {
  return (
    <>
      <PageHead crumbs={[["/faq/", "FAQ"]]} title={<>Good <em>questions</em></>} />
      <section className="sec"><div className="wrap narrow"><Faq qs={C.faq} /></div></section>
      <Final />
    </>
  );
}
