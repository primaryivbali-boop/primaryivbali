import { Html, PageHead } from "@/components/ui";
import C from "@/data/content.json";
import { ADS_ID } from "@/lib/site";

// The privacy page must match what the site loads.
const NO_ADS = "We don’t use advertising trackers or analytics on this website. It saves two things in your own browser:";
const ADS = "We use Google Ads measurement to count taps on our WhatsApp buttons after someone clicks one of our ads. Google may set cookies for this; you can block them in your browser. We don’t send Google your messages or health details. The website also saves two things in your own browser:";

export default function Legal({ slug }) {
  const l = C.legal.find((x) => x.slug === slug);
  const body = ADS_ID ? l.body.replace(NO_ADS, ADS) : l.body;
  return (
    <>
      <PageHead crumbs={[[`/legal/${slug}/`, l.h1]]} title={l.h1} />
      <section className="sec"><div className="wrap"><Html className="prose" html={body} /></div></section>
    </>
  );
}
