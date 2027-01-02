import { Pricing } from "@/views/Home";
import { Btn, Final, PageHead } from "@/components/ui";
import { AREA_LINKS, CONTACT, HOURS, PHONE, WHATSAPP, NIGHT, UBUD, msg, rp } from "@/lib/site";
import Link from "next/link";

const ROWS = [
  ["WhatsApp", <><a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener" data-wa="contact-number">{PHONE}</a></>],
  ["Hours", HOURS],
  ["Where we come", <>Villas, hotels and homes in {AREA_LINKS.map(([n, s], i) => <span key={n}>{i ? (i === AREA_LINKS.length - 1 ? " and " : ", ") : ""}<Link href={`/areas/${s}/`}>{n}</Link></span>)}.</>],
  ["Arrival time", "Usually within about 45 minutes in the southern areas. Ubud and farther areas can take longer. We confirm a time when you book."],
  ["Extra charges", `Visits from 10 pm to 6 am add ${rp(NIGHT.IDR)}. Travel to the Ubud area adds ${rp(UBUD.IDR)}.`],
  ["What to send us", "Your symptoms, your villa or hotel name with a location pin, how many people need a drip, and your preferred time."],
];

export default function Contact() {
  return (
    <>
      <PageHead crumbs={[[CONTACT, "WhatsApp number"]]} title={<>An IV drip at your villa, <em>by WhatsApp</em></>} sub={`Message Primary IV Bali on WhatsApp at ${PHONE} and a registered nurse comes to your villa or hotel in Bali.`}>
        <div className="row"><Btn m={msg()} loc="contact-hero">Book on WhatsApp</Btn></div>
      </PageHead>
      <section className="sec"><div className="wrap"><h2>Contact and <em>booking details</em></h2>
        <dl className="defs">{ROWS.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
      </div></section>
      <Pricing />
      <Final />
    </>
  );
}
