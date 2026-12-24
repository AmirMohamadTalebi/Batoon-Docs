/** Optional real Moerat glass. No engine download or canvas work by default. */
const html = document.documentElement;
const body = document.body;
const desktop = matchMedia('(min-width: 1000px) and (hover: hover) and (pointer: fine)');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const searchToggle = document.getElementById('__search');
const drawerToggle = document.getElementById('__drawer');
const buttons = [...document.querySelectorAll('[data-batoon-advanced-glass]')];
let scene = null, revision = 0, prefsOpen = false;
let material = 'clear', enabled = true, advanced = false, engine;
try {
  const saved = JSON.parse(localStorage.getItem('batoon-view') || '{}');
  material = saved.material === 'regular' ? 'regular' : 'clear';
  enabled = saved.enabled !== false;
  advanced = localStorage.getItem('batoon-advanced-glass') === '1';
} catch {}
function eligible() {
  return desktop.matches && !motion.matches && Boolean(window.Worker && window.OffscreenCanvas);
}
function refreshButtons() {
  for (const button of buttons) {
    button.hidden = !eligible();
    button.setAttribute('aria-pressed', String(advanced));
    button.textContent = advanced ? 'جلوهٔ پیشرفته: روشن' : 'جلوهٔ پیشرفته: خاموش';
  }
}
function stop() {
  revision++;
  if (scene) { scene.destroy(); scene = null; }
  html.removeAttribute('data-batoon-glass');
}
async function start() {
  stop(); refreshButtons();
  if (!eligible() || !advanced || !enabled || prefsOpen || document.hidden ||
      searchToggle?.checked || drawerToggle?.checked) return;
  const current = revision;
  try {
    // The expensive module is requested only after explicit desktop opt-in.
    engine ||= import('./index.js');
    const {createGlassScene} = await engine;
    if (revision !== current) return;
    const targets = [...document.querySelectorAll('.landing-demo,.landing-path,.landing-button:not(.landing-primary),.md-tabs__list')]
      .filter(el => el instanceof HTMLElement && el.getClientRects().length);
    if (!targets.length) return;
    const probe = document.createElement('canvas').getContext('webgl2');
    if (!probe) throw new Error('WebGL unavailable');
    probe.getExtension('WEBGL_lose_context')?.loseContext();
    const candidate = createGlassScene({root:body, appearance:'dark', material, tintAmount:0, adaptive:false, specular:true});
    scene = candidate;
    for (const element of targets) candidate.addSurface(element, {
      radius: element.matches('.landing-button,.md-tabs__list') ? 'capsule' : 30,
      material, adaptive:false, specular:true, labelsInGlass:false, bleed:12
    });
    let deadline;
    try {
      await Promise.race([candidate.drawn(), new Promise((_, reject) => { deadline = setTimeout(() => reject(new Error('Glass deadline')), 5000); })]);
    } finally { clearTimeout(deadline); }
    if (revision !== current || scene !== candidate) return;
    if (candidate.error || !document.querySelector('[data-lg-canvas]')) throw new Error('Glass unavailable');
    html.dataset.batoonGlass = 'webgl2';
  } catch {
    if (revision !== current) return;
    stop(); advanced = false; engine = undefined;
    try { localStorage.setItem('batoon-advanced-glass', '0'); } catch {}
    refreshButtons();
  }
}
for (const button of buttons) button.addEventListener('click', () => {
  advanced = !advanced;
  try { localStorage.setItem('batoon-advanced-glass', advanced ? '1' : '0'); } catch {}
  start();
});
for (const query of [desktop, motion]) query.addEventListener('change', start);
for (const toggle of [searchToggle, drawerToggle]) toggle?.addEventListener('change', start);
document.addEventListener('visibilitychange', start);
window.addEventListener('batoon:prefs', e => { prefsOpen=Boolean(e.detail); start(); });
window.addEventListener('batoon:view', e => { material=e.detail?.material==='regular'?'regular':'clear';enabled=e.detail?.enabled!==false;start(); });
window.addEventListener('pagehide', stop);
window.addEventListener('pageshow', e => { if (e.persisted) start(); });
start();
