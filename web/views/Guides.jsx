import Link from "next/link";
import { Btn, Html, Final, PageHead } from "@/components/ui";
import C from "@/data/content.json";
import { msg } from "@/lib/site";

export function GuideList() {
  return (
    <>
      <PageHead crumbs={[["/guides/", "Guides"]]} title={<>Read this <em>from bed</em></>} />
      <section className="sec"><div className="wrap list">{C.guides.map((g) => <Link key={g.slug} href={`/guides/${g.slug}/`}><b>{g.h1}</b>{g.desc}</Link>)}</div></section>
      <Final />
    </>
  );
}
export function Guide({ slug }) {
  const g = C.guides.find((x) => x.slug === slug);
  return (
    <>
      <PageHead crumbs={[["/guides/", "Guides"], [`/guides/${slug}/`, g.h1]]} title={g.h1} />
      <section className="sec"><div className="wrap side2">
        <Html className="prose" html={g.body} />
        <aside><h3>Can’t keep fluids down?</h3><p>Tell us your symptoms and we’ll say whether a drip makes sense.</p><Btn m={msg("a Bali Belly drip")} loc="guide">Message us</Btn></aside>
      </div></section>
    </>
  );
}
