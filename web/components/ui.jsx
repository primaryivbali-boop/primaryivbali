import Link from "next/link";
import ICONS from "@/data/icons.json";
import { wa, msg, dripMsg } from "@/lib/site";

export const Icon = ({ n }) => <svg className="ic" viewBox="0 0 256 256" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS.icons[n] }} />;
export const WaIcon = () => <svg className="wi" viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS.whatsapp} /></svg>;

export function Btn({ m, loc, children, className = "", drip = "" }) {
  return <a className={"btn " + className} href={wa(m)} target="_blank" rel="noopener" data-wa={loc} data-drip={drip}><WaIcon />{children}</a>;
}

export function Img({ n, alt, sizes = "(max-width:980px) 100vw, 560px", eager = false }) {
  const base = process.env.ASSET_BASE ?? "/";
  return <img src={`${base}images/${n}-1200.webp`} srcSet={`${base}images/${n}-600.webp 600w, ${base}images/${n}-1200.webp 1200w`} sizes={sizes} alt={alt} loading={eager ? "eager" : "lazy"} />;
}

export const Stage = ({ d, loc, eager, sizes = "(max-width:980px) 60vw, 240px" }) => (
  <a className={"stage " + d.tint} href={wa(d.variants.length === 1 ? dripMsg(d.variants[0]) : msg(`an ${d.name} drip`))} target="_blank" rel="noopener" data-wa={loc} data-drip={d.slug} aria-label={`Book the ${d.name} drip on WhatsApp`}>
    <Img n={d.image} alt={d.alt} sizes={sizes} eager={eager} />
  </a>
);

export const Faq = ({ qs }) => qs.map(([q, a]) => (
  <details className="q" key={q}><summary>{q}<Icon n="plus" /></summary><p dangerouslySetInnerHTML={{ __html: a }} /></details>
));
export const FaqSection = ({ qs }) => (
  <section className="sec" id="faq"><div className="wrap faq"><h2>Good <em>questions</em></h2><div><Faq qs={qs} /></div></div></section>
);
export const Html = ({ html, className }) => <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
export const JsonLd = ({ json }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;

export function How({ title = <>Three steps, <em>then you rest</em></>, loc = "how" }) {
  const steps = [
    ["Message us on WhatsApp", "Tell us your symptoms, where you’re staying and when suits. We reply with the total and an arrival time."],
    ["Quick health check", "The nurse checks your vital signs and history, with a doctor on call, and confirms the drip is right for you."],
    ["Lie back while it runs", "Most sessions take 45–60 minutes. The nurse stays with you, and we follow up on WhatsApp."],
  ];
  return (
    <section className="sec" id="how"><div className="wrap">
      <h2>{title}</h2>
      <ol className="how">{steps.map(([h, p]) => <li key={h} className="rise"><h3>{h}</h3><p>{p}</p></li>)}</ol>
      <div className="row"><Btn m={msg()} loc={loc}>Book on WhatsApp</Btn></div>
    </div></section>
  );
}

export const Final = ({ m, loc = "final" }) => (
  <section className="final"><div className="wrap">
    <h2>Feeling rough? <em>Message us.</em></h2>
    <p>Tell us what’s wrong and where you’re staying.</p>
    <div className="row"><Btn m={m || msg()} loc={loc}>Chat on WhatsApp</Btn></div>
  </div></section>
);

export function PageHead({ crumbs, eyebrow, title, sub, children }) {
  return (
    <section className="phead"><div className="wrap">
      <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link>{crumbs.map(([u, n], i) => <span key={u}> / {i < crumbs.length - 1 ? <Link href={u}>{n}</Link> : n}</span>)}</nav>
      {eyebrow && <p className="eye">{eyebrow}</p>}
      <h1>{title}</h1>
      {sub && <p>{sub}</p>}
      {children}
    </div></section>
  );
}
