import { PATHS } from "@/lib/paths";
import { SITE, UPDATED } from "@/lib/site";

export const dynamic = "force-static";
export default function sitemap() {
  return PATHS.map((p) => ({ url: SITE + p, lastModified: UPDATED }));
}
