import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
// FileReader is a browser API used by GLTFExporter to collect binary blobs.
globalThis.FileReader=class {readAsArrayBuffer(blob){blob.arrayBuffer().then(v=>{this.result=v;this.onloadend?.()})} readAsDataURL(blob){blob.arrayBuffer().then(v=>{this.result=`data:${blob.type};base64,${Buffer.from(v).toString('base64')}`;this.onloadend?.()})}};
const root=new T.Group();root.name='TankFactoryYard';
const mat=(name,color,metalness=0,roughness=.85)=>{const m=new T.MeshStandardMaterial({name,color,metalness,roughness});return m};
const concrete=mat('Concrete',0x99978a),dark=mat('Dark metal',0x303b36,.55),trim=mat('Concrete trim',0x696e62), roof=mat('Roof membrane',0x444b40),glass=mat('Window glass',0x31494b,.55,.25),sand=mat('Sandbag canvas',0x93866a),wood=mat('Weathered wood',0x5d5948),blue=mat('Ukrainian blue',0x2564a1),yellow=mat('Ukrainian yellow',0xe6c74a), net=mat('Net fabric',0x555c40);
const camo=[0x75775a,0x595e48,0x929078,0x454d3e,0xa9a084].map((c,i)=>mat('MM14 '+i,c));
function box(name,x,y,z,w,h,d,m,parent=root){const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.name=name;o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
function cyl(name,x,y,z,r,h,m){const o=new T.Mesh(new T.CylinderGeometry(r,r,h,8),m);o.name=name;o.position.set(x,y,z);o.castShadow=true;root.add(o);return o}
let seed=601;function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}

// Concrete foundation and the load-bearing shell; two working door openings on the +Z front.
box('Foundation',0,.18,0,16,.36,11,trim);box('Workshop floor',0,.40,0,15.4,.14,10.4,concrete);
box('Rear wall',0,2.8,-5.15,15.4,4.9,.35,concrete);for(const x of [-7.55,7.55])box('Side wall',x,2.8,0,.3,4.9,10.1,concrete);
for(const x of [-7.0,0,7.0])box('Front pier',x,2.6,5.12,x===0?1.0:1.3,4.45,.38,concrete);box('Front lintel',0,5.0,5.12,15.4,1.1,.38,trim);
// Gate panels are separate named groups so the viewer can raise them.
for(const x of [-3.5,3.5]){let gate=new T.Group();gate.name=x<0?'GateLeft':'GateRight';gate.position.set(x,.42,5.01);root.add(gate);box('Gate plate',0,2,0,5.7,4,.17,dark,gate);for(let y=.35;y<4;y+=.43)box('Gate rib',0,y,.105,5.65,.045,.05,trim,gate);for(let z of [-1.8,-.6,.6,1.8])box('Gate vertical brace',z,2,.13,.08,3.9,.055,roof,gate);for(const side of [-1,1])box('Gate guide',x+side*2.98,2.65,5.18,.16,4.55,.22,trim)}
for(let x of [-5.6,-1.3,1.3,5.6])box('Upper clerestory',x,5.18,5.34,1.85,.5,.06,glass);
box('Main roof',0,5.47,0,15.9,.22,10.5,roof);for(let x of [-7.8,7.8])box('Roof parapet',x,5.73,0,.18,.42,10.6,trim);for(let z of [-5.25,5.25])box('Roof parapet',0,5.73,z,15.7,.42,.18,trim);
// Three low-profile skylight lanterns, with protective frames.
for(const z of [-3,0,3]){box('Skylight plinth',0,5.65,z,11,.2,1.45,trim);box('Skylight glass',0,5.8,z,10.6,.16,1.12,glass);for(let x=-4.8;x<5;x+=1.2)box('Skylight frame',x,5.9,z,.06,.08,1.15,dark)}
for(let x of [-5.8,-3.8,3.8,5.8])for(let z of [-3.5,3.5]){box('Roof extractor base',x,5.72,z,.8,.25,.8,trim);box('Roof extractor',x,6.05,z,.56,.47,.56,dark);box('Vent hood',x,6.32,z,.75,.1,.75,trim)}
// Industrial bays, wall ribs, windows and pipes.
for(const side of [-1,1]){let x=side*7.74;for(let z=-4.3;z<=4.4;z+=2.15){box('External structural pier',x,2.8,z,.24,4.85,.2,trim);box('Workshop window',x+side*.13,4.06,z+1,.04,1.2,1.55,glass);for(let a of [-.5,0,.5])box('Window mullion',x+side*.17,4.06,z+1+a,.05,1.2,.055,trim)}for(let y of [1.1,1.5]){let pipe=cyl('External service pipe',x+side*.25,y,0,.055,9.2,dark);pipe.rotation.x=Math.PI/2}for(let z of [-3.7,0,3.7])box('Pipe support',x+side*.18,1.3,z,.35,.75,.1,trim)}
// A low attached office block, its doors, windows and steps.
box('Office wing',-9.2,1.68,-1,3.3,2.8,7.8,concrete);box('Office roof',-9.2,3.15,-1,3.55,.2,8,roof);box('Office entrance',-9.3,1.37,2.93,1.05,2.25,.07,dark);box('Office door glass',-9.3,1.87,2.98,.65,.62,.04,glass);box('Office landing',-9.3,.23,3.35,1.6,.3,.8,trim);for(let z of [-3.5,-1.2,1]){box('Office window',-10.88,1.85,z,.06,1,1.2,dark);box('Office glass',-10.92,1.85,z,.03,.8,1,glass);box('Office mullion',-10.95,1.85,z,.04,.8,.06,trim)}
// Service and machinery equipment integrated with the building.
box('Compressor base',9.05,.27,-2.8,2.7,.4,3.2,trim);for(let z of [-3.5,-2.2]){let tank=cyl('Air receiver',9.15,1.1,z,.45,1.9,dark);tank.rotation.z=Math.PI/2;box('Receiver bracket',9.15,.5,z,1.6,.5,.18,trim)}box('Electrical cabinet',8.3,1.2,2,1.0,1.9,1.5,dark);box('Cabinet door',8.84,1.25,2,.06,1.65,1.25,wood);
// Crane runway behind the entrance; gantry beam, trolley and hook are visible through the bay.
for(let x of [-6.7,6.7]){box('Crane track support',x,4.0,0,.18,.24,9.7,trim);for(let z of [-4,0,4])box('Crane support column',x,2.25,z,.18,3.5,.2,trim)}box('Overhead crane beam',0,4.25,0,13.3,.35,.38,yellow);box('Crane trolley',0,4.0,0,.7,.35,.6,dark);cyl('HoistCable',0,3.25,0,.035,1.2,dark);box('Hoist hook',0,2.62,0,.23,.15,.23,dark);
// Safe access ladder and roof hand rails.
for(let x of [6.15,6.72]){let rail=cyl('Ladder upright',x,3.2,-5.38,.035,5.7,dark)}for(let y=.55;y<6;y+=.33)box('Ladder rung',6.43,y,-5.38,.6,.05,.055,trim);
cyl('Flag pole',-6.6,6.9,4.4,.045,2.7,dark);for(let i=0;i<9;i++)for(let j=0;j<2;j++)box('Flag stripe',-6.46+i*.11,7.78-j*.27,4.4+Math.sin(i*.6)*.045,.12,.27,.025,j?yellow:blue);
// Steel access ramp and painted safety lines.
for(const x of [-3.5,3.5]){box('Ramp slab',x,.12,6.4,5.8,.24,2.6,trim);for(let side of [-1,1])box('Ramp edge marking',x+side*2.65,.25,6.4,.09,.02,2.4,yellow)}


// Open workshop apron and integrated repair yard. The crane rolls on rails parallel to the exit.
box('Repair yard foundation',0,.095,12.6,19,.19,16.3,concrete);
for(let x=-8.7;x<=8.8;x+=1.75)box('Yard paving seam',x,.195,12.6,.025,.012,16.1,trim);
for(let z=5;z<=20.5;z+=1.75)box('Yard paving seam',0,.196,z,18.8,.012,.025,trim);
// Two lines of continuous rail, sleepers and flush grates; travel lane stays open.
for(let x of [-8.1,8.1]){box('Rail concrete foundation',x,.22,13,.52,.22,15,trim);box('Gantry rail',x,.37,13,.14,.12,15,dark);for(let z=5.9;z<=20;z+=.8)box('Rail fastening',x,.37,z,.35,.08,.14,dark)}
// A grounded movable gantry: wheels on rails, twin sloping legs and trussed transverse beam.
let gantry=new T.Group();gantry.name='YardGantry';gantry.position.set(0,0,14.1);root.add(gantry);
for(let side of [-1,1]){let x=side*8.1;box('Rail bogie',x,.59,0,.65,.34,2.2,dark,gantry);for(let z of [-.78,.78]){let wheel=new T.Mesh(new T.CylinderGeometry(.20,.20,.18,12),trim);wheel.name='Gantry wheel';wheel.rotation.z=Math.PI/2;wheel.position.set(x,.49,z);gantry.add(wheel)}
 for(let z of [-.68,.68]){let leg=box('Gantry leg',side*7.85,3.62,z,.36,5.9,.36,trim,gantry);leg.rotation.z=side*.085}box('Gantry base crossbrace',x,1.17,0,.3,.26,1.8,dark,gantry);box('Gantry top saddle',side*7.55,6.52,0,.75,.42,2.05,trim,gantry)}
for(let z of [-.70,.70]){box('Gantry upper girder',0,6.98,z,15.8,.34,.28,trim,gantry);box('Gantry lower girder',0,6.2,z,15.8,.26,.28,dark,gantry);for(let x=-7.1;x<7.2;x+=1.1){let brace=box('Girder diagonal',x,6.59,z,.08,1.2,.12,trim,gantry);brace.rotation.z=(Math.floor((x+7.1)/1.1)%2?1:-1)*.9}}
for(let x of [-7.5,-5,-2.5,0,2.5,5,7.5])box('Girder transverse tie',x,6.65,0,.18,.2,1.7,trim,gantry);
let trolley=new T.Group();trolley.name='YardTrolley';trolley.position.set(2.7,6.04,0);gantry.add(trolley);box('Trolley housing',0,0,0,1.15,.45,1.25,dark,trolley);box('Hoist motor',0,-.33,0,.55,.35,.55,trim,trolley);box('HoistCable',0,-1.08,0,.035,1.2,.035,dark,trolley);box('LiftingHook',0,-1.72,0,.2,.16,.24,yellow,trolley);
// Closed service trench between tracks: individual steel covers over an outlined pit.
box('Inspection pit border',3.5,.205,11.7,2.15,.045,6.1,trim);box('Inspection pit covers',3.5,.235,11.7,1.7,.045,5.7,dark);
for(let z=8.95;z<14.5;z+=.22)box('Grate slat',3.5,.267,z,1.64,.025,.075,trim);
// Tool cabinets, service hose and stacked wheels at perimeter, not blocking doors.
for(let z of [8.2,9.6,11.0]){box('Workshop tool cabinet',-7.15,.7,z,.85,1.05,.9,dark);for(let y of [.4,.65,.9])box('Tool drawer',-6.70,y,z,.03,.16,.70,trim)}
for(let z of [16.5,17.9])for(let y of [.45,1.05]){let wheel=new T.Mesh(new T.CylinderGeometry(.34,.34,.23,16),dark);wheel.name='Spare road wheel';wheel.rotation.z=Math.PI/2;wheel.position.set(-7.2,y,z);root.add(wheel)}
for(let z of [7.2,8.7,10.2])box('Boundary bollard',9.25,.6,z,.14,1.0,.14,yellow);

// Optimized game build: merge static geometry by PBR material; keep gates and crane movable.
let output=root;
function gatherFlags(){const grouped=new Map();root.traverse(o=>{if(!o.isMesh||o.name!=='Flag stripe')return;let geo=o.geometry.clone();geo.applyMatrix4(o.matrixWorld);let list=grouped.get(o.material)||[];list.push(geo);grouped.set(o.material,list)});let g=new T.Group();g.name='NationalFlag';for(const [material,parts] of grouped){let mesh=new T.Mesh(mergeGeometries(parts),material);mesh.name=material.name;g.add(mesh)}return g}

if(process.argv.includes('--game')){
 root.updateMatrixWorld(true);const dynamicNames=new Set(['YardGantry','GateLeft','GateRight']);const groups=new Map();
 root.traverse(o=>{if(!o.isMesh||o.name==='Flag stripe')return;let a=o;while(a&&a!==root){if(dynamicNames.has(a.name))return;a=a.parent}const g=o.geometry.clone();g.applyMatrix4(o.matrixWorld);const list=groups.get(o.material)||[];list.push(g);groups.set(o.material,list)});
 output=new T.Group();output.name='FactoryGame';output.scale.setScalar(.7);
 for(const [material,parts] of groups){const m=new T.Mesh(mergeGeometries(parts),material);m.name=material.name;output.add(m)}
 function mergedMoving(source,excluded){
  const g=new T.Group();g.name=source.name;g.position.copy(source.position);g.quaternion.copy(source.quaternion);g.scale.copy(source.scale);
  const inv=source.matrixWorld.clone().invert(),byMat=new Map();
  source.traverse(o=>{if(!o.isMesh)return;let a=o;while(a&&a!==source){if(excluded.has(a.name))return;a=a.parent}const geo=o.geometry.clone();geo.applyMatrix4(inv.clone().multiply(o.matrixWorld));const list=byMat.get(o.material)||[];list.push(geo);byMat.set(o.material,list)});
  for(const [m,parts] of byMat){const mesh=new T.Mesh(mergeGeometries(parts),m);mesh.name=m.name;g.add(mesh)}return g;
 }
 for(const name of ['GateLeft','GateRight'])output.add(mergedMoving(root.getObjectByName(name),new Set()));
 const crane=root.getObjectByName('YardGantry'),compact=mergedMoving(crane,new Set(['YardTrolley']));compact.add(crane.getObjectByName('YardTrolley').clone(true));output.add(compact);
output.add(gatherFlags());}
const exporter=new GLTFExporter();let ab=await new Promise((resolve,reject)=>exporter.parse(output,resolve,reject,{binary:true,onlyVisible:true}));
// Embed a small repeatable concrete albedo PNG and attach it to the concrete material.
function crc32(b){let c=0xffffffff;for(let x of b){c^=x;for(let k=0;k<8;k++)c=(c>>>1)^(0xedb88320&-(c&1))}return(c^0xffffffff)>>>0}function chunk(t,d){const a=Buffer.from(t),n=Buffer.alloc(4),crc=Buffer.alloc(4);n.writeUInt32BE(d.length);crc.writeUInt32BE(crc32(Buffer.concat([a,d])));return Buffer.concat([n,a,d,crc])}let ih=Buffer.alloc(13);ih.writeUInt32BE(64);ih.writeUInt32BE(64,4);ih[8]=8;ih[9]=2;let rows=[];for(let y=0;y<64;y++){let row=Buffer.alloc(193);for(let x=0;x<64;x++){let v=210+Math.floor(rand()*35);if(x%32===0||y%32===0)v=185;row.fill(v,1+x*3,4+x*3)}rows.push(row)}let png=Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ih),chunk('IDAT',deflateSync(Buffer.concat(rows))),chunk('IEND',Buffer.alloc(0))]);
let src=Buffer.from(ab),jlen=src.readUInt32LE(12),doc=JSON.parse(src.subarray(20,20+jlen).toString()),bp=20+jlen,blen=src.readUInt32LE(bp),bin=src.subarray(bp+8,bp+8+blen),offset=(bin.length+3)&~3;doc.bufferViews.push({buffer:0,byteOffset:offset,byteLength:png.length});doc.images=[{bufferView:doc.bufferViews.length-1,mimeType:'image/png',name:'Procedural concrete'}];doc.samplers=[{wrapS:10497,wrapT:10497}];doc.textures=[{sampler:0,source:0}];doc.materials.find(m=>m.name==='Concrete').pbrMetallicRoughness.baseColorTexture={index:0};let binary=Buffer.concat([bin,Buffer.alloc(offset-bin.length),png]);binary=Buffer.concat([binary,Buffer.alloc((4-binary.length%4)%4)]);doc.buffers[0].byteLength=binary.length;let json=Buffer.from(JSON.stringify(doc));json=Buffer.concat([json,Buffer.alloc((4-json.length%4)%4,0x20)]);let out=Buffer.alloc(12+8+json.length+8+binary.length);out.write('glTF',0);out.writeUInt32LE(2,4);out.writeUInt32LE(out.length,8);out.writeUInt32LE(json.length,12);out.write('JSON',16);json.copy(out,20);let pos=20+json.length;out.writeUInt32LE(binary.length,pos);out.write('BIN\0',pos+4);binary.copy(out,pos+8);writeFileSync(process.argv.includes('--game')?'public/models/tank-factory-yard-game.glb':'public/models/tank-factory-yard.glb',out);console.log('wrote',out.length,'bytes');
