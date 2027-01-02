import { Pricing } from "./Home";
import { Btn, Html, How, FaqSection, Final, PageHead } from "@/components/ui";
import { landing } from "@/data/landing";
import { msg } from "@/lib/site";

export default function Landing({ slug }) {
  const p = landing(slug);
  const m = msg(p.msg);
  return (
    <>
      <PageHead crumbs={[[`/${slug}/`, p.crumb]]} title={<span dangerouslySetInnerHTML={{ __html: p.h1 }} />} sub={p.sub}>
        <div className="row"><Btn m={m} loc="landing-hero">Book on WhatsApp</Btn></div>
      </PageHead>
      <Pricing title={<span dangerouslySetInnerHTML={{ __html: p.pricing }} />} />
      <section className="sec mist"><div className="wrap side2">
        <Html className="prose" html={p.body} />
        <aside><h3>Ready to book?</h3><p>Send your symptoms and where you’re staying.</p><Btn m={m} loc="landing-side">Book on WhatsApp</Btn></aside>
      </div></section>
      <How />
      <FaqSection qs={p.faq} />
      <Final m={m} />
    </>
  );
}
