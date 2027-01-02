import Link from "next/link";
import { Logo } from "./Header";
import { wa, DRIPS, PHONE, DOCTOR, SIP, CLINIC, HOURS, CONTACT } from "@/lib/site";

const Col = ({ title, items }) => <div><h2>{title}</h2><ul>{items.map(([u, n]) => <li key={u}><Link href={u}>{n}</Link></li>)}</ul></div>;

export default function Footer() {
  return (
    <footer><div className="wrap">
      <div className="top">
        <div>
          <Logo />
          <p>IV drips for travellers, at your villa, hotel or home in Bali.</p>
          <a className="pill" href={wa()} target="_blank" rel="noopener" data-wa="footer">WhatsApp {PHONE}</a>
          {HOURS && <><h2 className="hours">Operation Hours</h2><p>{HOURS}</p></>}
        </div>
        <Col title="Drips" items={[...DRIPS.map((d) => [`/drips/${d.slug}/`, d.name]), ["/mobile-iv-drip-bali/", "Mobile IV drip"], ["/bali-belly-doctor-nurse/", "Bali Belly doctor and nurse"], ["/#drips", "Prices"]]} />
        <Col title="Help" items={[["/how-it-works/", "How it works"], ["/#areas", "Areas"], ["/faq/", "FAQ"], [CONTACT, "WhatsApp number"], ["/guides/", "Guides"]]} />
        <Col title="Legal" items={[["/legal/terms/", "Terms"], ["/legal/privacy/", "Privacy"], ["/legal/medical-consent/", "Medical consent"], ["/legal/refund/", "Cancellations and refunds"]]} />
      </div>
      <div className="end small">
        {CLINIC && DOCTOR && SIP && <p>{CLINIC}. Responsible doctor: {DOCTOR}, licence (SIP) {SIP}.</p>}
        <p>IV therapy is provided after a health screening and isn’t a substitute for emergency care. If you have chest pain, trouble breathing, blood in your stool or a high fever, call 118 or 119 or go to the nearest hospital. Individual results may vary.</p>
        <p>Drip bag pictures are illustrations.</p>
        <p>© 2026 Primary IV Bali</p>
      </div>
    </div></footer>
  );
}
