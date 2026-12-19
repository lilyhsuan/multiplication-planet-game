"""Build accessory PNGs from the backed-up original sheets. Run with Pillow."""
from collections import deque
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
BACKUP = ROOT / "_backup_accessories"
OUT = ROOT / "assets" / "accessories"

def neighbors(i, w, h):
    x, y = i % w, i // w
    if x: yield i - 1
    if x + 1 < w: yield i + 1
    if y: yield i - w
    if y + 1 < h: yield i + w

def process(cell, save=False, hole_seeds=()):
    w, h = cell.size
    pixels = list(cell.convert("RGBA").getdata())
    count = w * h
    # Only neutral, near-white pixels connected to the outer boundary.
    eligible = bytearray(min(p[:3]) > 235 and max(p[:3]) - min(p[:3]) < 15 for p in pixels)
    seen = bytearray(count)
    q = deque()
    boundary = list(range(w)) + list(range((h - 1) * w, h * w))
    boundary += [y * w for y in range(1, h - 1)] + [y * w + w - 1 for y in range(1, h - 1)]
    for i in boundary:
        if eligible[i] and not seen[i]:
            seen[i] = 1
            q.append(i)
    while q:
        i = q.popleft()
        for j in neighbors(i, w, h):
            if eligible[j] and not seen[j]:
                seen[j] = 1
                q.append(j)
    # Explicitly identified open spaces, checked against the source artwork.
    for x, y in hole_seeds:
        if not (0 <= x < w and 0 <= y < h): continue
        i = y * w + x
        if not eligible[i] or seen[i]: continue
        seen[i] = 1
        q.append(i)
        while q:
            j = q.popleft()
            for k in neighbors(j, w, h):
                if eligible[k] and not seen[k]:
                    seen[k] = 1
                    q.append(k)
    # Report enclosed white areas before deciding which are genuine holes.
    pure = bytearray(not seen[i] and min(p[:3]) > 245 and max(p[:3]) - min(p[:3]) < 9 for i, p in enumerate(pixels))
    visited = bytearray(count)
    enclosed = []
    for i in range(count):
        if not pure[i] or visited[i]: continue
        component = []
        q.append(i)
        visited[i] = 1
        while q:
            j = q.popleft()
            component.append(j)
            for k in neighbors(j, w, h):
                if pure[k] and not visited[k]:
                    visited[k] = 1
                    q.append(k)
        if len(component) > count * .06:
            enclosed.append(component)
    if not save:
        return [round(len(c) / count * 100, 1) for c in enclosed]
    out = pixels[:]
    for i in range(count):
        if seen[i]:
            out[i] = (*pixels[i][:3], 0)
    # Remove only large, enclosed near-white areas; keep small white details.
    for component in enclosed:
        for i in component:
            out[i] = (*pixels[i][:3], 0)
    # One-pixel transition on the background side of the foreground edge.
    for i in range(count):
        if seen[i]: continue
        rgb = pixels[i][:3]
        lo, hi = min(rgb), max(rgb)
        if lo > 205 and hi - lo < 20 and any(seen[j] for j in neighbors(i, w, h)):
            alpha = round(255 * max(0, min(1, (235 - lo) / 30)))
            out[i] = (*rgb, alpha)
    image = Image.new("RGBA", (w, h))
    image.putdata(out)
    box = image.getchannel("A").getbbox()
    if box:
        l, t, r, b = box
        image = image.crop((max(0, l - 5), max(0, t - 5), min(w, r + 5), min(h, b + 5)))
    return image, [round(len(c) / count * 100, 1) for c in enclosed]

if __name__ == "__main__":
    import sys
    save = "--write" in sys.argv
    if save: OUT.mkdir(parents=True, exist_ok=True)
    for grid, slot in ((1, "head"), (3, "hand"), (4, "base")):
        sheet = Image.open(BACKUP / f"acc_grid_{grid}.png").convert("RGBA")
        w, h = sheet.size
        for cell in range(9):
            x, y = cell % 3, cell // 3
            left, top = round(w*x/3), round(h*y/3)
            tile = sheet.crop((left, top, round(w*(x+1)/3), round(h*(y+1)/3)))
            # Basket handle, wreath centre, and ribbon loops are open space.
            seeds = {(3, 5): [(835, 424)], (3, 7): [(512, 840)],
                     (4, 3): [(235, 450), (125, 578)]}.get((grid, cell), [])
            result = process(tile, save, [(sx-left, sy-top) for sx, sy in seeds])
            name = f"{slot}-{cell+1:02d}"
            if save:
                image, holes = result
                image.save(OUT / f"{name}.png", optimize=True)
            else:
                holes = result
            print(name, "large white regions (%):", holes)
