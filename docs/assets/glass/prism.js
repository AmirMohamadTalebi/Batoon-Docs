/** Real photographic source and local SVG optical fallback. No animation required. */
const base = new URL("../photography/", import.meta.url);
const body = document.body;
const layer = document.createElement("div");
layer.setAttribute("class","prism-photo-layer");
layer.setAttribute("aria-hidden","true");
for (const [name,cls] of [["bokeh.webp","prism-bokeh"],["light-ribbons.webp","prism-ribbons"]]) {
 const image = document.createElement("img");
 image.className=cls; image.alt=""; image.src=new URL(name,base);
 layer.append(image);
}
body.prepend(layer);
const ns="http://www.w3.org/2000/svg";
const svg=document.createElementNS(ns,"svg"); svg.setAttribute("width","0");svg.setAttribute("height","0");svg.setAttribute("aria-hidden","true");svg.style.position="absolute";
const defs=document.createElementNS(ns,"defs");svg.append(defs);body.prepend(svg);
// Rounded rectangle signed distance: displace only a rim of ~23 physical pixels.
// Red and green encode the inward ray direction. Center stays neutral.
function mapURL(w,h,radius) {
 const W=Math.min(384,Math.max(64,Math.round(w))),H=Math.min(384,Math.max(48,Math.round(h)));
 const canvas=document.createElement("canvas");canvas.width=W;canvas.height=H;
 const ctx=canvas.getContext("2d");const data=ctx.createImageData(W,H);
 const r=Math.max(1,Math.min(radius,w/2,h/2));
 function d(x,y){const qx=Math.abs(x-w/2)-w/2+r,qy=Math.abs(y-h/2)-h/2+r;return Math.hypot(Math.max(qx,0),Math.max(qy,0))+Math.min(Math.max(qx,qy),0)-r;}
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
   const x=(i+.5)*w/W,y=(j+.5)*h/H,z=d(x,y);
   const v=Math.max(0,1-Math.abs(z+3)/28);
   const strength=v*v*0.49;
   const gx=(d(x+1,y)-d(x-1,y))/2,gy=(d(x,y+1)-d(x,y-1))/2;
   const k=(j*W+i)*4;data.data[k]=Math.round(128-255*gx*strength);data.data[k+1]=Math.round(128-255*gy*strength);data.data[k+2]=128;data.data[k+3]=255;
 }
 ctx.putImageData(data,0,0);return canvas.toDataURL("image/png");
}
const surfaces=[...document.querySelectorAll(".landing-demo,.landing-path,.landing-button:not(.landing-primary),.md-tabs__list,.prism-page-tools details")];
function setFilter(element,index) {
 const box=element.getBoundingClientRect();if(box.width<20||box.height<20)return;
 const id="prism-lens-"+index;document.getElementById(id)?.remove();
 const filter=document.createElementNS(ns,"filter");filter.id=id;filter.setAttribute("x","0%");filter.setAttribute("y","0%");filter.setAttribute("width","100%");filter.setAttribute("height","100%");filter.setAttribute("color-interpolation-filters","sRGB");
 const img=document.createElementNS(ns,"feImage");img.setAttribute("href",mapURL(box.width,box.height,element.matches(".landing-button,.md-tabs__list,.prism-page-tools details")?box.height/2:30));img.setAttribute("preserveAspectRatio","none");img.setAttribute("result","lensMap");filter.append(img);
 const displacement=document.createElementNS(ns,"feDisplacementMap");displacement.setAttribute("in","SourceGraphic");displacement.setAttribute("in2","lensMap");displacement.setAttribute("scale","48");displacement.setAttribute("xChannelSelector","R");displacement.setAttribute("yChannelSelector","G");filter.append(displacement);defs.append(filter);
 element.style.setProperty("--prism-filter", "url(#"+id+")");
 element.classList.add("prism-optical");
}
const queue=new Map();const observer=new ResizeObserver(entries=>{for(const entry of entries){const e=entry.target;clearTimeout(queue.get(e));queue.set(e,setTimeout(()=>setFilter(e,surfaces.indexOf(e)),100));}});
surfaces.forEach((element,index)=>{setFilter(element,index);observer.observe(element);});
for(const details of document.querySelectorAll("[data-prism-toc]")){
 const button=details.querySelector(".prism-show-more");if(!button)continue;
 details.classList.add("prism-limited");
 button.addEventListener("click",()=>{const show=details.classList.toggle("prism-expanded");button.setAttribute("aria-expanded",String(show));button.textContent=show?"نمایش کمتر":"نمایش همهٔ بخش‌ها";});
}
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
