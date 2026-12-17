import * as THREE from 'three';

/* ============================================================
 *  Procedural PBR textures & materials (canvas generated)
 * ============================================================ */

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}
function tex(c, { srgb = false, repeat = null } = {}) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (repeat) t.repeat.set(repeat[0], repeat[1]);
  t.anisotropy = 8;
  return t;
}
function noiseInto(ctx, w, h, alpha, scale = 1) {
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * 255 * alpha;
    d[i] += n; d[i + 1] += n; d[i + 2] += n;
  }
  ctx.putImageData(img, 0, 0);
}
/** heightfield -> normal map canvas */
function heightToNormal(src, strength = 2.0) {
  const w = src.width, h = src.height;
  const sctx = src.getContext('2d');
  const sd = sctx.getImageData(0, 0, w, h).data;
  const out = canvas(w, h);
  const octx = out.getContext('2d');
  const od = octx.createImageData(w, h);
  const H = (x, y) => sd[(((y + h) % h) * w + ((x + w) % w)) * 4] / 255;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = (H(x + 1, y) - H(x - 1, y)) * strength;
      const dy = (H(x, y + 1) - H(x, y - 1)) * strength;
      const nx = -dx, ny = -dy, nz = 1;
      const len = Math.hypot(nx, ny, nz);
      const i = (y * w + x) * 4;
      od.data[i] = ((nx / len) * 0.5 + 0.5) * 255;
      od.data[i + 1] = ((ny / len) * 0.5 + 0.5) * 255;
      od.data[i + 2] = ((nz / len) * 0.5 + 0.5) * 255;
      od.data[i + 3] = 255;
    }
  }
  octx.putImageData(od, 0, 0);
  return out;
}

/* ---------- smooth value noise for orange peel / leather ---------- */
function valueNoise(w, h, cells) {
  const c = canvas(w, h);
  const ctx = c.getContext('2d');
  const g = canvas(cells, cells);
  const gctx = g.getContext('2d');
  const img = gctx.createImageData(cells, cells);
  for (let i = 0; i < cells * cells; i++) {
    const v = Math.random() * 255;
    img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v;
    img.data[i * 4 + 3] = 255;
  }
  gctx.putImageData(img, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(g, 0, 0, w, h);
  return c;
}

export function createMaterials() {
  const M = {};

  /* ========== body paint ========== */
  // white base + subtle recess shading; tinted by material.color
  const pw2 = 2048, ph = 512;
  const paintC = canvas(pw2, ph);
  {
    const ctx = paintC.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, pw2, ph);
    // very subtle large-scale mottling
    const g = ctx.createRadialGradient(pw2 * 0.3, ph * 0.4, 50, pw2 * 0.3, ph * 0.4, pw2 * 0.5);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(1, 'rgba(238,238,240,0.25)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, pw2, ph);
    // door handle recess shading (u from station lookup done loosely: handles at x=-0.10,-1.04)
    noiseInto(ctx, pw2, ph, 0.02);
  }
  const paintNormalC = (() => {
    const base = valueNoise(1024, 256, 64); // orange peel
    return heightToNormal(base, 0.55);
  })();
  const paintRoughC = (() => {
    const c = canvas(512, 128);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#4d4d4d'; // roughness ~0.30
    ctx.fillRect(0, 0, 512, 128);
    noiseInto(ctx, 512, 128, 0.06);
    return c;
  })();

  M.paintLoft = tex(paintC, { srgb: true });
  M.paintNormal = tex(paintNormalC);
  M.paintRough = tex(paintRoughC);

  M.paint = new THREE.MeshPhysicalMaterial({
    color: 0xb3121c,
    map: M.paintLoft,
    normalMap: M.paintNormal,
    normalScale: new THREE.Vector2(0.35, 0.35),
    roughnessMap: M.paintRough,
    roughness: 1.0,
    metalness: 0.45,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.25,
  });
  M.capPaint = new THREE.MeshPhysicalMaterial({
    color: 0xb3121c,
    normalMap: M.paintNormal,
    normalScale: new THREE.Vector2(0.35, 0.35),
    roughness: 0.30,
    metalness: 0.45,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.25,
  });
  M.paintSide = M.paint; // charge-port door uses loft paint
  M.roofPaint = new THREE.MeshPhysicalMaterial({
    color: 0x0c0d10,
    normalMap: M.paintNormal,
    normalScale: new THREE.Vector2(0.3, 0.3),
    roughness: 0.28,
    metalness: 0.5,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    envMapIntensity: 1.3,
  });

  /* ========== black cladding / gloss trim ========== */
  const bandNormalC = heightToNormal(valueNoise(512, 128, 96), 0.8);
  M.bandNormal = tex(bandNormalC);
  M.band = new THREE.MeshPhysicalMaterial({
    color: 0x0b0c0e,
    normalMap: M.bandNormal,
    normalScale: new THREE.Vector2(0.5, 0.5),
    roughness: 0.34,
    metalness: 0.1,
    clearcoat: 0.8,
    clearcoatRoughness: 0.18,
    envMapIntensity: 1.1,
  });
  M.under = new THREE.MeshStandardMaterial({
    color: 0x101114,
    normalMap: M.bandNormal,
    normalScale: new THREE.Vector2(0.7, 0.7),
    roughness: 0.82,
    metalness: 0.15,
    envMapIntensity: 0.6,
  });
  M.blackTrim = new THREE.MeshPhysicalMaterial({
    color: 0x0a0b0d,
    normalMap: M.bandNormal,
    normalScale: new THREE.Vector2(0.4, 0.4),
    roughness: 0.24,
    metalness: 0.15,
    clearcoat: 1.0,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1.15,
  });
  M.trim = M.blackTrim;

  /* ========== interior surface (carpet / walls) ========== */
  const carpetC = canvas(512, 512);
  {
    const ctx = carpetC.getContext('2d');
    ctx.fillStyle = '#1a1b1e';
    ctx.fillRect(0, 0, 512, 512);
    noiseInto(ctx, 512, 512, 0.16);
  }
  M.interior = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: tex(carpetC, { srgb: true }),
    roughness: 0.95,
    metalness: 0.0,
    envMapIntensity: 0.4,
  });

  /* ========== grille cap (front face black) ========== */
  const grW = 1024, grH = 1024;
  const grilleC = canvas(grW, grH);
  const grilleH = canvas(grW, grH);
  const grilleM = canvas(grW, grH);
  {
    const ctx = grilleC.getContext('2d');
    const hx = grilleH.getContext('2d');
    const mx = grilleM.getContext('2d');
    ctx.fillStyle = '#0a0b0d'; ctx.fillRect(0, 0, grW, grH);
    hx.fillStyle = '#808080'; hx.fillRect(0, 0, grW, grH);
    mx.fillStyle = '#262626'; mx.fillRect(0, 0, grW, grH); // low metalness plastic

    // uv: u = z (0..1 across width), v = y (bottom..top)
    // matches buildCap planar UV: u=(z/0.95*0.5+0.5), v=(y-yMin)/(yMax-yMin)
    // front ring: yMin=0.240 (splitter), yMax=0.858 (hood-edge crown)
    const uOf = (z) => (z / 0.95) * 0.5 + 0.5;
    const vOf = (y) => (y - 0.240) / (0.858 - 0.240);
    const sx = uOf(-0.46) * grW, sw = (uOf(0.46) - uOf(-0.46)) * grW;
    const sy = (1 - vOf(0.80)) * grH, sh = (vOf(0.80) - vOf(0.40)) * grH;
    // shield
    ctx.fillStyle = '#101216';
    roundRect(ctx, sx, sy, sw, sh, 46); ctx.fill();
    // kumiko diamond pattern inside shield
    ctx.save();
    roundRect(ctx, sx, sy, sw, sh, 46); ctx.clip();
    ctx.strokeStyle = 'rgba(40,46,56,0.55)';
    ctx.lineWidth = 3;
    const step = 46;
    for (let x = sx - sh; x < sx + sw + sh; x += step) {
      ctx.beginPath(); ctx.moveTo(x, sy); ctx.lineTo(x + sh, sy + sh); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x, sy + sh); ctx.lineTo(x + sh, sy); ctx.stroke();
    }
    // subtle horizontal gradient gloss
    const gg = ctx.createLinearGradient(sx, 0, sx + sw, 0);
    gg.addColorStop(0, 'rgba(255,255,255,0.05)');
    gg.addColorStop(0.5, 'rgba(255,255,255,0.0)');
    gg.addColorStop(1, 'rgba(255,255,255,0.05)');
    ctx.fillStyle = gg; ctx.fillRect(sx, sy, sw, sh);
    ctx.restore();
    // shield relief in height (border ridge)
    hx.fillStyle = '#a0a0a0';
    roundRect(hx, sx - 8, sy - 8, sw + 16, sh + 16, 52); hx.fill();
    hx.fillStyle = '#606060';
    roundRect(hx, sx, sy, sw, sh, 46); hx.fill();
    // diamond pattern into height
    hx.save();
    roundRect(hx, sx, sy, sw, sh, 46); hx.clip();
    hx.strokeStyle = 'rgba(160,160,160,0.5)';
    hx.lineWidth = 3;
    for (let x = sx - sh; x < sx + sw + sh; x += step) {
      hx.beginPath(); hx.moveTo(x, sy); hx.lineTo(x + sh, sy + sh); hx.stroke();
      hx.beginPath(); hx.moveTo(x, sy + sh); hx.lineTo(x + sh, sy); hx.stroke();
    }
    hx.restore();
    // chrome-ish border ring around shield -> metalness up
    mx.fillStyle = '#c8c8c8';
    roundRect(mx, sx - 9, sy - 9, sw + 18, sh + 18, 54); mx.fill();
    mx.fillStyle = '#262626';
    roundRect(mx, sx - 2, sy - 2, sw + 4, sh + 4, 48); mx.fill();

    // dark chrome eyebrow bar above grille (under hood edge): y .78-.83 full width
    ctx.fillStyle = '#15181d';
    ctx.fillRect(0, (1 - vOf(0.828)) * grH, grW, (vOf(0.828) - vOf(0.78)) * grH);

    // lower intake: y .24..0.385, |z|<0.55 -> horizontal slats
    const iy0 = (1 - vOf(0.385)) * grH, iy1 = (1 - vOf(0.24)) * grH;
    ctx.fillStyle = '#06070a';
    ctx.fillRect(uOf(-0.56) * grW, iy0, (uOf(0.56) - uOf(-0.56)) * grW, iy1 - iy0);
    ctx.strokeStyle = 'rgba(70,76,86,0.5)';
    ctx.lineWidth = 6;
    for (let y = iy0 + 12; y < iy1; y += 26) {
      ctx.beginPath(); ctx.moveTo(uOf(-0.55) * grW, y); ctx.lineTo(uOf(0.55) * grW, y); ctx.stroke();
      hx.beginPath(); hx.moveTo(uOf(-0.55) * grW, y); hx.lineTo(uOf(0.55) * grW, y); hx.stroke();
    }
    hx.fillStyle = '#585858';
    hx.fillRect(uOf(-0.56) * grW, iy0, (uOf(0.56) - uOf(-0.56)) * grW, iy1 - iy0);

    // parking sensors (small circles) on bumper
    ctx.fillStyle = '#000';
    for (const z of [-0.62, -0.3, 0.3, 0.62]) {
      ctx.beginPath();
      ctx.arc(uOf(z) * grW, (1 - vOf(0.30)) * grH, 7, 0, 7);
      ctx.fill();
    }
    // front camera dot under badge
    ctx.beginPath();
    ctx.arc(uOf(0) * grW, (1 - vOf(0.50)) * grH, 9, 0, 7);
    ctx.fill();

    // fog lamps: round recesses at outer lower corners
    for (const z of [-0.66, 0.66]) {
      const cx2 = uOf(z) * grW, cy2 = (1 - vOf(0.315)) * grH;
      const rg = ctx.createRadialGradient(cx2, cy2, 4, cx2, cy2, 34);
      rg.addColorStop(0, '#2a2e36');
      rg.addColorStop(0.6, '#0a0c10');
      rg.addColorStop(1, '#06070a');
      ctx.fillStyle = rg;
      ctx.beginPath(); ctx.arc(cx2, cy2, 34, 0, 7); ctx.fill();
      hx.fillStyle = '#4a4a4a';
      hx.beginPath(); hx.beginPath(); hx.arc(cx2, cy2, 36, 0, 7); hx.fill();
      hx.fillStyle = '#707070';
      hx.beginPath(); hx.arc(cx2, cy2, 26, 0, 7); hx.fill();
    }
    // amber side markers at outer edge (small)
    ctx.fillStyle = '#c86a12';
    roundRect(ctx, uOf(-0.755) * grW, (1 - vOf(0.72)) * grH, 14, (vOf(0.72) - vOf(0.66)) * grH, 5); ctx.fill();
    roundRect(ctx, uOf(0.741) * grW, (1 - vOf(0.72)) * grH, 14, (vOf(0.72) - vOf(0.66)) * grH, 5); ctx.fill();
    noiseInto(ctx, grW, grH, 0.015);
  }
  M.grilleTex = tex(grilleC, { srgb: true });
  M.grilleNormal = tex(heightToNormal(grilleH, 2.4));
  M.grilleMetal = tex(grilleM);
  M.capBlack = new THREE.MeshPhysicalMaterial({
    map: M.grilleTex,
    normalMap: M.grilleNormal,
    normalScale: new THREE.Vector2(1.1, 1.1),
    metalnessMap: M.grilleMetal,
    metalness: 1.0,
    roughness: 0.22,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
    envMapIntensity: 1.2,
  });

  /* rear cap black (lower bumper) */
  M.capBlackRear = new THREE.MeshPhysicalMaterial({
    color: 0x0b0c0e,
    normalMap: M.bandNormal,
    normalScale: new THREE.Vector2(0.4, 0.4),
    roughness: 0.3,
    metalness: 0.1,
    clearcoat: 0.9,
    clearcoatRoughness: 0.15,
    envMapIntensity: 1.1,
  });

  /* ========== glass ========== */
  const mkGlass = (color, opacity) => new THREE.MeshPhysicalMaterial({
    color,
    transparent: true,
    opacity,
    roughness: 0.03,
    metalness: 0.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    envMapIntensity: 1.6,
    side: THREE.DoubleSide,
    depthWrite: false,
    ior: 1.5,
  });
  M.glassW = mkGlass(0x9fb4bd, 0.42);   // windshield
  M.glassS = mkGlass(0x14181c, 0.62);   // side windows (dark tint)
  M.glassR = mkGlass(0x181c20, 0.58);   // rear glass

  M.headliner = new THREE.MeshStandardMaterial({
    color: 0x26282c,
    roughness: 0.92,
    metalness: 0,
    side: THREE.DoubleSide,
    envMapIntensity: 0.5,
  });

  /* ========== chrome / misc ========== */
  M.chrome = new THREE.MeshStandardMaterial({
    color: 0xdfe3e8,
    metalness: 1.0,
    roughness: 0.10,
    envMapIntensity: 1.5,
  });
  M.badgeDark = new THREE.MeshStandardMaterial({
    color: 0x14161a,
    metalness: 0.6,
    roughness: 0.3,
  });
  // greenhouse frame / mirrors etc. must render from inside too
  M.blackTrim.side = THREE.DoubleSide;
  M.roofPaint.side = THREE.DoubleSide;
  // license plates
  const plateC = canvas(512, 160);
  {
    const ctx = plateC.getContext('2d');
    ctx.fillStyle = '#f2f3f0';
    ctx.fillRect(0, 0, 512, 160);
    ctx.strokeStyle = '#20242a';
    ctx.lineWidth = 7;
    ctx.strokeRect(8, 8, 496, 144);
    ctx.fillStyle = '#16181c';
    ctx.font = 'bold 92px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('ARIYA', 256, 84);
  }
  M.plate = new THREE.MeshStandardMaterial({
    map: tex(plateC, { srgb: true }),
    roughness: 0.5,
    metalness: 0.0,
  });

  /* ========== wheel materials ========== */
  // tire texture: u around, v along profile
  const tw = 1024, th = 512;
  const tireC = canvas(tw, th);
  const tireH = canvas(tw, th);
  const tireR = canvas(tw, th);
  {
    const ctx = tireC.getContext('2d');
    const hx = tireH.getContext('2d');
    const rx = tireR.getContext('2d');
    ctx.fillStyle = '#131315'; ctx.fillRect(0, 0, tw, th);
    hx.fillStyle = '#808080'; hx.fillRect(0, 0, tw, th);
    rx.fillStyle = '#8c8c8c'; rx.fillRect(0, 0, tw, th); // roughness ~0.55
    // profile bands (13 pts -> v): tread center v ~ .38..0.62
    // circumferential grooves: horizontal dark bands in tread region
    const treadY0 = th * 0.38, treadY1 = th * 0.62;
    ctx.fillStyle = '#0a0a0b';
    for (const gy of [0.415, 0.5, 0.585]) {
      ctx.fillRect(0, th * gy - 7, tw, 14);
    }
    hx.fillStyle = '#303030';
    for (const gy of [0.415, 0.5, 0.585]) {
      hx.fillRect(0, th * gy - 7, tw, 14);
    }
    // lateral sipes (blocks)
    ctx.fillStyle = '#0d0d0e';
    hx.fillStyle = '#5a5a5a';
    const blocks = 64;
    for (let i = 0; i < blocks; i++) {
      const x = (i / blocks) * tw;
      const off = (i % 2) * 12;
      ctx.fillRect(x + 4, treadY0 + off, 6, treadY1 - treadY0 - 24 - off);
      hx.fillRect(x + 4, treadY0 + off, 6, treadY1 - treadY0 - 24 - off);
    }
    // shoulder blocks
    for (const [y0, y1] of [[th * 0.30, treadY0], [treadY1, th * 0.70]]) {
      for (let i = 0; i < blocks; i++) {
        const x = (i / blocks) * tw;
        ctx.fillStyle = i % 2 ? '#0e0e10' : '#161618';
        ctx.fillRect(x + 3, y0, tw / blocks - 8, y1 - y0);
      }
    }
    // sidewall: ribs + lettering
    ctx.fillStyle = '#17171a';
    ctx.fillRect(0, 0, tw, th * 0.28);
    ctx.fillRect(0, th * 0.72, tw, th * 0.28);
    ctx.fillStyle = '#1d1d21';
    for (let i = 0; i < 90; i++) {
      const x = (i / 90) * tw;
      ctx.fillRect(x, th * 0.10, 3, th * 0.14);
      ctx.fillRect(x, th * 0.76, 3, th * 0.14);
    }
    // raised lettering (upper sidewall)
    ctx.save();
    ctx.fillStyle = '#26262b';
    ctx.font = 'bold 44px Arial';
    ctx.textBaseline = 'middle';
    for (let r = 0; r < 3; r++) {
      const x0 = (r / 3) * tw + 40;
      ctx.fillText('255/45 R20', x0, th * 0.20);
      ctx.fillText('ARIYA EV', x0 + 380, th * 0.82);
    }
    ctx.restore();
    // height for lettering
    hx.save();
    hx.fillStyle = '#b0b0b0';
    hx.font = 'bold 44px Arial';
    hx.textBaseline = 'middle';
    for (let r = 0; r < 3; r++) {
      const x0 = (r / 3) * tw + 40;
      hx.fillText('255/45 R20', x0, th * 0.20);
      hx.fillText('ARIYA EV', x0 + 380, th * 0.82);
    }
    hx.restore();
    noiseInto(ctx, tw, th, 0.04);
    noiseInto(rx, tw, th, 0.10);
  }
  M.tireTex = tex(tireC, { srgb: true });
  M.tireNormal = tex(heightToNormal(tireH, 3.2));
  M.tireRough = tex(tireR);
  M.tire = new THREE.MeshStandardMaterial({
    map: M.tireTex,
    normalMap: M.tireNormal,
    normalScale: new THREE.Vector2(1.4, 1.4),
    roughnessMap: M.tireRough,
    roughness: 1.0,
    metalness: 0.0,
    envMapIntensity: 0.7,
  });

  M.rimAlloy = new THREE.MeshStandardMaterial({
    color: 0xc9ccd1,
    metalness: 1.0,
    roughness: 0.24,
    envMapIntensity: 1.4,
  });
  M.rimDark = new THREE.MeshStandardMaterial({
    color: 0x2a2c31,
    metalness: 0.9,
    roughness: 0.4,
    envMapIntensity: 1.0,
  });
  M.rimChrome = M.chrome;
  M.rimLug = new THREE.MeshStandardMaterial({
    color: 0x8f939a,
    metalness: 1.0,
    roughness: 0.32,
  });
  M.rimDisc = new THREE.MeshStandardMaterial({
    color: 0x6a6d72,
    metalness: 1.0,
    roughness: 0.55,
  });
  M.rimCaliper = new THREE.MeshStandardMaterial({
    color: 0x9aa0a6,
    metalness: 0.7,
    roughness: 0.45,
  });

  /* ========== lights ========== */
  M.lensClear = new THREE.MeshPhysicalMaterial({
    color: 0xdfe8ee,
    transparent: true,
    opacity: 0.32,
    roughness: 0.03,
    metalness: 0,
    clearcoat: 1,
    envMapIntensity: 1.8,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  M.housingDark = new THREE.MeshStandardMaterial({
    color: 0x07080a,
    metalness: 0.5,
    roughness: 0.35,
  });
  M.reflector = new THREE.MeshStandardMaterial({
    color: 0xf4f6f8,
    metalness: 1.0,
    roughness: 0.06,
    envMapIntensity: 1.6,
  });
  M.ledWhite = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xdfeaff,
    emissiveIntensity: 3.0,
    roughness: 0.2,
    metalness: 0,
  });
  M.drlWhite = new THREE.MeshStandardMaterial({
    color: 0xf4f7ff,
    emissive: 0xe8f0ff,
    emissiveIntensity: 4.0,
    roughness: 0.18,
    metalness: 0,
  });
  M.ledAmber = new THREE.MeshStandardMaterial({
    color: 0xffa028,
    emissive: 0xff8a10,
    emissiveIntensity: 2.4,
    roughness: 0.25,
    metalness: 0,
  });
  M.tailRed = new THREE.MeshStandardMaterial({
    color: 0x550407,
    emissive: 0xff1a24,
    emissiveIntensity: 2.2,
    roughness: 0.22,
    metalness: 0,
  });
  M.tailDark = new THREE.MeshPhysicalMaterial({
    color: 0x14060a,
    transparent: true,
    opacity: 0.75,
    roughness: 0.06,
    metalness: 0,
    clearcoat: 1,
    depthWrite: false,
  });
  M.amberEmissive = M.ledAmber;
  M.redEmissive = M.tailRed;

  /* ========== interior ========== */
  const leatherN = heightToNormal(valueNoise(512, 512, 110), 1.6);
  M.leatherNormal = tex(leatherN);
  // stitch lines drawn on top of grain
  {
    const ctx = leatherN.getContext('2d');
    ctx.strokeStyle = 'rgba(60,60,255,0.0)';
  }
  M.leather = new THREE.MeshStandardMaterial({
    color: 0x1b1c20,
    normalMap: M.leatherNormal,
    normalScale: new THREE.Vector2(0.9, 0.9),
    roughness: 0.62,
    metalness: 0.0,
    envMapIntensity: 0.7,
  });
  M.leatherStitch = new THREE.MeshStandardMaterial({
    color: 0x2e3036,
    normalMap: M.leatherNormal,
    normalScale: new THREE.Vector2(0.9, 0.9),
    roughness: 0.58,
    metalness: 0.0,
    envMapIntensity: 0.7,
  });
  M.plasticMatte = new THREE.MeshStandardMaterial({
    color: 0x17181b,
    roughness: 0.85,
    metalness: 0.05,
    envMapIntensity: 0.55,
  });
  M.plasticGloss = new THREE.MeshPhysicalMaterial({
    color: 0x0b0c0e,
    roughness: 0.2,
    metalness: 0.1,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
    envMapIntensity: 1.0,
  });
  // wood trim
  const woodC = canvas(512, 256);
  {
    const ctx = woodC.getContext('2d');
    ctx.fillStyle = '#3c3229';
    ctx.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 90; i++) {
      ctx.strokeStyle = `rgba(${40 + Math.random() * 40},${32 + Math.random() * 30},${24 + Math.random() * 24},0.5)`;
      ctx.lineWidth = 1 + Math.random() * 3;
      const y = Math.random() * 256;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(170, y + (Math.random() - 0.5) * 22, 340, y + (Math.random() - 0.5) * 22, 512, y);
      ctx.stroke();
    }
  }
  M.wood = new THREE.MeshPhysicalMaterial({
    map: tex(woodC, { srgb: true }),
    roughness: 0.42,
    metalness: 0.05,
    clearcoat: 0.6,
    clearcoatRoughness: 0.2,
    envMapIntensity: 0.9,
  });
  // dual display screen
  const scrC = canvas(2048, 400);
  {
    const ctx = scrC.getContext('2d');
    ctx.fillStyle = '#05070b';
    ctx.fillRect(0, 0, 2048, 400);
    // cluster (left half behind wheel)
    const cx = 500, cy = 200;
    // speed arc
    ctx.strokeStyle = '#2b6cb0';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(cx, cy + 40, 140, Math.PI * 0.8, Math.PI * 1.55);
    ctx.stroke();
    ctx.strokeStyle = '#1de0ff';
    ctx.beginPath();
    ctx.arc(cx, cy + 40, 140, Math.PI * 0.8, Math.PI * 1.05);
    ctx.stroke();
    ctx.fillStyle = '#e8f4ff';
    ctx.font = 'bold 96px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('0', cx, cy + 30);
    ctx.font = '30px Arial';
    ctx.fillStyle = '#7fb2d9';
    ctx.fillText('km/h', cx, cy + 72);
    ctx.font = '26px Arial';
    ctx.fillStyle = '#9ad7a4';
    ctx.textAlign = 'left';
    ctx.fillText('READY', 120, 80);
    ctx.fillStyle = '#cfe6f7';
    ctx.fillText('P', 820, 90);
    ctx.fillText('412 km', 120, 340);
    ctx.fillText('18.2 kWh/100km', 620, 340);
    // center display (right)
    ctx.fillStyle = '#0a1018';
    ctx.fillRect(1080, 30, 920, 340);
    ctx.strokeStyle = '#1a2c40';
    ctx.strokeRect(1080, 30, 920, 340);
    // map-ish
    ctx.fillStyle = '#12233a';
    ctx.fillRect(1100, 50, 560, 300);
    ctx.strokeStyle = '#1f4a75';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(1140, 330);
    ctx.bezierCurveTo(1260, 240, 1300, 180, 1420, 150);
    ctx.bezierCurveTo(1500, 130, 1560, 100, 1630, 80);
    ctx.stroke();
    ctx.strokeStyle = '#48c8ff';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(1140, 330);
    ctx.bezierCurveTo(1260, 240, 1300, 180, 1420, 150);
    ctx.stroke();
    // energy tiles
    ctx.fillStyle = '#0e1a28';
    ctx.fillRect(1690, 50, 290, 140);
    ctx.fillRect(1690, 210, 290, 140);
    ctx.fillStyle = '#8fd0ff';
    ctx.font = '34px Arial';
    ctx.textAlign = 'left';
    ctx.fillText('21.5°C', 1720, 115);
    ctx.fillText('86%', 1720, 275);
    ctx.fillStyle = '#4a90d9';
    ctx.fillRect(1720, 300, 200, 14);
    // status bar
    ctx.fillStyle = '#0a1420';
    ctx.fillRect(1080, 0, 920, 26);
    ctx.fillStyle = '#6fa8d8';
    ctx.font = '20px Arial';
    ctx.fillText('ARIYA', 1100, 20);
    ctx.textAlign = 'right';
    ctx.fillText('10:33', 1975, 20);
  }
  M.screenTex = tex(scrC, { srgb: true });
  M.screen = new THREE.MeshStandardMaterial({
    map: M.screenTex,
    emissiveMap: M.screenTex,
    emissive: 0xffffff,
    emissiveIntensity: 1.15,
    roughness: 0.16,
    metalness: 0.1,
    envMapIntensity: 1.1,
  });
  M.ambientBlue = new THREE.MeshStandardMaterial({
    color: 0x0a2438,
    emissive: 0x3fa8ff,
    emissiveIntensity: 2.4,
    roughness: 0.4,
  });
  M.copperAccent = new THREE.MeshStandardMaterial({
    color: 0xb87333,
    metalness: 1.0,
    roughness: 0.3,
    envMapIntensity: 1.3,
  });

  /* ========== environment ========== */
  const grd = canvas(1024, 1024);
  {
    const ctx = grd.getContext('2d');
    const g = ctx.createRadialGradient(512, 512, 60, 512, 512, 512);
    g.addColorStop(0, '#26292e');
    g.addColorStop(0.45, '#1a1c20');
    g.addColorStop(1, '#0b0c0e');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1024, 1024);
  }
  M.groundTex = tex(grd, { srgb: true });
  M.ground = new THREE.MeshStandardMaterial({
    map: M.groundTex,
    color: 0xffffff,
    roughness: 0.5,
    metalness: 0.0,
    envMapIntensity: 0.8,
  });

  const bgC = canvas(64, 512);
  {
    const ctx = bgC.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0, '#2a2e35');
    g.addColorStop(0.5, '#14161a');
    g.addColorStop(1, '#07080a');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 512);
  }
  M.bgTex = tex(bgC, { srgb: true });

  /* ---------- paint color control ---------- */
  M.setPaintColor = (hex) => {
    M.paint.color.set(hex);
    M.capPaint.color.set(hex);
  };
  M._all = [];
  return M;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
