from copy import deepcopy
from pathlib import Path
import json
import struct
import numpy as np

root = Path.cwd()
source = root / "assets/work/portfolio-handoff/01_ENIAC/3D/Web/ENIAC_V3_CAD_With_References.glb"
tessellation = Path(__file__).with_name("v3-web-tessellation.json")
data = source.read_bytes()
length = struct.unpack_from("<I", data, 12)[0]
original = json.loads(data[20:20 + length])
buffer = data[length + 28:]
output = bytearray()
gltf = {"asset": {"version": "2.0", "generator": "Fusion V3 STEP and original fit occurrences"}, "scene": 0,
        "extensionsUsed": ["KHR_mesh_quantization"], "extensionsRequired": ["KHR_mesh_quantization"],
        "nodes": [], "meshes": [], "materials": [], "accessors": [], "bufferViews": []}
cache = {}


def append(collection, value):
    dest = gltf[collection]
    dest.append(value)
    return len(dest) - 1


def view(binary, template=None):
    while len(output) % 4:
        output.append(0)
    result = {**(template or {}), "buffer": 0, "byteOffset": len(output), "byteLength": len(binary)}
    output.extend(binary)
    return append("bufferViews", result)


def original_accessor(index):
    if index in cache:
        return cache[index]
    attr = deepcopy(original["accessors"][index])
    block = original["bufferViews"][attr["bufferView"]]
    start = block.get("byteOffset", 0)
    attr["bufferView"] = view(buffer[start:start + block["byteLength"]], block)
    cache[index] = append("accessors", attr)
    return cache[index]


def attribute(array, kind, component, normalized=False, bounds=False):
    accessor = {"bufferView": view(array.tobytes()), "componentType": component, "count": len(array), "type": kind}
    if normalized:
        accessor["normalized"] = True
    if bounds:
        accessor["min"], accessor["max"] = array.min(axis=0).tolist(), array.max(axis=0).tolist()
    return append("accessors", accessor)


used_materials = {}


def material(index):
    if index not in used_materials:
        used_materials[index] = append("materials", deepcopy(original["materials"][index]))
    return used_materials[index]


def clone(index):
    node = deepcopy(original["nodes"][index])
    if "children" in node:
        node["children"] = [clone(child) for child in node["children"]]
    if "mesh" in node:
        mesh = deepcopy(original["meshes"][node["mesh"]])
        for primitive in mesh["primitives"]:
            primitive["indices"] = original_accessor(primitive["indices"])
            primitive["attributes"] = {name: original_accessor(accessor) for name, accessor in primitive["attributes"].items()}
            if node["name"] == "lcd_legacy_reference__body1_15":
                primitive["material"] = append("materials", {"name": "Photo-informed red display PCB",
                    "pbrMetallicRoughness": {"baseColorFactor": [.46, .028, .016, 1], "roughnessFactor": .53, "metallicFactor": .04}})
            else:
                primitive["material"] = material(primitive["material"])
        node["mesh"] = append("meshes", mesh)
    return append("nodes", node)


named = {node["name"]: i for i, node in enumerate(original["nodes"])}
nodes = []
for part in json.loads(tessellation.read_text()):
    role = "rear_panel" if part["role"] == "back_panel" else part["role"]
    pivot = np.array(original["nodes"][named[role]]["translation"])
    # The STEP tessellation was authored in Blender's Z-up frame. Reverse
    # that rigid basis rotation and keep the exported glTF occurrence pivot.
    vertices = np.asarray(part["vertices"], dtype=np.float64)[:, [0, 2, 1]]
    vertices[:, 2] *= -1
    vertices = (vertices - pivot).astype("<f4")
    triangles = np.asarray(part["triangles"], dtype=np.int64)
    normals = np.asarray([n if n is not None else [0, 0, 0] for n in part["normals"]])[:, [0, 2, 1]]
    normals[:, 2] *= -1
    missing = np.flatnonzero(np.linalg.norm(normals, axis=1) < .9)
    if len(missing):
        area = np.cross(vertices[triangles[:, 1]] - vertices[triangles[:, 0]], vertices[triangles[:, 2]] - vertices[triangles[:, 0]])
        summed = np.zeros_like(vertices)
        for column in range(3):
            np.add.at(summed, triangles[:, column], area)
        normals[missing] = summed[missing]
    lengths = np.linalg.norm(normals, axis=1, keepdims=True)
    normals[lengths[:, 0] == 0] = [0, 1, 0]
    normals = normals / np.linalg.norm(normals, axis=1, keepdims=True)
    # Four bytes per vertex keep the normalized byte normals 4-byte aligned.
    packed = np.c_[np.round(normals * 127).astype(np.int8), np.zeros(len(vertices), dtype=np.int8)]
    norm_view = view(packed.tobytes(), {"byteStride": 4})
    normal_attr = append("accessors", {"bufferView": norm_view,"componentType": 5120,"count": len(vertices),"type": "VEC3","normalized": True})
    short = len(vertices) <= 65536
    base = [.062, .254, .039] if role == "main_body" else [.045, .193, .027]
    finish = append("materials", {"name": "Photo-informed green satin", "pbrMetallicRoughness":
                    {"baseColorFactor": [*base, 1], "metallicFactor": .015, "roughnessFactor": .4}})
    mesh = append("meshes", {"name": role, "primitives": [{
        "attributes": {"POSITION": attribute(vertices, "VEC3", 5126, bounds=True), "NORMAL": normal_attr},
        "indices": attribute(triangles.astype("<u2" if short else "<u4").reshape(-1), "SCALAR", 5123 if short else 5125),
        "material": finish}]})
    nodes.append(append("nodes", {"name": role, "mesh": mesh, "translation": pivot.tolist()}))
    print(role, len(vertices), len(triangles), "pivot", pivot.tolist())

for name in ["raspberry_pi_reference", "lcd_legacy_reference", "speaker_reference"]:
    nodes.append(clone(named[name]))
model = append("nodes", {"name": "ENIAC_V3_Showcase", "children": nodes})
gltf["scenes"] = [{"name": "V3 enclosure and selected fit references", "nodes": [model]}]
while len(output) % 4:
    output.append(0)
gltf["buffers"] = [{"byteLength": len(output)}]
encoded = json.dumps(gltf, separators=(",", ":")).encode()
encoded += b" " * (-len(encoded) % 4)
destination = root / "public/media/eniac/eniac-v3-showcase.glb"
with destination.open("wb") as file:
    file.write(struct.pack("<4sII", b"glTF", 2, 28 + len(encoded) + len(output)))
    file.write(struct.pack("<I4s", len(encoded), b"JSON"))
    file.write(encoded)
    file.write(struct.pack("<I4s", len(output), b"BIN\0"))
    file.write(output)
print(destination, destination.stat().st_size)
