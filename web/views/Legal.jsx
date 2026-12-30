import { Html, PageHead } from "@/components/ui";
import C from "@/data/content.json";

export default function Legal({ slug }) {
  const l = C.legal.find((x) => x.slug === slug);
  return (
    <>
      <PageHead crumbs={[[`/legal/${slug}/`, l.h1]]} title={l.h1} />
      <section className="sec"><div className="wrap"><Html className="prose" html={l.body} /></div></section>
    </>
  );
}
