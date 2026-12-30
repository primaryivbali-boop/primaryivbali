"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { fmt } from "@/lib/site";

const CODES = ["IDR", "USD", "AUD", "EUR"];
const Ctx = createContext({ cur: "IDR", setCur: () => {} });
export const useCurrency = () => useContext(Ctx);

function guess() {
  const l = (navigator.language || "").toLowerCase();
  const z = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
  if (l.startsWith("id")) return "IDR";
  if (l === "en-au" || z.startsWith("Australia/")) return "AUD";
  if (l === "en-us") return "USD";
  if (/^(de|fr|nl|it|es|pt-pt|fi|el|sk|sl|et|lv|lt|en-ie)/.test(l) || z.startsWith("Europe/")) return "EUR";
  return "USD";
}

export function CurrencyProvider({ children }) {
  const [cur, set] = useState("IDR");
  useEffect(() => {
    let saved;
    try { saved = localStorage.getItem("currency"); } catch {}
    set(CODES.includes(saved) ? saved : guess());
  }, []);
  const setCur = (c) => { set(c); try { localStorage.setItem("currency", c); } catch {} };
  return <Ctx.Provider value={{ cur, setCur }}>{children}</Ctx.Provider>;
}

export function CurrencySwitch() {
  const { cur, setCur } = useCurrency();
  return (
    <div className="cur" role="group" aria-label="Currency">
      {CODES.map((c) => <button key={c} type="button" aria-pressed={c === cur} onClick={() => setCur(c)}>{c}</button>)}
    </div>
  );
}

export function Money({ v }) {
  const { cur } = useCurrency();
  return <span>{fmt[cur](v[cur])}</span>;
}
