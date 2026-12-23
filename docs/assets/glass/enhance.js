/** Progressive enhancement using the original @moerat/liquid-glass vanilla engine. */
import { createGlassScene } from "./index.js";

const html = document.documentElement;
const body = document.body;
let scene;
let revision = 0;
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
  if (searchToggle?.checked || !supportsGlass()) return;
  const current = revision;
  try {
    scene = createGlassScene({ root: body, appearance: scheme(), material: "regular", tintAmount: 0.32, adaptive: false, specular: true });
    const targets = document.querySelectorAll(".landing-demo,.landing-path,.landing-button:not(.landing-primary),.md-tabs__list");
    for (const element of targets) {
      if (!(element instanceof HTMLElement) || !element.getClientRects().length) continue;
      scene.addSurface(element, {
        radius: element.matches(".landing-button,.md-tabs__list") ? "capsule" : 30,
        material: "regular",
        adaptive: false,
        specular: true,
        labelsInGlass: false,
        bleed: 18
      });
    }
    const candidate = scene;
    await Promise.race([candidate.drawn(), new Promise((_, reject) => setTimeout(() => reject(new Error("Glass deadline")), 8000))]);
    if (revision !== current || scene !== candidate) return;
    if (candidate.error) throw new Error(candidate.error);
    html.dataset.batoonGlass = "webgl2";
  } catch (_) {
    if (revision === current) stop();
  }
}
new MutationObserver(start).observe(body,{attributes:true,attributeFilter:["data-md-color-scheme"]});
motion.addEventListener("change",start);
searchToggle?.addEventListener("change",start);
window.addEventListener("pagehide",stop);
start();
