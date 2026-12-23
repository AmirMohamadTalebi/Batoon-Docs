/** Progressive enhancement using the original @moerat/liquid-glass vanilla engine. */
import { createGlassScene } from "./index.js";

const html = document.documentElement;
const body = document.body;
let scene;
let revision = 0;
let prefsOpen = false;
let material = "clear";
let enabled = true;
const scheme = () => body.dataset.mdColorScheme === "slate" ? "dark" : "light";
const searchToggle = document.getElementById("__search");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
function stop() {
  revision++;
  if (scene) scene.destroy();
  scene = null;
  html.removeAttribute("data-batoon-glass");
}
function supportsGlass() {
  if (motion.matches || !window.Worker || !window.OffscreenCanvas) return false;
  try {
    const probe = document.createElement("canvas").getContext("webgl2");
    if (!probe) return false;
    probe.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch { return false; }
}
async function start() {
  stop();
  if (prefsOpen || !enabled || searchToggle?.checked || !supportsGlass()) return;
  const current = revision;
  try {
    scene = createGlassScene({ root: body, appearance: scheme(), material, tintAmount: 0, adaptive: false, specular: true });
    const targets = document.querySelectorAll(".landing-demo,.landing-path,.landing-button:not(.landing-primary),.md-tabs__list");
    for (const element of targets) {
      if (!(element instanceof HTMLElement) || !element.getClientRects().length) continue;
      scene.addSurface(element, {
        radius: element.matches(".landing-button,.md-tabs__list") ? "capsule" : 30,
        material,
        adaptive: false,
        specular: true,
        labelsInGlass: false,
        bleed: 18
      });
    }
    const candidate = scene;
    await Promise.race([candidate.drawn(), new Promise((_, reject) => setTimeout(() => reject(new Error("Glass deadline")), 8000))]);
    if (revision !== current || scene !== candidate) return;
    if (candidate.error || !document.querySelector("[data-lg-canvas]")) throw new Error(candidate.error || "No visible canvas");
    html.dataset.batoonGlass = "webgl2";
  } catch (_) {
    if (revision === current) stop();
  }
}
new MutationObserver(start).observe(body,{attributes:true,attributeFilter:["data-md-color-scheme"]});
motion.addEventListener("change",start);
searchToggle?.addEventListener("change",start);
window.addEventListener("batoon:prefs",e=>{prefsOpen=Boolean(e.detail);start();});
window.addEventListener("batoon:view",e=>{material=e.detail?.material==="regular"?"regular":"clear";enabled=e.detail?.enabled!==false;start();});
try{const saved=JSON.parse(localStorage.getItem("batoon-view")||"{}");material=saved.material==="regular"?"regular":"clear";enabled=saved.enabled!==false;}catch{}
window.addEventListener("pagehide",stop);
Promise.allSettled([...document.querySelectorAll(".prism-photo-layer img")].map(image => image.decode())).then(start);
