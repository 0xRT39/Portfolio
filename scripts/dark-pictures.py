#!/usr/bin/env python3
"""Make the dark-mode versions of case-study pictures.

Pictures drawn on white are shown inverted in dark mode, the same as
`filter: invert(0.93) hue-rotate(180deg)` (see img.is-light-art in
assets/site.css). Plain inversion is wrong for some parts of a picture:
photos of people turn into negatives, a phone's black bezel and camera
cut-out turn white, panels that are already dark turn light, a dimmed
screen behind a pop-up gets lighter than the pop-up, and drop shadows turn
into glows. For those pictures this script writes a `<name>.dark.webp`
beside the original: the same inversion, pixel for pixel, except where a
recipe in scripts/dark-pictures.json says otherwise. The site shows the
.dark.webp in dark mode in place of the filter (see darkSource in
assets/site.js; scripts/build.js finds the files).

    python3 scripts/dark-pictures.py            # every recipe
    python3 scripts/dark-pictures.py remit      # recipes whose path has "remit"

Needs Python 3 with numpy, opencv-python and Pillow (with WebP).

Recipe steps, applied in order to the inverted picture:

  keep     shows the original pixels inside a shape (a photo, a colour
           swatch, a dark panel). Shapes: rect [x0, y0, x1, y1], circle
           [cx, cy, r], photo [x0, y0, x1, y1] (a rough box: the
           picture's own edges are found inside it), object [x0, y0, x1,
           y1] (anything that stands out from the colour round the box,
           cut to its convex outline), fill {seed, box, max | min} (the
           area joined to the seed whose lightness is at most max, or at
           least min, holes included), colour {rgb, tol, box} and emoji
           {box} (each emoji found inside the box).
  phone    keeps a phone's frame and camera cut-out as they are and
           inverts the screen. {box, dark, rim, shadow}: dark is the
           lightness below which a pixel counts as frame, rim the width
           of a lighter metal edge outside the black bezel, shadow the
           width of a drop shadow under the phone. Optional: bezel (its
           width, when the screen is too dark to measure it) and cut (the
           lightness below which a pixel counts as camera cut-out).
  shadow   turns a drop shadow round a box into a dark-mode shadow
           instead of a glow. {box, band}.
  undim    a screen dimmed behind a pop-up: undoes the dimming, inverts,
           and dims again, so the dimmed screen stays darker than the
           pop-up. {box, except: [shapes], lift}: lift lightens the pop-ups
           by that share of white, as dark interfaces draw raised surfaces.
  whiten   inverts as if a tinted background (a cream page) were white,
           so it turns the same near-black as the others. {rgb, except:
           [shapes]}.

A recipe can also state the page's colour, for a picture whose shadows cover
so much of the page that it can't be measured: "page": {"angle": 160,
"stops": [[0, "#E6F5F0"], [1, "#FFFFFF"]]}, as in a CSS linear-gradient.

Where a kept shape meets inverted pixels, each edge pixel is re-blended
from the two sides (its share of each is read from the original), so no
light or dark fringe is left round it.
"""

import json
import os
import sys

import cv2
import numpy as np
from PIL import Image

SHAPES = ('rect', 'circle', 'photo', 'object', 'fill', 'colour', 'emoji', 'phone')
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RECIPES = os.path.join(ROOT, 'scripts', 'dark-pictures.json')
PICTURES = os.path.join(ROOT, 'assets', 'projects')

# hue-rotate(180deg), as the Filter Effects spec defines it.
HUE_180 = np.array([[-0.574, 1.430, 0.144],
                    [0.426, 0.430, 0.144],
                    [0.426, 1.430, -0.856]], np.float32)


def css_dark(rgb):
    """invert(0.93) hue-rotate(180deg) on 0..255 floats, as browsers draw it."""
    c = 0.93 - 0.86 * (np.asarray(rgb, np.float32) / 255.0)
    return np.clip(c @ HUE_180.T, 0.0, 1.0) * 255.0


def lightness(img):
    return img @ np.array([0.299, 0.587, 0.114], np.float32)


def disk(r):
    return cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1))


def grow(mask, r):
    return cv2.dilate(mask.astype(np.uint8), disk(r)).astype(bool) if r > 0 else mask.copy()


def shrink(mask, r):
    return cv2.erode(mask.astype(np.uint8), disk(r)).astype(bool) if r > 0 else mask.copy()


def fill_holes(mask):
    contours, _ = cv2.findContours(mask.astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    out = np.zeros(mask.shape, np.uint8)
    cv2.drawContours(out, contours, -1, 1, thickness=cv2.FILLED)
    return out.astype(bool) | mask


def hull(mask):
    points = cv2.findNonZero(mask.astype(np.uint8))
    out = np.zeros(mask.shape, np.uint8)
    if points is not None:
        cv2.fillConvexPoly(out, cv2.convexHull(points), 1)
    return out.astype(bool)


def nearest(mask):
    """For every pixel, the flat index of the nearest pixel in mask."""
    src = np.where(mask, 0, 255).astype(np.uint8)
    _, labels = cv2.distanceTransformWithLabels(src, cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL)
    ys, xs = np.nonzero(mask)
    lut = np.zeros(int(labels.max()) + 1, np.int64)
    lut[labels[ys, xs]] = ys * mask.shape[1] + xs
    return lut[labels].ravel()


def box_mask(shape, box):
    x0, y0, x1, y1 = box
    m = np.zeros(shape, bool)
    m[max(0, y0):y1, max(0, x0):x1] = True
    return m


class Picture:
    def __init__(self, path):
        self.img = np.asarray(Image.open(path).convert('RGB'), np.float32)
        self.out = css_dark(self.img)
        self.h, self.w = self.img.shape[:2]
        self.light = lightness(self.img)

    # ---------- edges ----------

    def blend_edges(self, core, ring):
        """Re-blend each ring pixel from the nearest core pixel (side A) and the
        nearest pixel outside core and ring (side B): its share of A is read
        from the original colours, and the same shares of the two sides'
        dark-mode colours are mixed."""
        if not ring.any() or not core.any():
            return
        outside = ~(core | ring)
        if not outside.any():
            return
        ia, ib = nearest(core), nearest(outside)
        r = np.flatnonzero(ring)
        img, out = self.img.reshape(-1, 3), self.out.reshape(-1, 3)
        a_orig, b_orig = img[ia[r]], img[ib[r]]
        d = a_orig - b_orig
        den = (d * d).sum(1)
        share = ((img[r] - b_orig) * d).sum(1) / np.maximum(den, 1.0)
        # Where the two sides look alike the share can't be read; the side the
        # pixel is closer to wins.
        closer = (np.abs(img[r] - a_orig).sum(1) <= np.abs(img[r] - b_orig).sum(1)).astype(np.float32)
        share = np.where(den < 400, closer, np.clip(share, 0, 1))[:, None]
        out[r] = share * out[ia[r]] + (1 - share) * out[ib[r]]

    def keep(self, mask, edge=1, thin=False):
        """Show the original inside mask, with its edge blended."""
        if not mask.any():
            return
        core = mask if thin else shrink(mask, edge)
        if not core.any():
            core = mask
        self.out[core] = self.img[core]
        self.blend_edges(core, grow(mask, edge) & ~core)

    # ---------- shapes ----------

    def border_colour(self, box, pad=0):
        x0, y0, x1, y1 = box
        x0, y0, x1, y1 = max(0, x0 - pad), max(0, y0 - pad), min(self.w, x1 + pad), min(self.h, y1 + pad)
        region = self.img[y0:y1, x0:x1]
        edge = np.concatenate([region[0], region[-1], region[:, 0], region[:, -1]])
        return np.median(edge, 0)

    def standing_out(self, box, tol):
        bg = self.border_colour(box)
        diff = np.abs(self.img - bg).max(2)
        return (diff > tol) & box_mask((self.h, self.w), box)

    def shape(self, spec):
        kind, value = next((k, v) for k, v in spec.items() if k in SHAPES)
        if kind == 'rect':
            return box_mask((self.h, self.w), value)
        if kind == 'circle':
            cx, cy, r = value
            m = np.zeros((self.h, self.w), np.uint8)
            cv2.circle(m, (cx, cy), r, 1, thickness=cv2.FILLED)
            return m.astype(bool)
        if kind == 'photo':
            # A rectangular picture: its edges are the rows and columns that
            # mostly differ from the colour round the box.
            box = value[:4]
            tol = value[4] if len(value) > 4 else 14
            fg = self.standing_out(box, tol)
            x0, y0, x1, y1 = box
            cols = fg[y0:y1, x0:x1].mean(0) > 0.5
            rows = fg[y0:y1, x0:x1].mean(1) > 0.5
            if not cols.any() or not rows.any():
                raise ValueError(f'no picture found in {box}')
            xs, ys = np.flatnonzero(cols), np.flatnonzero(rows)
            return box_mask((self.h, self.w), [x0 + xs[0], y0 + ys[0], x0 + xs[-1] + 1, y0 + ys[-1] + 1])
        if kind == 'object':
            box = value[:4]
            tol = value[4] if len(value) > 4 else 24
            fg = self.standing_out(box, tol)
            fg = cv2.morphologyEx(fg.astype(np.uint8), cv2.MORPH_OPEN, np.ones((2, 2), np.uint8)).astype(bool)
            return hull(fg)
        if kind == 'fill':
            box = value.get('box', [0, 0, self.w, self.h])
            inside = box_mask((self.h, self.w), box)
            if 'max' in value:
                cand = (self.light <= value['max']) & inside
            else:
                cand = (self.light >= value['min']) & inside
            _, labels = cv2.connectedComponents(cand.astype(np.uint8), connectivity=4)
            sx, sy = value['seed']
            label = labels[sy, sx]
            if label == 0:
                raise ValueError(f'seed {value["seed"]} is not in the area')
            return fill_holes(labels == label) & inside
        if kind == 'colour':
            inside = box_mask((self.h, self.w), value.get('box', [0, 0, self.w, self.h]))
            dist = np.sqrt(((self.img - np.array(value['rgb'], np.float32)) ** 2).sum(2))
            return (dist <= value.get('tol', 60)) & inside
        if kind == 'emoji':
            return self.emoji(value['box'], value.get('min', 60))
        if kind == 'phone':
            return self.phone_parts(value)[0]
        raise ValueError(f'unknown shape {kind}')

    def emoji(self, box, min_area):
        """Each saturated yellow, orange or red round blob in box, cut out
        from the note it sits on."""
        x0, y0, x1, y1 = box
        crop = self.img[y0:y1, x0:x1].astype(np.uint8)
        hsv = cv2.cvtColor(crop, cv2.COLOR_RGB2HSV)
        f = crop.astype(np.int32)
        warm = (hsv[..., 0] <= 35) | (hsv[..., 0] >= 170)
        m = ((f.max(2) - f.min(2) >= 110) & (f.max(2) >= 170) & warm).astype(np.uint8)
        m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8))
        n, _, stats, _ = cv2.connectedComponentsWithStats(m)
        out = np.zeros((self.h, self.w), bool)
        for k in range(1, n):
            bx, by, bw, bh, area = map(int, stats[k])
            if area < min_area or area > 2500 or not 0.7 <= bw / bh <= 1.4 or area / (bw * bh) < 0.55:
                continue
            pad = 2
            sub = [x0 + bx - pad, y0 + by - pad, x0 + bx + bw + pad, y0 + by + bh + pad]
            out |= hull(self.standing_out(sub, 30)) | box_mask((self.h, self.w), [sub[0] + pad, sub[1] + pad, sub[2] - pad, sub[3] - pad])
        return out

    # ---------- steps ----------

    def step_keep(self, spec):
        thin = 'colour' in spec
        self.keep(self.shape(spec), edge=spec.get('edge', 1), thin=thin)

    def phone_parts(self, spec):
        """A phone's outline (frame and metal edge), the dark part of its
        frame, and the pixels that count as frame."""
        dark = spec.get('dark', 70)
        rim = spec.get('rim', 0)
        inside = box_mask((self.h, self.w), spec['box'])
        frame_px = (self.light < dark) & inside
        n, labels, stats, _ = cv2.connectedComponentsWithStats(frame_px.astype(np.uint8), connectivity=8)
        if n < 2:
            raise ValueError(f'no phone frame in {spec["box"]}')
        biggest = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
        # Close small gaps (a line drawn across the frame) before taking the
        # outline.
        ring = cv2.morphologyEx((labels == biggest).astype(np.uint8), cv2.MORPH_CLOSE, disk(4)).astype(bool)
        outer = fill_holes(ring)
        body = outer
        if rim:
            # The metal edge: pixels just outside the black frame that clearly
            # differ from the page, joined to the frame.
            bg = self.border_colour(spec['box'], 0)
            metal = grow(outer, rim) & (np.abs(self.img - bg).max(2) > 60)
            _, labels = cv2.connectedComponents((outer | metal).astype(np.uint8))
            ys, xs = np.nonzero(outer)
            joined = labels == labels[ys[len(ys) // 2], xs[len(xs) // 2]]
            body = fill_holes(cv2.morphologyEx(joined.astype(np.uint8), cv2.MORPH_CLOSE, disk(2)).astype(bool) | outer)
        return body, outer, frame_px

    def step_phone(self, spec):
        x0, y0, x1, y1 = spec['box']
        dark = spec.get('dark', 70)
        body, outer, frame_px = self.phone_parts(spec)
        # Bezel width: the run of frame pixels in from the outer edge, along
        # rows through the middle of the phone.
        ys, xs = np.nonzero(outer)
        top, bottom = ys.min(), ys.max()
        runs = []
        for y in range(top + (bottom - top) * 2 // 5, top + (bottom - top) * 3 // 5, 4):
            row = np.flatnonzero(outer[y])
            for start, step in ((row[0], 1), (row[-1], -1)):
                x, run = start, 0
                while 0 <= x < self.w and frame_px[y, x]:
                    run += 1
                    x += step
                runs.append(run)
        bezel = spec.get('bezel') or int(np.median(runs))
        screen = shrink(outer, bezel)
        if spec.get('shadow'):
            self.shadow_round(body, spec['shadow'])
        self.keep(body & ~screen, edge=3)
        # The camera cut-out: a dark pill near the top middle of the screen.
        sy = np.nonzero(screen)[0]
        band = screen & box_mask((self.h, self.w), [x0, sy.min(), x1, sy.min() + (sy.max() - sy.min()) // 10])
        cut = (self.light < spec.get('cut', 70)) & band
        n, labels, stats, _ = cv2.connectedComponentsWithStats(cut.astype(np.uint8))
        width = xs.max() - xs.min()
        middle = (xs.max() + xs.min()) / 2
        for k in range(1, n):
            cx = stats[k, cv2.CC_STAT_LEFT] + stats[k, cv2.CC_STAT_WIDTH] / 2
            if (stats[k, cv2.CC_STAT_WIDTH] > 0.15 * width and stats[k, cv2.CC_STAT_HEIGHT] > 8
                    and abs(cx - middle) < 0.08 * width):
                self.keep(fill_holes(labels == k), edge=2)

    def shadow_round(self, body, band):
        """Soft neutral darkening just outside body is a drop shadow: draw it
        as the same darkening of the dark-mode background, not a glow."""
        self._shadow(grow(body, band) & ~body, body, band)

    def step_shadow(self, spec):
        x0, y0, x1, y1 = spec['box']
        band = spec['band']
        obj = box_mask((self.h, self.w), spec['box'])
        near = box_mask((self.h, self.w), [x0 - band, y0 - band, x1 + band, y1 + band]) & ~obj
        self._shadow(near, obj, band)

    def page(self):
        """The page colour across the picture, without shadows: a smooth
        surface fitted to the plain page (light, grey-ish pixels away from
        text and from everything that casts a shadow)."""
        if getattr(self, '_page', None) is None:
            g = self.light
            sharp = (np.abs(cv2.Sobel(g, cv2.CV_32F, 1, 0, ksize=3)) + np.abs(cv2.Sobel(g, cv2.CV_32F, 0, 1, ksize=3))) > 80
            spread = self.img.max(2) - self.img.min(2)
            plain = (g > 200) & (spread < 20) & ~grow(sharp, 3) & ~grow(self.casting, self.reach)
            ys, xs = np.nonzero(plain[::3, ::3])
            ys, xs = ys * 3, xs * 3
            def terms(x, y):
                x, y = x / self.w, y / self.h
                return np.stack([np.ones_like(x), x, y, x * x, x * y, y * y], -1)
            coef, *_ = np.linalg.lstsq(terms(xs.astype(np.float32), ys.astype(np.float32)), self.img[ys, xs], rcond=None)
            yy, xx = np.mgrid[0:self.h, 0:self.w].astype(np.float32)
            self._page = np.clip(terms(xx, yy) @ coef, 0, 255).astype(np.float32)
        return self._page

    def set_page(self, spec):
        """The page colour as the recipe states it, drawn as CSS draws
        linear-gradient(angle, stops)."""
        a = np.deg2rad(spec['angle'])
        dx, dy = np.sin(a), -np.cos(a)
        yy, xx = np.mgrid[0:self.h, 0:self.w].astype(np.float32) + 0.5
        t = ((xx - self.w / 2) * dx + (yy - self.h / 2) * dy) / (abs(self.w * dx) + abs(self.h * dy)) + 0.5
        at = [stop for stop, _ in spec['stops']]
        rgb = np.array([[int(c[i:i + 2], 16) for i in (1, 3, 5)] for _, c in spec['stops']], np.float32)
        self._page = np.stack([np.interp(t, at, rgb[:, i]) for i in range(3)], -1).astype(np.float32)

    def _shadow(self, near, obj, band):
        """A drop shadow darkens whatever is under it. Measure how much on the
        plain page pixels (against the page colour without shadows), spread
        that smoothly under text and details, then draw the dark-mode page
        darkened by the same amount: undo the darkening, invert, darken."""
        page = self.page()
        near = near & ~grow(self.casting, 1)
        g = self.light
        sharp = (np.abs(cv2.Sobel(g, cv2.CV_32F, 1, 0, ksize=3)) + np.abs(cv2.Sobel(g, cv2.CV_32F, 0, 1, ksize=3))) > 80
        b = page
        bb = (b * b).sum(2)
        depth = 1 - (self.img * b).sum(2) / np.maximum(bb, 1)
        rest = np.abs(self.img - (1 - depth)[..., None] * b).max(2)
        measured = near & ~grow(sharp, 2) & (depth > -0.03) & (depth < 0.5) & (rest < 12) & (lightness(b) > 200)
        weight = measured.astype(np.float32)
        value = np.where(measured, np.clip(depth, 0, 0.5), 0).astype(np.float32)
        field = value.copy()
        known = measured.copy()
        for sigma in (3, 8, 20, 50):
            if known[near].all():
                break
            num = cv2.GaussianBlur(value * weight, (0, 0), sigma)
            den = cv2.GaussianBlur(weight, (0, 0), sigma)
            fill = ~known & (den > 1e-3)
            field[fill] = num[fill] / den[fill]
            known |= fill
            value, weight = field * known, known.astype(np.float32)
        d = np.where(near & known, np.clip(field, 0, 0.5), 0)[..., None]
        sel = near & (d[..., 0] > 0.002)
        k = 1 - d[sel]
        self.out[sel] = k * css_dark(np.clip(self.img[sel] / k, 0, 255))

    def step_undim(self, spec):
        area = box_mask((self.h, self.w), spec['box'])
        excepted = np.zeros((self.h, self.w), bool)
        for s in spec.get('except', []):
            excepted |= self.shape(s)
        dimmed = area & ~excepted
        # The dimming: the commonest colour of the dimmed area is dimmed white.
        px = self.img[dimmed].astype(np.int32)
        codes, counts = np.unique(px[:, 0] * 65536 + px[:, 1] * 256 + px[:, 2], return_counts=True)
        code = codes[np.argmax(counts)]
        white = np.array([code >> 16, (code >> 8) & 255, code & 255], np.float32)
        k = np.maximum(white / 255.0, 0.05)
        self.out[dimmed] = k * css_dark(np.clip(self.img[dimmed] / k, 0, 255))
        # A pop-up sits above the dimmed screen: dark interfaces show raised
        # surfaces a little lighter, or it would be as dark as the screen.
        lift = spec.get('lift', 0)
        if lift:
            up = excepted & area
            self.out[up] = (1 - lift) * self.out[up] + lift * 255
        # Edges: the box against the page round it, and each pop-up against
        # the dimmed screen.
        self.blend_edges(shrink(area, 1), grow(area, 1) & ~shrink(area, 1))
        for s in spec.get('except', []):
            m = self.shape(s) & area
            self.blend_edges(shrink(m, 2), grow(m, 2) & ~shrink(m, 2) & area)

    def step_whiten(self, spec):
        excepted = np.zeros((self.h, self.w), bool)
        for s in spec.get('except', []):
            excepted |= self.shape(s)
        m = ~excepted
        gain = 255.0 / np.array(spec['rgb'], np.float32)
        self.out[m] = css_dark(np.clip(self.img[m] * gain, 0, 255))

    def run(self, steps):
        # Everything that casts a shadow, so the page under the shadows can
        # be measured without them.
        self.casting = np.zeros((self.h, self.w), bool)
        self.reach = 0
        for spec in steps:
            if 'phone' in spec and spec['phone'].get('shadow'):
                self.casting |= self.phone_parts(spec['phone'])[0]
                self.reach = max(self.reach, spec['phone']['shadow'])
            if 'shadow' in spec:
                self.casting |= box_mask((self.h, self.w), spec['shadow']['box'])
                self.reach = max(self.reach, spec['shadow']['band'])
        for spec in steps:
            kind = next(k for k in ('keep', 'phone', 'shadow', 'undim', 'whiten') if k in spec)
            getattr(self, 'step_' + kind)(spec[kind])

    def save(self, path, quality):
        Image.fromarray(np.clip(self.out + 0.5, 0, 255).astype(np.uint8)).save(path, 'WEBP', quality=quality, method=6)


def main():
    with open(RECIPES) as f:
        recipes = json.load(f)
    only = sys.argv[1:]
    for name, recipe in recipes.items():
        if name.startswith('_') or (only and not any(o in name for o in only)):
            continue
        src = os.path.join(PICTURES, name)
        dst = src[:-len('.webp')] + '.dark.webp'
        pic = Picture(src)
        if 'page' in recipe:
            pic.set_page(recipe['page'])
        pic.run(recipe['steps'])
        pic.save(dst, recipe.get('quality', 90))
        print(f'{name} -> {os.path.basename(dst)} ({os.path.getsize(dst) // 1024} KB)')


if __name__ == '__main__':
    main()
