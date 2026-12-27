"""Small GLB writer and reader. One matte material per coat, sockets and recipe stored as extras."""
import json
import struct
import zlib

import numpy as np

from .coats import paint


def png(img):
    h, w = img.shape[:2]
    raw = b"".join(b"\0" + img[y].tobytes() for y in range(h))
    chunk = lambda k, d: struct.pack(">I", len(d)) + k + d + struct.pack(">I", zlib.crc32(k + d))
    return (b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 2, 0, 0, 0))
            + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b""))


def write(path, items, extras=None):
    """items: list of dict(name, built, translation, extras). Each becomes a node with its parts as children."""
    blob, views, accessors, meshes, nodes = bytearray(), [], [], [], []
    images, textures, materials, coats = [], [], [], {}

    def view(data, target=None):
        while len(blob) % 4:
            blob.append(0)
        views.append({"buffer": 0, "byteOffset": len(blob), "byteLength": len(data),
                      **({"target": target} if target else {})})
        blob.extend(data)
        return len(views) - 1

    def accessor(arr, kind, comp, target, bounds=False, norm=False):
        a = {"bufferView": view(arr.tobytes(), target), "componentType": comp, "count": len(arr), "type": kind}
        if bounds:
            a["min"], a["max"] = arr.min(0).tolist(), arr.max(0).tolist()
        if norm:
            a["normalized"] = True
        accessors.append(a)
        return len(accessors) - 1

    def material(coat):
        if coat not in coats:
            # A coat is a name, or the bytes of a picture taken from another file.
            own = isinstance(coat, bytes)
            kind = "image/jpeg" if own and coat[:2] == b"\xff\xd8" else "image/png"
            images.append({"bufferView": view(coat if own else png(paint(coat))), "mimeType": kind, "name": "original" if own else coat})
            textures.append({"source": len(images) - 1, "sampler": 0})
            materials.append({"name": "horn-original" if own else f"horn-{coat}", "pbrMetallicRoughness": {
                "baseColorTexture": {"index": len(textures) - 1}, "metallicFactor": 0, "roughnessFactor": 0.8}})
            coats[coat] = len(materials) - 1
        return coats[coat]

    roots = []
    for item in items:
        kids = []
        for part in item["built"]["parts"]:
            shade = np.clip(part["shade"], 0, 1)
            rgba = np.full((len(shade), 4), 255, np.uint8)
            rgba[:, :3] = (shade[:, None] * 255 + 0.5).astype(np.uint8)
            n = part["n"].astype("<f4")
            n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
            index = part["f"].astype("<u2" if len(part["v"]) < 65535 else "<u4").reshape(-1)
            meshes.append({"name": part["name"], "primitives": [{
                "attributes": {
                    "POSITION": accessor(part["v"].astype("<f4"), "VEC3", 5126, 34962, True),
                    "NORMAL": accessor(n, "VEC3", 5126, 34962),
                    "TEXCOORD_0": accessor(part["uv"].astype("<f4"), "VEC2", 5126, 34962),
                    "COLOR_0": accessor(rgba, "VEC4", 5121, 34962, norm=True)},
                "indices": accessor(index, "SCALAR", 5123 if index.dtype == np.dtype("<u2") else 5125, 34963),
                "material": material(part["coat"])}]})
            nodes.append({"name": part["name"], "mesh": len(meshes) - 1})
            kids.append(len(nodes) - 1)
        node = {"name": item["name"], "children": kids}
        if item.get("translation") is not None:
            node["translation"] = [float(x) for x in item["translation"]]
        if item.get("extras"):
            node["extras"] = item["extras"]
        nodes.append(node)
        roots.append(len(nodes) - 1)
    while len(blob) % 4:
        blob.append(0)
    doc = {"asset": {"version": "2.0", "generator": "Dragon Isles hornlab"}, "scene": 0,
           "scenes": [{"nodes": roots}], "nodes": nodes, "meshes": meshes, "materials": materials,
           "textures": textures, "images": images, "samplers": [{"magFilter": 9729, "minFilter": 9987, "wrapS": 10497, "wrapT": 33071}],
           "accessors": accessors, "bufferViews": views, "buffers": [{"byteLength": len(blob)}]}
    if extras:
        doc["scenes"][0]["extras"] = extras
    j = json.dumps(doc, separators=(",", ":")).encode()
    j += b" " * (-len(j) % 4)
    data = struct.pack("<III", 0x46546C67, 2, 28 + len(j) + len(blob)) + struct.pack("<II", len(j), 0x4E4F534A) + j \
        + struct.pack("<II", len(blob), 0x004E4942) + bytes(blob)
    with open(path, "wb") as f:
        f.write(data)
    return len(data)


SIZES = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4, "MAT4": 16}
TYPES = {5120: "<i1", 5121: "<u1", 5122: "<i2", 5123: "<u2", 5125: "<u4", 5126: "<f4"}


def _quat(q):
    x, y, z, w = q
    return np.array([[1-2*(y*y+z*z), 2*(x*y-z*w), 2*(x*z+y*w)], [2*(x*y+z*w), 1-2*(x*x+z*z), 2*(y*z-x*w)],
                     [2*(x*z-y*w), 2*(y*z+x*w), 1-2*(x*x+y*y)]])


def read(path):
    """All triangles in world space: dict(v, f, mesh) plus the parsed JSON. Static, uncompressed files only."""
    with open(path, "rb") as file:
        data = file.read()
    if len(data) < 20 or data[:4] != b"glTF":
        raise ValueError("not a GLB file")
    jl = struct.unpack_from("<I", data, 12)[0]
    doc = json.loads(data[20:20 + jl])
    if doc.get("extensionsRequired"):
        raise ValueError(f"needs unsupported extensions: {doc['extensionsRequired']}")
    blob = data[28 + jl:]

    def acc(i):
        a = doc["accessors"][i]
        if "sparse" in a or "bufferView" not in a:
            raise ValueError("sparse or empty accessor is not supported")
        bv = doc["bufferViews"][a["bufferView"]]
        dt, k = np.dtype(TYPES[a["componentType"]]), SIZES[a["type"]]
        off = bv.get("byteOffset", 0) + a.get("byteOffset", 0)
        stride = bv.get("byteStride", dt.itemsize * k)
        out = np.ndarray((a["count"], k), dt, blob, off, (stride, dt.itemsize)).copy()
        return out / np.iinfo(dt).max if a.get("normalized") else out

    def picture(material):
        """Bytes of a material's colour picture, or None."""
        try:
            t = doc["materials"][material]["pbrMetallicRoughness"]["baseColorTexture"]["index"]
            bv = doc["bufferViews"][doc["images"][doc["textures"][t]["source"]]["bufferView"]]
        except (KeyError, IndexError):
            return None
        start = bv.get("byteOffset", 0)
        return blob[start:start + bv["byteLength"]]

    vs, fs, ids, uvs, mats, size = [], [], [], [], [], 0
    done = set()

    def walk(i, m):
        nonlocal size
        if i in done:
            raise ValueError("node used twice")
        done.add(i)
        n = doc["nodes"][i]
        if "matrix" in n:
            local = np.array(n["matrix"], float).reshape(4, 4).T
        else:
            local = np.eye(4)
            local[:3, :3] = _quat(n.get("rotation", [0, 0, 0, 1])) * np.array(n.get("scale", [1, 1, 1]))
            local[:3, 3] = n.get("translation", [0, 0, 0])
        m = m @ local
        if "mesh" in n:
            for prim in doc["meshes"][n["mesh"]]["primitives"]:
                if prim.get("mode", 4) != 4:
                    continue
                v = acc(prim["attributes"]["POSITION"]).astype(float) @ m[:3, :3].T + m[:3, 3]
                f = acc(prim["indices"]).astype(np.int64).reshape(-1, 3) if "indices" in prim else np.arange(len(v)).reshape(-1, 3)
                if np.linalg.det(m[:3, :3]) < 0:
                    f = f[:, ::-1]
                vs.append(v); fs.append(f + size); ids.append(np.full(len(f), n["mesh"]))
                at = prim["attributes"]
                uvs.append(acc(at["TEXCOORD_0"]).astype(float) if "TEXCOORD_0" in at else np.full((len(v), 2), 0.5))
                mats.append(np.full(len(f), prim.get("material", -1))); size += len(v)
        for k in n.get("children", []):
            walk(k, m)

    for r in doc["scenes"][doc.get("scene", 0)]["nodes"]:
        walk(r, np.eye(4))
    if not vs:
        raise ValueError("no triangles in the file")
    return dict(v=np.concatenate(vs), f=np.concatenate(fs), mesh=np.concatenate(ids), uv=np.concatenate(uvs),
                material=np.concatenate(mats), doc=doc, picture=picture)
