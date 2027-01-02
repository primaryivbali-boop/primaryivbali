// Pages written for what people type into Google. Prices are read from drips.json so they never drift.
import { DRIPS, EXTRAS, drip, rp } from "@/lib/site";

const prices = DRIPS.flatMap((d) => d.variants);
const low = prices.reduce((a, b) => (b.IDR < a.IDR ? b : a));
const high = prices.reduce((a, b) => (b.IDR > a.IDR ? b : a));
const belly = drip("bali-belly").variants[0];
const price = (v) => `${rp(v.IDR)} (about A$${v.AUD})`;
const extras = `Visits from 10 pm to 6 am add ${rp(EXTRAS.night)} and the Ubud area adds ${rp(EXTRAS.ubud)}.`;

export const LANDING = [
  {
    slug: "mobile-iv-drip-bali",
    crumb: "Mobile IV drip",
    title: "Mobile IV Drip Bali: IV Infusion at Your Villa or Hotel",
    desc: `Mobile IV drip and IV hydration in Bali from ${rp(low.IDR)}. A registered nurse brings the infusion to your villa or hotel, 24 hours a day. Book on WhatsApp.`,
    h1: "Mobile IV drip <em>in Bali</em>",
    sub: "IV hydration and vitamin infusion at your villa, hotel or home. A registered nurse brings everything to you, 24 hours a day.",
    msg: "an IV drip",
    pricing: "IV infusion <em>prices</em>",
    body: `<h2>Which drip to ask for</h2>
<ul>
<li><strong>Vomiting or diarrhoea:</strong> the <a href="/drips/bali-belly/">Bali Belly IV drip</a>.</li>
<li><strong>Headache, nausea and a dry mouth after drinking:</strong> the <a href="/drips/hangover/">hangover IV drip</a>.</li>
<li><strong>Flat after long flights or late nights:</strong> a <a href="/drips/immune-booster/">vitamin and immune booster drip</a>.</li>
</ul>
<p>Not sure which one fits? Tell us how you feel and we’ll say whether a drip makes sense.</p>
<h2>IV Drips Come to your Villa</h2>
<ul>
<li><a href="/areas/canggu/">IV drip in Canggu</a>, including Berawa and Pererenan</li>
<li><a href="/areas/seminyak-kuta-legian/">IV drip in Seminyak, Kuta and Legian</a></li>
<li><a href="/areas/uluwatu-jimbaran/">IV drip in Uluwatu and Jimbaran</a></li>
<li><a href="/areas/nusa-dua-sanur/">IV drip in Nusa Dua and Sanur</a></li>
<li><a href="/areas/ubud/">IV drip in Ubud</a></li>
</ul>
<h2>What to send us</h2>
<ul>
<li>A live location pin and your villa or hotel name</li>
<li>Your symptoms and when they started</li>
<li>How many people need a drip</li>
<li>Any allergies, medicines or health conditions</li>
</ul>`,
    faq: [
      ["How much is an IV drip in Bali?", `From ${price(low)} to ${price(high)} per person, with the visit included. ${extras}`],
      ["Is there an IV drip near me?", "We visit south Bali and Ubud. Send your location pin on WhatsApp and we’ll tell you whether we can reach you and when."],
      ["How soon can the nurse arrive?", "About 30 minutes, based on your location and traffic. We confirm an arrival time when you book."],
      ["Can you come to my hotel?", "Yes. Send your hotel name and room number. Some hotels ask visitors to sign in, so a quick word with reception helps."],
      ["Do I need a drip, or is drinking enough?", "If you can keep fluids down, water and oral rehydration solution are often enough. A drip helps when you can’t keep them down, or you’re losing fluid faster than you can replace it."],
    ],
  },
  {
    slug: "bali-belly-doctor-nurse",
    crumb: "Bali Belly doctor and nurse",
    title: "Bali Belly Doctor and Nurse: IV Drips Come to your Villa",
    desc: `Bali Belly nurse visit with a doctor on call, at your villa or hotel, 24 hours a day. Health check and IV drip for ${rp(belly.IDR)}. Book on WhatsApp.`,
    h1: "Bali Belly? <em>IV Drips Come to your Villa</em>",
    sub: "A nurse visit with a doctor on call, for when you’re too sick to get to a clinic. We screen you on WhatsApp and again on arrival, and our doctor approves the treatment before the drip starts.",
    msg: "a Bali Belly drip",
    pricing: "Bali Belly drip and <em>other prices</em>",
    body: `<h2>What happens on a visit</h2>
<ol>
<li>You tell us your symptoms on WhatsApp and send your location.</li>
<li>The nurse checks your vital signs and history.</li>
<li>Our doctor approves the treatment before anything starts.</li>
<li>The <a href="/drips/bali-belly/">Bali Belly drip</a> runs for about 45 to 60 minutes while you rest. It has normal saline, B-complex vitamins, and nausea and stomach support.</li>
<li>Take-home care is added if the doctor advises it, and we follow up on WhatsApp.</li>
</ol>
<h2>What to tell us</h2>
<ul>
<li>When it started, and how often you’ve vomited or had diarrhoea</li>
<li>Whether you have a fever, or blood in your stool</li>
<li>Medicines you’ve taken, allergies and health conditions</li>
<li>Whether you’re pregnant or breastfeeding</li>
</ul>
<h2>When a home visit isn’t enough</h2>
<p>Bali Belly usually clears up, but some signs need a hospital, not a drip at home. Read <a href="/guides/bali-belly-when-to-see-a-doctor/">when to see a doctor for Bali Belly</a>. We’ll also tell you if our check points that way.</p>`,
    faq: [
      ["Can a doctor come to my villa for Bali Belly?", "Our visits are IV drip visits. Our registered doctors and nurses bring the drip, and a doctor approves the treatment before it starts. If you need a full medical work-up, tests or a hospital, we’ll tell you."],
      ["How much does a Bali Belly visit cost?", `The Bali Belly drip is ${price(belly)} per person, with the visit and health check included. ${extras}`],
      ["How soon can someone come?", "About 30 minutes, based on your location and traffic. We’re open 24 hours, every day."],
      ["Do you treat children?", "No. You need to be 18 or over for a drip. Children can dehydrate quickly, so take a sick child to a doctor."],
      ["Do I pay before the visit?", "No. You pay after your treatment. We confirm the total on WhatsApp before we come."],
    ],
  },
];
export const landing = (slug) => LANDING.find((p) => p.slug === slug);
