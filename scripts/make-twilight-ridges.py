"""Paints Twilight Ridges, the dusk landscape behind the homepage's window: a twilight sky over
layered mountain ridges with mist in the valleys. It is drawn from nothing (no photograph), so the
site can use it freely.

Usage: python scripts/make-twilight-ridges.py <out.webp|out.png> [width [height]]

The picture is laid out for the homepage. The window's top edge sits at 60 % of the picture's
height, and at a 1440 px wide page its sides fall near 20 % and 80 % of the width. So the valley
and the last light are in the middle, just above the window, and the high ridges stand at the
sides, beside the window and above its corners.
"""
import sys

import numpy as np
from PIL import Image, ImageDraw

out = sys.argv[1]
W = int(sys.argv[2]) if len(sys.argv) > 2 else 3840
H = int(sys.argv[3]) if len(sys.argv) > 3 else W // 2
ASPECT = W / H
F = np.float32

u = ((np.arange(W) + 0.5) / W).astype(F)  # across, 0..1
v = ((np.arange(H) + 0.5) / H).astype(F)  # down, 0..1
U = u[None, :]
V = v[:, None]
ROWS = (np.arange(H, dtype=F) + 0.5)[:, None]

# Where the sun has just set: behind the farthest ridge, in the middle.
SUN_U, SUN_V = 0.5, 0.575
DU = (U - SUN_U) * ASPECT  # horizontal distance from the sun, in picture heights


def rgb(hex_colour):
    return np.array([int(hex_colour[i:i + 2], 16) for i in (1, 3, 5)], F)


def mix(a, b, t):
    return a + (b - a) * t


def smoothstep(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0), 0, 1)
    return t * t * (3 - 2 * t)


def ramp(stops, t):
    """Colour along a list of (position, colour) stops, for every value of t."""
    positions = [p for p, _ in stops]
    colours = [rgb(c) for _, c in stops]
    result = np.zeros(t.shape + (3,), F)
    for k in range(3):
        result[..., k] = np.interp(t, positions, [c[k] for c in colours])
    return result


def noise2(cells_x, cells_y, seed, octaves=5, gain=0.5):
    """Smooth 2D value noise in 0..1 over the whole picture; few cells across and more down
    gives long horizontal streaks."""
    r = np.random.default_rng(seed)
    total = np.zeros((H, W), F)
    amplitude, weight = 1.0, 0.0
    for o in range(octaves):
        grid = r.random((int(cells_y * 2 ** o) + 2, int(cells_x * 2 ** o) + 2)).astype(F)
        total += amplitude * np.asarray(Image.fromarray(grid, 'F').resize((W, H), Image.BICUBIC))
        weight += amplitude
        amplitude *= gain
    return np.clip(total / weight, 0, 1)


def noise1(cells, seed):
    """Smooth 1D value noise in 0..1 across the picture."""
    g = np.random.default_rng(seed).random(cells + 2).astype(F)
    t = u * cells
    i = np.floor(t).astype(int)
    s = smoothstep(0, 1, t - i)
    return g[i] * (1 - s) + g[i + 1] * s


def smooth(line, sigma):
    """A line blurred along its length (Gaussian, sigma in pixels), its ends held."""
    radius = max(1, int(sigma * 3))
    kernel = np.exp(-0.5 * (np.arange(-radius, radius + 1) / max(sigma, 1e-3)) ** 2)
    kernel /= kernel.sum()
    padded = np.pad(line, radius, mode='edge')
    return np.convolve(padded, kernel, mode='valid').astype(F)


def crest(seed, base, rise, amp, cells, octaves, rough):
    """The top of one ridge, in rows, for every column. Ridged noise (folded at its middle) gives
    sharp peaks and rounder saddles; the ridge rises from the valley in the middle to the sides."""
    h = np.zeros(W, F)
    a, weight = 1.0, 0.0
    for o in range(octaves):
        n = 1 - np.abs(2 * noise1(cells, seed * 97 + o) - 1)
        h += a * n ** 1.4
        weight += a
        a *= rough
        cells = int(cells * 2.17)
    h /= weight
    h = (h - h.min()) / (h.max() - h.min())
    h = smooth(h, 0.0011 * W)  # round the finest tips a little, so no peak is a needle
    side = smoothstep(0.06, 0.44, np.abs(u - SUN_U))
    return (base - rise * side - amp * h) * H


def coverage(top):
    """How much of each pixel lies below a crest line, anti-aliased by the line's slope."""
    k = 1 / np.sqrt(1 + np.gradient(top) ** 2)
    return np.clip((ROWS - top[None, :]) * k[None, :] + 0.5, 0, 1)


# ---- Sky -------------------------------------------------------------------------------------
# Late twilight: deep indigo overhead, violet lower down, and rose and peach only near the
# horizon above the sun. Away from the sun the low sky stays violet.
warm = ramp([(0.00, '#0b0a22'), (0.16, '#13112f'), (0.30, '#221b4c'), (0.40, '#342463'),
             (0.47, '#53337a'), (0.515, '#8e4a84'), (0.545, '#cf6f84'), (0.575, '#ef9a83')], V)
cool = ramp([(0.00, '#0b0a22'), (0.16, '#121030'), (0.30, '#1c1846'), (0.40, '#272057'),
             (0.47, '#352a68'), (0.515, '#463478'), (0.545, '#563f84'), (0.575, '#63498c')], V)
warmth = np.exp(-(DU / 0.62) ** 2)  # how much of the sun's colour reaches each column
img = mix(cool, warm, warmth[..., None]).astype(F)

# The afterglow: a soft light round the set sun, tight enough to leave the buttons on violet.
r = np.sqrt(DU ** 2 + (SUN_V - V) ** 2)
glow = 0.55 * np.exp(-(r / 0.045) ** 2) + 0.24 * np.exp(-r / 0.085) + 0.08 * np.exp(-r / 0.33)
img += glow[..., None] * rgb('#ffc39c') * 0.85

# Stars, thinning out towards the horizon.
rng = np.random.default_rng(20261202)
count = int(1100 * W * H / (3840 * 1920))
sx = rng.integers(0, W, count)
sy = (rng.random(count) ** 1.6 * H * 0.42).astype(int)
brightness = (rng.random(count) ** 3 * 170 + 30) * np.clip(1 - sy / (H * 0.42), 0, 1)
stars = np.zeros((H, W), F)
np.add.at(stars, (sy, sx), brightness)
for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
    np.add.at(stars, (np.clip(sy + dy, 0, H - 1), np.clip(sx + dx, 0, W - 1)), brightness * 0.28)
img += stars[..., None] * rgb('#e8e6ff') / 255

# Thin clouds in long streaks, their undersides lit rose near the sun; fewer behind the title.
streaks = noise2(4, 14, 5, octaves=6)
band = smoothstep(0.24, 0.33, V) * (1 - smoothstep(0.44, 0.50, V))
clouds = smoothstep(0.55, 0.74, streaks) * band * (0.3 + 0.7 * smoothstep(0.1, 0.3, np.abs(U - SUN_U)))
lit = np.clip(warmth * smoothstep(0.26, 0.48, V) * 1.2 + glow * 0.8, 0, 1)
cloud_colour = mix(rgb('#2b2250'), rgb('#e6958f'), lit[..., None])
img = mix(img, cloud_colour, (clouds * 0.8)[..., None])

horizon = img[int(SUN_V * H) - int(0.03 * H)].copy()  # the low sky's colour in each column

# ---- Ridges, far to near ---------------------------------------------------------------------
# (seed, base, rise to the sides, peak height, noise cells, octaves, roughness,
#  colour, fog towards the horizon, valley haze, rim light, mist in front)
LAYERS = [
    (11, 0.548, 0.06, 0.045, 5, 5, 0.48, '#5a3d78', 0.55, 0.30, 0.9, 0.50),
    (23, 0.568, 0.09, 0.055, 6, 6, 0.50, '#45316a', 0.42, 0.34, 0.8, 0.46),
    (37, 0.590, 0.13, 0.065, 7, 6, 0.52, '#32275a', 0.30, 0.38, 0.65, 0.40),
    (51, 0.615, 0.17, 0.070, 8, 7, 0.53, '#231c46', 0.18, 0.36, 0.5, 0.32),
    (67, 0.650, 0.21, 0.066, 9, 7, 0.55, '#161230', 0.08, 0.26, 0.4, 0.22),
    (83, 0.705, 0.26, 0.056, 10, 8, 0.56, '#0c0a18', 0.02, 0.00, 0.35, 0.00),
]
FLOOR = rgb('#07060e')  # the colour the picture ends in, which the page continues
tops = [crest(*layer[:7]) for layer in LAYERS]
mist_texture = noise2(5, 18, 9, octaves=5)
mist_colour = mix(rgb('#5b4888'), rgb('#e08f8b'), warmth[..., None])  # (1, W, 3)
sun_side = np.exp(-(DU / 0.16) ** 2)  # where the crests catch the light from behind


def pines(top, seed, height, every):
    """Coverage of a row of pine silhouettes standing on a crest, drawn four times larger and
    reduced, so their edges are smooth."""
    r = np.random.default_rng(seed)
    s = 4
    y0 = max(0, int(top.min() - height * 1.6))
    y1 = min(H, int(top.max() + height))
    canvas = Image.new('L', (W * s, (y1 - y0) * s), 0)
    draw = ImageDraw.Draw(canvas)
    x = r.random() * every
    while x < W:
        cluster = r.random() < 0.55
        h = height * (0.45 + r.random() * 0.75)
        base = top[min(W - 1, int(x))] + h * 0.12
        tiers = 5 + int(r.random() * 3)
        points = [(x, base - h)]
        for t in range(1, tiers + 1):
            y = base - h + h * t / tiers
            half = h * 0.18 * (0.35 + 0.65 * t / tiers)
            points.append((x + half, y))
            if t < tiers:
                points.append((x + half * 0.35, y - h * 0.02))
        left = [(2 * x - px, py) for px, py in reversed(points[1:])]
        polygon = [(px * s, (py - y0) * s) for px, py in points + left]
        draw.polygon(polygon, fill=255)
        draw.rectangle([(x - h * 0.02) * s, (base - h * 0.1 - y0) * s,
                        (x + h * 0.02) * s, (base + h - y0) * s], fill=255)
        x += every * (0.25 if cluster else 0.6 + r.random() * 1.4)
    small = np.asarray(canvas.resize((W, y1 - y0), Image.BOX), F) / 255
    full = np.zeros((H, W), F)
    full[y0:y1] = small
    return full


for i, (layer, top) in enumerate(zip(LAYERS, tops)):
    seed, *_, colour, fog, haze, rim, mist = layer
    cov = coverage(top)
    if i >= 4:  # the two nearest ridges carry trees, small on the farther one
        trees = pines(top, seed + 1, H * (0.010 if i == 4 else 0.018), H * (0.05 if i == 4 else 0.034))
        trees *= (smoothstep(0.16, 0.30, np.abs(U - SUN_U)))  # only towards the sides
        cov = np.maximum(cov, trees)
    # Depth below the ridge's broad shape: haze measured from each jagged peak would streak.
    depth = np.clip((ROWS - smooth(top, 0.02 * W)[None, :]) / H, 0, None)
    body = mix(rgb(colour)[None, None, :], horizon[None, :, :], fog)
    body = mix(body, mist_colour, (haze * smoothstep(0.0, 0.10, depth))[..., None])
    if i == len(LAYERS) - 1:
        body = mix(body, FLOOR, smoothstep(0.02, 0.16, depth)[..., None])
    # A thin line of light along the crest where the sun is behind it.
    edge = np.exp(-np.clip(ROWS - top[None, :], 0, None) / (1.1 * H / 1920)) * sun_side * rim
    body = body + edge[..., None] * rgb('#ffbe9c') * 0.35
    img = mix(img, body, cov[..., None])
    # Mist lying in the valley in front of this ridge, above the next ridge. It follows that
    # ridge's broad shape, not its peaks, so it lies level instead of streaking upwards.
    if mist > 0 and i + 1 < len(tops):
        floor = smooth(tops[i + 1], 0.02 * W) + 0.006 * H
        above = np.clip((floor[None, :] - ROWS) / H, 0, None)
        m = np.exp(-above / 0.024) * np.clip(0.25 + 1.3 * (mist_texture - 0.5) + 0.5, 0, 1)
        m *= mist * (0.55 + 0.45 * warmth)
        img = mix(img, mist_colour, m[..., None])

# Fine grain, so the gradients do not band once compressed.
img += np.random.default_rng(3).normal(0, 1.1, img.shape).astype(F)
picture = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8), 'RGB')
if out.lower().endswith('.webp'):
    picture.save(out, 'WEBP', quality=90, method=6)
else:
    picture.save(out)
print(out, picture.size)
