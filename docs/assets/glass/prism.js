/** Lightweight lunar background and reading preferences. No per-element optical canvases. */
const body = document.body;
body.dataset.mdColorScheme = "slate";
const layer = document.createElement("div");
layer.setAttribute("class","night-halo");
layer.setAttribute("aria-hidden","true");
body.prepend(layer);
/** Preserve deep links when an article places advanced material inside disclosures. */
function revealHash() {
 if(!location.hash)return;
 let raw;try{raw=decodeURIComponent(location.hash.slice(1));}catch{return;}
 const target=document.getElementById(raw);if(!target)return;
 let ancestor=target.parentElement;let changed=false;
 while(ancestor){if(ancestor instanceof HTMLDetailsElement&&!ancestor.open){ancestor.open=true;changed=true;}ancestor=ancestor.parentElement;}
 if(changed)requestAnimationFrame(()=>target.scrollIntoView({block:"start"}));
}
window.addEventListener("hashchange",revealHash);
revealHash();
function applyView(value){
 const size=Math.max(14,Math.min(22,Number(value?.size)||16));
 document.documentElement.style.setProperty("--batoon-reading-size",size+"px");
 body.classList.toggle("prism-disabled",value?.enabled===false);
}
try{applyView(JSON.parse(localStorage.getItem("batoon-view")||"{}"));}catch{}
window.addEventListener("batoon:view",event=>applyView(event.detail));
for(const button of document.querySelectorAll("[data-prism-preferences]")){
 button.addEventListener("click",async()=>{
  button.disabled=true;
  try{const settings=await import("./prefs/settings.js");settings.openPreferences();}
  catch{button.textContent="تنظیم نمایش در دسترس نیست";}
  finally{button.disabled=false;}
 });
}
