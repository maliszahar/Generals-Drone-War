import * as THREE from 'three';

/* ---------------- math helpers ---------------- */
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const mix = (a, b, t) => a + (b - a) * t;
export const smoothstep = (a, b, v) => {
  const t = clamp((v - a) / (b - a || 1e-9), 0, 1);
  return t * t * (3 - 2 * t);
};
export const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

/** piecewise interpolation through control points [[x,v],...] with smoothstep easing */
export function pw(x, pts) {
  if (x <= pts[0][0]) return pts[0][1];
  const n = pts.length;
  if (x >= pts[n - 1][0]) return pts[n - 1][1];
  for (let i = 0; i < n - 1; i++) {
    const [x0, v0] = pts[i];
    const [x1, v1] = pts[i + 1];
    if (x <= x1) return mix(v0, v1, smoothstep(x0, x1, x));
  }
  return pts[n - 1][1];
}

/* ---------------- loft grid ----------------
 * grid = { xs: number[], rows: [[y,z],...] per station }
 * row length m is constant across stations.
 * matFn(i, j, xMid) -> material key for the quad (j -> j+1) at station i
 * panelFn(i, j, xMid) -> panel key | null  (panels get geometric gap shrink)
 */
export function buildLoftBuckets(grid, matFn, panelFn, opts = {}) {
  const { closed = false, gap = 0.0032 } = opts;
  const { xs, rows } = grid;
  const n = xs.length;
  const m = rows[0].length;
  const buckets = new Map();

  const getBucket = (key) => {
    let b = buckets.get(key);
    if (!b) {
      b = { pos: [], uv: [], idx: [], map: new Map(), i0: 1e9, i1: -1e9, j0: 1e9, j1: -1e9 };
      buckets.set(key, b);
    }
    return b;
  };
  const vert = (b, i, j, x, y, z) => {
    const key = i * 10000 + j;
    let li = b.map.get(key);
    if (li === undefined) {
      li = b.pos.length / 3;
      b.map.set(key, li);
      b.pos.push(x, y, z);
      b.uv.push(n > 1 ? i / (n - 1) : 0, closed ? j / m : j / (m - 1));
      if (i < b.i0) b.i0 = i;
      if (i > b.i1) b.i1 = i;
      if (j < b.j0) b.j0 = j;
      if (j > b.j1) b.j1 = j;
    }
    return li;
  };

  const jMax = closed ? m : m - 1;
  const eps = 1e-9;
  let skipped = 0;

  for (let i = 0; i < n - 1; i++) {
    const x0 = xs[i], x1 = xs[i + 1];
    const xMid = (x0 + x1) * 0.5;
    const r0 = rows[i], r1 = rows[i + 1];
    for (let j = 0; j < jMax; j++) {
      const j2 = (j + 1) % m;
      const p00 = [x0, r0[j][0], r0[j][1]];
      const p01 = [x0, r0[j2][0], r0[j2][1]];
      const p10 = [x1, r1[j][0], r1[j][1]];
      const p11 = [x1, r1[j2][0], r1[j2][1]];
      const a1 = triArea(p00, p01, p11);
      const a2 = triArea(p00, p11, p10);
      if (a1 < eps && a2 < eps) { skipped++; continue; }
      const mat = matFn(i, j, xMid);
      if (!mat) { skipped++; continue; }
      const panel = panelFn ? panelFn(i, j, xMid) : null;
      const b = getBucket(`${mat} ${panel || '-'}`);
      b.mat = mat; b.panel = panel;
      const v00 = vert(b, i, j, p00[0], p00[1], p00[2]);
      const v01 = vert(b, i, j2, p01[0], p01[1], p01[2]);
      const v10 = vert(b, i + 1, j, p10[0], p10[1], p10[2]);
      const v11 = vert(b, i + 1, j2, p11[0], p11[1], p11[2]);
      // CCW outward winding for our loop/station orientation
      if (a1 >= eps) b.idx.push(v00, v11, v01);
      if (a2 >= eps) b.idx.push(v00, v10, v11);
    }
  }

  const out = [];
  for (const [key, b] of buckets) {
    if (!b.idx.length) continue;
    if (b.panel && gap > 0) shrinkGridBucket(b, gap);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(b.pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(b.uv, 2));
    g.setIndex(b.idx);
    g.computeVertexNormals();
    out.push({ key, mat: b.mat, panel: b.panel, geometry: g });
  }
  return { buckets: out, skipped };
}

function triArea(a, b, c) {
  const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
  const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
  const cx = uy * vz - uz * vy, cy = uz * vx - ux * vz, cz = ux * vy - uy * vx;
  return Math.sqrt(cx * cx + cy * cy + cz * cz) * 0.5;
}

/** Pull border vertices of a rectangular grid-bucket inward to create real panel gaps. */
function shrinkGridBucket(b, gap) {
  const step = Math.min(gap, 0.0032);
  for (const [key, li] of b.map) {
    const i = Math.floor(key / 10000);
    const j = key % 10000;
    const di = i === b.i0 ? 1 : i === b.i1 ? -1 : 0;
    const dj = j === b.j0 ? 1 : j === b.j1 ? -1 : 0;
    if (!di && !dj) continue;
    const o = li * 3;
    if (di) {
      const nli = b.map.get((i + di) * 10000 + j);
      if (nli !== undefined) {
        const d = b.pos[nli * 3] - b.pos[o];
        if (Math.abs(d) > 1e-6) b.pos[o] += Math.sign(d) * Math.min(step, Math.abs(d) * 0.45);
      }
    }
    if (dj) {
      const nli = b.map.get(i * 10000 + (j + dj));
      if (nli !== undefined) {
        const dy = b.pos[nli * 3 + 1] - b.pos[o + 1];
        const dz = b.pos[nli * 3 + 2] - b.pos[o + 2];
        const dist = Math.hypot(dy, dz);
        if (dist > 1e-6) {
          const f = Math.min(step, dist * 0.45) / dist;
          b.pos[o + 1] += dy * f;
          b.pos[o + 2] += dz * f;
        }
      }
    }
  }
}

/* ---------------- dark inner shell (gap backing + door-edge depth) ---------------- */
export function buildShell(grid, offset = 0.014) {
  const { xs, rows } = grid;
  const n = xs.length, m = rows[0].length;
  const pos = [], uv = [], idx = [];
  const eps = 1e-9;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      pos.push(xs[i], rows[i][j][0], rows[i][j][1]);
      uv.push(n > 1 ? i / (n - 1) : 0, j / m);
    }
  }
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < m; j++) {
      const j2 = (j + 1) % m;
      const p00 = [xs[i], rows[i][j][0], rows[i][j][1]];
      const p01 = [xs[i], rows[i][j2][0], rows[i][j2][1]];
      const p10 = [xs[i + 1], rows[i + 1][j][0], rows[i + 1][j][1]];
      const p11 = [xs[i + 1], rows[i + 1][j2][0], rows[i + 1][j2][1]];
      if (triArea(p00, p01, p11) < eps && triArea(p00, p11, p10) < eps) continue;
      const a = i * m + j, bq = i * m + j2, c = (i + 1) * m + j, d = (i + 1) * m + j2;
      idx.push(a, d, bq, a, c, d);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  const p = g.attributes.position, nn = g.attributes.normal;
  for (let i = 0; i < p.count; i++) {
    p.setXYZ(i, p.getX(i) - nn.getX(i) * offset, p.getY(i) - nn.getY(i) * offset, p.getZ(i) - nn.getZ(i) * offset);
  }
  p.needsUpdate = true;
  g.computeVertexNormals();
  return g;
}

/* ---------------- end cap (front / rear face) ----------------
 * ring: array of [y,z] (loop points of the last station), x: plane position
 * dir: +1 front (faces +x), -1 rear
 * classifyFn(y, z, x) -> material key
 */
export function buildCap(ring, x, dir, classifyFn, opts = {}) {
  const { gap = 0.0032, dome = 0.016, segmentsMid = 0.55 } = opts;
  let yMin = 1e9, yMax = -1e9;
  for (const [y] of ring) { yMin = Math.min(yMin, y); yMax = Math.max(yMax, y); }
  const yC = (yMin + yMax) * 0.5;
  const buckets = new Map();
  const m = ring.length;

  const ringPts = ring.map(([y, z]) => [x, y, z]);
  const midPts = ring.map(([y, z]) => [
    x + dir * dome * Math.sin(segmentsMid * Math.PI * 0.5),
    mix(y, yC, segmentsMid),
    mix(z, 0, segmentsMid),
  ]);
  const center = [x + dir * dome, yC, 0];

  const getB = (mat) => {
    let b = buckets.get(mat);
    if (!b) { b = { mat, pos: [], uv: [], idx: [], ringIdx: [] }; buckets.set(mat, b); }
    return b;
  };
  const uvOf = (p) => [clamp((p[2] / 0.95) * 0.5 + 0.5, 0, 1), clamp((p[1] - yMin) / (yMax - yMin), 0, 1)];
  const pushVert = (b, p) => {
    b.pos.push(p[0], p[1], p[2]);
    const u = uvOf(p);
    b.uv.push(u[0], u[1]);
    return b.pos.length / 3 - 1;
  };

  const tri = (pA, pB, pC) => {
    const cy = (pA[1] + pB[1] + pC[1]) / 3;
    const cz = (pA[2] + pB[2] + pC[2]) / 3;
    const cx = (pA[0] + pB[0] + pC[0]) / 3;
    const mat = classifyFn(cy, cz, cx);
    const b = getB(mat);
    const ia = pushVert(b, pA), ib = pushVert(b, pB), ic = pushVert(b, pC);
    if (dir > 0) b.idx.push(ia, ic, ib); else b.idx.push(ia, ib, ic);
    for (const [p, id] of [[pA, ia], [pB, ib], [pC, ic]]) {
      if (Math.abs(p[0] - x) < 1e-9) b.ringIdx.push(id);
    }
  };
  for (let j = 0; j < m; j++) {
    const j2 = (j + 1) % m;
    tri(ringPts[j], ringPts[j2], midPts[j2]);
    tri(ringPts[j], midPts[j2], midPts[j]);
    tri(midPts[j], midPts[j2], center);
  }

  const out = [];
  for (const [key, b] of buckets) {
    if (!b.idx.length) continue;
    if (gap > 0) {
      const seen = new Set();
      for (const id of b.ringIdx) {
        if (seen.has(id)) continue;
        seen.add(id);
        const o = id * 3;
        const dy = yC - b.pos[o + 1];
        const dz = 0 - b.pos[o + 2];
        const dist = Math.hypot(dy, dz) || 1;
        const f = Math.min(gap, dist * 0.3) / dist;
        b.pos[o + 1] += dy * f;
        b.pos[o + 2] += dz * f;
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(b.pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(b.uv, 2));
    g.setIndex(b.idx);
    g.computeVertexNormals();
    out.push({ key, mat: b.mat, geometry: g });
  }
  return out;
}

/* ---------------- misc geometry builders ---------------- */

/** rounded box: subdivided box pushed onto a rounded-shell shape */
export function roundedBox(w, h, d, r, seg = 3) {
  r = Math.min(r, w / 2, h / 2, d / 2);
  const g = new THREE.BoxGeometry(w, h, d, seg, seg, seg);
  const p = g.attributes.position;
  const hw = w / 2 - r, hh = h / 2 - r, hd = d / 2 - r;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const cx = clamp(v.x, -hw, hw), cy = clamp(v.y, -hh, hh), cz = clamp(v.z, -hd, hd);
    const dx = v.x - cx, dy = v.y - cy, dz = v.z - cz;
    const len = Math.hypot(dx, dy, dz);
    if (len > 1e-9) {
      const s = r / len;
      p.setXYZ(i, cx + dx * s, cy + dy * s, cz + dz * s);
    }
  }
  g.computeVertexNormals();
  return g;
}

/** tube following a 3D polyline */
export function tubeAlong(points, radius, radialSeg = 8, closed = false) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), closed);
  return new THREE.TubeGeometry(curve, Math.max(8, points.length * 6), radius, radialSeg, closed);
}

/** lathe from profile [[r, y], ...] around Y axis */
export function lathe(profile, segments = 48) {
  const pts = profile.map(([r, y]) => new THREE.Vector2(Math.max(r, 1e-5), y));
  return new THREE.LatheGeometry(pts, segments);
}
