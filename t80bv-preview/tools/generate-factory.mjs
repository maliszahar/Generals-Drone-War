import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
// FileReader is a browser API used by GLTFExporter to collect binary blobs.
globalThis.FileReader=class {readAsArrayBuffer(blob){blob.arrayBuffer().then(v=>{this.result=v;this.onloadend?.()})} readAsDataURL(blob){blob.arrayBuffer().then(v=>{this.result=`data:${blob.type};base64,${Buffer.from(v).toString('base64')}`;this.onloadend?.()})}};
const root=new T.Group();root.name='TankFactory';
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
for(let x of [-6.7,6.7]){box('Crane track support',x,4.0,0,.18,.24,9.7,trim);for(let z of [-4,0,4])box('Crane support column',x,2.25,z,.18,3.5,.2,trim)}box('Overhead crane beam',0,4.25,0,13.3,.35,.38,yellow);box('Crane trolley',0,4.0,0,.7,.35,.6,dark);cyl('Hoist cable',0,3.25,0,.035,1.2,dark);box('Hoist hook',0,2.62,0,.23,.15,.23,dark);
// Safe access ladder and roof hand rails.
for(let x of [6.15,6.72]){let rail=cyl('Ladder upright',x,3.2,-5.38,.035,5.7,dark)}for(let y=.55;y<6;y+=.33)box('Ladder rung',6.43,y,-5.38,.6,.05,.055,trim);
cyl('Flag pole',-6.6,6.9,4.4,.045,2.7,dark);for(let i=0;i<9;i++)for(let j=0;j<2;j++)box('Flag stripe',-6.46+i*.11,7.78-j*.27,4.4+Math.sin(i*.6)*.045,.12,.27,.025,j?yellow:blue);
// Steel access ramp and painted safety lines.
for(const x of [-3.5,3.5]){box('Ramp slab',x,.12,6.4,5.8,.24,2.6,trim);for(let side of [-1,1])box('Ramp edge marking',x+side*2.65,.25,6.4,.09,.02,2.4,yellow)}

const exporter=new GLTFExporter();let ab=await new Promise((resolve,reject)=>exporter.parse(root,resolve,reject,{binary:true,onlyVisible:true}));
// Embed a small repeatable concrete albedo PNG and attach it to the concrete material.
function crc32(b){let c=0xffffffff;for(let x of b){c^=x;for(let k=0;k<8;k++)c=(c>>>1)^(0xedb88320&-(c&1))}return(c^0xffffffff)>>>0}function chunk(t,d){const a=Buffer.from(t),n=Buffer.alloc(4),crc=Buffer.alloc(4);n.writeUInt32BE(d.length);crc.writeUInt32BE(crc32(Buffer.concat([a,d])));return Buffer.concat([n,a,d,crc])}let ih=Buffer.alloc(13);ih.writeUInt32BE(64);ih.writeUInt32BE(64,4);ih[8]=8;ih[9]=2;let rows=[];for(let y=0;y<64;y++){let row=Buffer.alloc(193);for(let x=0;x<64;x++){let v=210+Math.floor(rand()*35);if(x%32===0||y%32===0)v=185;row.fill(v,1+x*3,4+x*3)}rows.push(row)}let png=Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ih),chunk('IDAT',deflateSync(Buffer.concat(rows))),chunk('IEND',Buffer.alloc(0))]);
let src=Buffer.from(ab),jlen=src.readUInt32LE(12),doc=JSON.parse(src.subarray(20,20+jlen).toString()),bp=20+jlen,blen=src.readUInt32LE(bp),bin=src.subarray(bp+8,bp+8+blen),offset=(bin.length+3)&~3;doc.bufferViews.push({buffer:0,byteOffset:offset,byteLength:png.length});doc.images=[{bufferView:doc.bufferViews.length-1,mimeType:'image/png',name:'Procedural concrete'}];doc.samplers=[{wrapS:10497,wrapT:10497}];doc.textures=[{sampler:0,source:0}];doc.materials.find(m=>m.name==='Concrete').pbrMetallicRoughness.baseColorTexture={index:0};let binary=Buffer.concat([bin,Buffer.alloc(offset-bin.length),png]);binary=Buffer.concat([binary,Buffer.alloc((4-binary.length%4)%4)]);doc.buffers[0].byteLength=binary.length;let json=Buffer.from(JSON.stringify(doc));json=Buffer.concat([json,Buffer.alloc((4-json.length%4)%4,0x20)]);let out=Buffer.alloc(12+8+json.length+8+binary.length);out.write('glTF',0);out.writeUInt32LE(2,4);out.writeUInt32LE(out.length,8);out.writeUInt32LE(json.length,12);out.write('JSON',16);json.copy(out,20);let pos=20+json.length;out.writeUInt32LE(binary.length,pos);out.write('BIN\0',pos+4);binary.copy(out,pos+8);writeFileSync('public/models/tank-factory-concept.glb',out);console.log('wrote',out.length,'bytes');
