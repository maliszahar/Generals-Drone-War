import * as THREE from 'three';
import { roundedBox, lathe, clamp } from '../lib/geom.js';
import { DIM } from './body.js';

/* ============================================================
 *  Wheels: tire (lathe w/ tread+sidewall UV), 5-double-spoke
 *  aero alloy, brake disc + caliper, hub & lug nuts
 * ============================================================ */

function buildTire(detail = 1) {
  const R = DIM.tireR;            // 0.3685
  const rimR = DIM.rimR;          // 0.254
  const hw = DIM.tireW / 2;       // 0.1275
  const sw = R - rimR;            // sidewall height 0.1145
  // profile from inner bead -> sidewall bulge -> shoulder -> tread -> mirror
  const prof = [];
  const add = (r, y) => prof.push([r, y]);
  add(rimR - 0.004, -hw + 0.012);          // inner bead
  add(rimR + 0.012, -hw + 0.004);
  add(rimR + sw * 0.35, -hw - 0.004);      // sidewall bulge lower
  add(rimR + sw * 0.72, -hw - 0.006);
  add(R - 0.012, -hw + 0.014);             // shoulder
  add(R, -hw + 0.030);                     // tread edge
  add(R, 0);
  add(R, hw - 0.030);
  add(R - 0.012, hw - 0.014);
  add(rimR + sw * 0.72, hw + 0.006);
  add(rimR + sw * 0.35, hw + 0.004);
  add(rimR + 0.012, hw - 0.004);
  add(rimR - 0.004, hw - 0.012);
  const seg = Math.round(64 * detail);
  const g = lathe(prof, seg);
  // lathe: profile y = axis; we need axis = Z (wheel spins around Z)
  g.rotateX(Math.PI / 2);
  return g;
}

function buildRim(detail = 1) {
  const group = new THREE.Group();
  const rimR = DIM.rimR;
  const hw = DIM.tireW / 2;

  // outer barrel + lip
  const barrelProf = [
    [rimR - 0.012, -hw + 0.016],
    [rimR + 0.006, -hw + 0.010],
    [rimR + 0.010, -hw + 0.002],
    [rimR + 0.004, -hw + 0.006],
    [rimR - 0.002, -hw + 0.03],
    [rimR - 0.004, 0],
  ];
  // face lip (outboard side = +z)
  const lipProf = [
    [rimR - 0.002, hw - 0.030],
    [rimR + 0.008, hw - 0.014],
    [rimR + 0.010, hw - 0.004],
    [rimR + 0.002, hw - 0.002],
    [rimR - 0.010, hw - 0.010],
    [rimR - 0.014, hw - 0.028],
  ];
  const seg = Math.round(56 * detail);
  const barrel = new THREE.Mesh(lathe(barrelProf, seg), rimMat('dark'));
  barrel.geometry.rotateX(Math.PI / 2);
  barrel.rotation.x = 0;
  group.add(barrel);
  const lip = new THREE.Mesh(lathe(lipProf, seg), rimMat('alloy'));
  lip.geometry.rotateX(Math.PI / 2);
  group.add(lip);

  // dark backing disc behind spokes (aero disc)
  const back = new THREE.Mesh(
    new THREE.CircleGeometry(rimR - 0.03, Math.round(40 * detail)),
    rimMat('dark')
  );
  back.position.z = hw - 0.045;
  group.add(back);

  // 5 double spokes (10 blades)
  const nSpokes = 5;
  const faceZ = hw - 0.028;
  const spokeLen = rimR - 0.055;
  const rMid = 0.055 + spokeLen / 2;
  for (let i = 0; i < nSpokes; i++) {
    const a0 = (i / nSpokes) * Math.PI * 2;
    for (const off of [-0.145, 0.145]) {
      const a = a0 + off;
      const spoke = new THREE.Mesh(
        roundedBox(0.064, spokeLen, 0.030, 0.014, 3),
        rimMat('alloy')
      );
      // local +Y points outward after rotation.z = a - PI/2
      spoke.rotation.z = a - Math.PI / 2;
      spoke.position.set(Math.cos(a) * rMid, Math.sin(a) * rMid, faceZ);
      // twist the blade slightly around its radial axis for the aero look
      spoke.rotateOnAxis(new THREE.Vector3(Math.cos(a), Math.sin(a), 0), 0.12 * (off > 0 ? 1 : -1));
      group.add(spoke);
    }
  }

  // hub
  const hub = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.082, 0.05, Math.round(28 * detail)),
    rimMat('alloy')
  );
  hub.rotation.x = Math.PI / 2;
  hub.position.z = faceZ - 0.005;
  group.add(hub);
  // center cap
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.012, 24), rimMat('dark'));
  cap.rotation.x = Math.PI / 2;
  cap.position.z = faceZ + 0.020;
  group.add(cap);
  const capLogo = new THREE.Mesh(new THREE.TorusGeometry(0.024, 0.004, 8, 24), rimMat('chromeRing'));
  capLogo.position.z = faceZ + 0.027;
  group.add(capLogo);
  // lug nuts
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.3;
    const lug = new THREE.Mesh(
      new THREE.CylinderGeometry(0.0125, 0.0125, 0.014, 6),
      rimMat('lug')
    );
    lug.rotation.x = Math.PI / 2;
    lug.position.set(Math.cos(a) * 0.052, Math.sin(a) * 0.052, faceZ + 0.016);
    group.add(lug);
  }

  return group;
}

function buildBrake(detail = 1, side = 1) {
  const group = new THREE.Group();
  const discR = 0.165;
  const disc = new THREE.Mesh(
    new THREE.CylinderGeometry(discR, discR, 0.026, Math.round(40 * detail)),
    rimMat('disc')
  );
  disc.rotation.x = Math.PI / 2;
  disc.position.z = -0.012;
  group.add(disc);
  const hat = new THREE.Mesh(
    new THREE.CylinderGeometry(0.085, 0.085, 0.045, 24),
    rimMat('dark')
  );
  hat.rotation.x = Math.PI / 2;
  hat.position.z = -0.005;
  group.add(hat);
  // caliper at trailing position (behind axle, world -x for both sides)
  const cal = new THREE.Mesh(roundedBox(0.075, 0.155, 0.055, 0.02, 3), rimMat('caliper'));
  const dr = discR - 0.035;
  if (side > 0) {
    cal.position.set(-dr, 0, -0.012);
    cal.rotation.z = Math.PI / 2;
  } else {
    // local frame is rotated PI around Y: local +x -> world -x
    cal.position.set(dr, 0, -0.012);
    cal.rotation.z = Math.PI / 2;
  }
  group.add(cal);
  return group;
}

/* material registry injected from outside to avoid circular imports */
let _rimMats = null;
export function setRimMaterials(m) { _rimMats = m; }
function rimMat(key) {
  if (!_rimMats) throw new Error('rim materials not set');
  return _rimMats[key];
}

/** Build a full wheel assembly. side: +1 right, -1 left */
export function buildWheel(detail = 1, side = 1) {
  const w = new THREE.Group();
  w.name = 'wheel';
  const tire = new THREE.Mesh(buildTire(detail), _rimMats.tire);
  tire.name = 'tire';
  w.add(tire);
  const rim = buildRim(detail);
  w.add(rim);
  const brake = buildBrake(detail, side);
  w.add(brake);
  return w;
}

export function placeWheels(carGroup, detail = 1) {
  const positions = [
    [DIM.axleF, DIM.wheelZ, 1],
    [DIM.axleF, -DIM.wheelZ, -1],
    [DIM.axleR, DIM.wheelZ, 1],
    [DIM.axleR, -DIM.wheelZ, -1],
  ];
  const wheels = [];
  for (const [x, z, side] of positions) {
    const w = buildWheel(detail, side);
    w.position.set(x, DIM.tireR, z);
    if (side < 0) w.rotation.set(0, Math.PI, 0);
    carGroup.add(w);
    wheels.push(w);
  }
  return wheels;
}
