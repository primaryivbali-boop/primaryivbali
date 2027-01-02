import { PATHS } from "@/lib/paths";
import { CONTACT, SITE, UPDATED } from "@/lib/site";

export const dynamic = "force-static";
export default function sitemap() {
  return PATHS.map((p) => ({ url: SITE + p, lastModified: p === CONTACT ? "2027-01-02" : UPDATED }));
}
