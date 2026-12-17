import * as THREE from 'three';
import { roundedBox } from '../lib/geom.js';

/* ============================================================
 *  Complete interior: dash w/ dual 12.3" displays, steering
 *  wheel, seats w/ headrests, floating console, door cards,
 *  mirror, ambient lighting
 * ============================================================ */

function seat(mats, { x, z, width = 0.52, backH = 0.60, rear = false }) {
  const s = new THREE.Group();
  // cushion
  const cushion = new THREE.Mesh(roundedBox(0.52, 0.17, width, 0.055, 4), mats.leather);
  cushion.position.set(x, 0.435, z);
  s.add(cushion);
  // cushion front edge (thigh support)
  const thigh = new THREE.Mesh(roundedBox(0.16, 0.12, width - 0.04, 0.045, 3), mats.leather);
  thigh.position.set(x + 0.26, 0.44, z);
  thigh.rotation.z = -0.12;
  s.add(thigh);
  // backrest (leans rearward)
  const back = new THREE.Mesh(roundedBox(0.15, backH, width - 0.02, 0.05, 4), mats.leather);
  back.position.set(x - 0.30, 0.78, z);
  back.rotation.z = 0.20;
  s.add(back);
  // backrest bolsters
  for (const sd of [1, -1]) {
    const bol = new THREE.Mesh(roundedBox(0.16, backH - 0.08, 0.07, 0.03, 3), mats.leatherStitch);
    bol.position.set(x - 0.30, 0.78, z + sd * (width / 2 - 0.035));
    bol.rotation.z = 0.20;
    s.add(bol);
  }
  // headrest
  const hr = new THREE.Mesh(roundedBox(0.12, 0.17, 0.26, 0.05, 3), mats.leather);
  hr.position.set(x - 0.42, 0.78 + backH / 2 + 0.14, z);
  hr.rotation.z = 0.20;
  s.add(hr);
  for (const sd of [1, -1]) {
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.09, 8), mats.plasticMatte);
    stem.position.set(x - 0.40, 0.78 + backH / 2 + 0.03, z + sd * 0.07);
    s.add(stem);
  }
  return s;
}

export function buildInterior(mats) {
  const g = new THREE.Group();
  g.name = 'ariya_interior';

  /* ---------- dashboard ---------- */
  const dashBody = new THREE.Mesh(roundedBox(0.60, 0.21, 1.62, 0.05, 4), mats.plasticMatte);
  dashBody.position.set(0.63, 0.815, 0);
  g.add(dashBody);
  const dashTop = new THREE.Mesh(roundedBox(0.58, 0.06, 1.60, 0.028, 4), mats.leather);
  dashTop.position.set(0.63, 0.905, 0);
  g.add(dashTop);
  // wood trim band across dash
  const wood = new THREE.Mesh(roundedBox(0.10, 0.10, 1.56, 0.015, 3), mats.wood);
  wood.position.set(0.415, 0.845, 0);
  g.add(wood);
  // copper accent line
  const copper = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.014, 1.57), mats.copperAccent);
  copper.position.set(0.395, 0.902, 0);
  g.add(copper);
  // ambient blue strip
  const amb = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.014, 1.58), mats.ambientBlue);
  amb.position.set(0.378, 0.918, 0);
  amb.name = 'ambient_dash';
  g.add(amb);
  // vent slot
  const vent = new THREE.Mesh(roundedBox(0.05, 0.032, 1.40, 0.01, 2), mats.plasticGloss);
  vent.position.set(0.44, 0.905, 0);
  g.add(vent);

  /* ---------- dual 12.3" display panel ---------- */
  const bezel = new THREE.Mesh(roundedBox(0.05, 0.26, 1.10, 0.02, 3), mats.plasticGloss);
  bezel.position.set(0.44, 1.03, -0.02);
  bezel.rotation.z = -0.15;
  g.add(bezel);
  const screenGeo = new THREE.BoxGeometry(0.02, 0.215, 1.05);
  // material order: +x, -x, +y, -y, +z, -z  -> screen faces the cabin (-x)
  const screen = new THREE.Mesh(screenGeo, [
    mats.plasticGloss, mats.screen, mats.plasticGloss, mats.plasticGloss,
    mats.plasticGloss, mats.plasticGloss,
  ]);
  screen.position.set(0.415, 1.03, -0.02);
  screen.rotation.z = -0.15;
  g.add(screen);

  /* ---------- steering wheel (LHD) ---------- */
  const sw = new THREE.Group();
  sw.rotation.order = 'ZYX';
  sw.rotation.set(0, -Math.PI / 2, -0.40);
  sw.position.set(0.27, 0.865, -0.365);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.017, 14, 48), mats.leather);
  sw.add(ring);
  // flat-ish bottom pad
  const flat = new THREE.Mesh(roundedBox(0.16, 0.03, 0.036, 0.012, 2), mats.leather);
  flat.position.set(0, -0.158, 0);
  sw.add(flat);
  // spokes (3)
  for (const [sx, sy, rot] of [[-0.10, 0.005, 0], [0.10, 0.005, 0], [0, -0.09, Math.PI / 2]]) {
    const sp = new THREE.Mesh(roundedBox(0.115, 0.034, 0.026, 0.012, 2), mats.plasticGloss);
    sp.position.set(sx, sy, 0.012);
    sp.rotation.z = rot;
    sw.add(sp);
  }
  const hub = new THREE.Mesh(roundedBox(0.11, 0.075, 0.05, 0.02, 3), mats.plasticGloss);
  hub.position.set(0, 0, 0.025);
  sw.add(hub);
  const logo = new THREE.Mesh(new THREE.TorusGeometry(0.030, 0.006, 8, 28), mats.chrome);
  logo.position.set(0, 0, 0.052);
  sw.add(logo);
  const logoBar = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.014, 0.008), mats.chrome);
  logoBar.position.set(0, 0, 0.053);
  sw.add(logoBar);
  // multifunction buttons
  for (const sd of [1, -1]) {
    const btn = new THREE.Mesh(roundedBox(0.05, 0.03, 0.012, 0.005, 2), mats.plasticMatte);
    btn.position.set(sd * 0.105, 0.01, 0.03);
    sw.add(btn);
  }
  // column shroud
  const col = new THREE.Mesh(roundedBox(0.20, 0.085, 0.10, 0.03, 3), mats.plasticMatte);
  col.position.set(0.36, 0.885, -0.365);
  col.rotation.z = 0.42;
  g.add(col);
  g.add(sw);

  /* ---------- floating center console ---------- */
  const console = new THREE.Mesh(roundedBox(0.66, 0.15, 0.36, 0.04, 4), mats.plasticMatte);
  console.position.set(0.02, 0.60, 0);
  g.add(console);
  // bridge up to dash
  const bridge = new THREE.Mesh(roundedBox(0.40, 0.10, 0.35, 0.03, 3), mats.plasticMatte);
  bridge.position.set(0.33, 0.70, 0);
  bridge.rotation.z = -0.35;
  g.add(bridge);
  // console top trim
  const cTop = new THREE.Mesh(roundedBox(0.64, 0.03, 0.34, 0.014, 3), mats.wood);
  cTop.position.set(0.02, 0.68, 0);
  g.add(cTop);
  // shifter knob
  const shifter = new THREE.Mesh(roundedBox(0.08, 0.11, 0.06, 0.025, 3), mats.plasticGloss);
  shifter.position.set(0.16, 0.75, 0);
  g.add(shifter);
  const shifterTop = new THREE.Mesh(roundedBox(0.06, 0.03, 0.05, 0.012, 2), mats.chrome);
  shifterTop.position.set(0.16, 0.81, 0);
  g.add(shifterTop);
  // start button (copper)
  const start = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.014, 20), mats.copperAccent);
  start.rotation.z = Math.PI / 2;
  start.position.set(0.34, 0.80, 0.13);
  g.add(start);
  // cup holders
  for (const dz of [0.075, -0.075]) {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.036, 0.06, 20), mats.plasticGloss);
    cup.position.set(-0.06, 0.655, dz);
    g.add(cup);
  }
  // armrest
  const arm = new THREE.Mesh(roundedBox(0.34, 0.10, 0.32, 0.045, 4), mats.leather);
  arm.position.set(-0.33, 0.70, 0);
  g.add(arm);

  /* ---------- seats ---------- */
  g.add(seat(mats, { x: -0.05, z: -0.365 }));
  g.add(seat(mats, { x: -0.05, z: 0.365 }));
  // rear bench
  const benchC = new THREE.Mesh(roundedBox(0.54, 0.17, 1.38, 0.055, 4), mats.leather);
  benchC.position.set(-1.10, 0.435, 0);
  g.add(benchC);
  const benchB = new THREE.Mesh(roundedBox(0.15, 0.58, 1.38, 0.05, 4), mats.leather);
  benchB.position.set(-1.38, 0.79, 0);
  benchB.rotation.z = 0.17;
  g.add(benchB);
  for (const dz of [-0.46, 0, 0.46]) {
    const hr = new THREE.Mesh(roundedBox(0.11, 0.15, 0.25, 0.05, 3), mats.leather);
    hr.position.set(-1.50, 1.14, dz);
    hr.rotation.z = 0.17;
    g.add(hr);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.08, 8), mats.plasticMatte);
    stem.position.set(-1.47, 1.05, dz);
    g.add(stem);
  }

  /* ---------- door cards ---------- */
  for (const side of [1, -1]) {
    const card = new THREE.Mesh(roundedBox(1.92, 0.46, 0.07, 0.02, 4), mats.plasticMatte);
    card.position.set(-0.16, 0.70, side * 0.775);
    g.add(card);
    // upper leather armrest ledge
    const ledge = new THREE.Mesh(roundedBox(1.30, 0.10, 0.12, 0.03, 3), mats.leather);
    ledge.position.set(-0.14, 0.80, side * 0.745);
    g.add(ledge);
    // door pull
    const pull = new THREE.Mesh(roundedBox(0.26, 0.045, 0.05, 0.018, 3), mats.chrome);
    pull.position.set(0.18, 0.81, side * 0.735);
    g.add(pull);
    // ambient strip along card
    const strip = new THREE.Mesh(new THREE.BoxGeometry(1.70, 0.013, 0.016), mats.ambientBlue);
    strip.position.set(-0.14, 0.868, side * 0.755);
    g.add(strip);
    // speaker grille
    const spk = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.02, 24), mats.plasticGloss);
    spk.rotation.x = Math.PI / 2;
    spk.position.set(0.48, 0.58, side * 0.782);
    g.add(spk);
    // window switch panel
    const swPanel = new THREE.Mesh(roundedBox(0.16, 0.05, 0.03, 0.01, 2), mats.plasticGloss);
    swPanel.position.set(-0.45, 0.815, side * 0.742);
    g.add(swPanel);
  }

  /* ---------- rear-view mirror ---------- */
  const mirror = new THREE.Mesh(roundedBox(0.045, 0.075, 0.26, 0.025, 3), mats.plasticGloss);
  mirror.position.set(0.33, 1.415, -0.045);
  g.add(mirror);
  const mStem = new THREE.Mesh(roundedBox(0.05, 0.03, 0.04, 0.01, 2), mats.plasticGloss);
  mStem.position.set(0.37, 1.45, -0.03);
  g.add(mStem);

  /* ---------- pedals ---------- */
  const brakeP = new THREE.Mesh(roundedBox(0.02, 0.14, 0.10, 0.01, 2), mats.plasticGloss);
  brakeP.position.set(0.74, 0.44, -0.42);
  g.add(brakeP);
  const accelP = new THREE.Mesh(roundedBox(0.02, 0.17, 0.08, 0.01, 2), mats.plasticGloss);
  accelP.position.set(0.74, 0.45, -0.26);
  g.add(accelP);

  /* ---------- floor mats ---------- */
  for (const dz of [-0.365, 0.365]) {
    const mat = new THREE.Mesh(roundedBox(0.62, 0.02, 0.50, 0.02, 2), mats.leatherStitch);
    mat.position.set(0.18, 0.345, dz);
    g.add(mat);
  }

  return g;
}
