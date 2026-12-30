import Areas from "@/components/Areas";
import { Btn, Html, How, Final, PageHead } from "@/components/ui";
import C from "@/data/content.json";
import { msg } from "@/lib/site";

export default function HowItWorks() {
  return (
    <>
      <PageHead crumbs={[["/how-it-works/", "How it works"]]} title={<>A nurse visit, <em>start to finish.</em></>} sub="What happens from your first message to the follow-up." />
      <How title={<>What <em>happens</em></>} />
      <section className="sec mist"><div className="wrap side2">
        <div className="prose">
          <h2>Before the nurse arrives</h2>
          <ul><li>Take small sips if you can.</li><li>Have your allergies and medication written down.</li><li>Tell reception or your villa host that a nurse is coming.</li></ul>
          <h2>When we’ll say no</h2>
          <p>We won’t set up a drip if the check suggests you need a hospital, or if extra fluid could harm you. We’ll tell you why and where to go.</p>
          <Html html={C.warn} />
          <h2>What to ask any IV service</h2>
          <ul><li>Is the nurse registered, and which doctor is on call?</li><li>Are the needle, line and bag sterile and opened in front of me?</li><li>What exactly is in the bag?</li><li>What’s the total, including travel?</li></ul>
          <p>Ask us the same questions.</p>
        </div>
        <aside><h3>Ready to book?</h3><p>Send your symptoms and where you’re staying.</p><Btn m={msg()} loc="how-side">Book on WhatsApp</Btn></aside>
      </div></section>
      <Areas title={<>Where <em>we visit</em></>} sand={false} />
      <Final />
    </>
  );
}
