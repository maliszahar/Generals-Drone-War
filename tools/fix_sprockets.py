#!/usr/bin/env python3
"""Recenter the 12 sprocket teeth in the T-64BV-based GLB assets.

The original baked meshes contain a correctly centred sprocket disc followed by
12 separate 24-vertex teeth. Those teeth form a ring centred at z=0.275 instead
of z=0, and thus orbit away from the wheel when the node rotates. We translate
only the tooth vertices; all normals, UVs, indices, textures and other geometry
remain unchanged. Running this a second time leaves an already-fixed file alone.
"""
import json
import math
import struct
import sys
from pathlib import Path


def fix(path):
    original = path.read_bytes()
    magic, version, length = struct.unpack_from('<4sII', original)
    if magic != b'glTF' or version != 2 or length != len(original):
        raise ValueError(f'{path}: invalid GLB header')
    json_length, json_type = struct.unpack_from('<I4s', original, 12)
    if json_type != b'JSON':
        raise ValueError(f'{path}: missing JSON chunk')
    gltf = json.loads(original[20:20 + json_length])
    bin_offset = 20 + json_length
    bin_length, bin_type = struct.unpack_from('<I4s', original, bin_offset)
    if bin_type != b'BIN\0' or bin_offset + 8 + bin_length != len(original):
        raise ValueError(f'{path}: unexpected binary chunk')
    binary = bytearray(original[bin_offset + 8:])
    changed = False
    for name in ('Sprocket_L', 'Sprocket_R'):
        nodes = [n for n in gltf['nodes'] if n.get('name') == name]
        if len(nodes) != 1:
            raise ValueError(f'{path}: expected one {name}')
        primitive, = gltf['meshes'][nodes[0]['mesh']]['primitives']
        accessor = gltf['accessors'][primitive['attributes']['POSITION']]
        view = gltf['bufferViews'][accessor['bufferView']]
        if (accessor['componentType'], accessor['type'], accessor['count'],
                view.get('byteStride', 12)) != (5126, 'VEC3', 944, 12):
            raise ValueError(f'{path}: unexpected {name} vertex layout')
        offset = view.get('byteOffset', 0) + accessor.get('byteOffset', 0)
        vertices = [struct.unpack_from('<3f', binary, offset + i * 12) for i in range(944)]
        teeth = vertices[656:]
        # The teeth centres are equally spaced around their common centre.
        center_z = sum(p[2] for p in teeth) / len(teeth)
        if abs(center_z) < 1e-5:
            continue
        if not math.isclose(center_z, .275, abs_tol=.001):
            raise ValueError(f'{path}: unexpected {name} tooth centre {center_z}')
        for i in range(656, 944):
            x, y, z = vertices[i]
            vertices[i] = (x, y, z - .275)
            struct.pack_into('<3f', binary, offset + i * 12, *vertices[i])
        accessor['min'] = [min(p[i] for p in vertices) for i in range(3)]
        accessor['max'] = [max(p[i] for p in vertices) for i in range(3)]
        changed = True
    if not changed:
        print(f'{path}: already fixed')
        return
    json_bytes = json.dumps(gltf, separators=(',', ':')).encode('utf-8')
    json_bytes += b' ' * (-len(json_bytes) % 4)
    data = (struct.pack('<4sII', b'glTF', 2, 12 + 8 + len(json_bytes) + 8 + len(binary))
            + struct.pack('<I4s', len(json_bytes), b'JSON') + json_bytes
            + struct.pack('<I4s', len(binary), b'BIN\0') + binary)
    path.write_bytes(data)
    print(f'{path}: fixed')


if __name__ == '__main__':
    if len(sys.argv) < 2:
        raise SystemExit('Usage: python3 tools/fix_sprockets.py model.glb [...]')
    for arg in sys.argv[1:]:
        fix(Path(arg))
