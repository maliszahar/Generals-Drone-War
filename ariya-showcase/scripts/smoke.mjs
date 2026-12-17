/**
 * Smoke test: executes materials + full car assembly in Node with a mocked
 * canvas 2D context (no WebGL), catching runtime errors before the browser.
 * Run: node scripts/smoke.mjs
 */
import * as THREE from 'three';

/* ---------- minimal DOM mocks ---------- */
class MockGradient { addColorStop() {} }
class MockCtx {
  constructor(canvas) {
    this.canvas = canvas;
    this.fillStyle = '#000'; this.strokeStyle = '#000'; this.lineWidth = 1;
    this.font = '10px sans-serif'; this.textAlign = 'left'; this.textBaseline = 'alphabetic';
    this.imageSmoothingEnabled = true; this.globalAlpha = 1;
    this.lineCap = 'butt'; this.lineJoin = 'miter';
  }
  getImageData(x, y, w, h) {
    return { data: new Uint8ClampedArray(Math.max(1, w * h * 4)).fill(120), width: w, height: h };
  }
  putImageData() {}
  createImageData(w, h) {
    return { data: new Uint8ClampedArray(Math.max(1, w * h * 4)), width: w, height: h };
  }
  measureText(s) { return { width: (s?.length || 1) * 9 }; }
  createRadialGradient() { return new MockGradient(); }
  createLinearGradient() { return new MockGradient(); }
  createPattern() { return null; }
}
const noops = [
  'fillRect', 'clearRect', 'strokeRect', 'beginPath', 'moveTo', 'lineTo',
  'bezierCurveTo', 'quadraticCurveTo', 'arc', 'arcTo', 'ellipse', 'closePath',
  'fill', 'stroke', 'clip', 'save', 'restore', 'translate', 'rotate', 'scale',
  'setTransform', 'resetTransform', 'transform', 'drawImage', 'fillText',
  'strokeText', 'rect', 'putImageData', 'setLineDash', 'getLineDash',
];
for (const n of noops) MockCtx.prototype[n] = function () {};

globalThis.document = {
  createElement(tag) {
    if (tag === 'canvas') {
      const c = { width: 300, height: 150, getContext: (t) => (t === '2d' ? new MockCtx(c) : null) };
      return c;
    }
    if (tag === 'a') return { click() {}, set href(v) {}, get href() { return ''; }, set download(v) {}, get download() { return ''; } };
    return {};
  },
  getElementById: () => null,
  body: {},
};
globalThis.window = { innerWidth: 1280, innerHeight: 720, devicePixelRatio: 1, addEventListener() {} };
globalThis.HTMLCanvasElement = function () {};
globalThis.Image = function () {};
globalThis.self = globalThis;

/* ---------- run the real pipeline ---------- */
let fail = 0;
const ok = (c, m) => { console.log(`${c ? '  ✓' : '  ✗ FAIL'} ${m}`); if (!c) fail++; };

const { createMaterials } = await import('../src/materials.js');
const { buildCar } = await import('../src/car/assemble.js');
const { setLightsOn } = await import('../src/car/lights.js');

console.log('— createMaterials —');
let mats;
try {
  mats = createMaterials();
  ok(true, 'materials created');
} catch (e) {
  console.error(e);
  ok(false, 'materials created');
  process.exit(1);
}
const matKeys = ['paint', 'capPaint', 'capBlack', 'band', 'under', 'trim', 'interior',
  'glassW', 'glassS', 'glassR', 'roofPaint', 'headliner', 'chrome', 'plate',
  'tire', 'rimAlloy', 'rimDark', 'rimDisc', 'rimCaliper', 'rimLug',
  'lensClear', 'housingDark', 'reflector', 'ledWhite', 'drlWhite', 'ledAmber',
  'tailRed', 'tailDark', 'leather', 'plasticMatte', 'plasticGloss', 'wood',
  'screen', 'ambientBlue', 'copperAccent', 'blackTrim', 'badgeDark', 'ground', 'bgTex'];
for (const k of matKeys) {
  if (!mats[k]) { ok(false, `material missing: ${k}`); }
}
ok(matKeys.every((k) => mats[k]), 'all expected materials present');
ok(typeof mats.setPaintColor === 'function', 'setPaintColor exposed');
try { mats.setPaintColor(0x1d4e7e); ok(true, 'setPaintColor works'); }
catch (e) { ok(false, 'setPaintColor works: ' + e.message); }

console.log('— buildCar (LOD0) —');
let car;
try {
  car = buildCar(mats, { detail: 1, interior: true });
  ok(true, 'LOD0 built');
} catch (e) {
  console.error(e);
  ok(false, 'LOD0 built');
  process.exit(1);
}
let meshes = 0, tris = 0, nan = 0, badMat = 0;
const box = new THREE.Box3();
car.updateMatrixWorld(true);
car.traverse((o) => {
  if (!o.isMesh) return;
  meshes++;
  const g = o.geometry;
  if (g.index) tris += g.index.count / 3;
  const p = g.attributes.position.array;
  for (let i = 0; i < p.length; i++) if (!Number.isFinite(p[i])) nan++;
  const matOk = Array.isArray(o.material)
    ? o.material.length > 0 && o.material.every((m) => m && m.isMaterial)
    : !!(o.material && o.material.isMaterial);
  if (!matOk) badMat++;
  if (!g.attributes.uv) console.log('    ! missing uv:', o.name);
  if (!g.attributes.normal) console.log('    ! missing normal:', o.name);
  box.expandByObject(o);
});
console.log(`  meshes=${meshes} tris=${Math.round(tris)} nan=${nan}`);
console.log(`  bbox x[${box.min.x.toFixed(2)},${box.max.x.toFixed(2)}] y[${box.min.y.toFixed(2)},${box.max.y.toFixed(2)}] z[${box.min.z.toFixed(2)},${box.max.z.toFixed(2)}]`);
ok(nan === 0, 'no NaN in any mesh');
ok(badMat === 0, 'every mesh has a THREE material');
ok(meshes > 60, `rich scene graph (${meshes} meshes)`);
ok(tris > 30000, `LOD0 triangle count ${Math.round(tris)} > 30k`);
ok(box.max.x > 2.3 && box.min.x < -2.3, 'vehicle length present');
ok(box.max.y > 1.5 && box.max.y < 1.8, 'vehicle height ~1.66 (with fin)');
ok(box.max.z > 0.95, 'mirrors extend width');
ok(box.min.y >= -0.01, 'nothing below ground');
// wheels present
let wheels = 0;
car.traverse((o) => { if (o.name === 'wheel') wheels++; });
ok(wheels === 4, `4 wheels (${wheels})`);
// interior present
let interior = 0;
car.traverse((o) => { if (o.name === 'ariya_interior') interior++; });
ok(interior === 1, 'interior group present');

console.log('— buildCar (LOD1) —');
try {
  const car1 = buildCar(mats, { detail: 0.5, interior: false });
  let t1 = 0;
  car1.traverse((o) => { if (o.isMesh && o.geometry.index) t1 += o.geometry.index.count / 3; });
  console.log(`  LOD1 tris=${Math.round(t1)}`);
  ok(t1 < tris * 0.6, 'LOD1 lighter than 60% of LOD0');
  ok(true, 'LOD1 built');
} catch (e) {
  console.error(e);
  ok(false, 'LOD1 built');
}

console.log('— setLightsOn —');
try { setLightsOn(mats, true); setLightsOn(mats, false); setLightsOn(mats, true); ok(true, 'toggle works'); }
catch (e) { ok(false, 'toggle: ' + e.message); }

console.log(fail === 0 ? '\nSMOKE PASSED' : `\n${fail} FAILED`);
process.exit(fail ? 1 : 0);
