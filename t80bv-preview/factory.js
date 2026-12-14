import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import './barracks.css';
const canvas=document.querySelector('#scene'),status=document.querySelector('#status'),menu=document.querySelector('#menu'),toggle=document.querySelector('#toggle');menu.hidden=matchMedia('(max-width:680px)').matches;toggle.setAttribute('aria-expanded',String(!menu.hidden));toggle.onclick=()=>{menu.hidden=!menu.hidden;toggle.setAttribute('aria-expanded',String(!menu.hidden))};
const renderer=new THREE.WebGLRenderer({canvas,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setSize(innerWidth,innerHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x9ba99b);scene.environment=new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(),.04).texture;
const camera=new THREE.PerspectiveCamera(43,innerWidth/innerHeight,.1,200);camera.position.set(27,26,39);function frame(){if(innerWidth>680)camera.setViewOffset(innerWidth,innerHeight,Math.min(165,innerWidth*.15),0,innerWidth,innerHeight);else camera.clearViewOffset()}frame();const controls=new OrbitControls(camera,canvas);controls.target.set(0,2.6,6);controls.enableDamping=true;controls.minDistance=13;controls.maxDistance=60;controls.maxPolarAngle=Math.PI*.48;controls.update();scene.add(new THREE.HemisphereLight(0xe3e9d2,0x4f5949,2));const sun=new THREE.DirectionalLight(0xffecd0,3);sun.position.set(-12,23,18);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:1,far:80});sun.shadow.bias=-.0003;scene.add(sun);
const ground=new THREE.Mesh(new THREE.PlaneGeometry(100,100),new THREE.MeshStandardMaterial({color:0x727a66,roughness:1}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);let yard=new THREE.Mesh(new THREE.BoxGeometry(28,.05,22),new THREE.MeshStandardMaterial({color:0x7b7b6a,roughness:1}));yard.position.set(0,.025,2);yard.receiveShadow=true;scene.add(yard);
const loader=new GLTFLoader();let model,gate,tank,prototype,gantry,trolley,craneTime=-1,assembly=null,damaged=false,smoke=[],phase=-1,timer=0;const clock=new THREE.Clock();
loader.load('/models/tank-factory-yard.glb',g=>{model=g.scene;model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});gate=model.getObjectByName('GateRight');gantry=model.getObjectByName('YardGantry');trolley=model.getObjectByName('YardTrolley');scene.add(model);status.textContent='Модель готова до огляду.'},undefined,e=>{console.error(e);status.textContent='Не вдалося завантажити завод.'});
loader.load('/models/preview-t64.glb',g=>{prototype=g.scene;const b=new THREE.Box3().setFromObject(prototype),size=new THREE.Vector3();b.getSize(size);prototype.scale.setScalar(4/Math.max(size.x,size.z));prototype.updateMatrixWorld(true);let b2=new THREE.Box3().setFromObject(prototype);prototype.position.y=.4-b2.min.y;prototype.traverse(o=>{if(o.isMesh)o.castShadow=true})},undefined,()=>{status.textContent='Модель танка недоступна.'});
function resetAssembly(){assembly=null;if(gantry)gantry.position.z=14.1;if(trolley){trolley.position.x=2.7;const cable=trolley.getObjectByName('HoistCable'),hook=trolley.getObjectByName('LiftingHook');if(cable){cable.scale.y=1;cable.position.y=-1.08}if(hook)hook.position.y=-1.72}}
document.querySelector('#assemble').onclick=()=>{
 if(!prototype||!gantry||!trolley){status.textContent='Моделі ще завантажуються.';return}
 resetAssembly();craneTime=-1;phase=-1;if(gate)gate.position.y=.42;if(tank)scene.remove(tank);
 tank=prototype.clone(true);tank.position.x=3.5;tank.position.z=11.7;tank.rotation.y=0;scene.add(tank);
 const turret=tank.getObjectByName('Turret'),barrel=tank.getObjectByName('GunBarrel');
 if(!turret||!barrel){status.textContent='Деталі танка недоступні для демонстрації.';scene.remove(tank);tank=null;return}
 assembly={time:0,turret,barrel,turretY:turret.position.y,barrelY:barrel.position.y,stage:-1};turret.visible=false;barrel.visible=false;gantry.position.z=11.7;trolley.position.x=3.5;status.textContent='Складання: підготовка корпусу та ходової частини.';
};
document.querySelector('#deploy').onclick=()=>{resetAssembly();craneTime=-1;if(!prototype||!gate){status.textContent='Моделі ще завантажуються.';return}if(tank)scene.remove(tank);tank=prototype.clone(true);tank.position.x=3.5;tank.position.z=3.2;tank.rotation.y=0;scene.add(tank);phase=0;status.textContent='Демонстрація: ворота відкриваються, танк виїжджає.'};
document.querySelector('#crane').onclick=()=>{if(assembly){status.textContent='Дочекайтеся завершення складання або натисніть «Відновити».';return}if(!gantry||!trolley){status.textContent='Кран ще завантажується.';return}craneTime=0;status.textContent='Демонстрація: кран рухається рейками, візок переміщується над ремонтним постом.'};
document.querySelector('#damage').onclick=()=>{damaged=true;status.textContent='Демонстрація пошкодження: дим над дахом.'};
document.querySelector('#reset').onclick=()=>{damaged=false;phase=-1;craneTime=-1;resetAssembly();if(gantry)gantry.position.z=14.1;if(trolley)trolley.position.x=2.7;if(gate)gate.position.y=.42;if(tank){scene.remove(tank);tank=null}for(const p of smoke){scene.remove(p.mesh);p.mesh.geometry.dispose();p.mesh.material.dispose()}smoke=[];status.textContent='Завод відновлено.'};
function puff(){const m=new THREE.Mesh(new THREE.SphereGeometry(.38,8,6),new THREE.MeshBasicMaterial({color:0x3f433d,transparent:true,opacity:.5,depthWrite:false}));m.position.set(-1+(Math.random()-.5)*1.3,5.7,(Math.random()-.5)*1.2);scene.add(m);smoke.push({mesh:m,age:0})}
function render(){requestAnimationFrame(render);let dt=Math.min(clock.getDelta(),.05);controls.update();if(phase>=0&&tank&&gate){phase+=dt;gate.position.y=.42+Math.min(phase*1.5,4.1);tank.position.z=3.2+Math.max(0,Math.min((phase-2.6)*1.6,8.4))}if(assembly&&tank){
 const a=assembly;a.time+=dt;const t=a.time;
 const stage=t<2?0:t<6?1:t<8?2:t<11?3:t<13?4:5;
 if(stage!==a.stage){a.stage=stage;status.textContent=['Складання: підготовка корпусу та ходової частини.','Складання: кран опускає башту.','Кран переходить до гармати.','Складання: кран опускає гармату.','Танк зібрано — перевірка перед виїздом.','Танк зібрано — виїзд із ремонтного двору.'][stage]}
 a.turret.visible=t>=2;const turretProgress=THREE.MathUtils.clamp((t-2)/4,0,1);a.turret.position.y=a.turretY+3.4*(1-turretProgress);
 a.barrel.visible=t>=8;const barrelProgress=THREE.MathUtils.clamp((t-8)/3,0,1);a.barrel.position.y=a.barrelY+1.8*(1-barrelProgress);
 const cable=trolley.getObjectByName('HoistCable'),hook=trolley.getObjectByName('LiftingHook');
 // The hoist stays aligned with whichever part it carries, not just the tank centre.
 a.turret.updateWorldMatrix(true,false);a.barrel.updateWorldMatrix(true,false);
 const turretPoint=a.turret.localToWorld(new THREE.Vector3(0,1.05,0));
 const barrelPoint=a.barrel.localToWorld(new THREE.Vector3(0,.17,2.2));
 if(t>=2&&t<12){
  let attachment;
  if(t<6)attachment=turretPoint;
  else if(t<8){const travel=(t-6)/2;attachment=turretPoint.clone().lerp(barrelPoint,travel);attachment.y+=Math.sin(travel*Math.PI)*.45}
  else attachment=barrelPoint;
  gantry.position.z=attachment.z;trolley.position.x=attachment.x;gantry.updateWorldMatrix(true,true);
  const target=trolley.worldToLocal(attachment.clone()),detach=t>=11?Math.min(1,t-11):0,hookY=THREE.MathUtils.lerp(target.y,-1.72,detach);
  if(hook)hook.position.y=hookY;if(cable){const length=Math.max(.1,-.48-hookY);cable.scale.y=length/1.2;cable.position.y=(-.48+hookY)/2}
 }else{if(cable){cable.scale.y=1;cable.position.y=-1.08}if(hook)hook.position.y=-1.72}
 if(t>=13)tank.position.z=11.7+Math.min((t-13)*1.7,9);
 if(t>=18.5){resetAssembly();status.textContent='Складання та виїзд завершено.'}
}
 if(craneTime>=0&&gantry&&trolley){craneTime+=dt;gantry.position.z=14.1+Math.sin(Math.min(craneTime,8)*Math.PI/8)*2;trolley.position.x=2.7+Math.sin(Math.min(craneTime,8)*Math.PI/8)*2;if(craneTime>=8)craneTime=-1}if(damaged&&(timer-=dt)<=0){puff();timer=.22}for(let i=smoke.length-1;i>=0;i--){let p=smoke[i];p.age+=dt;p.mesh.position.y+=dt*.65;p.mesh.position.x+=dt*.16;p.mesh.scale.setScalar(1+p.age*.8);p.mesh.material.opacity=Math.max(0,.45*(1-p.age/3));if(p.age>=3){scene.remove(p.mesh);p.mesh.geometry.dispose();p.mesh.material.dispose();smoke.splice(i,1)}}renderer.render(scene,camera)}render();window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;frame();camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
