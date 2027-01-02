import D from "@/data/drips.json";

export const SITE = "https://primaryivbali.com";
export const WHATSAPP = "6281993552159"; // digits only, the owner's own number
export const PHONE = "+62 819 9355 2159";
export const CONTACT = "/bali-iv-drip-whatsapp/";
// Google Ads tag ("AW-...") and the label of the WhatsApp click conversion. Empty means no tracking is loaded.
export const ADS_ID = "", ADS_LABEL = "";
export const UPDATED = "2026-12-30";
// Fill these in when the owner sends them. Empty values are not shown.
export const DOCTOR = "", SIP = "", CLINIC = "", HOURS = "Monday - Sunday 24 Hours";

export const DRIPS = D.drips;
export const EXTRAS = D.extras;
export const drip = (slug) => DRIPS.find((d) => d.slug === slug);
export const lowest = (d) => d.variants.reduce((a, b) => (b.IDR < a.IDR ? b : a));
export const NIGHT = { IDR: EXTRAS.night, USD: 17, AUD: 25, EUR: 16 };
export const UBUD = { IDR: EXTRAS.ubud, USD: 9, AUD: 13, EUR: 8 };

export const rp = (n) => "Rp " + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
export const fmt = { IDR: rp, USD: (n) => "$" + n, AUD: (n) => "A$" + n, EUR: (n) => "€" + n };

const TAIL = "\nLocation: \nNumber of people: \nPreferred time: ";
export const msg = (what = "an IV drip") => `Hi Primary IV Bali! I'd like to book ${what}.` + TAIL;
export const dripMsg = (v) => msg(`the ${v.full} drip (${rp(v.IDR)})`);
export const wa = (m = msg()) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(m)}`;

export const AREA_LINKS = [
  ["Canggu", "canggu"], ["Seminyak", "seminyak-kuta-legian"], ["Kuta", "seminyak-kuta-legian"], ["Legian", "seminyak-kuta-legian"],
  ["Jimbaran", "uluwatu-jimbaran"], ["Uluwatu", "uluwatu-jimbaran"], ["Nusa Dua", "nusa-dua-sanur"], ["Sanur", "nusa-dua-sanur"], ["Ubud", "ubud"],
];
