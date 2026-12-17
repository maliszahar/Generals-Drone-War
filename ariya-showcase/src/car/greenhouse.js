import * as THREE from 'three';
import { buildLoftBuckets, clamp, mix, smoothstep } from '../lib/geom.js';
import {
  yBelt, yRoof, zRoof, yWindshield, zWindshieldEdge,
  yRearGlass, zRearGlassEdge, zSideAt, DIM,
} from './body.js';

/* ============================================================
 *  Greenhouse: windshield / A-pillars / side glass / B-pillars /
 *  roof / C-pillar / rear glass — single morphing ∩-loft
 * ============================================================ */

const FRAME_H = 0.095;   // window-frame / pillar band height

function connAt(x) {
  // connection point where the leg meets the top surface
  if (x > 0.10) return { y: yWindshield(x), z: zWindshieldEdge(x), zone: 'ws' };
  if (x >= -1.05) return { y: yRoof(x) - 0.018, z: zRoof(x), zone: 'roof' };
  return { y: yRearGlass(x), z: zRearGlassEdge(x), zone: 'rg' };
}

function zGlass(x, y) {
  const zS = zSideAt(yBelt(x), x) - 0.014;
  const zR = zRoof(x);
  const t = clamp((y - yBelt(x)) / 0.70, 0, 1);
  return mix(zS, zR, smoothstep(0, 1, t));
}

function greenhouseRing(x) {
  const c = connAt(x);
  const yB = yBelt(x);
  let yGb = Math.min(yB + 0.02, c.y - 0.004);
  let yGt = c.y - FRAME_H;
  // rear door glass ends at the C-pillar: collapse the window behind it
  const rearCap = yGb + (1.55 - yGb) * (1 - smoothstep(-1.05, -1.17, x));
  yGt = Math.min(yGt, rearCap);
  if (yGt < yGb + 0.014) yGt = yGb;
  const ySill = yB - 0.028;
  const zSill = -(zSideAt(yB, x) - 0.016);

  const P = [];
  const push = (y, z) => P.push([y, z]);
  // left leg (negative z)
  push(ySill, zSill);                                            // j0
  push(yGb, -zGlass(x, yGb));                                    // j1
  push(mix(yGb, yGt, 0.5), -zGlass(x, mix(yGb, yGt, 0.5)));      // j2
  push(yGt, -zGlass(x, yGt));                                    // j3
  push(mix(yGt, c.y, 0.55), -mix(zGlass(x, yGt), c.z, 0.55));    // j4
  push(c.y, -c.z);                                               // j5 conn L
  // top across (left -> right), 7 interior points
  const rise = c.zone === 'roof' ? 0.018 : c.zone === 'ws' ? 0.030 : 0.028;
  for (let k = 1; k <= 7; k++) {
    const t = k / 8;
    const z = mix(-c.z, c.z, t);
    const y = c.y + rise * (1 - Math.pow(z / Math.max(c.z, 1e-4), 2));
    push(y, z);
  }
  push(c.y, c.z);                                                // j13 conn R
  push(mix(yGt, c.y, 0.55), mix(zGlass(x, yGt), c.z, 0.55));     // j14
  push(yGt, zGlass(x, yGt));                                     // j15
  push(mix(yGb, yGt, 0.5), zGlass(x, mix(yGb, yGt, 0.5)));       // j16
  push(yGb, zGlass(x, yGb));                                     // j17
  push(ySill, -zSill);                                           // j18
  return { pts: P, zone: c.zone };
}

function buildGreenhouseStations(detail = 1) {
  const bounds = [
    -2.02, -1.90, -1.85, -1.70, -1.55, -1.40, -1.25, -1.12, -1.05, -1.00,
    -0.90, -0.80, -0.70, -0.60, -0.50, -0.42, -0.32, -0.25, -0.18, -0.10,
    0.0, 0.10, 0.16, 0.24, 0.32, 0.42, 0.52, 0.62, 0.70, 0.80, 0.90, 0.98,
  ];
  const critical = new Set([-2.02, -1.12, -1.05, -0.32, -0.18, 0.10, 0.98]);
  const set = new Set();
  for (const b of bounds) {
    if (detail > 0.55 || critical.has(b)) set.add(b);
  }
  const list = [...set].sort((a, b) => a - b);
  const st = 0.05 / Math.max(detail, 0.35);
  for (let i = 0; i < list.length - 1; i++) {
    const lo = list[i], hi = list[i + 1];
    let x = lo + st;
    while (x < hi - 1e-6) {
      set.add(+x.toFixed(5));
      x += st;
    }
  }
  return [...set].sort((a, b) => b - a); // front -> rear
}

function ghMat(i, j, xMid) {
  // sill seal
  if (j === 0 || j === 18) return 'trim';
  // side glass
  const isGlassL = j === 1 || j === 2;
  const isGlassR = j === 16 || j === 17;
  if (isGlassL || isGlassR) {
    if (xMid <= -0.18 && xMid >= -0.32) return 'trim'; // B-pillar
    return 'glassS';
  }
  // frame / pillars
  if (j === 3 || j === 4 || j === 14 || j === 15) return 'trim';
  // top surface
  if (j >= 5 && j <= 13) {
    if (xMid > 0.10) return 'glassW';
    if (xMid >= -1.05) return 'roof';
    return 'glassR';
  }
  return 'trim';
}

function ghPanel(i, j, xMid) {
  const m = ghMat(i, j, xMid);
  if (m === 'glassS') return 'gSide';
  if (m === 'glassW') return 'gWS';
  if (m === 'glassR') return 'gRG';
  return null;
}

export function buildGreenhouse(detail = 1) {
  const xs = buildGreenhouseStations(detail);
  const rows = xs.map((x) => greenhouseRing(x).pts);
  const grid = { xs, rows };
  const { buckets, skipped } = buildLoftBuckets(grid, ghMat, ghPanel, {
    closed: false, gap: 0.0026,
  });

  /* headliner: interior roof surface just under the roof panel */
  const hlRows = [], hlXs = [];
  for (let i = 0; i < xs.length; i++) {
    const x = xs[i];
    if (x <= 0.10 && x >= -1.05) {
      const c = connAt(x);
      const row = [];
      for (let k = 5; k <= 13; k++) {
        const [y, z] = rows[i][k];
        row.push([y - 0.042, z * 0.985]);
      }
      hlRows.push(row);
      hlXs.push(x);
    }
  }
  let headliner = null;
  if (hlRows.length > 2) {
    const { buckets: hb } = buildLoftBuckets(
      { xs: hlXs, rows: hlRows },
      () => 'headliner', () => null, { closed: false, gap: 0 }
    );
    // flip normals to face down/inward
    headliner = hb[0] ? hb[0].geometry : null;
    if (headliner) {
      const idx = headliner.index.array;
      for (let i = 0; i < idx.length; i += 3) {
        const t = idx[i + 1]; idx[i + 1] = idx[i + 2]; idx[i + 2] = t;
      }
      headliner.index.needsUpdate = true;
      headliner.computeVertexNormals();
    }
  }

  return { xs, grid, buckets, headliner, skipped };
}
