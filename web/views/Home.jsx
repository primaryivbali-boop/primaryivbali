import Planner from "@/components/Planner";
import Areas from "@/components/Areas";
import DripCard from "@/components/DripCard";
import { CurrencySwitch, Money } from "@/components/Currency";
import { Btn, Icon, Img, How, FaqSection, Final } from "@/components/ui";
import C from "@/data/content.json";
import { DRIPS, drip, msg, dripMsg, NIGHT, UBUD } from "@/lib/site";

const TRUST = [["house-line", "A nurse at your door"], ["stethoscope", "Doctor on call"], ["package", "Sterile, single-use kits"], ["receipt", "Receipt for your insurer"], ["currency-circle-dollar", "Clear pricing"]];

export const Extras = () => (
  <div className="xtra">
    <p><strong>+ <Money v={NIGHT} /></strong>Visits from 10 pm to 6 am</p>
    <p><strong>+ <Money v={UBUD} /></strong>Travel to the Ubud area</p>
    <p className="small">Prices are per person and include the nurse’s visit. Paid in rupiah. Other currencies are approximate.</p>
  </div>
);
export const Pricing = ({ title = <>Choose your <em>drip</em></> }) => (
  <section className="sec" id="drips"><div className="wrap">
    <div className="phd"><h2>{title}</h2><CurrencySwitch /></div>
    <div className="grid">{DRIPS.map((d) => <DripCard key={d.slug} d={d} />)}</div>
    <Extras />
  </div></section>
);

export default function Home() {
  const belly = drip("bali-belly").variants[0];
  const from = drip("immune-booster").variants[0];
  return (
    <>
      <section className="hero"><div className="wrap">
        <div className="copy">
          <p className="eye">IV drips for travellers in Bali</p>
          <h1>Feel <em>human</em> again, right where you’re staying.</h1>
          <p className="sub">IV drips from a registered nurse at your villa, hotel or home. Message us and we’ll confirm the price and arrival time.</p>
          <div className="row"><Btn m={msg()} loc="hero">Book on WhatsApp</Btn><a className="txt" href="#plan">Get a price estimate</a></div>
          <ul className="ticks">{["Health check before every drip", "Doctor on call for every visit", "Total confirmed before we come"].map((t) => <li key={t}><Icon n="check" />{t}</li>)}</ul>
        </div>
        <div className="shot">
          <Img n="dokter-senyum" alt="Illustrative photo of a smiling doctor in a white coat" sizes="(max-width:980px) 100vw, 480px" eager />
          <p className="tag"><span>Drips from</span><strong><Money v={from} /></strong><span>visit included</span></p>
        </div>
      </div></section>
      <ul className="trust">{TRUST.map(([i, t]) => <li key={t}><Icon n={i} />{t}</li>)}</ul>
      <Planner />
      <Pricing />
      <section className="sec sand"><div className="wrap belly">
        <div className="ph rise"><Img n="perawat-siap" alt="Illustrative photo of a nurse getting a mask and gloves ready" /></div>
        <div>
          <p className="eye">For stomach bugs and food poisoning</p>
          <h2>Bali Belly, <em>sorted</em> before your next beach day.</h2>
          <p className="lead">A drip puts fluids and salts straight into your bloodstream, so your stomach gets a break. The nurse checks you first, then sets it up in your room.</p>
          <ul className="ticks">{["Health check before every drip", "A nurse with you the whole session", "Doctor on call for every visit", "Sterile, single-use equipment"].map((t) => <li key={t}><Icon n="check" />{t}</li>)}</ul>
          <div className="price"><Money v={belly} /></div>
          <div className="row"><Btn m={dripMsg(belly)} loc="belly" drip="belly">Book Bali Belly</Btn></div>
        </div>
      </div></section>
      <How />
      <section className="sec flush"><div className="wrap">
        <div className="feat rise"><Img n="villa" alt="A Bali villa with a lit pool at dusk" sizes="(max-width:700px) 100vw, 420px" /><div><h2>Care that comes <em>to you</em></h2><p>Villa, hotel or private home. No waiting room, and no taxi ride while you feel awful.</p></div></div>
        <div className="feat rise face"><Img n="dokter-pria" alt="Illustrative photo of a male doctor with his arms folded" sizes="(max-width:700px) 100vw, 420px" /><div><h2>Checked first, <em>every time</em></h2><p>If the check suggests you need a hospital and not a drip, we’ll tell you and point you to the nearest one.</p></div></div>
      </div></section>
      <Areas />
      <section className="sec"><div className="wrap guar">
        <div><Icon n="seal-check" />Registered nurses</div><div><Icon n="van" />Visit included in the price</div><div><Icon n="stethoscope" />Doctor on call</div><div><Icon n="currency-circle-dollar" />Total confirmed before we come</div>
      </div></section>
      <FaqSection qs={C.homeFaq} />
      <Final />
    </>
  );
}
