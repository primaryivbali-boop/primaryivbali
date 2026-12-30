"use client";
import Link from "next/link";
import { useState } from "react";
import MAP from "@/data/map.json";
import { AREA_LINKS, wa } from "@/lib/site";

export default function Areas({ title = <>From Canggu <em>to Ubud</em></>, sand = true }) {
  const [at, setAt] = useState("");
  const on = (name) => at === name || (at === "Kuta" || at === "Legian" ? name === "Kuta and Legian" : false);
  return (
    <section className={"sec" + (sand ? " sand" : "")} id="areas"><div className="wrap areas">
      <div>
        <h2>{title}</h2>
        <p className="lead">We visit villas, hotels and homes across south Bali and Ubud.</p>
        <ul className="pills">{AREA_LINKS.map(([n, s]) => <li key={n}><Link href={`/areas/${s}/`} className={at === n ? "hot" : ""} onMouseEnter={() => setAt(n)} onMouseLeave={() => setAt("")} onFocus={() => setAt(n)} onBlur={() => setAt("")}>{n}</Link></li>)}</ul>
        <p className="small">Staying somewhere else? <a href={wa("Hi Primary IV Bali! Do you visit my area? I'm staying in ")} target="_blank" rel="noopener" data-wa="areas">Message us</a> and we’ll tell you whether we can reach you.</p>
      </div>
      <svg className="map" viewBox="0 0 520 680" role="img" aria-label="Map of south Bali and Ubud showing the areas we visit">
        <path d={MAP.path} />
        {MAP.spots.map((s) => <g key={s.name} className={on(s.name) ? "hot" : ""}><circle cx={s.x} cy={s.y} r="6" /><text x={s.tx} y={s.ty} textAnchor={s.anchor}>{s.name}</text></g>)}
      </svg>
    </div></section>
  );
}
