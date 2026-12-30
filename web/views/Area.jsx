import { Pricing } from "./Home";
import { Btn, Html, Img, Final, PageHead } from "@/components/ui";
import C from "@/data/content.json";
import { msg } from "@/lib/site";

export default function Area({ slug }) {
  const a = C.areas.find((x) => x.slug === slug);
  const [name, address, phone] = C.hospitals[a.hosp];
  const m = msg(`an IV drip in ${a.name}`);
  return (
    <>
      <PageHead crumbs={[["/#areas", "Areas"], [`/areas/${slug}/`, a.name]]} title={<>IV drip in <em>{a.name}</em></>} sub={`We visit ${a.towns}.`}>
        <div className="row"><Btn m={m} loc="area">Book on WhatsApp</Btn></div>
      </PageHead>
      <Pricing title={<>Drips and prices <em>in {a.name}</em></>} />
      <section className="sec mist"><div className="wrap side2">
        <div className="prose">
          <h2>Booking a visit here</h2><p>{a.intro}</p><ul>{a.tips.map((t) => <li key={t}>{t}</li>)}</ul>
          <h2>Good to know</h2><p>{a.local}</p>
          <h2>If it’s an emergency</h2>
          <p>{name} has an emergency department that’s open 24 hours. It’s at {address}, and the number is <a href={"tel:" + phone.replaceAll(" ", "")}>{phone}</a>. We aren’t connected with the hospital.</p>
          <Html html={C.warn} />
        </div>
        <aside><Img n={a.pic} alt={a.alt} sizes="340px" /><h3>Book in {a.name}</h3><p>Send your hotel or villa name and we’ll confirm the total and arrival time.</p><Btn m={m} loc="area-side">Book on WhatsApp</Btn></aside>
      </div></section>
      <Final m={m} />
    </>
  );
}
