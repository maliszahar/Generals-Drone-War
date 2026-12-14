import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
// FileReader is a browser API used by GLTFExporter to collect binary blobs.
globalThis.FileReader=class {readAsArrayBuffer(blob){blob.arrayBuffer().then(v=>{this.result=v;this.onloadend?.()})} readAsDataURL(blob){blob.arrayBuffer().then(v=>{this.result=`data:${blob.type};base64,${Buffer.from(v).toString('base64')}`;this.onloadend?.()})}};
const root=new T.Group();root.name='FieldBarracks';
const mat=(name,color,metalness=0,roughness=.85)=>{const m=new T.MeshStandardMaterial({name,color,metalness,roughness});return m};
const concrete=mat('Concrete',0x99978a),dark=mat('Dark metal',0x303b36,.55),trim=mat('Concrete trim',0x696e62), roof=mat('Roof membrane',0x444b40),glass=mat('Window glass',0x31494b,.55,.25),sand=mat('Sandbag canvas',0x93866a),wood=mat('Weathered wood',0x5d5948),blue=mat('Ukrainian blue',0x2564a1),yellow=mat('Ukrainian yellow',0xe6c74a), net=mat('Net fabric',0x555c40);
const camo=[0x75775a,0x595e48,0x929078,0x454d3e,0xa9a084].map((c,i)=>mat('MM14 '+i,c));
function box(name,x,y,z,w,h,d,m,parent=root){const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.name=name;o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
function cyl(name,x,y,z,r,h,m){const o=new T.Mesh(new T.CylinderGeometry(r,r,h,8),m);o.name=name;o.position.set(x,y,z);o.castShadow=true;root.add(o);return o}
// Two continuous storeys; window frames are recessed into dark window bays.
box('Foundation',0,.18,0,14.5,.36,7.8,trim);box('Ground floor',0,1.78,0,14,2.85,7.3,concrete);box('Upper floor',0,4.62,0,14,2.65,7.3,camo[0]);
box('Floor stringcourse',0,3.25,0,14.22,.22,7.5,trim);box('Roof slab',0,6.02,0,14.3,.25,7.6,trim);box('Roof surface',0,6.17,0,13.9,.12,7.2,roof);
for(const [x,z,w,d] of [[0,-3.68,14.1,.18],[0,3.68,14.1,.18],[-7,0,.18,7.2],[7,0,.18,7.2]])box('Roof parapet',x,6.38,z,w,.38,d,trim);
// Repeatable MM-14 inspired pixels, integrated flush with upper cladding.
let seed=601;function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
for(let x=-6.75;x<7;x+=.36)for(let y=3.43;y<5.87;y+=.30){if(rand()>.63)continue;let w=(1+Math.floor(rand()*3))*.12;for(let z of [-3.656,3.656])box('Cladding pixel',x,y,z,w,.30,.012,camo[Math.floor(rand()*camo.length)]);}
for(let z=-3.45;z<3.6;z+=.36)for(let y=3.43;y<5.87;y+=.30){if(rand()>.62)continue;for(let x of [-7.006,7.006])box('Side cladding pixel',x,y,z,.012,.30,.25,camo[Math.floor(rand()*camo.length)]);}
function windowFront(x,y,z){box('Window recess',x,y,z,1.03,1.18,.07,dark);box('Glazing',x,y,z+(z>0?.045:-.045),.83,.98,.025,glass);box('Window mullion',x,y,z+(z>0?.07:-.07),.055,.99,.04,trim);box('Sill',x,y-.59,z+(z>0?.10:-.10),1.16,.09,.26,trim)}
for(const z of [-3.68,3.68])for(const x of [-5.6,-3.4,-1.2,1.2,3.4,5.6]){windowFront(x,4.67,z);if(z<0||Math.abs(x)>1.5)windowFront(x,1.85,z)}
function windowSide(x,y,z){box('Window side recess',x,y,z,.07,1.18,1.03,dark);box('Side glazing',x+(x>0?.045:-.045),y,z,.025,.98,.83,glass);box('Side mullion',x+(x>0?.07:-.07),y,z,.04,.99,.055,trim);box('Side sill',x+(x>0?.10:-.10),y-.59,z,.26,.09,1.16,trim)}
for(const x of [-7.03,7.03])for(const z of [-2.3,0,2.3])for(const y of [1.85,4.67])windowSide(x,y,z);
// Clearly defined recessed entrance, canopy, stairs, side railings.
box('Entrance recess',0,1.46,3.68,2.05,2.5,.09,dark);box('Double doors',0,1.45,3.75,1.65,2.27,.09,wood);box('Door centre mullion',0,1.45,3.82,.07,2.25,.08,trim);for(let x of [-.38,.38]){box('Door window',x,1.85,3.82,.52,.65,.03,glass);box('Door handle',x+(x<0?.20:-.20),1.25,3.86,.05,.22,.04,trim)}
box('Entrance canopy',0,3.02,4.3,2.9,.2,1.65,roof);for(let x of [-1.24,1.24])box('Canopy post',x,1.48,4.98,.12,2.96,.12,trim);box('Landing',0,.33,4.48,2.9,.35,1.55,trim);for(let i=0;i<3;i++)box('Entrance step',0,.20-i*.06,5.35+i*.25,2.7,.17-i*.035,.34,concrete);
// Roof details: vents, plinths, antenna, roofing seams.
for(let x of [-5.3,-3.1,2.8,5]){box('Vent base',x,6.30,-1.5,.8,.22,.8,trim);box('Vent housing',x,6.56,-1.5,.56,.42,.56,dark);box('Vent cap',x,6.79,-1.5,.72,.08,.72,trim)}
for(let x=-6;x<=6;x+=1.5)box('Roof seam',x,6.245,0,.025,.014,7,trim);
cyl('Antenna mast',4.65,7.57,.9,.045,2.6,dark);for(let y of [6.9,7.6,8.3]){box('Antenna crossbar',4.65,y,.9,.8,.035,.035,dark)}
// Draped camouflage mesh on low, attached rooftop supports; open strips suggest mesh, not a floating slab.
for(let x of [-4.8,-2,0])for(let z of [-1.9,1.5])cyl('Net support',x,6.46,z,.035,.55,dark);
for(let x=-5.1;x<=.4;x+=.16)for(let z=-2.15;z<=1.7;z+=.18){if(rand()>.43)continue;let y=6.62-.13*Math.sin((x+5.1)/5.5*Math.PI)*Math.sin((z+2.15)/3.85*Math.PI);let o=box('Net weave',x,y,z,.24,.018,.11,net);o.rotation.y=rand()*.7-.35}
// Flagpole rises from an anchored plate; the flag is made of connected horizontal strips.
cyl('Flagpole',1.9,4.15,4.14,.045,4.7,dark);box('Flagpole mount',1.9,1.84,4.14,.3,.12,.3,trim);
for(let i=0;i<10;i++){let x=2.02+i*.105;for(let j=0;j<2;j++){const o=box('Flag stripe',x,6.22-j*.30,4.14+Math.sin(i*.7)*.045,.115,.3,.025,j?yellow:blue);o.rotation.y=Math.sin(i*.7)*.12}}
// Sandbags follow the entrance, sit on the ground and overlap naturally.
for(let side of [-1,1])for(let row=0;row<2;row++)for(let i=0;i<4;i++){let o=box('Sandbag',side*(1.78+i*.52),.18+row*.27,4.34+(row%2)*.1,.52,.27,.38,sand);o.rotation.y=(rand()-.5)*.12}
for(let x of [-5.8,5.8]){box('Equipment crate',x,.44,4.12,1.15,.85,.7,dark);for(let y of [.2,.68])box('Crate rib',x,y,4.49,1.1,.055,.04,trim)}
// Game build merges static meshes by material to keep draw calls low. Viewer keeps individual parts.
let output=root;
function gatherFlags(){const grouped=new Map();root.traverse(o=>{if(!o.isMesh||o.name!=='Flag stripe')return;let geo=o.geometry.clone();geo.applyMatrix4(o.matrixWorld);let list=grouped.get(o.material)||[];list.push(geo);grouped.set(o.material,list)});let g=new T.Group();g.name='NationalFlag';for(const [material,parts] of grouped){let mesh=new T.Mesh(mergeGeometries(parts),material);mesh.name=material.name;g.add(mesh)}return g}

if(process.argv.includes('--game')){root.updateMatrixWorld(true);const groups=new Map();root.traverse(o=>{if(!o.isMesh||o.name==='Flag stripe')return;let g=o.geometry.clone();g.applyMatrix4(o.matrixWorld);const a=groups.get(o.material)||[];a.push(g);groups.set(o.material,a)});output=new T.Group();output.name='FieldBarracksOptimized';output.scale.setScalar(.73);for(const [material,parts] of groups){let mesh=new T.Mesh(mergeGeometries(parts),material);mesh.name=material.name;output.add(mesh)}output.add(gatherFlags());}
const exporter=new GLTFExporter();let ab=await new Promise((resolve,reject)=>exporter.parse(output,resolve,reject,{binary:true,onlyVisible:true}));
// Embed a small repeatable concrete albedo PNG and attach it to the concrete material.
function crc32(b){let c=0xffffffff;for(let x of b){c^=x;for(let k=0;k<8;k++)c=(c>>>1)^(0xedb88320&-(c&1))}return(c^0xffffffff)>>>0}function chunk(t,d){const a=Buffer.from(t),n=Buffer.alloc(4),crc=Buffer.alloc(4);n.writeUInt32BE(d.length);crc.writeUInt32BE(crc32(Buffer.concat([a,d])));return Buffer.concat([n,a,d,crc])}let ih=Buffer.alloc(13);ih.writeUInt32BE(64);ih.writeUInt32BE(64,4);ih[8]=8;ih[9]=2;let rows=[];for(let y=0;y<64;y++){let row=Buffer.alloc(193);for(let x=0;x<64;x++){let v=210+Math.floor(rand()*35);if(x%32===0||y%32===0)v=185;row.fill(v,1+x*3,4+x*3)}rows.push(row)}let png=Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ih),chunk('IDAT',deflateSync(Buffer.concat(rows))),chunk('IEND',Buffer.alloc(0))]);
let src=Buffer.from(ab),jlen=src.readUInt32LE(12),doc=JSON.parse(src.subarray(20,20+jlen).toString()),bp=20+jlen,blen=src.readUInt32LE(bp),bin=src.subarray(bp+8,bp+8+blen),offset=(bin.length+3)&~3;doc.bufferViews.push({buffer:0,byteOffset:offset,byteLength:png.length});doc.images=[{bufferView:doc.bufferViews.length-1,mimeType:'image/png',name:'Procedural concrete'}];doc.samplers=[{wrapS:10497,wrapT:10497}];doc.textures=[{sampler:0,source:0}];doc.materials.find(m=>m.name==='Concrete').pbrMetallicRoughness.baseColorTexture={index:0};let binary=Buffer.concat([bin,Buffer.alloc(offset-bin.length),png]);binary=Buffer.concat([binary,Buffer.alloc((4-binary.length%4)%4)]);doc.buffers[0].byteLength=binary.length;let json=Buffer.from(JSON.stringify(doc));json=Buffer.concat([json,Buffer.alloc((4-json.length%4)%4,0x20)]);let out=Buffer.alloc(12+8+json.length+8+binary.length);out.write('glTF',0);out.writeUInt32LE(2,4);out.writeUInt32LE(out.length,8);out.writeUInt32LE(json.length,12);out.write('JSON',16);json.copy(out,20);let pos=20+json.length;out.writeUInt32LE(binary.length,pos);out.write('BIN\0',pos+4);binary.copy(out,pos+8);writeFileSync(process.argv.includes('--game')?'public/models/field-barracks-game.glb':'public/models/field-barracks.glb',out);console.log('wrote',out.length,'bytes');
