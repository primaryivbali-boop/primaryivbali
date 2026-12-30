"use client";
import { useState } from "react";
import { useCurrency, CurrencySwitch } from "./Currency";
import { Btn, Icon } from "./ui";
import { drip, fmt, rp, NIGHT, UBUD, AREA_LINKS } from "@/lib/site";

const FEEL = [
  ["bali-belly", "Vomiting or diarrhoea"],
  ["hangover", "Big night out"],
  ["immune-booster", "Run down or just landed"],
  ["hospital", "High fever, blood or bad pain"],
];

export default function Planner() {
  const { cur } = useCurrency();
  const [feel, setFeel] = useState("bali-belly");
  const [ver, setVer] = useState(0);
  const [people, setPeople] = useState(1);
  const [area, setArea] = useState("");
  const [night, setNight] = useState(false);
  const d = feel === "hospital" ? null : drip(feel);
  const v = d && d.variants[Math.min(ver, d.variants.length - 1)];
  const lines = v ? [[`${v.full} × ${people}`, v.IDR * people, v[cur] * people]] : [];
  if (v && night) lines.push(["Night visit, 10 pm to 6 am", NIGHT.IDR, NIGHT[cur]]);
  if (v && area === "Ubud") lines.push(["Travel to the Ubud area", UBUD.IDR, UBUD[cur]]);
  const total = lines.reduce((s, l) => s + l[2], 0);
  const totalIdr = lines.reduce((s, l) => s + l[1], 0);
  const message = v && [
    `Hi Primary IV Bali! I'd like to book the ${v.full} drip.`,
    `Number of people: ${people}`,
    `Area: ${area}`,
    `Night visit: ${night ? "yes" : "no"}`,
    `Estimate on your website: ${rp(totalIdr)}`,
    "Hotel or villa name: ",
    "Preferred time: ",
  ].join("\n");
  return (
    <section className="sec mist" id="plan"><div className="wrap">
      <div className="phd"><div><p className="eye">Takes about 30 seconds</p><h2>Plan your <em>visit</em></h2></div><CurrencySwitch /></div>
      <div className="plan">
        <div className="steps">
          <fieldset><legend>How are you feeling?</legend>
            <div className="chips">{FEEL.map(([k, t]) => <button key={k} type="button" className={k === "hospital" ? "alert" : ""} aria-pressed={feel === k} onClick={() => { setFeel(k); setVer(0); }}>{t}</button>)}</div>
          </fieldset>
          {d && d.variants.length > 1 && (
            <fieldset><legend>Which version?</legend>
              <div className="chips">{d.variants.map((x, n) => <button key={x.id} type="button" aria-pressed={n === ver} onClick={() => setVer(n)}>{x.label}</button>)}</div>
            </fieldset>
          )}
          {d && (
            <>
              <fieldset><legend>How many people?</legend>
                <div className="stepper">
                  <button type="button" aria-label="One person fewer" disabled={people <= 1} onClick={() => setPeople(people - 1)}><Icon n="minus" /></button>
                  <output aria-live="polite">{people}</output>
                  <button type="button" aria-label="One person more" disabled={people >= 8} onClick={() => setPeople(people + 1)}><Icon n="plus" /></button>
                </div>
              </fieldset>
              <fieldset><legend><label htmlFor="area">Where are you staying?</label></legend>
                <select id="area" value={area} onChange={(e) => setArea(e.target.value)}>
                  <option value="">Choose your area</option>
                  {AREA_LINKS.map(([n]) => <option key={n}>{n}</option>)}
                  <option>Somewhere else</option>
                </select>
              </fieldset>
              <label className="switch"><input type="checkbox" checked={night} onChange={(e) => setNight(e.target.checked)} /><span aria-hidden="true" />Visit between 10 pm and 6 am</label>
            </>
          )}
        </div>
        {v ? (
          <aside className="sum">
            <h3>Your estimate</h3>
            <dl>{lines.map(([n, , x]) => <div key={n}><dt>{n}</dt><dd>{fmt[cur](x)}</dd></div>)}</dl>
            <p className="total" aria-live="polite"><span>Estimated total</span><strong key={total}>{fmt[cur](total)}</strong></p>
            <Btn m={message} loc="planner" drip={v.id}>Send on WhatsApp</Btn>
            <p className="small">We confirm the total before we come. Paid in rupiah; other currencies are approximate.</p>
          </aside>
        ) : (
          <aside className="sum stop" role="alert">
            <Icon n="warning" />
            <h3>See a doctor first</h3>
            <p>A high fever, blood in your stool or vomit, severe pain, confusion or fainting need a hospital, not a drip at your villa.</p>
            <p><strong>Ambulance in Bali: <a href="tel:118">118</a> or <a href="tel:119">119</a></strong></p>
          </aside>
        )}
      </div>
    </div></section>
  );
}
