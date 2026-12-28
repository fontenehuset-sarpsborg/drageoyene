"""Delivery of the Tripo-based Drake: GLB files, parts, light version, masks, Blender source and numbers. export3.py built.npz outdir"""

import sys, os, json, hashlib
import prep, numpy as np, bpy, asm3, asm, sets3, light as L, paint as C
from PIL import Image

VAR = {"amber": "aaaaaaaa", "glacier": "bbbbbbbb", "thicket": "cc-cccca"}
NAME = {
    "horn": ["nose-horn", "bull-horns", "three-horns"],
    "ear": ["cheek-leaves", "cheek-spikes", "big-fan"],
    "crown": ["leaf-crown", "twin-crest"],
    "ridge": ["leaf-plates", "domes", "sail-plates"],
    "flank": ["shoulder-roof", "shoulder-spikes", "shoulder-shield"],
    "claw": ["leaf", "short", "long"],
    "tip": ["spade", "club", "leaf-crown"],
    "mouth": ["tusks", "small-teeth"],
}
BONE = {
    "horn": "head",
    "ear": "head",
    "crown": "head",
    "ridge": "nearest of neck, spine and tail",
    "flank": "upper front leg",
    "claw": "paw",
    "tip": "last tail bone",
    "mouth": "jaw",
}


def calm(o, s=0.16):
    """Drop shells too small to be seen at a distance, such as the small teeth."""
    import bmesh

    b = bmesh.new()
    b.from_mesh(o.data)
    left = set(b.verts)
    dead = []
    while left:
        st = [left.pop()]
        isl = list(st)
        while st:
            for e in st.pop().link_edges:
                for v in e.verts:
                    if v in left:
                        left.remove(v)
                        st.append(v)
                        isl.append(v)
        c = np.array([v.co[:] for v in isl])
        dead += isl if np.linalg.norm(np.ptp(c, axis=0)) < s else []
    bmesh.ops.delete(b, geom=dead, context="VERTS")
    b.to_mesh(o.data)
    b.free()


def main(src, out, size=1024):
    os.makedirs(out, exist_ok=True)
    d = np.load(src)
    im = d["im"].astype("f4")
    bpy.ops.wm.read_factory_settings(use_empty=True)
    A = np.concatenate([d["V"]] + [sets3.SETS[s, "a"]()[0] for s in asm3.SLOTS])
    lo, hi = A.min(0), A.max(0)
    k = 6 / (hi[0] - lo[0])
    c = np.array([(hi[0] + lo[0]) / 2, 0, d["V"][:, 2].min()])
    fit = lambda p: (np.asarray(p, float) - c) * k
    s8 = lambda a: Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype("u1"))
    mats = {}
    for n, p in C.PALETTES.items():
        f = f"{out}/drake-{n}-{size}.jpg"
        s8(C.compose(im[..., :6], im[..., 6:9], im[..., 9], p)).save(f, quality=90, subsampling=0)
        if n in VAR:
            i = bpy.data.images.load(f)
            i.pack()
            mats[n] = asm.material("drake-" + n, i)
    s8(im[..., :3]).save(f"{out}/drake-mask-main-belly-plate.png")
    s8(im[..., 3:6]).save(f"{out}/drake-mask-accent-horn-iris.png")
    s8(im[..., 9] / 1.4).save(f"{out}/drake-shade.png")
    s8(im[..., 6:9]).save(f"{out}/drake-fixed.png")

    def col(n):
        x = bpy.data.collections.new(n)
        bpy.context.scene.collection.children.link(x)
        return x

    def put(n, V, T, uv, m, co, N=None):
        V = np.asarray(V)
        uv = np.asarray(uv)
        T = [list(t) for t in (T.tolist() if hasattr(T, "tolist") else T)]
        _, ix, inv = np.unique(np.round(V, 5), axis=0, return_index=True, return_inverse=True)
        inv = inv.ravel()
        c_ = [i for t in T for i in t]
        o = asm.obj(
            n, fit(V[ix]), [[int(inv[i]) for i in t] for t in T], uv[ix], m, None if N is None else np.asarray(N)[ix]
        )
        a = uv[c_].copy()
        a[:, 1] = 1 - a[:, 1]
        o.data.uv_layers[0].data.foreach_set("uv", a.ravel())
        bpy.context.scene.collection.objects.unlink(o)
        co.objects.link(o)
        return o

    base, lib, done, soc = map(col, ("base body", "parts", "assembled", "sockets"))
    body = lambda m, co, n: put(n, d["V"], d["T"], d["uv"], m, co, d["N"])
    b0 = body(mats["amber"], base, "drake.body")
    P = {}
    for s, x in sets3.SETS:
        o = put(f"drake.{s}.{x}", *asm3.part(s, x), mats["amber"], lib)
        o["slot"] = s
        o["follows"] = BONE[s]
        o["name"] = NAME[s]["abc".index(x)]
        P[s, x] = o

    def out_(p, q):
        r, n = sets3.ray(p, q)
        return r + n * 0.02

    S = {
        "socket.mouth": prep.head((2.86, 0, 2.68)),
        "socket.crown": out_(prep.head((1.95, 0, 3.0)), (0, 0, 1)),
        "socket.nose": out_(prep.head((2.62, 0, 2.8)), (0, 0, 1)),
        "socket.hit": (1.9, 0, 1.6),
        "socket.back": out_((0.2, 0, 1.4), (0, 0, 1)),
        "socket.tailtip": (-3.17, 0, 2.2),
        "socket.shoulder.L": out_((1.0, 0.6, 1.75), (0, 1, 0.8)),
    }
    r = np.array(S["socket.shoulder.L"])
    S["socket.shoulder.R"] = r * [1, -1, 1]
    r = out_(prep.head((1.8, 0.1, 2.9)), (0, 1, 0))
    S["socket.cheek.L"] = r
    S["socket.cheek.R"] = r * [1, -1, 1]
    for n, p in S.items():
        e = bpy.data.objects.new(n, None)
        e.empty_display_size = 0.1
        e.location = fit(p)
        soc.objects.link(e)

    def sel(os_):
        bpy.ops.object.select_all(action="DESELECT")
        [o.select_set(True) for o in os_]
        bpy.context.view_layer.objects.active = os_[0]

    tri = lambda o: sum(len(p.vertices) - 2 for p in o.data.polygons)
    M = {}
    for n, pk in VAR.items():
        os_ = [body(mats[n], done, "t")] + [put("t", *asm3.part(s, x), mats[n], done) for s, x in asm3.pick(pk)]
        sel(os_)
        bpy.ops.object.join()
        o = os_[0]
        o.name = o.data.name = "drake-" + n
        M[n] = o
        for lv, t in ((1, 9000), (2, 3500)):
            for k_ in range(10):  # take the first count that stays closed
                q = o.copy()
                q.data = o.data.copy()
                done.objects.link(q)
                sel([q])
                calm(q) if lv == 2 else None
                m = q.modifiers.new("d", "DECIMATE")
                m.ratio = (t - 23 * k_) / tri(o)
                bpy.ops.object.modifier_apply(modifier="d")
                if L.count([list(p.vertices) for p in q.data.polygons]) == (0, 0):
                    break
                if k_ < 9:
                    bpy.data.objects.remove(q)
            q.name = q.data.name = f"drake-{n}-lod{lv}"
            M[f"{n}-lod{lv}"] = q

    def glb(n, objs):
        sel(objs)
        f = f"{out}/{n}.glb"
        bpy.ops.export_scene.gltf(
            filepath=f,
            export_format="GLB",
            use_selection=True,
            export_image_format="JPEG",
            export_jpeg_quality=90,
            export_yup=True,
            export_extras=True,
            export_animations=False,
            export_morph=False,
        )
        return f

    so = list(soc.objects)
    fs = [glb("drake-adult-body", [b0] + so), glb("drake-adult-parts", list(P.values()))] + [
        glb("drake-adult-" + n, [o] + so) for n, o in M.items()
    ]
    q = lambda V, T: L.count(
        np.unique(np.round(V, 5), axis=0, return_inverse=True)[1].ravel()[np.asarray(T)].tolist()
    )
    I = {
        "scale": k,
        "texture": size,
        "files": {
            os.path.basename(f): {
                "bytes": os.path.getsize(f),
                "sha256": hashlib.sha256(open(f, "rb").read()).hexdigest(),
            }
            for f in fs
        },
        "triangles": {
            "body": tri(b0),
            **{f"{s}.{x}": tri(o) for (s, x), o in P.items()},
            **{n: tri(o) for n, o in M.items()},
        },
        "size": {n: [round(x, 3) for x in o.dimensions] for n, o in M.items() if "lod" not in n},
        "body open/multi edges": q(d["V"], d["T"]),
        "sockets": {n: [round(float(x), 4) for x in fit(p)] for n, p in S.items()},
    }

    def edges(o):
        return L.count([list(p.vertices) for p in o.data.polygons])

    I["open and multi edges"] = {o.name: edges(o) for o in [b0] + list(P.values()) + list(M.values())}
    I["bad shells"] = [k_ for k_, v_ in I["open and multi edges"].items() if v_ != (0, 0)]
    print("BAD", I["bad shells"])
    I["heaviest mix"] = tri(b0) + sum(max(tri(o) for (s, _), o in P.items() if s == t) for t in asm3.SLOTS)
    json.dump(I, open(f"{out}/numbers.json", "w"), indent=1)
    for co in (base, lib):
        co.hide_viewport = co.hide_render = True
    for o in done.objects:
        o.hide_viewport = o.hide_render = o.name != "drake-amber"
    bpy.ops.wm.save_as_mainfile(filepath=f"{out}/drake-adult.blend", compress=True)
    print("NUM", json.dumps(I))


if __name__ == "__main__":
    main(*sys.argv[1:3])
