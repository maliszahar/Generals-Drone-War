import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

import { createMaterials } from './materials.js';
import { createEnvironment } from './scene.js';
import { buildCar } from './car/assemble.js';
import { setLightsOn } from './car/lights.js';

/* ============================================================
 *  Fatal-error surfacing: any uncaught exception (module top-level
 *  or first frames) is shown on screen instead of leaving an
 *  eternal black loader.  Registered before anything else runs.
 * ============================================================ */
function showFatal(msg) {
  try {
    let el = document.getElementById('fatal');
    if (!el) {
      el = document.createElement('div');
      el.id = 'fatal';
      el.style.cssText =
        'position:fixed;left:12px;right:12px;bottom:12px;z-index:200;' +
        'background:rgba(120,10,14,.94);color:#ffd9db;border:1px solid #ff6b70;' +
        'border-radius:8px;padding:12px 16px;font:13px/1.5 ui-monospace,Consolas,monospace;' +
        'white-space:pre-wrap;word-break:break-word;';
      document.body.appendChild(el);
    }
    el.textContent = 'ARIYA runtime error:\n' + msg;
  } catch (_) { /* noop */ }
}
window.addEventListener('error', (e) => showFatal(e.message || String(e.error)));
window.addEventListener('unhandledrejection', (e) => showFatal(String(e.reason)));

/* ============================================================ */
const app = document.getElementById('app');

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  preserveDrawingBuffer: true,
  powerPreference: 'high-performance',
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
app.appendChild(renderer.domElement);

const camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.1, 200);
camera.position.set(5.0, 1.55, 4.4);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.minDistance = 1.1;
controls.maxDistance = 30;
controls.maxPolarAngle = Math.PI * 0.495;
controls.target.set(0.2, 0.75, 0);
controls.autoRotateSpeed = 0.9;

/* ---------- materials & scene ---------- */
const mats = createMaterials();
const { scene } = createEnvironment(mats, renderer);

/* ---------- vehicle (LOD0 + LOD1) ---------- */
const lod = new THREE.LOD();
lod.name = 'Ariya_LOD';

const car0 = buildCar(mats, { detail: 1, interior: true });
lod.addLevel(car0, 0);

const car1 = buildCar(mats, { detail: 0.5, interior: false });
lod.addLevel(car1, 15);
scene.add(lod);

const tris = car0.userData.triangles;

/* ---------- postprocessing ---------- */
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight), 0.24, 0.55, 0.86
);
composer.addPass(bloom);
composer.addPass(new OutputPass());

/* ============================================================
 *  Camera presets & animated transitions
 * ============================================================ */
const VIEWS = {
  hero:     { pos: [5.0, 1.55, 4.4],   tgt: [0.2, 0.75, 0] },
  front:    { pos: [6.1, 1.2, 0.05],   tgt: [0.6, 0.72, 0] },
  side:     { pos: [0.1, 1.05, 6.5],   tgt: [0, 0.8, 0] },
  rear:     { pos: [-6.1, 1.4, 0.05],  tgt: [-0.6, 0.78, 0] },
  top:      { pos: [0.6, 7.6, 0.8],    tgt: [0, 0.7, 0] },
  wheel:    { pos: [2.7, 0.9, 2.6],    tgt: [1.30, 0.4, 0.72] },
  interior: { pos: [0.02, 1.33, -0.365], tgt: [3.2, 1.02, -0.34] },
};

let transition = null;
function goToView(name) {
  const v = VIEWS[name];
  if (!v) return;
  transition = {
    t: 0,
    dur: 1.15,
    p0: camera.position.clone(),
    p1: new THREE.Vector3(...v.pos),
    t0: controls.target.clone(),
    t1: new THREE.Vector3(...v.tgt),
  };
  controls.enabled = false;
}

/* ============================================================
 *  UI
 * ============================================================ */
const COLORS = [
  { name: 'Fiery Red',     hex: 0xb3121c },
  { name: 'Ceramic White', hex: 0xe9e7e2 },
  { name: 'Gem Black',     hex: 0x0d0f12 },
  { name: 'Boulder Gray',  hex: 0x74777b },
  { name: 'Deep Ocean',    hex: 0x1d4e7e },
  { name: 'Champagne',     hex: 0xc9ae86 },
];
let colorIdx = 0;

const colorRow = document.getElementById('color-row');
COLORS.forEach((c, i) => {
  const el = document.createElement('div');
  el.className = 'swatch' + (i === 0 ? ' active' : '');
  el.title = c.name;
  el.style.background = '#' + c.hex.toString(16).padStart(6, '0');
  el.addEventListener('click', () => {
    colorIdx = i;
    document.querySelectorAll('.swatch').forEach((s, j) => s.classList.toggle('active', j === i));
    mats.setPaintColor(c.hex);
  });
  colorRow.appendChild(el);
});

document.querySelectorAll('[data-view]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-view]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    goToView(btn.dataset.view);
  });
});

const btnRotate = document.getElementById('btn-rotate');
btnRotate.addEventListener('click', () => {
  controls.autoRotate = !controls.autoRotate;
  btnRotate.classList.toggle('active', controls.autoRotate);
});

let lightsOn = true;
const btnLights = document.getElementById('btn-lights');
btnLights.addEventListener('click', () => {
  lightsOn = !lightsOn;
  btnLights.classList.toggle('active', lightsOn);
  setLightsOn(mats, lightsOn);
});

document.getElementById('btn-shot').addEventListener('click', () => {
  composer.render();
  const a = document.createElement('a');
  a.href = renderer.domElement.toDataURL('image/png');
  a.download = `ariya-showcase-${Date.now()}.png`;
  a.click();
});

/* ---------- stats ---------- */
const statsEl = document.getElementById('stats');
let frames = 0, fps = 60, lastFpsT = performance.now();
function updateStats() {
  const info = renderer.info.render;
  statsEl.innerHTML =
    `<span>Triangles <b>${tris.toLocaleString('uk-UA')}</b></span>` +
    `<span>Calls <b>${info.calls}</b></span>` +
    `<span>FPS <b>${fps}</b></span>` +
    `<span>LOD <b>${lod.getCurrentLevel?.() === 0 ? '0 · FULL' : '1 · FAR'}</b></span>` +
    `<span>Paint <b>${COLORS[colorIdx].name}</b></span>`;
}

/* ============================================================
 *  Loop
 * ============================================================ */
const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const dt = clock.getDelta();

  if (transition) {
    transition.t += dt;
    const k = Math.min(transition.t / transition.dur, 1);
    const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; // easeInOutCubic
    camera.position.lerpVectors(transition.p0, transition.p1, e);
    controls.target.lerpVectors(transition.t0, transition.t1, e);
    if (k >= 1) {
      transition = null;
      controls.enabled = true;
    }
  }

  controls.update();
  lod.update(camera);
  composer.render();

  frames++;
  const now = performance.now();
  if (now - lastFpsT > 500) {
    fps = Math.round((frames * 1000) / (now - lastFpsT));
    frames = 0;
    lastFpsT = now;
    updateStats();
  }
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
});

/* start */
setLightsOn(mats, true);
updateStats();
animate();

// hide loader after first frames
setTimeout(() => {
  document.getElementById('loader').classList.add('hidden');
}, 600);
