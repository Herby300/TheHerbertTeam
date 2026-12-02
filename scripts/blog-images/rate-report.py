#!/usr/bin/env python3
"""Featured image for the weekly Mortgage Monday rate report (1672x941 .webp).
Usage: python3 scripts/blog-images/rate-report.py --repo . --date "November 30, 2026" --rate 7.21 --change -0.07 \
        --watch "Friday's November jobs report" --when "Fri, Dec 4 · 7:30 a.m. CT" --out public/images/blog/mortgage-rates-this-week-2026-11-30.webp
"""
import argparse, os, tempfile
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont
NAVY, NAVY_DARK, BLUE, SILVER, WHITE = "#010E71", "#000842", "#0698F8", "#C9D1E3", "#FFFFFF"
GREEN, RED = "#4ADE80", "#F87171"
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
        else: lines.append(cur); cur = w
    lines.append(cur); return lines
def main():
    a = argparse.ArgumentParser()
    a.add_argument("--repo", required=True); a.add_argument("--date", required=True)
    a.add_argument("--rate", type=float, required=True); a.add_argument("--change", type=float, required=True)
    a.add_argument("--watch", required=True); a.add_argument("--out", required=True)
    a.add_argument("--when", default="")
    o = a.parse_args()
    sora = ttf(os.path.join(o.repo, "public/fonts/sora-latin.woff2"))
    inter = ttf(os.path.join(o.repo, "public/fonts/inter-latin.woff2"))
    W, H = 1672, 941
    img = Image.new("RGB", (W, H), NAVY); d = ImageDraw.Draw(img)
    for y in range(H):  # vertical gradient navy -> dark
        t = y / H; c = tuple(int(int(NAVY[i:i+2],16)*(1-t) + int(NAVY_DARK[i:i+2],16)*t) for i in (1,3,5))
        d.line([(0,y),(W,y)], fill=c)
    d.rectangle([0, 0, W, 14], fill=BLUE)
    L = 110
    d.text((L, 110), "MORTGAGE MONDAY", font=font(inter, 34, 700), fill=BLUE)
    d.text((L, 160), "Mortgage Rates This Week", font=font(sora, 92, 700), fill=WHITE)
    d.text((L, 280), o.date, font=font(inter, 44, 500), fill=SILVER)
    # rate card
    cx, cy, cw, ch = L, 400, 700, 330
    d.rounded_rectangle([cx, cy, cx+cw, cy+ch], radius=28, fill="#0A1A8C", outline=BLUE, width=3)
    d.text((cx+44, cy+36), "30-year fixed, Freddie Mac average", font=font(inter, 32, 500), fill=SILVER)
    d.text((cx+44, cy+88), f"{o.rate:.2f}%", font=font(sora, 150, 700), fill=WHITE)
    up = o.change > 0; col = RED if up else GREEN; ax, ay = cx+44, cy+268
    if o.change == 0: d.rectangle([ax, ay+8, ax+24, ay+32], fill=SILVER); col = SILVER
    elif up: d.polygon([(ax, ay+34), (ax+28, ay+34), (ax+14, ay+6)], fill=col)
    else: d.polygon([(ax, ay+6), (ax+28, ay+6), (ax+14, ay+34)], fill=col)
    word = "up" if up else ("down" if o.change < 0 else "unchanged")
    label = f"{word} {abs(o.change):.2f} from last week" if o.change else "unchanged from last week"
    d.text((ax+44, cy+262), label, font=font(inter, 34, 600), fill=col)
    # watch card
    wx = cx + cw + 60; ww = W - wx - L
    d.rounded_rectangle([wx, cy, wx+ww, cy+ch], radius=28, fill=WHITE)
    d.text((wx+44, cy+36), "REPORT TO WATCH", font=font(inter, 30, 700), fill=BLUE)
    fw = font(sora, 52, 700); y = cy + 92
    for line in wrap(d, o.watch, fw, ww-88)[:3]:
        d.text((wx+44, y), line, font=fw, fill=NAVY); y += 66
    if o.when: d.text((wx+44, cy+ch-80), o.when, font=font(inter, 32, 600), fill="#0369A1")
    d.text((L, H-110), "Jason Herbert  |  The Herbert Team  |  NMLS #633039", font=font(inter, 30, 500), fill=SILVER)
    d.text((W-L, H-110), "Rates are national survey averages, not an offer.", font=font(inter, 26, 400), fill=SILVER, anchor="ra")
    os.makedirs(os.path.dirname(os.path.abspath(o.out)), exist_ok=True)
    img.save(o.out, "WEBP", quality=88); print("saved", o.out)
if __name__ == "__main__": main()
