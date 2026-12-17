/**
 * Geometry QC — run with: node scripts/qc.mjs
 * Builds body/greenhouse/wheel geometry in Node (no DOM) and validates:
 * NaNs, bounding boxes, triangle counts, degenerate quads.
 */
import * as THREE from 'three';
import { buildBody } from '../src/car/body.js';
import { buildGreenhouse } from '../src/car/greenhouse.js';
import { setRimMaterials, buildWheel } from '../src/car/wheels.js';

let fail = 0;
const ok = (cond, msg) => {
  console.log(`${cond ? '  ✓' : '  ✗ FAIL'} ${msg}`);
  if (!cond) fail++;
};

function scanBuckets(buckets, label) {
  let tris = 0, nan = 0, min = [1e9, 1e9, 1e9], max = [-1e9, -1e9, -1e9];
  for (const b of buckets) {
    const g = b.geometry;
    tris += g.index.count / 3;
    const p = g.attributes.position.array;
    for (let i = 0; i < p.length; i++) {
      if (!Number.isFinite(p[i])) nan++;
      const ax = i % 3;
      if (p[i] < min[ax]) min[ax] = p[i];
      if (p[i] > max[ax]) max[ax] = p[i];
    }
    if (!g.attributes.normal) { console.log(`    ! no normals: ${b.key}`); }
  }
  console.log(`  [${label}] buckets=${buckets.length} tris=${Math.round(tris)} nan=${nan}`);
  console.log(`    bbox x[${min[0].toFixed(3)}, ${max[0].toFixed(3)}] y[${min[1].toFixed(3)}, ${max[1].toFixed(3)}] z[${min[2].toFixed(3)}, ${max[2].toFixed(3)}]`);
  return { tris, nan, min, max };
}

console.log('— body —');
const body = buildBody(1);
const bs = scanBuckets([...body.buckets, { key: 'shell', geometry: body.shell }], 'body');
ok(bs.nan === 0, 'body has no NaN');
ok(bs.max[0] > 2.3 && bs.min[0] < -2.3, 'body length ≈ 4.73');
ok(bs.max[1] > 0.95 && bs.max[1] < 1.1 && bs.min[1] > 0.1, 'body height in range (beltline/deck)');
ok(bs.max[2] > 0.85 && bs.min[2] < -0.85, 'body width ≈ 1.85');
ok(body.skipped < 6000, `degenerate quads skipped: ${body.skipped}`);
console.log('  front cap buckets:', body.frontCap.map((b) => b.mat).join(', '));
console.log('  rear cap buckets:', body.rearCap.map((b) => b.mat).join(', '));
ok(body.frontCap.length >= 1, 'front cap built');
ok(body.rearCap.length >= 1, 'rear cap built');

const fc = scanBuckets(body.frontCap, 'frontCap');
const rc = scanBuckets(body.rearCap, 'rearCap');
ok(fc.nan === 0 && rc.nan === 0, 'caps have no NaN');

console.log('— greenhouse —');
const gh = buildGreenhouse(1);
const gs = scanBuckets(gh.buckets, 'greenhouse');
ok(gs.nan === 0, 'greenhouse has no NaN');
ok(gs.max[1] > 1.6, 'roof reaches full height');
ok(gh.buckets.some((b) => b.mat === 'glassW'), 'windshield glass present');
ok(gh.buckets.some((b) => b.mat === 'glassS'), 'side glass present');
ok(gh.buckets.some((b) => b.mat === 'glassR'), 'rear glass present');
ok(gh.buckets.some((b) => b.mat === 'roof'), 'roof panel present');
ok(gh.buckets.some((b) => b.mat === 'trim'), 'pillars/frame present');
if (gh.headliner) console.log('  headliner tris:', gh.headliner.index.count / 3);

console.log('— wheels —');
setRimMaterials({
  tire: new THREE.MeshStandardMaterial(),
  dark: new THREE.MeshStandardMaterial(),
  alloy: new THREE.MeshStandardMaterial(),
  chromeRing: new THREE.MeshStandardMaterial(),
  lug: new THREE.MeshStandardMaterial(),
  disc: new THREE.MeshStandardMaterial(),
  caliper: new THREE.MeshStandardMaterial(),
});
const wheel = buildWheel(1, 1);
let wTris = 0, wNan = 0;
wheel.traverse((o) => {
  if (o.isMesh) {
    wTris += o.geometry.index.count / 3;
    const p = o.geometry.attributes.position.array;
    for (let i = 0; i < p.length; i++) if (!Number.isFinite(p[i])) wNan++;
  }
});
console.log(`  wheel tris=${wTris} nan=${wNan}`);
ok(wNan === 0, 'wheel has no NaN');
const box = new THREE.Box3().setFromObject(wheel);
const size = new THREE.Vector3();
box.getSize(size);
console.log(`  tire diameter≈ ${(size.y).toFixed(3)} m (expect ~0.74), width≈ ${(size.z).toFixed(3)} m (expect ~0.26)`);
ok(Math.abs(size.y - 0.74) < 0.03, 'tire diameter correct');
ok(size.z > 0.23 && size.z < 0.30, 'tire width correct');

console.log('— LOD1 body (detail 0.5) —');
const b2 = buildBody(0.5);
const b2s = scanBuckets(b2.buckets, 'body-lod1');
ok(b2s.nan === 0, 'LOD1 body has no NaN');
ok(b2s.tris < bs.tris * 0.7, 'LOD1 is lighter than LOD0');

console.log(fail === 0 ? '\nALL CHECKS PASSED' : `\n${fail} CHECK(S) FAILED`);
process.exit(fail === 0 ? 0 : 1);
