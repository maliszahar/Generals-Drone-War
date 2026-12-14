import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
// FileReader is a browser API used by GLTFExporter to collect binary blobs.
globalThis.FileReader=class {readAsArrayBuffer(blob){blob.arrayBuffer().then(v=>{this.result=v;this.onloadend?.()})} readAsDataURL(blob){blob.arrayBuffer().then(v=>{this.result=`data:${blob.type};base64,${Buffer.from(v).toString('base64')}`;this.onloadend?.()})}};
const root=new T.Group();root.name='UkraineBank';
const mat=(name,color,metalness=0,roughness=.85)=>{const m=new T.MeshStandardMaterial({name,color,metalness,roughness});return m};
const concrete=mat('Concrete',0x99978a),dark=mat('Dark metal',0x303b36,.55),trim=mat('Concrete trim',0x696e62), roof=mat('Roof membrane',0x444b40),glass=mat('Window glass',0x31494b,.55,.25),sand=mat('Sandbag canvas',0x93866a),wood=mat('Weathered wood',0x5d5948),blue=mat('Ukrainian blue',0x2564a1),yellow=mat('Ukrainian yellow',0xe6c74a), net=mat('Net fabric',0x555c40);
const camo=[0x75775a,0x595e48,0x929078,0x454d3e,0xa9a084].map((c,i)=>mat('MM14 '+i,c));
function box(name,x,y,z,w,h,d,m,parent=root){const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.name=name;o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
function cyl(name,x,y,z,r,h,m){const o=new T.Mesh(new T.CylinderGeometry(r,r,h,8),m);o.name=name;o.position.set(x,y,z);o.castShadow=true;root.add(o);return o}
let seed=601;function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}


// A compact, legible stone banking branch with a lower vault wing.
box('Bank foundation',-2,.22,0,10.8,.44,8.8,trim);box('Main stone block',-2,3.23,0,10.2,5.7,8.0,concrete);box('Stone base course',-2,.63,0,10.45,.52,8.2,trim);
for(let y of [1,3.2,5.95,6.2])box('Stone horizontal cornice',-2,y,0,10.45,.16,8.2,trim);
box('Bank roof',-2,6.35,0,10.6,.20,8.4,roof);for(let z of [-4.1,4.1])box('Roof parapet',-2,6.6,z,10.5,.5,.15,trim);for(let x of [-7.2,3.2])box('Roof side parapet',x,6.6,0,.15,.5,8.2,trim);
for(let x of [-7.0,-5.3,-3.6,-1.9,-.2,1.5,3.0])for(let z of [-4.18,4.18])box('Roof coping pillar',x,6.67,z,.32,.68,.32,concrete);
// Finely divided stonework joints add architectural scale.
for(let y of [1.55,2.1,2.65,3.85,4.4,4.95,5.5]){box('Stone joint',-2,y,4.005,10.15,.018,.012,trim);box('Back stone joint',-2,y,-4.005,10.15,.018,.012,trim)}
for(let x of [-6.8,-5.3,-3.8,-2.3,-.8,.7,2.2])for(let y of [1.28,2.38,3.58,4.68,5.23])box('Stone vertical joint',x,y,4.014,.018,.47,.015,trim);
function windowFront(x,y,z=4.04){box('Window frame',x,y,z,1.1,1.52,.13,trim);box('Window glass',x,y,z+.08,.91,1.29,.04,glass);box('Window vertical mullion',x,y,z+.11,.06,1.26,.04,dark);box('Window horizontal mullion',x,y+.10,z+.11,.91,.055,.04,dark);box('Window head',x,y+.81,z,1.25,.12,.22,concrete);box('Window sill',x,y-.80,z+.1,1.25,.13,.29,trim)}
for(let x of [-6.0,-4.25,-2.5,-.75,1.0,2.25]){windowFront(x,4.65);if(x < -3.0||x>0)windowFront(x,2.02)}
for(let z of [-2.9,-1.0,1.0,2.9])for(let y of [2.02,4.65]){box('Side window frame',-7.14,y,z,.12,1.5,1.1,trim);box('Side window glass',-7.21,y,z,.04,1.28,.9,glass);box('Side window mullion',-7.24,y,z,.04,1.25,.055,dark)}
// Projecting glazed central entrance, columns, lintel and stairs.
box('Entry recess',-1.85,1.7,4.08,2.25,2.55,.1,dark);box('Entry glass doors',-1.85,1.65,4.16,1.82,2.3,.07,glass);box('Entry central divider',-1.85,1.65,4.22,.08,2.3,.06,dark);
box('Entry canopy',-1.85,3.30,4.8,3.2,.18,1.8,roof);for(let x of [-3.22,-.48]){let c=cyl('Entry column',x,1.74,5.5,.11,3.05,trim);box('Column footing',x,.27,5.5,.35,.2,.35,concrete);box('Column capital',x,3.25,5.5,.4,.18,.38,concrete)}
box('Entrance landing',-1.85,.28,4.9,3.1,.3,1.55,trim);for(let i=0;i<3;i++)box('Entrance stair',-1.85,.21-i*.05,5.75+i*.22,2.95,.2-i*.04,.3,concrete);
// The vault wing belongs to the building, with a round reinforced door.
box('Vault foundation',5.1,.25,-.35,4.4,.5,7.9,trim);box('Vault wing',5.1,2.26,-.35,4.1,3.65,7.5,concrete);box('Vault cornice',5.1,4.12,-.35,4.35,.18,7.75,trim);box('Vault roof',5.1,4.25,-.35,4.28,.16,7.68,roof);
box('Vault entrance frame',5.1,1.89,3.46,2.9,3.25,.18,trim);box('Vault recess',5.1,1.86,3.58,2.5,2.9,.12,dark);
const hinge=new T.Group();hinge.name='VaultHinge';hinge.position.set(3.98,1.87,3.68);root.add(hinge);
function disk(name,x,y,z,r,depth,m,parent){let o=new T.Mesh(new T.CylinderGeometry(r,r,depth,32),m);o.name=name;o.rotation.x=Math.PI/2;o.position.set(x,y,z);parent.add(o);return o}
disk('Vault door rim',1.1,0,0,1.08,.14,trim,hinge);disk('Vault door',1.1,0,.10,.92,.14,dark,hinge);disk('Vault central hub',1.1,0,.20,.22,.10,trim,hinge);
for(let a=0;a<8;a++){let angle=a*Math.PI/4;const b=box('Vault radial spoke',1.1+Math.cos(angle)*.47,Math.sin(angle)*.47,.22,.08,.72,.06,trim,hinge);b.rotation.z=angle-Math.PI/2;disk('Vault fastener',1.1+Math.cos(angle)*.75,Math.sin(angle)*.75,.23,.045,.05,concrete,hinge)}
box('Vault entrance step',5.1,.22,4.12,3,.3,1,trim);
// Ventilation, drainpipes, flag and subtle roof equipment.
for(let x of [-5,0]){box('Ventilation plinth',x,6.5,-1,.8,.22,.8,trim);box('Vent housing',x,6.78,-1,.55,.45,.55,dark);box('Vent hood',x,7.04,-1,.7,.1,.7,trim)}
for(let x of [-6.85,2.85])cyl('Rain downpipe',x,3.2,4.16,.05,5.6,dark);
cyl('Flag pole',-5.9,7.54,3.8,.04,2.4,dark);for(let i=0;i<9;i++)for(let j=0;j<2;j++)box('Flag stripe',-5.77+i*.105,8.25-j*.25,3.8+Math.sin(i*.6)*.04,.11,.25,.022,j?yellow:blue);

let output=root;
function gatherFlags(){const grouped=new Map();root.traverse(o=>{if(!o.isMesh||o.name!=='Flag stripe')return;let geo=o.geometry.clone();geo.applyMatrix4(o.matrixWorld);let list=grouped.get(o.material)||[];list.push(geo);grouped.set(o.material,list)});let g=new T.Group();g.name='NationalFlag';for(const [material,parts] of grouped){let mesh=new T.Mesh(mergeGeometries(parts),material);mesh.name=material.name;g.add(mesh)}return g}

if(process.argv.includes('--game')){root.updateMatrixWorld(true);let groups=new Map();root.traverse(o=>{if(!o.isMesh||o.name==='Flag stripe')return;let geo=o.geometry.clone();geo.applyMatrix4(o.matrixWorld);let list=groups.get(o.material)||[];list.push(geo);groups.set(o.material,list)});output=new T.Group();output.name='UkraineBankGame';output.scale.setScalar(.7);for(const [material,parts] of groups){let mesh=new T.Mesh(mergeGeometries(parts),material);mesh.name=material.name;output.add(mesh)}output.add(gatherFlags());}
const exporter=new GLTFExporter();let ab=await new Promise((resolve,reject)=>exporter.parse(output,resolve,reject,{binary:true,onlyVisible:true}));
// Embed a small repeatable concrete albedo PNG and attach it to the concrete material.
function crc32(b){let c=0xffffffff;for(let x of b){c^=x;for(let k=0;k<8;k++)c=(c>>>1)^(0xedb88320&-(c&1))}return(c^0xffffffff)>>>0}function chunk(t,d){const a=Buffer.from(t),n=Buffer.alloc(4),crc=Buffer.alloc(4);n.writeUInt32BE(d.length);crc.writeUInt32BE(crc32(Buffer.concat([a,d])));return Buffer.concat([n,a,d,crc])}let ih=Buffer.alloc(13);ih.writeUInt32BE(64);ih.writeUInt32BE(64,4);ih[8]=8;ih[9]=2;let rows=[];for(let y=0;y<64;y++){let row=Buffer.alloc(193);for(let x=0;x<64;x++){let v=210+Math.floor(rand()*35);if(x%32===0||y%32===0)v=185;row.fill(v,1+x*3,4+x*3)}rows.push(row)}let png=Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ih),chunk('IDAT',deflateSync(Buffer.concat(rows))),chunk('IEND',Buffer.alloc(0))]);
let src=Buffer.from(ab),jlen=src.readUInt32LE(12),doc=JSON.parse(src.subarray(20,20+jlen).toString()),bp=20+jlen,blen=src.readUInt32LE(bp),bin=src.subarray(bp+8,bp+8+blen),offset=(bin.length+3)&~3;doc.bufferViews.push({buffer:0,byteOffset:offset,byteLength:png.length});doc.images=[{bufferView:doc.bufferViews.length-1,mimeType:'image/png',name:'Procedural concrete'}];doc.samplers=[{wrapS:10497,wrapT:10497}];doc.textures=[{sampler:0,source:0}];doc.materials.find(m=>m.name==='Concrete').pbrMetallicRoughness.baseColorTexture={index:0};let binary=Buffer.concat([bin,Buffer.alloc(offset-bin.length),png]);binary=Buffer.concat([binary,Buffer.alloc((4-binary.length%4)%4)]);doc.buffers[0].byteLength=binary.length;let json=Buffer.from(JSON.stringify(doc));json=Buffer.concat([json,Buffer.alloc((4-json.length%4)%4,0x20)]);let out=Buffer.alloc(12+8+json.length+8+binary.length);out.write('glTF',0);out.writeUInt32LE(2,4);out.writeUInt32LE(out.length,8);out.writeUInt32LE(json.length,12);out.write('JSON',16);json.copy(out,20);let pos=20+json.length;out.writeUInt32LE(binary.length,pos);out.write('BIN\0',pos+4);binary.copy(out,pos+8);writeFileSync(process.argv.includes('--game')?'public/models/ukraine-bank-game.glb':'public/models/ukraine-bank-concept.glb',out);console.log('wrote',out.length,'bytes');
