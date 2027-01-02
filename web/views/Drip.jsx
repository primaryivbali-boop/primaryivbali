import DripCard from "@/components/DripCard";
import { CurrencySwitch, Money } from "@/components/Currency";
import { Btn, Stage, Html, How, FaqSection, Final, PageHead } from "@/components/ui";
import C from "@/data/content.json";
import { drip, dripMsg, msg, NIGHT, UBUD } from "@/lib/site";

export default function Drip({ slug }) {
  const d = drip(slug), p = C.dripPages[slug];
  const m = d.variants.length === 1 ? dripMsg(d.variants[0]) : msg("an Immune Booster drip");
  return (
    <>
      <PageHead crumbs={[[`/drips/${slug}/`, d.name]]} eyebrow={p.eyebrow} title={<span dangerouslySetInnerHTML={{ __html: p.h1 }} />} sub={p.sub}>
        <div className="row"><Btn m={m} loc="drip-hero" drip={slug}>Book on WhatsApp</Btn></div>
      </PageHead>
      <section className="sec"><div className="wrap stag">
        <Stage d={d} loc="drip-bag" eager sizes="(max-width:980px) 60vw, 380px" />
        <div>
          <div className="phd"><CurrencySwitch /></div>
          <DripCard d={d} photo={false} />
          <div className="xtra two"><p><strong>+ <Money v={NIGHT} /></strong>10 pm to 6 am</p><p><strong>+ <Money v={UBUD} /></strong>Ubud area</p></div>
        </div>
      </div></section>
      <section className="sec mist"><div className="wrap"><h2>What each part <em>does</em></h2>
        <dl className="defs">{p.defs.map(([a, b]) => <div key={a}><dt>{a}</dt><dd dangerouslySetInnerHTML={{ __html: b }} /></div>)}</dl>
      </div></section>
      {p.more && <section className="sec"><div className="wrap"><Html className="prose" html={p.more} /></div></section>}
      <How />
      <FaqSection qs={p.faq} />
      {p.warn && <section className="sec flush"><Html className="wrap" html={p.warn} /></section>}
      <Final m={m} />
    </>
  );
}
