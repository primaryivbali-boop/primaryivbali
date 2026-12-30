import { SITE, WHATSAPP, DRIPS, rp, AREA_LINKS } from "./site";

export const meta = (path, title, description) => ({
  title, description,
  alternates: { canonical: path },
  openGraph: { type: "website", siteName: "Primary IV Bali", title, description, url: path, images: ["/images/share-villa.jpg"] },
  twitter: { card: "summary_large_image" },
});

const prices = DRIPS.flatMap((d) => d.variants.map((v) => v.IDR));
export const ORG = {
  "@type": ["MedicalBusiness", "LocalBusiness"], "@id": SITE + "/#business", name: "Primary IV Bali", url: SITE + "/",
  image: SITE + "/images/share-villa.jpg", telephone: "+" + WHATSAPP,
  description: "IV drip home visits for travellers at villas and hotels in Bali.", currenciesAccepted: "IDR",
  priceRange: `${rp(Math.min(...prices))} to ${rp(Math.max(...prices))}`,
  address: { "@type": "PostalAddress", addressRegion: "Bali", addressCountry: "ID" },
  areaServed: AREA_LINKS.map(([n]) => ({ "@type": "Place", name: n + ", Bali" })),
};
export const faqLd = (qs) => ({ "@type": "FAQPage", mainEntity: qs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a.replace(/<[^>]+>/g, "") } })) });
export const offers = (d) => d.variants.map((v) => ({ "@type": "Offer", name: v.full, price: v.IDR, priceCurrency: "IDR", url: `${SITE}/drips/${d.slug}/` }));
export const graph = (items, crumbs = []) => {
  const all = [ORG, ...items];
  if (crumbs.length) all.push({ "@type": "BreadcrumbList", itemListElement: [["/", "Home"], ...crumbs].map(([u, n], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: SITE + u })) });
  return JSON.stringify({ "@context": "https://schema.org", "@graph": all }).replace(/</g, "\\u003c");
};
