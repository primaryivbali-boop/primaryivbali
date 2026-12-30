"use client";
import Link from "next/link";
import { useId, useState } from "react";
import { Money } from "./Currency";
import { Btn, Img } from "./ui";
import { dripMsg } from "@/lib/site";

export default function DripCard({ d, photo = true }) {
  const [i, setI] = useState(0);
  const id = useId();
  const v = d.variants[i];
  const many = d.variants.length > 1;
  const key = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const n = (i + step + d.variants.length) % d.variants.length;
    setI(n);
    e.currentTarget.parentNode.children[n].focus();
  };
  return (
    <article className="drip rise">
      {photo && <Link href={`/drips/${d.slug}/`} className={"pic " + d.tint} tabIndex={-1} aria-hidden="true"><Img n={d.image} alt={d.alt} sizes="(max-width:980px) 100vw, 370px" /></Link>}
      <h3><Link href={`/drips/${d.slug}/`}>{d.name}</Link></h3>
      <p>{d.forWho}</p>
      {many && (
        <div className="tabs" role="tablist" aria-label="Choose a version">
          {d.variants.map((x, n) => <button key={x.id} type="button" role="tab" aria-selected={n === i} aria-controls={id} tabIndex={n === i ? 0 : -1} onClick={() => setI(n)} onKeyDown={key}>{x.label}</button>)}
        </div>
      )}
      <div className="pan" id={id} role={many ? "tabpanel" : undefined} key={v.id}>
        <div className="price"><Money v={v} /></div>
        <p className="small">{many ? v.full + " · " : ""}45–60 min, check included</p>
        <ul className="inside">{v.inside.map((x) => <li key={x}>{x}</li>)}</ul>
        <Btn m={dripMsg(v)} loc="card" drip={v.id}>Book this drip</Btn>
      </div>
    </article>
  );
}
