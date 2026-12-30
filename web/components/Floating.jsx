"use client";
import { useEffect, useState } from "react";
import { WaIcon } from "./ui";
import { wa } from "@/lib/site";

export default function Floating() {
  const [on, setOn] = useState(false);
  const [tip, setTip] = useState(false);
  useEffect(() => {
    const show = () => window.scrollY > 300 && setOn(true);
    const a = setTimeout(() => setOn(true), 2000);
    let closed;
    try { closed = localStorage.getItem("tipClosed"); } catch {}
    const b = closed ? 0 : setTimeout(() => setTip(true), 8000);
    // Analytics hook: active once Google Analytics is installed.
    const track = (e) => {
      const l = e.target.closest("[data-wa]");
      if (l && window.gtag) window.gtag("event", "whatsapp_click", { location: l.dataset.wa, drip_id: l.dataset.drip || "" });
    };
    addEventListener("scroll", show, { passive: true });
    document.addEventListener("click", track);
    return () => { clearTimeout(a); clearTimeout(b); removeEventListener("scroll", show); document.removeEventListener("click", track); };
  }, []);
  const close = () => { setTip(false); try { localStorage.setItem("tipClosed", "1"); } catch {} };
  return (
    <>
      <a className={"wa" + (on ? " on" : "")} href={wa()} target="_blank" rel="noopener" data-wa="floating" aria-label="Chat with Primary IV Bali on WhatsApp"><WaIcon /><span>Chat with a nurse</span></a>
      {tip && <div className="tip" role="status">Need a drip today?<button type="button" aria-label="Close" onClick={close}>×</button></div>}
    </>
  );
}
