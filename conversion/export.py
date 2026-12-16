"""Convert the released Mercury Lane scene in background Blender, without saving it."""
import gzip
import hashlib
import json
from pathlib import Path
import struct
import sys
from time import monotonic

import bpy
import numpy as np
from mathutils import Vector

sys.dont_write_bytecode = True
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from motion import Motion, FPS


SOURCE = '1db01e569fd43fdd218c6a0f640147b953cd8c88d2799c7b4cb6633ffbc77d85'
OUTPUT = HERE.parent / '.scratch' / 'T01' / 'lane.gz'


def check_source(scene):
    source = Path(bpy.data.filepath)
    delivery = json.loads((source.parent / 'index.json').read_text(encoding='utf8'))
    digest = hashlib.sha256(source.read_bytes()).hexdigest()
    if digest != SOURCE or digest != delivery['delivery/Mercury Lane.blend']:
        raise ValueError("Source differs from the approved Mercury Lane release")
    if scene.render.fps / scene.render.fps_base != FPS:
        raise ValueError("Unexpected source frame rate")
    print("Market SHA-256", digest)


def renderable(obj):
    if obj.hide_render or obj.type not in {'MESH', 'FONT', 'CURVE'}:
        return False
    if obj.users_collection[0].name in {'FX | silver rain', 'FX | capillary waves'}:
        return False
    return not (obj.name.startswith('Food | ') and
                ('Thermal plumes' in obj.name or 'Soup mist' in obj.name))


def surface(material):
    nodes = material.node_tree.nodes
    shader = next(n for n in nodes if n.type == 'BSDF_PRINCIPLED')
    mix = next((n for n in nodes if n.type == 'MIX_SHADER'), None)
    snap = next((n for n in nodes if n.type == 'VECT_MATH' and n.operation == 'SNAP'), None)
    # The kit's diffuse swatch stores linear pigment even for linked noise ramps
    # and the Umbra phosphors, whose substrate is deliberately almost black.
    return dict(name=material.name, rgb=list(material.diffuse_color[:3]),
                emission=shader.inputs['Emission Strength'].default_value,
                alpha=mix.inputs[0].default_value if mix else 1,
                roughness=shader.inputs['Roughness'].default_value,
                metallic=shader.inputs['Metallic'].default_value,
                pixel=snap.inputs[1].default_value[0] if snap else 0)


def lamp(obj):
    data = obj.data
    record = dict(name=obj.name, position=list(obj.matrix_world.translation),
                  rgb=list(data.color), energy=data.energy)
    if data.type == 'AREA':
        record['size'] = data.size
        record['direction'] = list((obj.matrix_world.to_3x3() @ Vector((0, 0, -1))).normalized())
    elif data.type == 'POINT':
        record['size'] = data.shadow_soft_size
    else:
        raise ValueError("Unknown lamp " + obj.name)
    return record


def obstacles(scene):
    result = []
    for obj in scene.objects:
        if obj.type != 'EMPTY' or not obj.name.startswith("Cast | ") or obj.animation_data:
            continue
        x, y, _ = obj.matrix_world.translation
        if abs(x) < 3.2:
            result.append(dict(name=obj.name, x=x, y=y,
                               radius=.37 if ' diner ' in obj.name else .33))
    for sign in (-1, 1):
        # Bases and ropes are batched into City | Umbra | listening room.
        # Sample each 1.331 m span at quarters. The player adds its own radius.
        for i in range(9):
            result.append(dict(name=f"Umbra rail {sign} / {i}", x=sign * 2.842,
                               y=64 - 1.022 - i * 1.331 / 4, radius=.204 if i % 4 == 0 else .09))
        result.append(dict(name=f"Pedestrian guard {sign}", x=sign * 3.285, y=.386, radius=.184))
    return result


def geometry(obj, mesh, palette, motion):
    mesh.calc_loop_triangles()
    n, f = len(mesh.vertices), len(mesh.loop_triangles)
    if not (0 < n <= 65536 and f > 0):
        raise ValueError("Empty or oversized mesh " + obj.name)
    pos = np.empty(n * 3, 'f')
    ix = np.empty(f * 3, 'i')
    slots = np.empty(f, 'i')
    mesh.vertices.foreach_get('co', pos)
    mesh.loop_triangles.foreach_get('vertices', ix)
    mesh.loop_triangles.foreach_get('material_index', slots)
    if ix.min() < 0 or ix.max() >= n or slots.min() < 0 or slots.max() >= len(mesh.materials):
        raise ValueError("Bad triangle data " + obj.name)

    track, basis = motion.assign(obj)
    # Blender exposes float32 buffers. Compute the affine bounds and rounding
    # in double precision, including the top endpoint of long paving batches.
    transform = np.array(basis, dtype=np.float64)
    if basis.determinant() <= 0:
        raise ValueError("Unexpected mirrored or singular object " + obj.name)
    xyz = pos.reshape(-1, 3) @ transform[:3, :3].T + transform[:3, 3]
    lo = xyz.min(axis=0)
    step = np.maximum(xyz.max(axis=0) - lo, 1e-8) / 65535
    packed = np.rint((xyz - lo) / step).astype('<u2')
    if not np.all(np.abs(lo + packed * step - xyz) <= .501 * step + 1e-12):
        raise ValueError("Position packing error " + obj.name)

    # Blender returns evaluated IDs here. Resolve the original, then store one
    # palette index per triangle without breaking the mesh into individual draws.
    indices = np.array([palette[m.original] for m in mesh.materials], dtype='<u2')
    part = dict(name=obj.name, group=obj.users_collection[0].name, track=track,
                min=lo.tolist(), step=step.tolist(), vertices=n, faces=f)
    block = packed.tobytes() + ix.astype('<u2').tobytes() + indices[slots].tobytes()
    return part, block


def convert(scene):
    check_source(scene)
    motion = Motion(scene)
    scene.frame_set(1)
    depsgraph = bpy.context.evaluated_depsgraph_get()
    objects = [o for o in scene.objects if renderable(o)]
    used = {m for o in objects for m in o.data.materials}
    palette = {m: i for i, m in enumerate(sorted(used, key=lambda m: m.name))}
    parts, blocks = [], []
    for obj in objects:
        evaluated = obj.evaluated_get(depsgraph)
        mesh = evaluated.to_mesh()
        try:
            part, block = geometry(obj, mesh, palette, motion)
            parts.append(part)
            blocks.append(block)
        finally:
            evaluated.to_mesh_clear()

    lights = [lamp(o) for o in scene.objects if o.type == 'LIGHT' and not o.hide_render]
    market = dict(version=1, surfaces=[surface(m) for m in palette], lights=lights,
                  obstacles=obstacles(scene), parts=parts, tracks=motion.tracks)
    directory = json.dumps(market, ensure_ascii=False, allow_nan=False, separators=(',', ':')).encode('utf8')
    directory += b' ' * (-len(directory) % 4)
    header = struct.pack('<4sI', b'MLK1', len(directory))
    raw = b''.join([header, directory, *motion.blocks, *blocks])
    packed = gzip.compress(raw, compresslevel=6, mtime=0)
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_bytes(packed)
    print(len(parts), "parts,", sum(p['vertices'] for p in parts), "vertices,",
          sum(p['faces'] for p in parts), "triangles,", len(palette), "surfaces,",
          len(lights), "lamps,", len(market['obstacles']), "discs,", len(motion.tracks), "tracks")
    print(len(raw), "raw,", len(packed), "gzip. Packet SHA-256", hashlib.sha256(packed).hexdigest())


if __name__ == '__main__':
    start = monotonic()
    convert(bpy.context.scene)
    print("Converted to .scratch/T01/lane.gz in", round(monotonic() - start, 2), "seconds")
