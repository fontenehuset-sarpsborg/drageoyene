"""Closed body without loose parts: solve for the smooth solid whose skin matches the body pieces. Bare spots are bridged."""

import numpy as np, time
from scipy import fft
from scipy.ndimage import gaussian_filter, map_coordinates
from scipy.spatial import cKDTree
from skimage.measure import marching_cubes
import prep

t0 = time.time()
d = np.load("st.npz")
lab = d["lab"]
loose = (
    sum(prep.G[k] for k in ("horn", "claw", "ear", "crown", "ridge", "flank", "tip") if True if k)
    if False
    else [i for k in ("horn", "claw", "ear", "crown", "ridge", "flank", "tip") for i in prep.G[k]]
)
m = ~np.isin(lab, loose) & (d["c"][:, 1] > -0.01)
c, n, a = d["c"][m], d["n"][m], d["ar"][m] / 2
m2 = ~((np.isin(lab[m], prep.G["tip"] + [10, 20, 44])) & (c[:, 0] < -1.75))
c, n, a = c[m2], n[m2], a[m2]  # the tail end is rebuilt below
c = np.r_[c, c * [1, -1, 1]]
n = np.r_[n, n * [1, -1, 1]]
a = np.r_[a, a]
h = 0.02
lo = np.array([-3.9, -2.3, -0.5])
N = np.array([375, 231, 250])
g = np.zeros((3, *N), np.float32)
q = (c - lo) / h
i = np.floor(q).astype(int)
f = q - i
for dx in (0, 1):
    for dy in (0, 1):
        for dz in (0, 1):
            w = np.abs(1 - dx - f[:, 0]) * np.abs(1 - dy - f[:, 1]) * np.abs(1 - dz - f[:, 2]) * a
            ix = np.ravel_multi_index((i + [dx, dy, dz]).T, N)
            for k in range(3):
                g[k] += np.bincount(ix, w * n[:, k], N.prod()).reshape(N).astype(np.float32)
g /= h**3
k = [fft.fftfreq(N[0]) * 2 * np.pi, fft.fftfreq(N[1]) * 2 * np.pi, fft.rfftfreq(N[2]) * 2 * np.pi]
KX, KY, KZ = np.meshgrid(*k, indexing="ij")
s = 1.0
D = sum(1j * np.sin(K) * fft.rfftn(g[j], workers=4) for j, K in enumerate((KX, KY, KZ)))
L = 2 * (np.cos(KX) + np.cos(KY) + np.cos(KZ) - 3)
L[0, 0, 0] = 1
u = D / L * np.exp(-s * s * (KX**2 + KY**2 + KZ**2) / 2)
u[0, 0, 0] = 0
u = fft.irfftn(u, N, workers=4) * h
u = (u + u[:, ::-1]) / 2
iso = np.average(map_coordinates(u, q.T, order=1), weights=a)
u = u - iso
if u[0, 0, 0] < 0:
    u = -u
# calm the skin where loose plates used to grow out of it
q2 = (d["c"][np.isin(lab, prep.G["crown"] + prep.G["ridge"])] - lo) / h
w = np.zeros(N, np.float32)
ix = np.rint(q2).astype(int)
w[tuple(ix.T)] = 1
w = np.maximum(w, w[:, ::-1])
w = gaussian_filter(w, 3)
w = np.clip(w / 0.012, 0, 1)
w = gaussian_filter(w, 3)
u = u * (1 - w) + w * gaussian_filter(u, (9, 6, 5))
print("iso", iso, "spread", map_coordinates(u, q.T, order=1).std(), time.time() - t0)
g0 = np.linalg.norm(np.stack(np.gradient(u, h)), axis=0)
G0 = np.median(map_coordinates(g0, ((c - lo) / h).T, order=1))
# tail: one even taper to a blunt point
from sdf import catmull

x, y, z = [lo[k] + h * np.arange(N[k]) for k in range(3)]
X_, Y_, Z_ = np.meshgrid(x, y, z, indexing="ij")
tc = catmull(prep.TAIL, 14)
sel = (X_ < -0.9) & (Z_ < 2.9) & (np.abs(Y_) < 0.9)
P_ = np.c_[X_[sel], Y_[sel], Z_[sel]]
dt, ii = cKDTree(tc[:, :3]).query(P_, workers=4)
A_ = tc[np.maximum(ii - 1, 0)]
B_ = tc[np.minimum(ii + 1, len(tc) - 1)]
e_ = B_ - A_
tt = np.clip(((P_ - A_[:, :3]) * e_[:, :3]).sum(1) / ((e_[:, :3] ** 2).sum(1) + 1e-9), 0, 1)
C_ = A_ + e_ * tt[:, None]
T_ = np.full(u.shape, 1.0, np.float32)
T_[sel] = np.linalg.norm((P_ - C_[:, :3]) * [1, 0.97, 1], axis=1) - C_[:, 3]
bl = prep.sm(-1.55, -1.95, X_)
ud = np.clip(u / G0, -0.3, 0.3)
uu = ud * (1 - bl) + np.minimum(T_, 0.3) * bl
k_ = 0.12
hh = np.maximum(k_ - np.abs(uu - T_), 0) / k_
near_ = X_ < -1.0
u = np.where(near_, (np.minimum(uu, T_) - hh * hh * k_ / 4) * G0, u)
# the eye sits on one calm, slightly domed face, so the iris keeps its shape from the side too
import eye3 as E3

hp = prep.unhead(np.stack([X_, np.abs(Y_), Z_], -1)) - E3.EF["c"]
ex, ez, ed = hp @ E3.EF["s"], hp @ E3.EF["u"], hp @ E3.EF["n"]
se = (np.abs(ex) < 0.42) & (np.abs(ez) < 0.34) & (np.abs(ed) < 0.34) & (X_ > 1.5)
aa = E3.poly(E3.OPEN, ex[se], ez[se])
w_ = prep.sm(0.075, 0.012, aa) * prep.sm(0.33, 0.24, np.abs(ed[se]))
dome = 0.020 - 0.22 * ((ex[se] + 0.02) ** 2 + ez[se] ** 2)
u[se] = u[se] * (1 - w_) + w_ * np.clip(ed[se] - dome, -0.3, 0.3) * G0
u0 = u.astype(np.float32)
g0 = np.linalg.norm(np.stack(np.gradient(u, h)), axis=0)
print("slope", G0)
# a real mouth: a thin cut along the lips that opens into a small pocket, so the jaw can be rigged
hp = prep.unhead(np.stack([X_, Y_, Z_], -1))
X_, Y_, Z_ = hp[..., 0], hp[..., 1], hp[..., 2]
LZ = prep.lip(X_)
cutd = np.maximum(
    np.abs(Z_ - LZ) - 0.017 * prep.sm(2.27, 2.42, X_),
    np.maximum(2.29 + 0.17 * prep.sm(0.42, 0.22, np.abs(Y_)) - X_, np.abs(Y_) - 0.52),
)
pock = (np.sqrt(((X_ - 2.57) / 0.18) ** 2 + (Y_ / 0.33) ** 2 + ((Z_ - LZ) / 0.10) ** 2) - 1) * 0.08
s_ = np.minimum(cutd, pock)
u = np.maximum(u, -s_ * G0)
u = np.where(np.abs(s_) < 0.1, u, u0)
np.savez("vol.npz", u=u.astype(np.float32), lo=lo, h=h, u0=u0)
mid = int(round(-lo[1] / h))
v, F, _, _ = marching_cubes(u[:, mid:], 0)
v = v * h + lo + [0, mid * h, 0]
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components

nn, l = connected_components(
    coo_matrix((np.ones(len(F) * 2), (np.r_[F[:, 0], F[:, 1]], np.r_[F[:, 1], F[:, 2]])), (len(v),) * 2)
)
b = np.bincount(l).argmax()
print("shells", np.bincount(l)[:9])
keep = l == b
ix = np.cumsum(keep) - 1
F = ix[F[keep[F[:, 0]]]]
v = v[keep]
fn = np.cross(v[F[:, 1]] - v[F[:, 0]], v[F[:, 2]] - v[F[:, 0]])
print("outward", (fn * v[F].mean(1)).sum() / 6)
if (fn * v[F].mean(1)).sum() < 0:
    F = F[:, ::-1]
np.savez("skin.npz", v=v, f=F)
np.savez("cloud.npz", c=c.astype(np.float32), n=n.astype(np.float32), a=a)
print(len(v), len(F), time.time() - t0)
