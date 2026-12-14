import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import './map-preview.css';

const SIZE=160*Math.sqrt(7), R=147;
const positions=[{x:0,z:-R},{x:R*Math.sqrt(3)/2,z:R/2},{x:-R*Math.sqrt(3)/2,z:R/2}];
const canvas=document.querySelector('#scene'),menu=document.querySelector('#map-menu'),toggle=document.querySelector('#menu-toggle'),status=document.querySelector('#status');

canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();window.__map3dFailed('3D перервано')});
const renderer=new THREE.WebGLRenderer({canvas,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,innerWidth<=680?1:1.5));renderer.setSize(innerWidth,innerHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.96;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color('#9dac9b');scene.fog=new THREE.Fog('#9dac9b',650,1200);const pmrem=new THREE.PMREMGenerator(renderer);scene.environment=pmrem.fromScene(new RoomEnvironment(),.04).texture;
const camera=new THREE.PerspectiveCamera(46,innerWidth/innerHeight,1,1500);camera.position.set(0,385,315);const controls=new OrbitControls(camera,canvas);controls.target.set(0,0,0);controls.enableDamping=true;controls.minDistance=20;controls.maxDistance=670;controls.maxPolarAngle=Math.PI*.47;controls.screenSpacePanning=true;controls.update();
scene.add(new THREE.HemisphereLight('#e7efdc','#74765b',2.0));const sun=new THREE.DirectionalLight('#fff0cc',2.8);sun.position.set(-180,290,120);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-230,right:230,top:230,bottom:-230,near:10,far:700});sun.shadow.bias=-.00025;sun.shadow.normalBias=.06;scene.add(sun);scene.add(sun.target);
const smooth=(a,b,x)=>{x=THREE.MathUtils.clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
function terrainHeight(x,z){let h=2.5*Math.sin(x*.021)*Math.cos(z*.018)+1.2*Math.cos(x*.049+z*.031)+.7*Math.sin(z*.077-x*.044);let flat=0;for(const p of positions)flat=Math.max(flat,1-smooth(20,45,Math.hypot(x-p.x,z-p.z)));return h*(1-flat)}
let seed=654311;function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}const groundCanvas=document.createElement('canvas');groundCanvas.width=2048;groundCanvas.height=2048;const ctx=groundCanvas.getContext('2d');ctx.fillStyle='#798168';ctx.fillRect(0,0,2048,2048);
for(let i=0;i<8500;i++){let x=random()*2048,y=random()*2048,r=2+random()*22;ctx.fillStyle=random()>.5?'rgba(172,166,112,.065)':'rgba(43,69,46,.055)';ctx.beginPath();ctx.ellipse(x,y,r*2,r,random()*3,0,Math.PI*2);ctx.fill()}
const uv=(x,z)=>[(x/SIZE+.5)*2048,(z/SIZE+.5)*2048];
// Existing models only: the broad markings below are ground paths, not new objects.
for(const p of positions){const [x,y]=uv(p.x,p.z),[cx,cy]=uv(0,0);ctx.lineCap='round';ctx.strokeStyle='rgba(90,76,53,.35)';ctx.lineWidth=52;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x*.65+cx*.35+(y-cy)*.10,y*.65+cy*.35-(x-cx)*.10,cx,cy);ctx.stroke();ctx.strokeStyle='rgba(162,144,102,.75)';ctx.lineWidth=38;ctx.stroke();ctx.fillStyle='rgba(170,157,120,.30)';ctx.beginPath();ctx.arc(x,y,132,0,Math.PI*2);ctx.fill()}
for(let i=0;i<35000;i++){const x=random()*2048,y=random()*2048;ctx.fillStyle=random()>.5?'rgba(217,205,159,.11)':'rgba(35,49,34,.10)';ctx.fillRect(x,y,1+random()*3,1+random()*2)}
const texture=new THREE.CanvasTexture(groundCanvas);texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());const geometry=new THREE.PlaneGeometry(SIZE,SIZE,180,180);geometry.rotateX(-Math.PI/2);const p=geometry.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,terrainHeight(p.getX(i),p.getZ(i)));geometry.computeVertexNormals();const ground=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({map:texture,roughness:1}));ground.receiveShadow=true;scene.add(ground);
const basePlate=new THREE.Mesh(new THREE.BoxGeometry(SIZE,3,SIZE),new THREE.MeshStandardMaterial({color:'#5a5b49',roughness:1}));basePlate.position.y=-9;scene.add(basePlate);
const loader=new GLTFLoader();const models=[['hq','/models/map-command-center.glb'],['factory','/models/tank-factory-yard-game.glb'],['bank','/models/ukraine-bank-game.glb'],['barracks','/models/field-barracks-game.glb'],['pillbox','/models/map-pillbox.glb'],['tank','/models/t64bv.glb']];
const setup=[['hq',0,0],['factory',18,8],['bank',-19,4],['barracks',-7,19],['pillbox',10,24],['tank',5,13],['tank',11,15]];
async function loadModels(){const loaded=await Promise.allSettled(models.map(async([id,url])=>[id,(await loader.loadAsync(url)).scene]));const templates=new Map(loaded.filter(v=>v.status==='fulfilled').map(v=>v.value));const failed=loaded.filter(v=>v.status==='rejected');if(failed.length){status.textContent=`Не завантажено моделей: ${failed.length}. Онови сторінку.`;console.error(failed)}else status.textContent='Карта готова до огляду. Використано наявні моделі гри.';
const roots=[];
for(let i=0;i<3;i++){const base=positions[i],angle=Math.atan2(-base.x,-base.z),group=new THREE.Group();group.position.set(base.x,terrainHeight(base.x,base.z),base.z);group.rotation.y=angle;scene.add(group);roots.push(group);for(const [type,x,z] of setup){const template=templates.get(type);if(!template)continue;const obj=template.clone(true);obj.position.set(x,0,z);obj.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});group.add(obj)}}
// Three positions are equally distant from the centre and each other.
window.__mapPreview={size:SIZE,positions,modelCount:templates.size,bases:roots.length};}
loadModels();
const labels=[...document.querySelectorAll('.world-label')];const targetPoint=new THREE.Vector3();
function setView(view){if(document.body.classList.contains('fallback-active'))return;document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('selected',b.dataset.view===view));if(view==='all'){camera.position.set(0,385,315);controls.target.set(0,0,0)}else{const p=positions[Number(view)];controls.target.set(p.x,0,p.z);camera.position.set(p.x+45,44,p.z+55)}controls.update();if(innerWidth<=680){menu.hidden=true;toggle.setAttribute('aria-expanded','false')}}
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>setView(b.dataset.view)));
const temp=new THREE.Vector3();let verifiedFrame=false;function animate(){requestAnimationFrame(animate);controls.update();for(let i=0;i<labels.length;i++){const q=positions[i];temp.set(q.x,19,q.z).project(camera);const visible=temp.z>-1&&temp.z<1&&Math.abs(temp.x)<1&&Math.abs(temp.y)<1;labels[i].style.display=visible?'':'none';if(visible){labels[i].style.left=`${(temp.x*.5+.5)*innerWidth}px`;labels[i].style.top=`${(-temp.y*.5+.5)*innerHeight}px`}}renderer.render(scene,camera);if(!verifiedFrame){verifiedFrame=true;try{const gl=renderer.getContext(),pixel=new Uint8Array(4);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);if(pixel[0]+pixel[1]+pixel[2]>0)window.__map3dReady();else window.__map3dFailed('3D не показав зображення');}catch(e){window.__map3dFailed('3D недоступний')}}}animate();
window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
