import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';

/* Studio environment: IBL + key/fill/rim lights + floor + contact shadow */

export function createEnvironment(mats, renderer) {
  const scene = new THREE.Scene();
  scene.background = mats.bgTex;

  // image-based lighting from RoomEnvironment
  // (PMREMGenerator REQUIRES the renderer in three >= 0.16x — without it
  //  fromScene() throws "Cannot read properties of undefined (reading
  //  'autoClear')" and the whole module dies before the loader hides)
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.85;
  pmrem.dispose();

  RectAreaLightUniformsLib.init();

  // key light (soft shadow)
  const key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.position.set(5.5, 7.5, 4.5);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.left = -3.6;
  key.shadow.camera.right = 3.6;
  key.shadow.camera.top = 3.6;
  key.shadow.camera.bottom = -3.6;
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 22;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.02;
  scene.add(key);

  // cool fill
  const fill = new THREE.DirectionalLight(0xbfd4e8, 0.55);
  fill.position.set(-6, 4, -3.5);
  scene.add(fill);

  // rim / kicker
  const rim = new THREE.DirectionalLight(0xffe8d0, 0.7);
  rim.position.set(-4, 3, 6);
  scene.add(rim);

  // large overhead softbox (hood highlight)
  const soft = new THREE.RectAreaLight(0xffffff, 5.5, 7, 3.2);
  soft.position.set(0.5, 5.2, 0);
  soft.lookAt(0.5, 0, 0);
  scene.add(soft);

  const hemi = new THREE.HemisphereLight(0x9fb4c8, 0x0c0d10, 0.35);
  scene.add(hemi);

  // floor
  const floor = new THREE.Mesh(new THREE.CircleGeometry(40, 64), mats.ground);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  floor.name = 'studio_floor';
  scene.add(floor);

  // soft contact-shadow blob under the car
  const aoC = document.createElement('canvas');
  aoC.width = aoC.height = 512;
  {
    const ctx = aoC.getContext('2d');
    const g = ctx.createRadialGradient(256, 256, 40, 256, 256, 250);
    g.addColorStop(0, 'rgba(0,0,0,0.62)');
    g.addColorStop(0.55, 'rgba(0,0,0,0.34)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);
  }
  const aoTex = new THREE.CanvasTexture(aoC);
  const ao = new THREE.Mesh(
    new THREE.PlaneGeometry(7.2, 4.0),
    new THREE.MeshBasicMaterial({
      color: 0x000000, alphaMap: aoTex, transparent: true,
      opacity: 0.75, depthWrite: false,
    })
  );
  ao.rotation.x = -Math.PI / 2;
  ao.position.y = 0.012;
  ao.renderOrder = -2;   // draw before glass so shadows don't tint windows
  scene.add(ao);

  // per-wheel darker patches
  const wheelC = document.createElement('canvas');
  wheelC.width = wheelC.height = 128;
  {
    const ctx = wheelC.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
    g.addColorStop(0, 'rgba(0,0,0,0.85)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
  }
  const wTex = new THREE.CanvasTexture(wheelC);
  for (const [wx, wz] of [[1.3875, 0.79], [1.3875, -0.79], [-1.3875, 0.79], [-1.3875, -0.79]]) {
    const p = new THREE.Mesh(
      new THREE.PlaneGeometry(1.3, 1.0),
      new THREE.MeshBasicMaterial({
        color: 0x000000, alphaMap: wTex, transparent: true,
        opacity: 0.8, depthWrite: false,
      })
    );
    p.rotation.x = -Math.PI / 2;
    p.position.set(wx, 0.016, wz);
    p.renderOrder = -1;
    scene.add(p);
  }

  return { scene, key };
}
