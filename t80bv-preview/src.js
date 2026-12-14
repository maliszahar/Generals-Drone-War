import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import './style.css';
const canvas=document.querySelector('#scene'), renderer=new THREE.WebGLRenderer({canvas,antialias:true}); renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.1; renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x121c18);scene.environment=new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment()).texture;
const camera=new THREE.PerspectiveCamera(38,1,.1,150);camera.position.set(10,7,12);const controls=new OrbitControls(camera,canvas);controls.target.set(0,1,0);controls.enableDamping=true;controls.minDistance=5;controls.maxDistance=30;controls.maxPolarAngle=Math.PI/2.02;controls.update();
scene.add(new THREE.HemisphereLight(0xc3d9cb,0x222117,2));const light=new THREE.DirectionalLight(0xffedce,3);light.position.set(4,12,7);light.castShadow=true;light.shadow.mapSize.set(2048,2048);Object.assign(light.shadow.camera,{left:-12,right:12,top:12,bottom:-12});scene.add(light);
const ground=new THREE.Mesh(new THREE.CircleGeometry(45,96),new THREE.MeshStandardMaterial({color:0x273328,roughness:1}));ground.rotation.x=-Math.PI/2;ground.position.y=-.02;ground.receiveShadow=true;scene.add(ground);
// These are viewer demonstrations, not animations embedded in the GLB.
let tank, turret, barrel, wheels = [], moving = false, rotating = false, motionPhase = 0, shotAge = Infinity;
let boostRemaining = 0, armorReady = true, impactAge = Infinity;
let barrelRest = 0, muzzleZ = 4.38, flash, smoke;
const clock = new THREE.Clock(), muzzle = new THREE.Vector3();
const idleButton = document.querySelector('#idle'), moveButton = document.querySelector('#move'), fireButton = document.querySelector('#fire');
const turretButton = document.querySelector('#turret'), boostButton = document.querySelector('#breakthrough'), armorButton = document.querySelector('#armor'), resetArmorButton = document.querySelector('#reset-armor'), abilityStatus = document.querySelector('#ability-status');
const actionButtons = [idleButton, moveButton, fireButton, turretButton, boostButton, armorButton, resetArmorButton];
actionButtons.forEach(button => button.disabled = true);
function setMoving(value) {
  moving = value;
  for (const [button, selected] of [[idleButton, !value], [moveButton, value]]) {
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  }
}
idleButton.addEventListener('click', () => { boostRemaining = 0; boostButton.classList.remove('active'); setMoving(false); });
moveButton.addEventListener('click', () => setMoving(true));
turretButton.addEventListener('click', () => {
  rotating = !rotating;
  turretButton.classList.toggle('active', rotating);
  turretButton.setAttribute('aria-pressed', String(rotating));
  turretButton.textContent = rotating ? '■ Зупинити башту' : '⟳ Поворот башти';
});
boostButton.addEventListener('click', () => {
  boostRemaining = 5; setMoving(true); boostButton.classList.add('active');
  abilityStatus.textContent = 'Прорив: прискорення на 5 секунд (демонстрація).';
});
resetArmorButton.addEventListener('click', () => {
  armorReady = true; abilityStatus.textContent = 'ДЗ відновлено: наступне влучання буде послаблене (демонстрація).';
});
function radialTexture(stops) {
  const image = document.createElement('canvas'); image.width = image.height = 128;
  const ctx = image.getContext('2d'), gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  stops.forEach(([offset, color]) => gradient.addColorStop(offset, color));
  ctx.fillStyle = gradient; ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(image);
}
const flashTexture = radialTexture([[0,'rgba(255,255,230,1)'],[.15,'rgba(255,238,150,1)'],[.4,'rgba(255,142,28,.75)'],[1,'rgba(255,70,0,0)']]);
const smokeTexture = radialTexture([[0,'rgba(185,183,160,.7)'],[.45,'rgba(130,130,116,.35)'],[1,'rgba(100,100,90,0)']]);
flash = new THREE.Sprite(new THREE.SpriteMaterial({map: flashTexture, transparent:true, depthWrite:false, blending:THREE.AdditiveBlending}));
smoke = new THREE.Sprite(new THREE.SpriteMaterial({map: smokeTexture, transparent:true, depthWrite:false}));
const impact = new THREE.Sprite(new THREE.SpriteMaterial({map: flashTexture, transparent:true, depthWrite:false, blending:THREE.AdditiveBlending}));
flash.visible = smoke.visible = impact.visible = false; scene.add(flash, smoke, impact);
armorButton.addEventListener('click', () => {
  if (!tank) return;
  tank.updateMatrixWorld(true);
  impact.position.set(0.9, 1.65, 0.6); tank.localToWorld(impact.position);
  impactAge = 0; impact.visible = true;
  abilityStatus.textContent = armorReady ? 'ДЗ спрацював: перше влучання умовно послаблене. Блок витрачено.' : 'ДЗ уже витрачено: це влучання не послаблене. Відновіть ДЗ.';
  armorReady = false;
});
fireButton.addEventListener('click', () => {
  if (!barrel) return;
  tank.updateMatrixWorld(true);
  // Each tank has a different barrel length; muzzleZ comes from its mesh.
  muzzle.set(0, 0, muzzleZ); barrel.localToWorld(muzzle);
  flash.position.copy(muzzle); smoke.position.copy(muzzle);
  shotAge = 0; flash.visible = smoke.visible = true;
});
// Initial comparison prototypes, not a balance patch or historical reconstructions.
// Descriptions follow the user-provided upgrade-tree document; visual variants
// reuse the two existing models until the missing reference images are supplied.
const levels = [
 {name:'Т-64', file:'t64bv.glb', description:'Базовий варіант: 115-мм гармата, без динамічного захисту та зенітного кулемета.', stats:'У грі: 450 HP · 75 шкоди', note:'Рівень 0: модель на основі Т-64БВ без блоків ДЗ; тонший ствол і прихований кулемет — попередня ілюстрація.'},
 {name:'Т-64А', file:'t64bv.glb', description:'125-мм гармата та зенітний кулемет; без динамічного захисту.', stats:'У грі: 500 HP · 85 шкоди', note:'Рівень 1: попередній варіант на основі Т-64БВ без блоків ДЗ, не точна модель Т-64А.'},
 {name:'Т-64Б', file:'t64bv.glb', description:'Лазерний далекомір і кероване озброєння «Кобра».', stats:'У грі: 560 HP · 95 шкоди · ракета', note:'Рівень 2: модель без ДЗ із умовним кольором оптики; точне обладнання Т-64Б ще не змодельоване.'},
 {name:'Т-64БВ', file:'t64bv.glb', description:'Динамічний захист «Контакт-1» на башті та корпусі.', stats:'У грі: 620 HP · 105 шкоди · 3 заряди ДЗ', note:'Рівень 3: наявна модель Т-64БВ із блоками ДЗ.'},
 {name:'Т-64БМ «Булат»', file:'bulat.glb', description:'Модулі «Ніж», двигун 850 к.с. та комплекс «Комбат».', stats:'У грі: 820 HP · 125 шкоди · 5 зарядів ДЗ', note:'Рівень 4: наявна модель «Булата»; модулі броні відрізняються від Т-64БВ.'},
 {name:'Т-64БМ2', file:'bulat.glb', description:'Потужніший двигун 6ТД-1 і модернізована оптика.', stats:'У грі: 850 HP · 130 шкоди · 5 зарядів ДЗ', note:'Рівень 5 — тимчасово модель «Булата»: моторний відсік і оптика БМ2 ще не змодельовані.'},
];
let t64Level=0, currentVariant='t64';
const levelSwitcher=document.querySelector('#level-switcher'), levelDetails=document.querySelector('#level-details');
const levelPrev=document.querySelector('#level-prev'),levelNext=document.querySelector('#level-next');
function updateLevelUI() {
  const active=currentVariant==='t64', level=levels[t64Level];
  levelSwitcher.hidden=levelDetails.hidden=!active;
  document.querySelector('#level-current').textContent=`${t64Level} / 5 · ${level.name}`;
  document.querySelector('#level-heading').textContent=`Рівень ${t64Level} — ${level.name}`;
  document.querySelector('#level-description').textContent=level.description;
  document.querySelector('#level-stats').textContent=level.stats;
  levelPrev.disabled=t64Level===0;levelNext.disabled=t64Level===levels.length-1;
}
levelPrev.addEventListener('click',()=>{if(t64Level>0){t64Level--;loadVariant('t64')}});
levelNext.addEventListener('click',()=>{if(t64Level<levels.length-1){t64Level++;loadVariant('t64')}});
const variants = {
  t64: {name:'Т-64', file:'t64bv.glb', notice:''},
  t80: {name:'Т-80БВ', file:'t80bv-concept.glb', notice:'Прототип на основі Т-64БВ. Сітка — лише у переглядачі, перед додаванням у гру її ще треба оцінити.'},
  crusader: {name:'Хрестоносець', file:'crusader.glb', notice:'Тестовий танк противника. Його модель не змінювали.'},
};
const switchButtons = [...document.querySelectorAll('[data-variant]')], status = document.querySelector('#status');
let loadNumber = 0;
function addComparisonDetails(root, which, level) {
  if(which==='t64'){
    if(level<3) root.traverse(object=>{
      // GLTFLoader splits the source meshes by material. Hide complete ERA
      // submeshes, never add improvised plates over the existing geometry.
      if(object.isMesh && object.material?.name==='EraArmor') object.visible=false;
    });
    if(level===0){
      const weapon=root.getObjectByName('NSVT_Cupola');if(weapon)weapon.visible=false;
      const gun=root.getObjectByName('GunBarrel');if(gun){gun.scale.x=.92;gun.scale.y=.92;}
    }
    if(level===2){
      const turret=root.getObjectByName('Turret');
      if(turret)turret.traverse(object=>{
        if(object.isMesh && object.material?.name==='OpticsGlass'){
          object.material=object.material.clone();object.material.color.set(0x26788d);
        }
      });
    }
    return;
  }
  if(which!=='t80') return;
  // The added rear louvers in this prototype float above the engine deck.
  // Hide them in the viewer pending a proper replacement; do not alter the game GLB.
  const floatingLouvers=root.getObjectByName('Concept_Turbine_Louvres');
  if(floatingLouvers)floatingLouvers.visible=false;
  const tower=root.getObjectByName('Turret'); if(!tower) return;
  // Project each net vertex onto the existing turret rather than floating it
  // above the surface. This overlay is a preview, not part of the GLB.
  root.updateMatrixWorld(true);
  const ray = new THREE.Raycaster(), down = new THREE.Vector3(0,-1,0), points=[];
  function surface(x,z) {
    const start=tower.localToWorld(new THREE.Vector3(x,3,z));
    ray.set(start,down);
    const hit=ray.intersectObject(tower,true).find(h=>{
      const local=tower.worldToLocal(h.point.clone());
      return local.y > .1 && local.y < 1.3;
    });
    if(!hit) return null;
    const p=tower.worldToLocal(hit.point.clone()); p.y+=.012; return p;
  }
  // Irregular net threads: sample each strand in short pieces and project
  // every point onto the turret. Never bridge missing hits or sharp steps.
  const xMin=-.66,xMax=.66,zMin=-1.17,zMax=-.48;
  function inside(x,z) {
    const u=(x-(xMin+xMax)/2)/((xMax-xMin)/2),v=(z-(zMin+zMax)/2)/((zMax-zMin)/2);
    return u*u+v*v<.95+.08*Math.sin(x*13+z*9);
  }
  function strand(fixed, alongX, strandIndex) {
    let prev=null;
    for(let i=0;i<=36;i++){
      const t=i/36, wave=.012*Math.sin(t*17+strandIndex*1.7);
      const x=alongX ? xMin+(xMax-xMin)*t : fixed+wave;
      const z=alongX ? fixed+wave : zMin+(zMax-zMin)*t;
      const p=inside(x,z)?surface(x,z):null;
      if(prev&&p&&Math.abs(prev.y-p.y)<.045)points.push(prev.x,prev.y,prev.z,p.x,p.y,p.z);
      prev=p;
    }
  }
  for(let i=0;i<8;i++)strand(zMin+(zMax-zMin)*i/7,true,i);
  for(let i=0;i<14;i++)strand(xMin+(xMax-xMin)*i/13,false,i);
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  const net=new THREE.LineSegments(geometry,new THREE.LineBasicMaterial({color:0x53543a}));net.name='PreviewSurfaceNet';tower.add(net);
}
function barrelMuzzleZ(object) {
  object.updateWorldMatrix(true,true);
  const box=new THREE.Box3().setFromObject(object), p=new THREE.Vector3(); let max=-Infinity;
  for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z]){
    p.set(x,y,z); object.worldToLocal(p); max=Math.max(max,p.z);
  }
  return Number.isFinite(max) ? max : 4.38;
}
function disposeModel(root) {
  const geometries=new Set(), materials=new Set(), textures=new Set();
  root.traverse(o=>{
    if(o.geometry)geometries.add(o.geometry);
    if(o.material)for(const mat of (Array.isArray(o.material)?o.material:[o.material])){
      materials.add(mat); for(const value of Object.values(mat))if(value && value.isTexture)textures.add(value);
    }
  });
  geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());
}
function loadVariant(which){
  currentVariant=which;updateLevelUI();
  const stage=which==='t64'?t64Level:null;
  const settings=stage===null?variants[which]:{...variants.t64,...levels[stage],notice:levels[stage].note};
  const request=++loadNumber;
  switchButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.variant===which)));
  actionButtons.forEach(button=>button.disabled=true); status.hidden=false;status.textContent='Завантаження моделі…';
  new GLTFLoader().load('./models/'+settings.file,g=>{
    if(request!==loadNumber) {disposeModel(g.scene);return;}
    if(tank){scene.remove(tank);disposeModel(tank);}
    tank=g.scene;barrel=tank.getObjectByName('GunBarrel')||tank.getObjectByName('Barrel');turret=tank.getObjectByName('Turret');wheels=[];
    addComparisonDetails(tank,which,stage);
    tank.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}if(/^(Wheel_[LR]\d+|Sprocket_[LR]|Idler_[LR])$/.test(o.name))wheels.push(o)});
    barrelRest=barrel ? barrel.position.z : 0;muzzleZ=barrel ? barrelMuzzleZ(barrel) : 4.38;motionPhase=0;shotAge=Infinity;impactAge=Infinity;boostRemaining=0;armorReady=true;
    flash.visible=smoke.visible=impact.visible=false;boostButton.classList.remove('active');setMoving(false);
    rotating=false;turretButton.classList.remove('active');turretButton.setAttribute('aria-pressed','false');turretButton.textContent='⟳ Поворот башти';
    scene.add(tank);idleButton.disabled=moveButton.disabled=boostButton.disabled=armorButton.disabled=resetArmorButton.disabled=false;fireButton.disabled=!barrel;turretButton.disabled=!turret;
    document.querySelector('#model-name').textContent=settings.name;
    document.querySelector('#model-notice').textContent=settings.notice;
    document.querySelector('#model-subtitle').textContent=which==='t64'?`Рівень ${stage} · попередня модель`:which==='t80'?'Сітка — попередній варіант':'Модель із гри';
    switchButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.variant===which)));
    document.querySelector('#t80-abilities').hidden=which!=='t80';
    status.hidden=!!barrel;if(!barrel)status.textContent='Ствол для демонстрації пострілу не знайдено.';
  },undefined,e=>{if(request===loadNumber){console.error(e);status.textContent='Не вдалося завантажити модель.'}});
}
switchButtons.forEach(button=>button.addEventListener('click',()=>loadVariant(button.dataset.variant)));
loadVariant('t64');
function resize(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h);camera.aspect=w/h;if(w>=680&&!document.querySelector('#menu').hidden)camera.setViewOffset(w,h,Math.round(Math.min(85,w*.07)),0,w,h);else camera.clearViewOffset();camera.updateProjectionMatrix()}addEventListener('resize',resize);resize();
renderer.setAnimationLoop(()=>{
  const dt=Math.min(clock.getDelta(), .05);
  if (turret && rotating) turret.rotation.y += dt * .65;
  if (boostRemaining > 0) {
    boostRemaining = Math.max(0, boostRemaining - dt);
    if (boostRemaining === 0) { boostButton.classList.remove('active'); abilityStatus.textContent = 'Прорив завершився. Рух триває зі звичайною швидкістю.'; }
  }
  if (impactAge !== Infinity) {
    impactAge += dt; impact.visible = impactAge < .4; impact.scale.setScalar(1.2 + impactAge * 2);
    impact.material.opacity = Math.max(0, 1 - impactAge / .4);
    if (impactAge >= .4) impactAge = Infinity;
  }
  if (tank && moving) {
    const oldZ = 1.8 * Math.sin(motionPhase);
    motionPhase += dt * (boostRemaining > 0 ? 1.3 : .65);
    tank.position.z = 1.8 * Math.sin(motionPhase);
    const distance = tank.position.z - oldZ;
    wheels.forEach(wheel => wheel.rotation.x += distance / .275);
  }
  if (Number.isFinite(shotAge)) {
    shotAge += dt;
    if (barrel) barrel.position.z = barrelRest - (shotAge < .08 ? .28 * shotAge / .08 : .28 * Math.max(0, 1 - (shotAge-.08)/.35));
    flash.visible = shotAge < .16; flash.scale.setScalar(2.2 + shotAge * 5); flash.material.opacity = Math.max(0,1-shotAge/.16);
    smoke.visible = shotAge < 1.3; smoke.position.y += dt*.55; smoke.scale.setScalar(1 + shotAge*1.8); smoke.material.opacity = Math.max(0,1-shotAge/1.3);
    if (shotAge >= 1.3) shotAge = Infinity;
  }
  controls.update();renderer.render(scene,camera)
});
const menu=document.querySelector('#menu'),toggle=document.querySelector('#toggle');function show(v){menu.hidden=!v;toggle.textContent=v?'✕ Сховати':'☰ Меню';toggle.setAttribute('aria-expanded',String(v));resize()}show(innerWidth>=680);toggle.addEventListener('click',()=>show(menu.hidden));
