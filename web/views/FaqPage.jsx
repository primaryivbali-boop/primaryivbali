import { Faq, Final, PageHead } from "@/components/ui";
import C from "@/data/content.json";

export default function FaqPage() {
  return (
    <>
      <PageHead crumbs={[["/faq/", "FAQ"]]} title={<>Good <em>questions</em></>} />
      <section className="sec"><div className="wrap groups">
        {C.faqGroups.map(([g, qs]) => <div className="faq" key={g}><h2>{g}</h2><div><Faq qs={qs} /></div></div>)}
      </div></section>
      <Final />
    </>
  );
}
