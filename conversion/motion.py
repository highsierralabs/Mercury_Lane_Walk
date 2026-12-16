"""Bake the Mercury Lane cast, traffic, signage and deck into absolute MLK1 tracks.

Paths and projection harmonics adapted from cast/walk.py, city/traffic.py and
effects/{__init__,ads}.py in the supplied market. See assets/market/NOTICE.txt.
"""
from math import cos, pi, sin, tau

import numpy as np
from mathutils import Matrix


FPS = 24
LAP = 110  # seconds. A common pace keeps passing streams separated over many laps.
RADIUS, LOW, HIGH = 2.025, 2.7, 53.85
PERIMETER = 2 * (HIGH - LOW + pi * RADIUS)


def curves(obj):
    action = obj.animation_data.action
    return action.layers[0].strips[0].channelbags[0].fcurves


def action_curve(obj):
    return curves(obj)[0]


def period(obj):
    start, end = action_curve(obj).range()
    return round(end - start)


def commuter_path(root, count):
    """Complete the original capsule-shaped route, which runs off the end of the film."""
    radius, low, high = RADIUS, LOW, HIGH
    straight = high - low
    arc = pi * radius
    x, y, _ = root.matrix_world.translation
    # All eight commuters start on a straightaway, facing local -Y.
    assert abs(abs(x) - radius) < .0001 and low - .0001 <= y <= high + .0001
    start = y - low if x > 0 else straight + arc + high - y
    result = np.zeros((count, 4, 4))
    for i, matrix in enumerate(result):
        u = (start + PERIMETER * i / count) % PERIMETER
        if u < straight:
            x, y, yaw = radius, low + u, pi
        elif u < straight + arc:
            a = (u - straight) / radius
            x, y, yaw = radius * cos(a), high + radius * sin(a), pi + a
        elif u < 2 * straight + arc:
            x, y, yaw = -radius, high - (u - straight - arc), tau
        else:
            a = (u - 2 * straight - arc) / radius
            x, y, yaw = -radius * cos(a), low - radius * sin(a), a
        matrix[:3, :3] = ((cos(yaw), -sin(yaw), 0),
                          (sin(yaw), cos(yaw), 0), (0, 0, 1))
        matrix[:3, :3] *= root.scale.x
        matrix[:2, 3] = x, y
        matrix[3, 3] = 1
    return result


def cast_tracks(scene):
    """Sample whole performances together, including props and the details under heads."""
    actors = {}
    for obj in scene.objects:
        if not obj.name.startswith("Cast | ") or obj.type != 'MESH':
            continue
        root = obj
        while root.parent:
            root = root.parent
        if obj.animation_data or root.animation_data:
            actors.setdefault(root, []).append(obj)
    periods = {root: period(scene.objects[root.name + " / jacket"]) for root in actors}
    poses = {root: {o: np.empty((periods[root], 4, 4)) for o in parts}
             for root, parts in actors.items()}

    for i in range(max(periods.values())):
        scene.frame_set(1 + i)
        for root, parts in poses.items():
            if i >= periods[root]:
                continue
            # Only walkers change their root. Factor it out before repeating the gait.
            inverse = root.matrix_world.inverted() if root.animation_data else None
            for obj, samples in parts.items():
                world = obj.matrix_world
                samples[i] = inverse @ world if inverse is not None else world
                if obj.name.endswith(" / eyes"):
                    samples[i, :3, 2] /= obj.scale.z  # reapply the blink on a closed loop
    scene.frame_set(1)
    output = {}
    for root, parts in poses.items():
        frames = periods[root]
        walking = bool(root.animation_data)
        seconds = LAP if walking else frames / FPS
        if walking:
            # One repeated stride is the distance travelled in that native gait cycle.
            curve = next(fc for fc in curves(root)
                         if fc.data_path == 'location' and fc.array_index == 1)
            travel = abs(curve.evaluate(2) - curve.evaluate(1)) * frames
            strides = round(PERIMETER / travel)
            path = commuter_path(root, frames * strides)
        for obj, samples in parts.items():
            if walking:
                samples = path @ np.tile(samples, (strides, 1, 1))
            if obj.name.endswith(" / eyes"):
                blink = action_curve(obj)
                span = period(obj)
                repeats = max(1, round(seconds * FPS / span))
                step = span * repeats / len(samples)
                scales = [blink.evaluate(1 + j * step) for j in range(len(samples))]
                samples[:, :3, 2] *= np.array(scales)[:, None]
            output[obj] = seconds, samples
    return output


def vehicle(obj):
    """Keep wheels attached and match their rotation at the end of the 90 m pass."""
    root = obj.parent
    cycle = period(root)
    run = action_curve(root)
    count = cycle * 4  # 96 Hz keeps linear interpolation close to circular at speed
    parent = np.broadcast_to(np.array(root.matrix_world), (count, 4, 4)).copy()
    parent[:, 0, 3] = [run.evaluate(1 + j / 4) for j in range(count)]
    local = np.array(obj.matrix_local)
    if obj.animation_data:
        rotations = round(action_curve(obj).evaluate(1 + cycle) / tau)
        phase = np.arange(count) * (rotations * tau / count)
        local = np.broadcast_to(local, parent.shape).copy()
        local[:, 0, 0] = local[:, 2, 2] = np.cos(phase)
        local[:, 0, 2] = np.sin(phase)
        local[:, 2, 0] = -np.sin(phase)
    return cycle / FPS, parent @ local


def projection(obj):
    """Use whole harmonics around each projection's axis so every part closes together."""
    name = obj.name
    if name.startswith("FX | bubble"):
        # A rising bead disappears before it is recycled at the base.
        offset = round((obj.location.z - 3.49) / .0155)
        samples = []
        for i in range(167):
            phase = (i + offset) % 167
            size = max(.0001, sin(pi * phase / 167))
            samples.append(Matrix.LocRotScale((*obj.location[:2], 3.49 + phase * .0155),
                                              obj.rotation_euler, (size,) * 3))
        return 167 / FPS, np.array(samples)
    if name.startswith("FX | Argent") or name.startswith("FX | wing hinge"):
        frames = 384
    elif name == "FX | fast forward":
        frames = round(tau / .029)
    elif name == "FX | midnight special":
        frames = round(2 * tau / .021)
    else:
        frames = round(2 * tau / .014)

    def transform(node, phase):
        loc, rot, scale = node.location.copy(), node.rotation_euler.copy(), node.scale.copy()
        label = node.name
        if label == "FX | Argent":
            loc.z = 6.292 + .073 * sin(.063 + 4 * phase)
            rot.y = .06 * sin(.075 + 5 * phase)
        elif label.startswith("FX | wing hinge"):
            hand = 1 if label.endswith(".001") else -1
            angle = .132 + 8 * phase
            rot.z = hand * (.235 + .359 * sin(angle) + .087 * sin(2 * angle))
            rot.y = hand * .042 * cos(angle)
        elif label == "FX | fast forward":
            rot.z = -1.1 + .029 + phase
            loc.z = 4.87 + .086 * cos(.113 + 4 * phase)
        elif label == "FX | midnight special":
            rot.z = .021 + 2 * phase
            loc.z = 4.53 + .077 * sin(.096 + 9 * phase)
        elif label == "FX | medusa":
            loc.z = 5.52 + .139 * sin(.091 + 13 * phase)
            rot.z = .014 + 2 * phase
        elif label == "FX | pulse":
            pulse = cos(.091 + 13 * phase)
            scale.x = scale.y = 1 + .064 * pulse
            scale.z = 1 - .07 * pulse
        elif label.startswith("FX | current"):
            j = int(label.split(".")[-1]) if "." in label else 0
            rot.y = .21 * sin(j * .825 + .085 + 12 * phase)
        else:
            raise ValueError("Unknown projection " + label)
        local = Matrix.LocRotScale(loc, rot, scale)
        return transform(node.parent, phase) @ node.matrix_parent_inverse @ local if node.parent else local

    return frames / FPS, np.array([transform(obj, i * tau / frames) for i in range(frames)])


def deck(obj):
    if obj.name.startswith("Retail | sync"):
        frames, offset = (110, 37) if obj.name.endswith(".001") else (77, 0)
        matrices = np.broadcast_to(np.array(obj.matrix_world), (frames, 4, 4)).copy()
        matrices[:, 2, 3] = 2.132 - .52 * ((np.arange(frames) + 1 + offset) % frames) / frames
        return frames / FPS, matrices
    # A tiny scale preserves the stepped digits without singular normal matrices.
    digit = action_curve(obj)
    matrices = np.broadcast_to(np.array(obj.matrix_world), (2160, 4, 4)).copy()
    scales = np.array([max(.0001, digit.evaluate(j + 1)) for j in range(2160)])
    matrices[:, :3, :3] = scales[:, None, None] * np.array(obj.rotation_euler.to_matrix())
    return 90, matrices


class Motion:
    def __init__(self, scene):
        self.cast = cast_tracks(scene)
        self.indices = {}
        self.tracks = []
        self.blocks = []

    def assign(self, obj):
        """Return track and object-to-track transform, or identity track and world."""
        group = obj.users_collection[0].name
        node = obj
        local = Matrix.Identity(4)
        if group.startswith('FX | '):
            # Rigid lettering, tape spools and wing facets share the same rotating frame.
            while node.parent and not node.animation_data:
                local = node.matrix_local @ local
                node = node.parent
        if node in self.indices:
            return self.indices[node], local
        wrap = {}
        if obj in self.cast:
            seconds, samples = self.cast[obj]
        elif group == 'City | Crosstown':
            seconds, samples = vehicle(obj)
            wrap = {"wrapX": 90}
        elif node.animation_data:
            if group.startswith('FX | '):
                seconds, samples = projection(node)
            elif group == 'Retail | LAST REWIND':
                seconds, samples = deck(obj)
            else:
                raise ValueError("Unmapped animated object " + obj.name)
        else:
            return -1, obj.matrix_world

        affine = samples[:, :3, :4].round(6).astype('<f4')
        if not np.isfinite(affine).all():
            raise ValueError("Non-finite motion " + node.name)
        self.indices[node] = index = len(self.tracks)
        self.tracks.append(dict(name=node.name, frames=len(affine), duration=seconds, **wrap))
        self.blocks.append(affine.tobytes())
        return index, local
