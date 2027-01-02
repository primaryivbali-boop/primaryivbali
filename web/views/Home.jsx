import Areas from "@/components/Areas";
import DripCard from "@/components/DripCard";
import Gallery from "@/components/Gallery";
import HeroCta from "@/components/HeroCta";
import { CurrencySwitch, Money } from "@/components/Currency";
import { Btn, Icon, Img, Stage, How, FaqSection, Final } from "@/components/ui";
import C from "@/data/content.json";
import { DRIPS, drip, dripMsg, NIGHT, UBUD } from "@/lib/site";

const BASE = process.env.ASSET_BASE ?? "/";
const FACTS = [["clock", "24 Hours", "Every day"], ["stethoscope", "Professional", "Doctors & nurses"], ["van", "30 min", "Arrival"]];
const TRUST = [["house-line", "A nurse at your door"], ["stethoscope", "Doctor on call"], ["package", "Sterile, single-use kits"], ["receipt", "Receipt for your insurer"], ["currency-circle-dollar", "Clear pricing"]];

export const Extras = () => (
  <div className="xtra">
    <p><strong>+ <Money v={NIGHT} /></strong>Visits from 10 pm to 6 am</p>
    <p><strong>+ <Money v={UBUD} /></strong>Travel to the Ubud area</p>
    <p className="small">Prices are per person and include the nurse’s visit. Paid in rupiah. Other currencies are approximate.</p>
  </div>
);
export const Pricing = ({ title = <>Choose your <em>drip</em></>, children }) => (
  <section className="sec" id="drips"><div className="wrap">
    <div className="phd"><h2>{title}</h2><CurrencySwitch /></div>
    <div className="grid">{DRIPS.map((d) => <DripCard key={d.slug} d={d} />)}</div>
    {children}
    <Extras />
  </div></section>
);

export default function Home() {
  const bellyDrip = drip("bali-belly"), belly = bellyDrip.variants[0];
  return (
    <>
      <section className="hero"><div className="wrap">
        <div className="copy">
          <h1>Fast IV Drip, <em>More Bali</em></h1>
          <p className="sub">Registered doctors and nurses bring your drip to your place. Chosen by travellers and expats from around the world.</p>
          <HeroCta />
        </div>
        <div className="shot">
          <img src={`${BASE}images/hero-villa-v1-748.webp`} srcSet={`${BASE}images/hero-villa-v1-480.webp 480w, ${BASE}images/hero-villa-v1-748.webp 748w`} sizes="(max-width:980px) 92vw, 500px" width="748" height="935" alt="Guests relaxing on a villa sofa in Bali while their IV drips run" fetchPriority="high" />
        </div>
        <div className="facts">
          <ul>{FACTS.map(([i, a, b]) => <li key={a}><Icon n={i} /><strong>{a}</strong><span>{b}</span></li>)}</ul>
          <p>Arrival time is based on your location and traffic.</p>
        </div>
      </div></section>
      <Pricing><Gallery /></Pricing>
      <ul className="trust">{TRUST.map(([i, t]) => <li key={t}><Icon n={i} />{t}</li>)}</ul>
      <section className="sec sand"><div className="wrap belly">
        <Stage d={bellyDrip} loc="belly-bag" sizes="(max-width:980px) 60vw, 360px" />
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
        <div className="feat rise"><Img n="villa" alt="A Bali villa with a lit pool at dusk" sizes="(max-width:700px) 100vw, 420px" /><div><h2>Care that comes <em>to you</em></h2><p>Villa, hotel or private home. No waiting room, and no taxi ride while you feel awful.</p><p>If the check suggests you need a hospital and not a drip, we’ll tell you and point you to the nearest one.</p></div></div>
      </div></section>
      <Areas />
      <section className="sec"><div className="wrap guar">
        <div><Icon n="seal-check" />Registered nurses</div><div><Icon n="van" />Visit included in the price</div><div><Icon n="stethoscope" />Doctor on call</div><div><Icon n="currency-circle-dollar" />Total confirmed before we come</div>
      </div></section>
      <FaqSection qs={C.faq} />
      <Final />
    </>
  );
}
