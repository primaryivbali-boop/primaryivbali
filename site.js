const f=document.getElementById("book-form");
if(f)f.addEventListener("submit",e=>{e.preventDefault();const d=new FormData(f),v=k=>(d.get(k)||"").trim();
const m=["Hi Primary IV Bali. I'd like to book a visit.","What's going on: "+v("what"),"People: "+v("people"),"Area: "+v("area")];
if(v("place"))m.push("Hotel or villa: "+v("place"));if(v("notes"))m.push("Notes: "+v("notes"));
location.href=f.dataset.wa+"?text="+encodeURIComponent(m.join("\n"))});
