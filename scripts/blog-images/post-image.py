#!/usr/bin/env python3
"""Featured image for a Tuesday–Friday blog post (1672x941 .webp, brand navy).

Usage (from the repo root):
  pip install --break-system-packages fonttools brotli pillow
  python3 scripts/blog-images/post-image.py --day tue \
      --title "Can I buy a home for my parents to live in?" \
      --point "Lenders may treat it like your own home" \
      --point "You need to show the reason and the income" \
      --point "Your parents' situation decides the loan type" \
      --out public/images/blog/buy-a-home-for-your-parents.webp

--day picks the theme label and accent color: tue, wed, thu, fri, or basics
(a general "Mortgage Basics" label for posts outside the weekday themes).
Give 2 or 3 --point lines, each under about 45 characters.
"""
import argparse, os, tempfile
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont

REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
NAVY, NAVY_DARK, SILVER, WHITE, TEXT_NAVY = "#010E71", "#000842", "#C9D1E3", "#FFFFFF", "#010E71"
THEMES = {
    "tue": ("OUTSIDE-THE-BOX TUESDAY", "#0698F8"),
    "wed": ("WEALTH BUILDING WEDNESDAY", "#34D399"),
    "thu": ("DIVORCE MORTGAGE THURSDAY", "#A78BFA"),
    "fri": ("FRONT DOOR FRIDAY", "#FBBF24"),
    "basics": ("MORTGAGE BASICS", "#0698F8"),
}

def ttf(woff2):
    out = os.path.join(tempfile.gettempdir(), os.path.basename(woff2).replace(".woff2", ".ttf"))
    if not os.path.exists(out):
        f = TTFont(woff2); f.flavor = None; f.save(out)
    return out

def font(path, size, wght):
    fnt = ImageFont.truetype(path, size)
    try: fnt.set_variation_by_axes([wght])
    except Exception: pass
    return fnt

def wrap(d, text, fnt, width):
    words, lines, cur = text.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if d.textlength(t, font=fnt) <= width: cur = t
        else:
            if cur: lines.append(cur)
            cur = w
    lines.append(cur)
    return lines

def main():
    a = argparse.ArgumentParser()
    a.add_argument("--day", required=True, choices=THEMES)
    a.add_argument("--title", required=True)
    a.add_argument("--point", action="append", default=[])
    a.add_argument("--out", required=True)
    o = a.parse_args()
    if not 2 <= len(o.point) <= 3:
        a.error("give 2 or 3 --point lines")
    sora = ttf(os.path.join(REPO, "public/fonts/sora-latin.woff2"))
    inter = ttf(os.path.join(REPO, "public/fonts/inter-latin.woff2"))
    label, accent = THEMES[o.day]

    W, H, L = 1672, 941, 110
    img = Image.new("RGB", (W, H), NAVY); d = ImageDraw.Draw(img)
    for y in range(H):
        t = y / H
        c = tuple(int(int(NAVY[i:i+2], 16) * (1 - t) + int(NAVY_DARK[i:i+2], 16) * t) for i in (1, 3, 5))
        d.line([(0, y), (W, y)], fill=c)
    d.rectangle([0, 0, W, 14], fill=accent)
    d.text((L, 96), label, font=font(inter, 34, 700), fill=accent)

    # Title: largest size (down to 56) that fits in 3 lines.
    for size in range(96, 54, -4):
        ft = font(sora, size, 700)
        lines = wrap(d, o.title, ft, W - 2 * L)
        if len(lines) <= 3: break
    y = 150
    for line in lines[:3]:
        d.text((L, y), line, font=ft, fill=WHITE); y += int(size * 1.18)

    # Takeaways card
    cy, ch = 560, 250
    d.rounded_rectangle([L, cy, W - L, cy + ch], radius=28, fill=WHITE)
    fp = font(inter, 36, 600)
    n = len(o.point); colw = (W - 2 * L - 88) // n
    for i, p in enumerate(o.point):
        x = L + 44 + i * colw
        d.ellipse([x, cy + 52, x + 40, cy + 92], fill=accent)
        d.line([(x + 10, cy + 73), (x + 18, cy + 81), (x + 31, cy + 63)], fill=WHITE, width=5)
        ty = cy + 112
        for line in wrap(d, p, fp, colw - 40)[:3]:
            d.text((x, ty), line, font=fp, fill=TEXT_NAVY); ty += 46

    d.text((L, H - 100), "Jason Herbert  |  The Herbert Team  |  NMLS #633039", font=font(inter, 30, 500), fill=SILVER)
    d.text((W - L, H - 100), "TheHerbertTeam.com", font=font(inter, 30, 600), fill=SILVER, anchor="ra")
    os.makedirs(os.path.dirname(os.path.abspath(o.out)), exist_ok=True)
    img.save(o.out, "WEBP", quality=88)
    print("saved", o.out)

if __name__ == "__main__":
    main()
