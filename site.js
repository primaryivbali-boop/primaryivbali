const $$=(s,r=document)=>[...r.querySelectorAll(s)],store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
// Currency
const CUR=["IDR","USD","AUD","EUR"],fmt={IDR:n=>"Rp "+new Intl.NumberFormat("id-ID").format(n),USD:n=>"$"+n,AUD:n=>"A$"+n,EUR:n=>"€"+n};
function guess(){const l=(navigator.language||"").toLowerCase();let z="";try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch{}
if(l.startsWith("id"))return"IDR";if(l=="en-au"||z.startsWith("Australia/"))return"AUD";if(l=="en-us")return"USD";if(/^(de|fr|nl|it|es|pt-pt|fi|el|sk|sl|et|lv|lt|en-ie)/.test(l)||z.startsWith("Europe/"))return"EUR";return"USD"}
function setCur(c,save){$$("[data-idr]").forEach(e=>{e.textContent=fmt[c](+e.dataset[c.toLowerCase()]);const p=e.closest(".price");if(p&&save){p.classList.remove("in");void p.offsetWidth;p.classList.add("in")}});
$$(".cur button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.c==c));if(save)store.set("currency",c)}
const saved=store.get("currency");setCur(CUR.includes(saved)?saved:guess());
$$(".cur button").forEach(b=>b.addEventListener("click",()=>setCur(b.dataset.c,true)));
// Drip tabs
$$(".tabs").forEach(t=>{const bs=$$("button",t),card=t.closest(".drip");const pick=b=>{bs.forEach(x=>{const on=x==b;x.setAttribute("aria-selected",on);x.tabIndex=on?0:-1;card.querySelector("#"+x.getAttribute("aria-controls")).hidden=!on})};
bs.forEach((b,i)=>{b.addEventListener("click",()=>pick(b));b.addEventListener("keydown",e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=bs[(i+d+bs.length)%bs.length];pick(n);n.focus()}})})});
// Navigation
const nav=document.querySelector(".nav"),bur=document.querySelector(".burger"),sheet=document.querySelector(".sheet");
const paint=()=>nav.classList.toggle("on",scrollY>80&&sheet.hidden);addEventListener("scroll",paint,{passive:true});paint();
const menu=o=>{sheet.hidden=!o;bur.setAttribute("aria-expanded",o);document.body.style.overflow=o?"hidden":"";paint()};
bur.addEventListener("click",()=>menu(sheet.hidden));$$("a",sheet).forEach(a=>a.addEventListener("click",()=>menu(false)));addEventListener("keydown",e=>e.key=="Escape"&&!sheet.hidden&&(menu(false),bur.focus()));
// Floating WhatsApp button
const wa=document.querySelector(".wa"),tip=document.querySelector(".tip"),show=()=>wa.classList.add("on");
setTimeout(show,2000);addEventListener("scroll",()=>scrollY>300&&show(),{passive:true});
if(!store.get("tipClosed"))setTimeout(()=>{if(sheet.hidden)tip.hidden=false},8000);
tip.querySelector("button").addEventListener("click",()=>{tip.hidden=true;store.set("tipClosed","1")});
// Analytics hook: active once Google Analytics is installed
document.addEventListener("click",e=>{const a=e.target.closest("[data-wa]");if(a&&window.gtag)gtag("event","whatsapp_click",{location:a.dataset.wa,drip_id:a.dataset.drip||""})});
