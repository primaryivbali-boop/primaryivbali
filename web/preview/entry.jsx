// One-file preview of the whole site, built from the same components as the real one.
import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";
import "../app/globals.css";
import Shell from "@/components/Shell";
import Home from "@/views/Home";
import Drip from "@/views/Drip";
import HowItWorks from "@/views/HowItWorks";
import Contact from "@/views/Contact";
import FaqPage from "@/views/FaqPage";
import Area from "@/views/Area";
import { GuideList, Guide } from "@/views/Guides";
import Legal from "@/views/Legal";
import NotFound from "@/views/NotFound";
import Landing from "@/views/Landing";
import { landing } from "@/data/landing";

function view(path) {
  const [, a, b] = path.split("/");
  if (!a) return <Home />;
  if (a === "drips") return <Drip slug={b} />;
  if (a === "areas") return <Area slug={b} />;
  if (a === "guides") return b ? <Guide slug={b} /> : <GuideList />;
  if (a === "legal") return <Legal slug={b} />;
  if (a === "how-it-works") return <HowItWorks />;
  if (a === "faq") return <FaqPage />;
  if (a === "bali-iv-drip-whatsapp") return <Contact />;
  if (landing(a)) return <Landing slug={a} />;
  return <NotFound />;
}

function App() {
  const [at, setAt] = useState({ path: "/", hash: "", n: 0 });
  useEffect(() => {
    const go = (e) => {
      const l = e.target.closest("a[href]");
      const href = l?.getAttribute("href");
      if (!href || !(href.startsWith("/") || href.startsWith("#"))) return;
      e.preventDefault();
      if (href === "#main") return document.getElementById("main").focus();
      const [path, hash = ""] = href.split("#");
      setAt((o) => ({ path: path || o.path, hash, n: o.n + 1 }));
    };
    document.addEventListener("click", go, true);
    return () => document.removeEventListener("click", go, true);
  }, []);
  useEffect(() => {
    if (!at.n) return;
    const t = at.hash && document.getElementById(at.hash);
    if (t) t.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [at]);
  return <Shell><div key={at.path}>{view(at.path)}</div></Shell>;
}

createRoot(document.getElementById("root")).render(<App />);
