#!/usr/bin/env python3
"""Overlays + cutaway + end card for PatchWork winter #1 video (9:16, 1080x1920)."""
import sys
sys.path.insert(0, "/workspace/patchwork/made-here/new-cards-2026-11")
from make import fb, fo, logo, url_pill, lime_circles, PAPER, CARD, INK, MUT, LINE, PUR, PURD, PURS, LIME, LIMED, LIMES
from PIL import Image, ImageDraw
import os
W, H = 1080, 1920
OUT = os.path.dirname(os.path.abspath(__file__))
LABEL = "AI-generated. Dramatization."

def label_overlay():
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    f = fo(32, 700)
    l1, l2 = "AI-generated.", "Dramatization."
    tw = max(d.textlength(l1, font=f), d.textlength(l2, font=f))
    x1, y0 = W - 30, 270
    x0 = x1 - tw - 44
    d.rounded_rectangle((x0, y0, x1, y0 + 104), 26, fill=(26, 18, 36, 220))
    d.text((x0 + 22, y0 + 30), l1, font=f, fill=PAPER, anchor="lm")
    d.text((x0 + 22, y0 + 74), l2, font=f, fill=PAPER, anchor="lm")
    im.save(f"{OUT}/label.png")

def hook_overlay():
    """Lower-third phone buzz chip for 0-3s."""
    im = Image.new("RGBA", (W, 300), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    pw, ph = 620, 150
    x0 = (W - pw) // 2
    d.rounded_rectangle((x0, 60, x0 + pw, 60 + ph), 40, fill=(*CARD, 245))
    # phone glyph
    d.rounded_rectangle((x0 + 34, 82, x0 + 94, 188), 12, fill=PUR)
    d.rounded_rectangle((x0 + 42, 94, x0 + 86, 170), 6, fill=PURS)
    for k in range(3):
        d.arc((x0 + 96 + k * 10 - 20, 110 - k * 10, x0 + 120 + k * 10, 160 + k * 10), -50, 50, fill=LIMED, width=5)
    d.text((x0 + 170, 108), "Incoming call", font=fo(40, 700), fill=INK, anchor="lm")
    d.text((x0 + 170, 160), "Example caller · frozen pipe?", font=fo(30, 500), fill=MUT, anchor="lm")
    im.save(f"{OUT}/hook-chip.png")

def check(d, cx, cy, r, on):
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=LIME if on else LINE)
    if on:
        d.line((cx - r * .45, cy, cx - r * .1, cy + r * .4, cx + r * .5, cy - r * .4), fill=INK, width=7, joint="curve")

def call_card(step, out):
    im = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(im)
    lime_circles(d, W, H)
    lg = logo(110)
    im.paste(lg, (72, 220), lg)
    hf = fb(70, 720)
    d.text((72, 370), "PatchWork", font=hf, fill=INK)
    d.text((72, 450), "Assistant", font=hf, fill=PUR)
    # phone
    px0, py0, pw, ph = 150, 610, 780, 1040
    d.rounded_rectangle((px0, py0, px0 + pw, py0 + ph), 70, fill=INK)
    sx0, sy0, sx1, sy1 = px0 + 18, py0 + 18, px0 + pw - 18, py0 + ph - 18
    d.rounded_rectangle((sx0, sy0, sx1, sy1), 54, fill=CARD)
    d.rounded_rectangle((px0 + pw / 2 - 70, py0 + 34, px0 + pw / 2 + 70, py0 + 62), 14, fill=INK)
    d.text((sx0 + 44, sy0 + 40), "7:12", font=fo(28, 600), fill=MUT, anchor="lt")
    cx = sx0 + 44
    cy = sy0 + 110
    bf = fo(28, 700)
    tw = d.textlength("EXAMPLE", font=bf)
    d.rounded_rectangle((cx, cy, cx + tw + 36, cy + 50), 25, fill=LIMES)
    d.text((cx + 18, cy + 25), "EXAMPLE", font=bf, fill=LIMED, anchor="lm")
    cy += 80
    d.text((cx, cy), "Call card", font=fb(56, 720), fill=INK)
    cy += 74
    d.text((cx, cy), "Example caller · frozen pipe", font=fo(32, 500), fill=MUT)
    cy += 70
    d.line((cx, cy, sx1 - 44, cy), fill=LINE, width=2)
    cy += 36
    rows = [("Answered", "Call picked up"),
            ("Written down", "Frozen pipe under the kitchen sink"),
            ("Time booked", "Example: Tue 9:00 AM")]
    rh = 170
    for i, (t, s) in enumerate(rows):
        on = i < step
        fill = PAPER if on else CARD
        d.rounded_rectangle((cx, cy, sx1 - 44, cy + rh), 30, fill=fill, outline=PUR if on else LINE, width=3)
        check(d, cx + 62, cy + rh / 2, 32, on)
        d.text((cx + 120, cy + rh / 2 - 24), t, font=fo(42, 700), fill=INK if on else MUT, anchor="lm")
        d.text((cx + 120, cy + rh / 2 + 28), s, font=fo(28, 500), fill=MUT, anchor="lm")
        cy += rh + 26
        if i < 2:
            d.text(((cx + sx1 - 44) / 2, cy - 14), "↓", font=fo(34, 700), fill=PUR if i + 1 < step else LINE, anchor="mm")
    d.rounded_rectangle((px0 + pw / 2 - 90, sy1 - 34, px0 + pw / 2 + 90, sy1 - 24), 5, fill=LINE)
    im.save(out)

def end_card():
    im = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(im)
    lime_circles(d, W, H)
    lg = logo(220)
    im.paste(lg, ((W - lg.width) // 2, 420), lg)
    hf = fb(110, 720)
    d.text((W / 2, 760), "Ready for", font=hf, fill=INK, anchor="ma")
    d.text((W / 2, 885), "the cold?", font=hf, fill=PUR, anchor="ma")
    d.text((W / 2, 1060), "Ready for the cold · Pt 1", font=fo(40, 500), fill=MUT, anchor="ma")
    url_pill(d, W / 2, 1230, 48)
    im.save(f"{OUT}/endcard.png")

label_overlay(); hook_overlay(); end_card()
for s in range(4):
    call_card(s, f"{OUT}/callcard-{s}.png")
print("ok")
