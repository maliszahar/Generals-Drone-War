import * as THREE from 'three';
import { buildBody, buildDetails } from './body.js';
import { buildGreenhouse } from './greenhouse.js';
import { setRimMaterials, placeWheels } from './wheels.js';
import { buildLights } from './lights.js';
import { buildInterior } from './interior.js';

/* Material key -> material object resolver */
function makeResolver(mats) {
  const rim = {
    tire: mats.tire,
    dark: mats.rimDark,
    alloy: mats.rimAlloy,
    chromeRing: mats.chrome,
    lug: mats.rimLug,
    disc: mats.rimDisc,
    caliper: mats.rimCaliper,
  };
  setRimMaterials(rim);
  return (key) => {
    switch (key) {
      case 'paint': return mats.paint;
      case 'capPaint': return mats.capPaint;
      case 'capBlack': return mats.capBlack;
      case 'band': return mats.band;
      case 'under': return mats.under;
      case 'trim': return mats.trim;
      case 'interior': return mats.interior;
      case 'shell': return mats.under;
      case 'glassW': return mats.glassW;
      case 'glassS': return mats.glassS;
      case 'glassR': return mats.glassR;
      case 'roof': return mats.roofPaint;
      case 'headliner': return mats.headliner;
      default: return mats.blackTrim;
    }
  };
}

function meshFromBucket(bucket, resolve, { shadows = true, name = '' } = {}) {
  const mesh = new THREE.Mesh(bucket.geometry, resolve(bucket.mat));
  mesh.name = name || bucket.key.replace(/\s+/g, '_');
  mesh.castShadow = shadows;
  mesh.receiveShadow = shadows;
  return mesh;
}

/**
 * Build the complete vehicle.
 * detail: 1 = full quality (LOD0), lower = coarser
 */
export function buildCar(mats, { detail = 1, interior = true, wheels = true, gaps = true } = {}) {
  const resolve = makeResolver(mats);
  const car = new THREE.Group();
  car.name = 'Nissan_Ariya';
  let triCount = 0;
  const countTris = (g) => { if (g && g.index) triCount += g.index.count / 3; };

  /* ----- body shell ----- */
  const body = buildBody(detail);
  const bodyGroup = new THREE.Group();
  bodyGroup.name = 'body';
  for (const b of body.buckets) {
    if (!gaps && b.panel) {
      // (unused path) keep
    }
    const m = meshFromBucket(b, resolve, { name: `body_${b.key.replace(/\s+/g, '_')}` });
    bodyGroup.add(m);
    countTris(b.geometry);
  }
  // dark inner shell visible through panel gaps
  const shellMesh = new THREE.Mesh(body.shell, resolve('shell'));
  shellMesh.name = 'body_gap_backing';
  shellMesh.castShadow = false;
  shellMesh.receiveShadow = true;
  bodyGroup.add(shellMesh);
  countTris(body.shell);
  // caps
  for (const b of body.frontCap) {
    const matKey = b.mat === 'capPaint' ? 'capPaint' : 'capBlack';
    const m = new THREE.Mesh(b.geometry, resolve(matKey));
    m.name = `front_${b.key}`;
    m.castShadow = true; m.receiveShadow = true;
    bodyGroup.add(m);
    countTris(b.geometry);
  }
  for (const b of body.rearCap) {
    const matKey = b.mat === 'capPaint' ? 'capPaint' : 'capBlackRear';
    const m = new THREE.Mesh(b.geometry, resolve(matKey === 'capBlackRear' ? 'capBlack' : matKey));
    m.name = `rear_${b.key}`;
    // rear black uses plain gloss black (no grille texture)
    if (b.mat !== 'capPaint') m.material = mats.capBlackRear;
    m.castShadow = true; m.receiveShadow = true;
    bodyGroup.add(m);
    countTris(b.geometry);
  }
  car.add(bodyGroup);

  /* ----- greenhouse ----- */
  const gh = buildGreenhouse(detail);
  const ghGroup = new THREE.Group();
  ghGroup.name = 'greenhouse';
  for (const b of gh.buckets) {
    const m = meshFromBucket(b, resolve, { name: `gh_${b.key.replace(/\s+/g, '_')}` });
    m.receiveShadow = true;
    ghGroup.add(m);
    countTris(b.geometry);
  }
  if (gh.headliner) {
    const m = new THREE.Mesh(gh.headliner, resolve('headliner'));
    m.name = 'headliner';
    ghGroup.add(m);
    countTris(gh.headliner);
  }
  car.add(ghGroup);

  /* ----- exterior details ----- */
  const details = buildDetails(mats);
  car.add(details);
  details.traverse((o) => { if (o.isMesh) countTris(o.geometry); });

  /* ----- lights ----- */
  const lights = buildLights(mats);
  car.add(lights);
  lights.traverse((o) => { if (o.isMesh) countTris(o.geometry); });

  /* ----- wheels ----- */
  if (wheels) {
    const wheelGroup = new THREE.Group();
    wheelGroup.name = 'wheels';
    placeWheels(wheelGroup, detail);
    car.add(wheelGroup);
    wheelGroup.traverse((o) => { if (o.isMesh) countTris(o.geometry); });
  }

  /* ----- interior ----- */
  if (interior) {
    const it = buildInterior(mats);
    car.add(it);
    it.traverse((o) => { if (o.isMesh) countTris(o.geometry); });
  }

  car.userData.triangles = Math.round(triCount);
  return car;
}
