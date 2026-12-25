"""The movement library for the family "quadruped-winged".

A clip is written once, as turns about world directions and distances measured
in the dragon's own legs. The same clip therefore fits every body in the
family. Nothing here knows which dragon it moves.

Directions: X points along the snout, Y to the left, Z up. A positive turn
about Y lowers what lies in front of the joint.
"""
from math import cos, pi, sin

X, Y, Z = (1, 0, 0), (0, 1, 0), (0, 0, 1)

STRIDE = 0.55  # length of one step, in leg lengths
DUTY = 0.62    # share of the walk a foot spends on the ground
FPS = 24


def ease(u, keys):
    """Smooth value at time u from a list of (time, value)."""
    for (a, x), (b, y) in zip(keys, keys[1:]):
        if u <= b:
            k = (u - a) / (b - a)
            return x + (y - x) * k * k * (3 - 2 * k)
    return keys[-1][1]


def tail(rig, axis, angle):
    for i in range(1, 6):
        rig.turn(f"tail{i}", axis, angle(i))


def idle(rig, u):
    t = 2 * pi * u
    rig.shift(z=0.012 * sin(t))
    rig.turn("chest", Y, -1.2 * sin(t))
    rig.turn("neck1", Y, 1.8 * sin(t - 0.5))
    rig.turn("head", Y, -1.5 * sin(t - 0.9))
    tail(rig, Z, lambda i: 5 * sin(t - i * 0.55))
    rig.both("wingarm", X, 3 * sin(t - 0.4))


def walk(rig, u):
    t = 2 * pi * u
    rig.shift(z=0.025 * sin(2 * t + 0.6))
    rig.turn("hips", Z, 3 * sin(t))
    rig.turn("chest", Z, -4 * sin(t))
    rig.turn("neck1", Z, 3 * sin(t))
    rig.turn("neck2", Y, 2.5 * sin(2 * t))
    rig.turn("head", Y, -2 * sin(2 * t - 0.4))
    tail(rig, Z, lambda i: 7 * sin(t - i * 0.6))
    rig.both("wingarm", X, 2.5 * sin(2 * t))
    order = {("hind", "L"): 0, ("front", "L"): 0.25, ("hind", "R"): 0.5, ("front", "R"): 0.75}
    for (limb, side), phase in order.items():
        p = (u + phase) % 1
        if p < DUTY:  # on the ground, moving back exactly as fast as the body moves on
            rig.foot(limb, side, STRIDE * (0.5 - p / DUTY))
        else:
            k = (p - DUTY) / (1 - DUTY)
            rig.foot(limb, side, STRIDE * (-0.5 + k * k * (3 - 2 * k)), 0.2 * sin(pi * k), 18 * sin(pi * k) * (1 - k))


def bite(rig, u):
    w = ease(u, [(0, 0), (0.3, -1), (0.46, 1), (0.6, 0.9), (1, 0)])
    ahead = w > 0
    rig.shift(x=0.16 * w, z=-0.05 * abs(w))
    rig.turn("chest", Y, 7 * w)
    rig.turn("neck1", Y, (24 if ahead else 14) * w)
    rig.turn("neck2", Y, 12 * w)
    rig.turn("head", Y, (-30 if ahead else -8) * w)
    for i in (1, 2, 3):
        rig.turn(f"tail{i}", Y, 5 * abs(w))  # lifts, so a low tail never goes into the ground
    rig.both("wingarm", X, 14 * max(0, -w) + 8 * max(0, w))


def flap(rig, u):
    t = 2 * pi * u
    rig.both("wingarm", X, -8 + 30 * cos(t))
    rig.both("wingfore", X, 14 * cos(t - 0.7))
    for i in (1, 2, 3):
        rig.both(f"wingfinger{i}", X, 12 * cos(t - 1.2))
    rig.shift(z=-0.05 * cos(t))
    rig.turn("neck1", Y, -6)
    rig.turn("head", Y, 4 * cos(t))


# name: (function, frames, repeats, moment the blow lands as a share of the clip)
CLIPS = {
    "idle": (idle, 72, True, None),
    "walk": (walk, 28, True, None),
    "bite": (bite, 26, False, 0.46),
    "flap": (flap, 24, True, None),
}


def walk_speed(leg):
    """Units per second the body must travel for the feet to stay put."""
    return STRIDE * leg / DUTY / (CLIPS["walk"][1] / FPS)


# Hard bends for the check of the weights. Not animations.
def _turn(rig):
    rig.turn("neck1", Z, 25), rig.turn("neck2", Z, 25), rig.turn("head", Z, 20)


def _step(rig):
    for side, k in (("L", 1), ("R", -1)):
        rig.turn(f"upperarm.{side}", Y, 25 * k)
        rig.turn(f"forearm.{side}", Y, -15 if k > 0 else 45)
        rig.turn(f"thigh.{side}", Y, -25 * k)
        rig.turn(f"shin.{side}", Y, 25 if k > 0 else -20)


def _fold(rig):
    rig.both("wingarm", Y, -35, mirror=False)
    for i, a in ((1, -10), (2, -28), (3, -50)):
        rig.both(f"wingfinger{i}", Y, a, mirror=False)


POSES = {
    "turn": _turn,
    "bite": lambda rig: bite(rig, 0.46),
    "step": _step,
    "wings_up": lambda rig: rig.both("wingarm", X, 35),
    "wings_down": lambda rig: (rig.both("wingarm", X, -45), rig.both("wingfore", X, -25)),
    "fold": _fold,
    "tail": lambda rig: tail(rig, Z, lambda i: 28),
}
