import C from "@/data/content.json";
import { CONTACT, DRIPS } from "./site";

export const PATHS = [
  "/", ...DRIPS.map((d) => `/drips/${d.slug}/`), CONTACT, "/how-it-works/", "/faq/", ...C.areas.map((a) => `/areas/${a.slug}/`),
  "/guides/", ...C.guides.map((g) => `/guides/${g.slug}/`), ...C.legal.map((l) => `/legal/${l.slug}/`),
];
