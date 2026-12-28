import numpy as np
from PIL import Image
from scipy.spatial import cKDTree

Image.MAX_IMAGE_PIXELS = None
s = np.load("src.npz")
im = np.asarray(Image.open("drake-adult-source_basecolor.png").convert("RGB"))
R = np.array([[0, -1, 0], [1, 0, 0], [0, 0, 1.0]])
V = s["V"] @ R.T * 6
T = s["T"]
c = V[T].mean(1)
n = np.cross(V[T[:, 1]] - V[T[:, 0]], V[T[:, 2]] - V[T[:, 0]])
ar = np.linalg.norm(n, axis=1)
n /= ar[:, None] + 1e-12
uv = s["uv"].mean(1)
C = im[(4095 - (uv[:, 1] * 4096).astype(int)).clip(0, 4095), (uv[:, 0] * 4096).astype(int).clip(0, 4095)]
d = np.load("seg.npz")
K = len(d.files) // 2
pc = np.concatenate([d[f"v{k}"][d[f"t{k}"]].mean(1) for k in range(K)])
lab = np.concatenate([np.full(len(d[f"t{k}"]), k) for k in range(K)])
dist, i = cKDTree(pc).query(c, workers=4)
lab = lab[i]
print("match", dist.max(), dist.mean())
np.savez("faces.npz", V=V, T=T, c=c, n=n, ar=ar, C=C, lab=lab, uv=s["uv"])
for k in range(K):
    m = lab == k
    print(
        k, c[m].mean(0).round(2), np.median(C[m], 0).astype(int), (C[m].std(0)).astype(int), round(ar[m].sum() / 2, 2)
    )
