import * as THREE from 'three';
import { roundedBox } from '../lib/geom.js';

/* ============================================================
 *  Exterior lighting: slim LED headlamps w/ 7-blade DRL,
 *  vertical light blades, full-width rear light bar
 * ============================================================ */

function makeTextTexture(text, { w = 512, h = 128, font = 'bold 74px Arial', color = '#e8ecf2', bg = '#0a0c10', spacing = 10 } = {}) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = color;
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  // manual letter spacing
  const chars = [...text];
  const widths = chars.map((ch) => ctx.measureText(ch).width);
  const total = widths.reduce((a, b) => a + b, 0) + spacing * (chars.length - 1);
  let x = (w - total) / 2;
  for (let i = 0; i < chars.length; i++) {
    ctx.fillText(chars[i], x + widths[i] / 2, h / 2);
    x += widths[i] + spacing;
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function buildLights(mats) {
  const g = new THREE.Group();
  g.name = 'ariya_lights';

  /* ---------- front headlamps ---------- */
  for (const side of [1, -1]) {
    const hg = new THREE.Group();
    const zC = side * 0.615;
    // recessed housing (sits flush into the fascia)
    const housing = new THREE.Mesh(roundedBox(0.05, 0.098, 0.315, 0.018), mats.housingDark);
    housing.position.set(2.355, 0.787, zC);
    hg.add(housing);
    // 5 projector cups + LED emitters
    for (let i = 0; i < 5; i++) {
      const zi = zC + side * (-0.115 + i * 0.057);
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.021, 0.024, 0.03, 18), mats.reflector);
      cup.rotation.z = Math.PI / 2;
      cup.position.set(2.376, 0.784, zi);
      hg.add(cup);
      const led = new THREE.Mesh(new THREE.CircleGeometry(0.013, 14), mats.ledWhite);
      led.position.set(2.389, 0.784, zi);
      led.rotation.y = Math.PI / 2;
      hg.add(led);
    }
    // DRL strip along top edge of lamp
    const drl = new THREE.Mesh(roundedBox(0.016, 0.016, 0.315, 0.006), mats.drlWhite);
    drl.position.set(2.378, 0.826, zC);
    hg.add(drl);
    // amber outer marker
    const amber = new THREE.Mesh(roundedBox(0.014, 0.05, 0.026, 0.006), mats.ledAmber);
    amber.position.set(2.383, 0.788, side * 0.752);
    hg.add(amber);
    // clear lens cover
    const lens = new THREE.Mesh(roundedBox(0.022, 0.096, 0.33, 0.02), mats.lensClear);
    lens.position.set(2.386, 0.79, zC);
    hg.add(lens);
    g.add(hg);

    /* vertical light blade beside grille */
    const blade = new THREE.Mesh(roundedBox(0.016, 0.27, 0.026, 0.008), mats.drlWhite);
    blade.position.set(2.376, 0.615, side * 0.477);
    blade.rotation.x = side * 0.10;
    g.add(blade);

    /* front fog light (round, lower bumper) */
    const fog = new THREE.Mesh(new THREE.CircleGeometry(0.030, 20), mats.ledWhite);
    fog.position.set(2.384, 0.315, side * 0.66);
    fog.rotation.y = Math.PI / 2;
    g.add(fog);
    const fogRim = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.006, 8, 24), mats.housingDark);
    fogRim.position.set(2.386, 0.315, side * 0.66);
    fogRim.rotation.y = Math.PI / 2;
    g.add(fogRim);
  }

  /* ---------- rear: full-width light bar ---------- */
  {
    // dark recess across tailgate (flush into fascia)
    const bar = new THREE.Mesh(roundedBox(0.05, 0.088, 1.50, 0.02), mats.housingDark);
    bar.position.set(-2.360, 0.945, 0);
    g.add(bar);
    // continuous red blade
    const blade = new THREE.Mesh(roundedBox(0.018, 0.030, 1.47, 0.010), mats.tailRed);
    blade.position.set(-2.388, 0.945, 0);
    blade.name = 'tail_bar';
    g.add(blade);
    // NISSAN lettering inside the bar
    const txt = makeTextTexture('NISSAN', { w: 640, h: 96, font: 'bold 62px Arial', color: '#dfe4ea', spacing: 16 });
    const letterMat = new THREE.MeshStandardMaterial({
      map: txt, transparent: true, roughness: 0.3, metalness: 0.8,
      emissive: 0x222831, emissiveIntensity: 0.4,
    });
    const letters = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.054), letterMat);
    letters.position.set(-2.392, 0.945, 0);
    letters.rotation.y = -Math.PI / 2;
    g.add(letters);
    // lens cover for the bar (outermost, transparent)
    const lens = new THREE.Mesh(roundedBox(0.016, 0.084, 1.50, 0.018), mats.tailDark);
    lens.position.set(-2.397, 0.945, 0);
    g.add(lens);

    // thicker end modules wrapping to the sides
    for (const side of [1, -1]) {
      const end = new THREE.Mesh(roundedBox(0.11, 0.095, 0.05, 0.018), mats.housingDark);
      end.position.set(-2.305, 0.945, side * 0.815);
      end.rotation.y = side * 0.55;
      g.add(end);
      const red = new THREE.Mesh(roundedBox(0.10, 0.034, 0.056, 0.012), mats.tailRed);
      red.position.set(-2.312, 0.945, side * 0.828);
      red.rotation.y = side * 0.55;
      red.name = 'tail_end';
      g.add(red);
      const lensE = new THREE.Mesh(roundedBox(0.115, 0.09, 0.03, 0.015), mats.tailDark);
      lensE.position.set(-2.322, 0.945, side * 0.845);
      lensE.rotation.y = side * 0.55;
      g.add(lensE);
    }

    // rear reflectors low in bumper
    for (const side of [1, -1]) {
      const ref = new THREE.Mesh(roundedBox(0.02, 0.035, 0.12, 0.01), mats.tailRed);
      ref.position.set(-2.372, 0.315, side * 0.60);
      g.add(ref);
    }
    // rear fog / reverse light center low
    const rev = new THREE.Mesh(roundedBox(0.02, 0.03, 0.16, 0.008), mats.ledWhite);
    rev.position.set(-2.372, 0.262, 0);
    g.add(rev);
  }

  return g;
}

/** Toggle exterior light emission on/off */
export function setLightsOn(mats, on) {
  const f = on ? 1 : 0;
  mats.ledWhite.emissiveIntensity = on ? 3.0 : 0.12;
  mats.drlWhite.emissiveIntensity = on ? 4.0 : 0.9;   // DRLs stay faintly visible
  mats.tailRed.emissiveIntensity = on ? 2.4 : 0.25;
  mats.ledAmber.emissiveIntensity = on ? 2.4 : 0.15;
  mats.ambientBlue.emissiveIntensity = on ? 2.4 : 0.9;
  return f;
}
