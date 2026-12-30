"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CurrencySwitch } from "./Currency";
import { Btn } from "./ui";
import { msg, DRIPS } from "@/lib/site";

export const Logo = () => (
  <span className="logo" role="img" aria-label="Primary IV Bali">
    <span aria-hidden="true">PR</span>
    <svg viewBox="0 0 11 24" aria-hidden="true"><path d="M5.5 0v11" stroke="currentColor" strokeWidth="2.6" fill="none" /><path className="drop" d="M5.5 9.5c0 0-4.4 5.4-4.4 8.6a4.4 4.4 0 0 0 8.8 0c0-3.2-4.4-8.6-4.4-8.6Z" /></svg>
    <span aria-hidden="true">MARY</span><small aria-hidden="true">IV BALI</small>
  </span>
);

const LINKS = [["/#drips", "Drips"], ["/how-it-works/", "How it works"], ["/#areas", "Areas"], ["/faq/", "FAQ"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 8);
    const k = (e) => e.key === "Escape" && setOpen(false);
    f();
    addEventListener("scroll", f, { passive: true });
    addEventListener("keydown", k);
    return () => { removeEventListener("scroll", f); removeEventListener("keydown", k); };
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);
  return (
    <>
      {/* The header is always solid, so the logo stays readable on every section. */}
      <header className={"nav" + (scrolled || open ? " on" : "")}><div className="wrap">
        <Link href="/" onClick={() => setOpen(false)}><Logo /></Link>
        <nav className="links" aria-label="Main">{LINKS.map(([u, n]) => <Link key={u} href={u}>{n}</Link>)}</nav>
        <div className="right">
          <CurrencySwitch />
          <Btn m={msg()} loc="nav">Book</Btn>
          <button className="burger" type="button" aria-label="Menu" aria-expanded={open} aria-controls="sheet" onClick={() => setOpen(!open)}><i /><i /></button>
        </div>
      </div></header>
      <div className="sheet" id="sheet" hidden={!open}>
        <nav aria-label="Mobile" onClick={(e) => e.target.closest("a") && setOpen(false)}>
          {DRIPS.map((d) => <Link key={d.slug} href={`/drips/${d.slug}/`}>{d.name}</Link>)}
          {LINKS.map(([u, n]) => <Link key={u} href={u}>{n === "Drips" ? "Prices" : n}</Link>)}
        </nav>
        <CurrencySwitch />
      </div>
    </>
  );
}
