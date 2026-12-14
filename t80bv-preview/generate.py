"""Experimental T-80BV-inspired conversion of the repository's T-64BV GLB.
Not a historically accurate reconstruction. Preserves original meshes and textures.
"""
import json, math, struct
from pathlib import Path
root=Path(__file__).resolve().parent
src=root.parent/'Generals-3D-RTS-Windows/app/models/t64bv_tank.glb'
b=src.read_bytes(); jl=struct.unpack_from('<I',b,12)[0]; doc=json.loads(b[20:20+jl]); off=20+jl; bl,bt=struct.unpack_from('<I4s',b,off); assert bt==b'BIN\0'; binary=bytearray(b[off+8:off+8+bl])
doc['nodes'][0]['name']='T80BV_Concept_Root'
# Add individually bevelled, physical louvres on an experimental turbine deck.
# Coordinate system: +Z toward gun, -Z toward engine, +Y up.
verts=[]; norms=[]; inds=[]
def face(a,b,c,d):
    ux,uy,uz=(b[i]-a[i] for i in range(3)); vx,vy,vz=(c[i]-a[i] for i in range(3)); nx,ny,nz=uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx; l=math.sqrt(nx*nx+ny*ny+nz*nz); n=(nx/l,ny/l,nz/l); k=len(verts)
    verts.extend((a,b,c,d)); norms.extend((n,)*4); inds.extend((k,k+1,k+2,k,k+2,k+3))
def bevel(x,y,z,w,h,d,r):
    # 8-point bevelled rectangular perimeter, bottom to top.
    def ring(Y,shrink):
      X=w/2-shrink; Z=d/2-shrink; rr=min(r,X/2,Z/2)
      return [(x-X+rr,Y,z-Z),(x+X-rr,Y,z-Z),(x+X,Y,z-Z+rr),(x+X,Y,z+Z-rr),(x+X-rr,Y,z+Z),(x-X+rr,Y,z+Z),(x-X,Y,z+Z-rr),(x-X,Y,z-Z+rr)]
    lo=ring(y,0); mid=ring(y+h-r,0); top=ring(y+h,r*.6)
    for i in range(8):
      j=(i+1)%8; face(lo[i],mid[i],mid[j],lo[j]); face(mid[i],top[i],top[j],mid[j])
    # top fan as quads with duplicated centre to avoid degenerate triangles
    for i in range(1,7):
      a,b,c=top[0],top[i+1],top[i]; ux,uy,uz=(b[k]-a[k] for k in range(3)); vx,vy,vz=(c[k]-a[k] for k in range(3)); nx,ny,nz=uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx; l=math.sqrt(nx*nx+ny*ny+nz*nz); k=len(verts); verts.extend((a,b,c)); norms.extend(((nx/l,ny/l,nz/l),)*3); inds.extend((k,k+1,k+2))
    for i in range(1,7):
      a,b,c=lo[0],lo[i],lo[i+1]; k=len(verts); verts.extend((a,b,c)); norms.extend(((0,-1,0),)*3); inds.extend((k,k+1,k+2))
# Close to the existing rear engine deck; concept-only added details.
for side in (-1,1):
    for i in range(9): bevel(side*.67,1.39,-2.35+i*.105,.72,.055,.065,.014)
    for z in (-2.44,-1.40): bevel(side*.67,1.39,z,.82,.065,.07,.015)
# buffer views/accessors packed with explicit 4-byte alignment

def add(data,target,component,typ,count,mins=None,maxs=None):
    while len(binary)%4: binary.append(0)
    start=len(binary); binary.extend(data); vi=len(doc['bufferViews']); doc['bufferViews'].append({'buffer':0,'byteOffset':start,'byteLength':len(data),'target':target}); ai=len(doc['accessors']); a={'bufferView':vi,'componentType':component,'count':count,'type':typ}
    if mins is not None: a['min']=mins; a['max']=maxs
    doc['accessors'].append(a); return ai
flat=lambda seq:[v for row in seq for v in row]
pos=add(struct.pack('<%sf'%(len(verts)*3),*flat(verts)),34962,5126,'VEC3',len(verts),[min(p[i] for p in verts) for i in range(3)],[max(p[i] for p in verts) for i in range(3)])
nor=add(struct.pack('<%sf'%(len(norms)*3),*flat(norms)),34962,5126,'VEC3',len(norms)); idx=add(struct.pack('<%sI'%len(inds),*inds),34963,5125,'SCALAR',len(inds))
mat=len(doc.setdefault('materials',[]));doc['materials'].append({'name':'Turbine_deck_olive','pbrMetallicRoughness':{'baseColorFactor':[0.16,0.19,0.105,1],'metallicFactor':0.4,'roughnessFactor':0.8}})
mi=len(doc['meshes']);doc['meshes'].append({'name':'Concept_Turbine_Louvres','primitives':[{'attributes':{'POSITION':pos,'NORMAL':nor},'indices':idx,'material':mat}]}); ni=len(doc['nodes']);doc['nodes'].append({'name':'Concept_Turbine_Louvres','mesh':mi});doc['nodes'][0]['children'].append(ni)
while len(binary)%4: binary.append(0)
doc['buffers'][0]['byteLength']=len(binary)
j=json.dumps(doc,separators=(',',':')).encode(); j+=b' '*((-len(j))%4)
out=struct.pack('<4sII',b'glTF',2,12+8+len(j)+8+len(binary))+struct.pack('<I4s',len(j),b'JSON')+j+struct.pack('<I4s',len(binary),b'BIN\0')+binary
p=root/'public/models/t80bv-concept.glb'; p.write_bytes(out);print('Wrote',p, len(out),'bytes')
