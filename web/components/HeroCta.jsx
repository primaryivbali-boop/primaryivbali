"use client";
import { useEffect, useRef } from "react";
import { Btn } from "./ui";
import { msg } from "@/lib/site";

// The hero buttons. On phones the bottom booking bar stays out of the way while the hero is on screen,
// so it never covers the photo.
export default function HeroCta() {
  const ref = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => document.body.classList.toggle("hero-cta", e.isIntersecting), { rootMargin: "-72px 0px 0px 0px" });
    io.observe(ref.current.closest(".hero"));
    return () => { io.disconnect(); document.body.classList.remove("hero-cta"); };
  }, []);
  return (
    <div className="row" ref={ref}>
      <Btn m={msg()} loc="hero" className="big">Book on WhatsApp</Btn>
      <a className="btn big ghost" href="#drips">See Drips &amp; Prices</a>
    </div>
  );
}
