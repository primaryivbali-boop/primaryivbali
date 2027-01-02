import { PATHS } from "@/lib/paths";
import { SITE, DRIPS, EXTRAS, PHONE, WHATSAPP, HOURS, CONTACT, rp } from "@/lib/site";

export const dynamic = "force-static";
export function GET() {
  const prices = DRIPS.flatMap((d) => d.variants).map((v) => `- ${v.full}: ${rp(v.IDR)} (about US$${v.USD}, A$${v.AUD}). ${v.inside.join(", ")}`);
  const text = [
    "# Primary IV Bali", "",
    "> IV drip home visits for travellers in Bali. A registered nurse visits villas, hotels and homes in Canggu, Seminyak, Kuta, Legian, Jimbaran, Uluwatu, Nusa Dua, Sanur and Ubud. Bookings are made on WhatsApp.", "",
    "## Contact", `- WhatsApp: ${PHONE} (https://wa.me/${WHATSAPP})`, `- Hours: ${HOURS}`, `- Contact page: ${SITE}${CONTACT}`, "",
    "## Prices (per person, visit included)", ...prices,
    `- Visits from 10 pm to 6 am: + ${rp(EXTRAS.night)}`, `- Travel to the Ubud area: + ${rp(EXTRAS.ubud)}`, "",
    "## Pages", ...PATHS.map((p) => "- " + SITE + p), "",
  ].join("\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
