import * as THREE from 'three';
import { pw, mix, smoothstep, clamp, buildLoftBuckets, buildShell, buildCap, roundedBox, tubeAlong } from '../lib/geom.js';

/* ============================================================
 *  NISSAN ARIYA — exterior body shell
 *  Lofted cross-section construction with morphing ring:
 *   - closed top (hood / deck / fascia)
 *   - open "tub" (cabin: door tops, inner walls, interior floor)
 *  + geometric panel-gap shrink per body panel
 * ============================================================ */

export const DIM = {
  halfL: 2.3655,      // length 4.731
  halfW: 0.925,       // width 1.85
  height: 1.655,
  axleF: 1.3875,      // wheelbase 2.775
  axleR: -1.3875,
  wheelZ: 0.7925,     // track 1.585
  tireR: 0.3685,      // 255/45R20
  tireW: 0.255,
  rimR: 0.254,
  floorY: 0.145,
  intFloorY: 0.33,
  rockerY: 0.155,
  archTop: 0.805,
  archR: 0.53,
  beltFront: 0.935,
};

/* ---------- profile functions (meters) ---------- */

export function zSide(x) {
  return pw(x, [
    [-2.3655, 0.795], [-2.30, 0.848], [-2.16, 0.888], [-1.95, 0.913],
    [-1.3875, 0.925], [-0.55, 0.917], [0.1, 0.914], [0.7, 0.917],
    [1.3875, 0.925], [1.8, 0.9225], [2.02, 0.912], [2.16, 0.894],
    [2.28, 0.860], [2.3655, 0.795],
  ]);
}

export function yFloor(x) {
  return pw(x, [
    [-2.3655, 0.205], [-2.26, 0.185], [-2.12, 0.150],
    [2.06, 0.150], [2.22, 0.178], [2.32, 0.215], [2.3655, 0.240],
  ]);
}

export function zFloor(x) {
  return pw(x, [
    [-2.3655, 0.775], [-2.30, 0.740], [-2.16, 0.660], [-2.05, 0.615],
    [2.04, 0.615], [2.18, 0.665], [2.30, 0.735], [2.3655, 0.775],
  ]);
}

/** arch opening line: rocker outside wheel arches, arc over them */
export function archY(x) {
  const d = Math.min(Math.abs(x - DIM.axleF), Math.abs(x - DIM.axleR));
  if (d >= DIM.archR) return DIM.rockerY;
  const t = d / DIM.archR;
  return DIM.rockerY + (DIM.archTop - DIM.rockerY) * Math.sqrt(Math.max(0, 1 - t * t));
}

export function yBelt(x) {
  return pw(x, [
    [-2.02, 1.018], [-1.75, 1.015], [-1.4, 1.000], [-1.0, 0.975],
    [-0.4, 0.945], [0.2, 0.930], [0.6, 0.930], [0.98, 0.935],
  ]);
}

export function yRoof(x) { // center-line crown height
  return pw(x, [
    [-1.16, 1.585], [-1.05, 1.612], [-0.8, 1.645], [-0.45, 1.655],
    [-0.15, 1.640], [0.10, 1.578], [0.16, 1.545],
  ]);
}
export function zRoof(x) {
  return pw(x, [
    [-1.16, 0.700], [-1.05, 0.722], [-0.6, 0.742], [-0.15, 0.745], [0.10, 0.735], [0.16, 0.728],
  ]);
}

/* windshield: y at station x (rake curve) + edge width */
export function yWindshield(x) {
  return pw(x, [
    [0.10, 1.578], [0.25, 1.500], [0.5, 1.330], [0.75, 1.140], [0.98, 0.935],
  ]);
}
export function zWindshieldEdge(x) {
  const t = smoothstep(0.98, 0.10, x); // 0 at cowl, 1 at header
  return mix(0.842, 0.735, Math.pow(t, 0.85));
}

/* rear glass (pw needs ascending x) */
export function yRearGlass(x) {
  return pw(x, [
    [-2.02, 1.018], [-1.85, 1.175], [-1.6, 1.375], [-1.3, 1.520], [-1.05, 1.612],
  ]);
}
export function zRearGlassEdge(x) {
  const t = smoothstep(-1.05, -2.02, x);
  return mix(0.722, 0.800, t);
}

/* hood / deck top surface */
export function yHoodC(x) {
  return pw(x, [
    [0.55, 0.958], [0.98, 0.952], [1.4, 0.928], [1.9, 0.897],
    [2.1, 0.882], [2.24, 0.870], [2.3655, 0.858],
  ]);
}
export function zHood(x) {
  return pw(x, [
    [0.55, 0.802], [1.4, 0.796], [1.9, 0.782], [2.1, 0.768],
    [2.24, 0.762], [2.3655, 0.757],
  ]);
}
const HOOD_CROWN = 0.022;

/* rear top (parcel shelf -> deck -> rear fascia top edge), ascending x */
export function yRearTop(x) {
  return pw(x, [
    [-2.3655, 0.975], [-2.30, 0.992], [-2.20, 1.005], [-2.10, 1.010],
    [-1.98, 0.995], [-1.70, 0.985], [-1.55, 0.98],
  ]);
}
export function zRearTop(x) {
  return pw(x, [
    [-2.3655, 0.775], [-2.24, 0.795], [-2.10, 0.810], [-1.98, 0.822], [-1.55, 0.845],
  ]);
}

/** z of the side surface at its upper edge (hood edge / beltline rim) */
function tumbleTargetZ(x) {
  const s = tubS(x);
  const zBelt = zSide(x) - 0.043;
  return mix(topEdgeBaseZ(x), zBelt, s);
}

/** side surface half-width at height y (tumblehome + cladding bulge) */
export function zSideAt(y, x) {
  const zs = zSide(x);
  const edge = sideEdgeY(x); // upper edge of side surface at this station
  if (y <= 0.70) {
    // slight cladding bulge low down
    const bulge = 0.006 * (1 - smoothstep(0.42, 0.58, y)) * smoothstep(DIM.rockerY, 0.30, y);
    return zs + bulge;
  }
  const t = clamp((y - 0.70) / Math.max(0.05, edge - 0.70), 0, 1);
  return mix(zs, tumbleTargetZ(x), t * t * (0.6 + 0.4 * t));
}

/** upper edge of the exterior side surface (beltline rim or top edge) */
export function yHoodEdge(x) {
  return yHoodC(x) - HOOD_CROWN;
}
function topEdgeBaseY(x) { return x < -0.5 ? yRearTop(x) : yHoodEdge(x); }
function topEdgeBaseZ(x) { return x < -0.5 ? zRearTop(x) : zHood(x); }
export function sideEdgeY(x) {
  const s = tubS(x);
  return mix(topEdgeBaseY(x), yBelt(x), s);
}
export function sideEdgeZ(x) {
  return tumbleTargetZ(x);
}

/** tub morph factor: 1 = open cabin, 0 = closed top */
export function tubS(x) {
  const front = 1 - smoothstep(0.78, 0.97, x);   // 1 behind cowl, 0 on hood
  const rear = smoothstep(-1.72, -1.50, x);      // 1 ahead of rear bulkhead, 0 on deck
  return clamp(front * rear, 0, 1);
}

/* ---------- cross-section ring ---------- */
const N_TOP = 13;

export function bodyRing(x) {
  const P = [];          // [y, z]
  const segs = {};       // name -> [startIdx, endIdx] (inclusive)
  const s = tubS(x);
  const yf = yFloor(x);
  const zFl = zFloor(x);
  const zWell = 0.63;
  const arch = archY(x);
  const inArch = arch > DIM.rockerY + 0.004;
  const yWell = inArch ? arch : yf;
  const yBot = inArch ? arch : Math.max(DIM.rockerY, yf + 0.008); // outer lower edge (arch line / rocker)
  const bandTop = Math.max(inArch ? arch + 0.055 : 0, inArch ? arch + 0.055 : 0.44);
  const yEdge = sideEdgeY(x);
  const zEdge = sideEdgeZ(x);
  const zIn = Math.max(0.70, zEdge - 0.072);             // inner door wall
  const intF = DIM.intFloorY;
  const push = (y, z) => P.push([y, z]);

  // ---- right half, bottom -> up ----
  segs.center = [0, 0];
  push(yf + 0.010, 0);                                    // j0 bottom center (crowned floor)
  segs.underR = [1, 0];
  push(yf + 0.004, zFl * 0.55);
  push(yf, zFl);
  push(yf, zWell);
  push(yWell, zWell);
  push(yf, (zWell + zSide(x)) * 0.5);
  push(yBot, zSideAt(Math.max(yBot, DIM.rockerY), x));    // j6 outer lower edge
  segs.underR[1] = 6;
  segs.bandR = [7, 0];
  const bT = (v) => mix(yBot, bandTop, v);
  const zBand = (yy) => zSideAt(yy, x);
  push(bT(0.35), zBand(bT(0.35)));
  push(bT(0.72), zBand(bT(0.72)));
  push(bandTop, zBand(bandTop));                          // j9
  segs.bandR[1] = 9;
  segs.sideR = [10, 0];
  for (const t of [0.30, 0.58, 0.84, 1.0]) {
    const yy = mix(bandTop, yEdge, t);
    push(yy, zSideAt(yy, x));                             // j10..13 (j13 = upper edge)
  }
  segs.sideR[1] = 13;

  // ---- top path right -> left (13 pts) ----
  segs.top = [14, 0];
  const zh = zHood(x);
  const yHC = yHoodC(x);
  for (let k = 0; k < N_TOP; k++) {
    const tHood = k / (N_TOP - 1);
    const zH = zh * 0.93 * Math.cos(Math.PI * tHood);
    const yH = yHC - HOOD_CROWN * Math.pow(zH / Math.max(zh, 1e-4), 2);
    // tub configuration
    let yT, zT;
    if (k === 0) { yT = yBelt(x); zT = zIn; }
    else if (k === 1) { yT = yBelt(x) - 0.26; zT = zIn; }
    else if (k === 2) { yT = mix(yBelt(x) - 0.26, intF + 0.24, 0.5); zT = zIn - 0.008; }
    else if (k === 3) { yT = intF + 0.24; zT = zIn - 0.010; }
    else if (k === 4) { yT = intF; zT = zIn - 0.055; }
    else if (k === 5) { yT = intF; zT = (zIn - 0.055) * 0.55; }
    else if (k === 6) { yT = intF; zT = 0; }
    else if (k === 7) { yT = intF; zT = -(zIn - 0.055) * 0.55; }
    else if (k === 8) { yT = intF; zT = -(zIn - 0.055); }
    else if (k === 9) { yT = intF + 0.24; zT = -(zIn - 0.010); }
    else if (k === 10) { yT = mix(yBelt(x) - 0.26, intF + 0.24, 0.5); zT = -(zIn - 0.008); }
    else if (k === 11) { yT = yBelt(x) - 0.26; zT = -zIn; }
    else { yT = yBelt(x); zT = -zIn; }
    push(mix(yH, yT, s), mix(zH, zT, s));
  }
  segs.top[1] = 14 + N_TOP - 1;                           // j26

  // ---- left half mirrored down ----
  segs.sideL = [27, 0];
  push(yEdge, -zEdge);                                    // j27 left upper edge
  for (const t of [0.84, 0.58, 0.30]) {
    const yy = mix(bandTop, yEdge, t);
    push(yy, -zSideAt(yy, x));                            // j28..30
  }
  push(bandTop, -zBand(bandTop));                         // j31
  segs.sideL[1] = 31;
  segs.bandL = [32, 0];
  push(bT(0.72), -zBand(bT(0.72)));
  push(bT(0.35), -zBand(bT(0.35)));
  push(yBot, -zSideAt(Math.max(yBot, DIM.rockerY), x));   // j34
  segs.bandL[1] = 34;
  segs.underL = [35, 0];
  push(yWell - 0.006, -(zWell + zSide(x)) * 0.5);
  push(yWell, -zWell);
  push(yf, -zWell);
  push(yf, -zFl);
  push(yf + 0.004, -zFl * 0.55);                          // j39 -> wraps to center
  segs.underL[1] = 39;

  return { pts: P, segs, s, m: P.length };
}

/* ---------- stations ---------- */
function buildStations(detail = 1) {
  const bounds = [
    -2.3655, -2.345, -2.30, -2.24, -2.16, -2.10, -2.02, -2.00,
    -1.9175, -1.90, -1.80, -1.72, -1.60, -1.55, -1.50, -1.40, -1.30, -1.20,
    -1.12, -1.05, -0.95, -0.8575, -0.80, -0.60, -0.40, -0.32, -0.18, -0.10,
    0.10, 0.30, 0.50, 0.62, 0.70, 0.78, 0.82, 0.8575, 0.90, 0.97, 0.98,
    1.10, 1.25, 1.3875, 1.55, 1.70, 1.86, 1.9075, 1.9175, 2.00, 2.06, 2.10,
    2.16, 2.22, 2.28, 2.345, 2.3655,
  ];
  // stations that must exist for panel gaps / material boundaries
  const critical = new Set([
    -2.3655, -2.16, -2.02, -2.00, -1.9175, -1.72, -1.55, -1.50, -1.12,
    -1.05, -0.8575, -0.32, -0.18, DIM.axleR, 0.10, 0.78, 0.82, 0.8575,
    0.97, 0.98, DIM.axleF, 1.9175, 2.10, 2.16, 2.3655,
  ]);
  const set = new Set();
  for (const b of bounds) {
    if (detail > 0.55 || critical.has(b)) set.add(b);
  }
  const list = [...set].sort((a, b) => a - b);
  const scale = 1 / Math.max(detail, 0.35);
  const step = (x) => {
    if (x > 2.05 || x < -2.10) return 0.035 * scale;         // fascia curvature
    if (Math.abs(x - DIM.axleF) < 0.62 || Math.abs(x - DIM.axleR) < 0.62) return 0.042 * scale; // arches
    if (x > 0.75 && x < 1.05) return 0.040 * scale;           // cowl
    if (x < -1.45 && x > -1.8) return 0.05 * scale;           // rear bulkhead
    return 0.068 * scale;
  };
  for (let i = 0; i < list.length - 1; i++) {
    const lo = list[i], hi = list[i + 1];
    const st = step((lo + hi) / 2);
    let x = lo + st;
    while (x < hi - 1e-6) {
      set.add(+x.toFixed(5));
      x += st;
    }
  }
  return [...set].sort((a, b) => a - b);
}

/* ---------- material / panel classification ---------- */
function bodyMat(i, j, xMid) {
  const r = bodyRingMeta;
  if (j >= 0 && j <= 5) return 'under';
  if (j >= 6 && j <= 8) return 'band';
  if (j === 9 || j === 10 || j === 11 || j === 12) return 'paint';       // side R quads j9..12? -> corrected below
  if (j === 13 || j === 26) return tubS(xMid) > 0.5 ? 'trim' : 'paint';  // edge -> top p0
  if (j >= 14 && j <= 25) {
    // top interior
    if (xMid > 0.80 && xMid < 0.965) return 'trim';          // cowl
    if (xMid < -1.58 && xMid > -2.00) return 'interior';     // parcel shelf under rear glass
    return tubS(xMid) > 0.5 ? 'interior' : 'paint';
  }
  if (j >= 27 && j <= 30) return 'paint';                    // side L quads j27..30 (incl edge quad)
  if (j === 31 || j === 32 || j === 33) return 'band';
  if (j >= 34 && j <= 39) return 'under';
  return 'paint';
}
let bodyRingMeta = null;

function bodyPanel(i, j, xMid) {
  const isSide = (j >= 9 && j <= 12) || (j >= 27 && j <= 30);
  const isTop = (j >= 13 && j <= 26);
  const isPaint = bodyMat(i, j, xMid) === 'paint';
  if (!isPaint) return null;
  if (isSide || (j === 13 || j === 26)) {
    // side panels & hood-edge quads belong to side paneling
    if (xMid > 2.10) return 'F_BUMPER';
    if (xMid < -2.16) return 'R_BUMPER';
    if (xMid > 0.82) return 'FENDER_F';
    if (xMid > -0.18) return 'DOOR_F';
    if (xMid > -1.12) return 'DOOR_R';
    return 'QUARTER';
  }
  if (isTop) {
    if (xMid > 2.10) return 'F_BUMPER';
    if (xMid < -2.16) return 'R_BUMPER';
    if (xMid > 0.97) return 'HOOD';
    if (xMid < -2.00) return 'TAILGATE';
    return null; // cowl / firewall / shelf — continuous
  }
  return null;
}

/* ---------- main builder ---------- */
export function buildBody(detail = 1) {
  const xs = buildStations(detail);
  const rows = [];
  let meta = null;
  for (const x of xs) {
    const ring = bodyRing(x);
    if (!meta) { meta = ring.segs; bodyRingMeta = meta; }
    rows.push(ring.pts);
  }
  const grid = { xs, rows };
  const { buckets, skipped } = buildLoftBuckets(grid, bodyMat, bodyPanel, { closed: true, gap: 0.0032 });

  // dark inner shell (gap backing)
  const shell = buildShell(grid, 0.015);

  /* ---- front / rear caps ---- */
  const frontRing = rows[rows.length - 1];
  const rearRing = rows[0];
  const frontClassify = (y, z) => {
    const az = Math.abs(z);
    if (y > 0.46 && az > 0.47) return 'capPaint';
    return 'capBlack';
  };
  const rearClassify = (y) => (y > 0.445 ? 'capPaint' : 'capBlack');
  const frontCap = buildCap(frontRing, xs[xs.length - 1], 1, frontClassify, { gap: 0.0032, dome: 0.015 });
  const rearCap = buildCap(rearRing, xs[0], -1, rearClassify, { gap: 0.0032, dome: 0.020 });

  return { xs, grid, buckets, shell, frontCap, rearCap, skipped, segs: meta };
}

/* ============================================================
 *  Attached exterior details
 * ============================================================ */

export function buildDetails(mats) {
  const g = new THREE.Group();
  g.name = 'ariya_details';

  /* ---- side mirrors ---- */
  for (const side of [1, -1]) {
    const mir = new THREE.Group();
    const stalk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.03, 0.10, 12),
      mats.blackTrim
    );
    stalk.rotation.z = Math.PI / 2;
    stalk.rotation.y = side * 0.35;
    stalk.position.set(0.80, 0.985, side * 0.895);
    mir.add(stalk);
    const housing = new THREE.Mesh(roundedBox(0.155, 0.085, 0.075, 0.03), mats.blackTrim);
    housing.position.set(0.765, 1.01, side * 0.985);
    housing.rotation.y = side * 0.18;
    housing.rotation.z = -0.06;
    mir.add(housing);
    // chrome accent strip
    const acc = new THREE.Mesh(roundedBox(0.14, 0.012, 0.02, 0.005), mats.chrome);
    acc.position.set(0.768, 0.985, side * 1.012);
    acc.rotation.y = side * 0.18;
    mir.add(acc);
    // turn signal
    const sig = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.014, 0.006), mats.amberEmissive);
    sig.position.set(0.752, 1.0, side * 1.024);
    sig.rotation.y = side * 0.18;
    sig.name = 'mirror_signal';
    mir.add(sig);
    // camera pod under housing
    const cam = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 8), mats.blackTrim);
    cam.position.set(0.78, 0.968, side * 0.975);
    mir.add(cam);
    g.add(mir);
  }

  /* ---- flush door handles ---- */
  const handleX = [-0.10, -1.04];
  for (const hx of handleX) {
    for (const side of [1, -1]) {
      const y = yBelt(hx) - 0.095;
      const z = zSideAt(y, hx) + 0.004;
      const h = new THREE.Mesh(roundedBox(0.115, 0.032, 0.022, 0.012), mats.chrome);
      h.position.set(hx, y, side * z);
      g.add(h);
      // dark recess backing plate just proud of the surface (reads as a cup)
      const cup = new THREE.Mesh(new THREE.BoxGeometry(0.128, 0.046, 0.010), mats.blackTrim);
      cup.position.set(hx, y, side * (z - 0.002));
      g.add(cup);
    }
  }

  /* ---- roof spoiler ---- */
  {
    const sp = new THREE.Group();
    // wedge: from roof rear edge extending back & slightly down
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(0.34, -0.055);
    shape.lineTo(0.34, -0.115);
    shape.lineTo(0.30, -0.125);
    shape.lineTo(0.0, -0.035);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 1.42, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.014, bevelSegments: 3, steps: 1 });
    geo.translate(0, 0, -0.71);
    // shape XY: x = rearward, y = down ; place at roof rear
    const m = new THREE.Mesh(geo, mats.roofPaint);
    // shape x (0..0.34) points rearward (-x world): rotation.y = PI
    // extrude depth already centered at z=0 by the translate above
    m.rotation.y = Math.PI;
    m.position.set(-1.04, 1.618, 0);
    sp.add(m);
    // high-mount brake light in the spoiler's rear face
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.022, 0.46), mats.redEmissive);
    hl.position.set(-1.383, 1.502, 0);
    hl.name = 'chmsl';
    sp.add(hl);
    g.add(sp);
  }

  /* ---- shark fin antenna ---- */
  {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(0.06, 0.048);
    shape.lineTo(0.135, 0.055);
    shape.lineTo(0.17, 0.004);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.01, bevelSegments: 2 });
    geo.translate(0, 0, -0.025);
    const fin = new THREE.Mesh(geo, mats.roofPaint);
    fin.position.set(-0.62, yRoof(-0.62) + 0.012, 0);
    fin.rotation.y = Math.PI; // nose forward
    g.add(fin);
  }

  /* ---- wipers (parked at windshield base) ---- */
  for (const side of [1, -1]) {
    const wx = 0.925;
    const wy = yWindshield(wx) + 0.014;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.012, 0.30), mats.blackTrim);
    arm.position.set(wx - 0.03, wy, side * 0.26);
    arm.rotation.y = side * 0.35;
    arm.rotation.x = side * 0.05;
    g.add(arm);
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.02, 0.33), mats.blackTrim);
    blade.position.set(wx - 0.07, wy + 0.012, side * 0.30);
    blade.rotation.y = side * 0.35;
    g.add(blade);
  }
  // rear wiper parked at rear glass base
  {
    const wy = yRearGlass(-1.985) + 0.012;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.012, 0.34), mats.blackTrim);
    arm.position.set(-1.985, wy, 0.10);
    arm.rotation.y = 1.05;
    g.add(arm);
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.010, 0.018, 0.36), mats.blackTrim);
    blade.position.set(-2.005, wy + 0.01, 0.14);
    blade.rotation.y = 1.05;
    g.add(blade);
  }

  /* ---- front plate ---- */
  {
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.13, 0.42), mats.plate);
    plate.position.set(2.375, 0.335, 0);
    plate.rotation.y = 0;
    g.add(plate);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.15, 0.44), mats.blackTrim);
    back.position.set(2.366, 0.335, 0);
    g.add(back);
  }
  /* ---- rear plate (in recessed black area) ---- */
  {
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.13, 0.42), mats.plate);
    plate.position.set(-2.378, 0.78, 0);
    plate.rotation.y = Math.PI;
    g.add(plate);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.15, 0.44), mats.blackTrim);
    back.position.set(-2.368, 0.78, 0);
    g.add(back);
  }

  /* ---- front Nissan badge (chrome ring + bar) ---- */
  {
    const badge = new THREE.Group();
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.007, 10, 40), mats.chrome);
    badge.add(ring);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.026, 0.01), mats.chrome);
    badge.add(bar);
    const inner = new THREE.Mesh(new THREE.CylinderGeometry(0.047, 0.047, 0.008, 24), mats.badgeDark);
    inner.rotation.x = Math.PI / 2;
    badge.add(inner);
    badge.position.set(2.377, 0.63, 0);
    badge.rotation.y = Math.PI / 2;
    badge.scale.setScalar(1);
    g.add(badge);
  }

  /* ---- charge port door (front left fender) ---- */
  {
    const px = 1.02, py = 0.74;
    const seam = new THREE.Mesh(new THREE.BoxGeometry(0.205, 0.255, 0.007), mats.blackTrim);
    seam.position.set(px, py, -(zSideAt(py, px) - 0.007));
    g.add(seam);
    const port = new THREE.Mesh(roundedBox(0.19, 0.24, 0.016, 0.035), mats.paintSide);
    port.position.set(px, py, -(zSideAt(py, px) + 0.004));
    g.add(port);
  }

  /* ---- rear badging (textured chrome plates) ---- */
  {
    const mk = (text, y, z, w, font) => {
      const c = document.createElement('canvas');
      c.width = 512; c.height = 128;
      const ctx = c.getContext('2d');
      ctx.clearRect(0, 0, 512, 128);
      ctx.fillStyle = '#e6eaef';
      ctx.font = font;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, 256, 66);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      const m = new THREE.MeshStandardMaterial({
        map: t, transparent: true, metalness: 0.9, roughness: 0.18, envMapIntensity: 1.4,
      });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 4), m);
      mesh.position.set(-2.388, y, z);
      mesh.rotation.y = -Math.PI / 2;
      return mesh;
    };
    g.add(mk('ARIYA', 0.575, 0.55, 0.24, 'bold 76px Arial'));
    g.add(mk('e-4ORCE', 0.575, -0.55, 0.24, 'bold 58px Arial'));
  }

  return g;
}
