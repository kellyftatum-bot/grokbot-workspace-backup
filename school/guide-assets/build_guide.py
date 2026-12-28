#!/usr/bin/env python3
"""Build a kid-friendly graphing guide for 2.3h. No homework answers."""

from __future__ import annotations

import math
from pathlib import Path

import matplotlib.pyplot as plt
import matplotlib.ticker as mticker
import numpy as np
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from matplotlib import font_manager
from reportlab.lib.colors import Color, HexColor
from reportlab.lib.pagesizes import letter
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont as RLTTFont
from reportlab.pdfgen import canvas

ROOT = Path("/workspace/school/guide-assets")
OUT_PDF = Path("/workspace/school/Alex_2.3h_Graphing_Lines_Guide.pdf")
FONT_DIR = ROOT / "fonts"
IMG_DIR = ROOT / "images"
FONT_DIR.mkdir(parents=True, exist_ok=True)
IMG_DIR.mkdir(parents=True, exist_ok=True)

LEXEND_SRC = "/usr/share/fonts/truetype/sand-box/google/Lexend/Lexend-VariableFont_wght.ttf"
FREDOKA_SRC = "/usr/share/fonts/truetype/sand-box/google/Fredoka/Fredoka-VariableFont_wdth,wght.ttf"

# Colors
CREAM = HexColor("#FFF8F0")
WHITE = HexColor("#FFFFFF")
INK = HexColor("#243140")
INK_SOFT = HexColor("#4B5663")
TEAL = HexColor("#0C6B66")
TEAL_DARK = HexColor("#084F4B")
TEAL_PALE = HexColor("#E4F3F1")
TEAL_MID = HexColor("#B7DBD7")
CORAL = HexColor("#C45C26")
CORAL_PALE = HexColor("#F8E8DC")
GOLD_PALE = HexColor("#F6EFD4")
GOLD_EDGE = HexColor("#E6D7A8")
RULE = HexColor("#E4DCD0")
CHECK_EDGE = HexColor("#0C6B66")

PAGE_W, PAGE_H = letter  # 612 x 792
ML = 50
MR = 50
CONTENT_W = PAGE_W - ML - MR  # 512


def instantiate(src: str, dst: Path, **axes) -> None:
    font = TTFont(src)
    inst = instantiateVariableFont(font, axes)
    # Drop variable tables so reportlab is happy
    for tag in ("fvar", "gvar", "avar", "HVAR", "MVAR", "STAT", "cvar"):
        if tag in inst:
            del inst[tag]
    inst.save(str(dst))


def setup_fonts() -> None:
    specs = {
        "Lexend": (LEXEND_SRC, {"wght": 400}),
        "Lexend-Med": (LEXEND_SRC, {"wght": 560}),
        "Lexend-Semibold": (LEXEND_SRC, {"wght": 640}),
        "Lexend-Bold": (LEXEND_SRC, {"wght": 760}),
        "Fredoka": (FREDOKA_SRC, {"wght": 500, "wdth": 100}),
        "Fredoka-Semibold": (FREDOKA_SRC, {"wght": 600, "wdth": 100}),
        "Fredoka-Bold": (FREDOKA_SRC, {"wght": 680, "wdth": 100}),
    }
    for name, (src, axes) in specs.items():
        dst = FONT_DIR / f"{name}.ttf"
        if not dst.exists():
            instantiate(src, dst, **axes)
        pdfmetrics.registerFont(RLTTFont(name, str(dst)))


def register_mpl_font() -> str:
    path = str(FONT_DIR / "Lexend.ttf")
    font_manager.fontManager.addfont(path)
    font_manager.fontManager.addfont(str(FONT_DIR / "Lexend-Bold.ttf"))
    font_manager.fontManager.addfont(str(FONT_DIR / "Lexend-Semibold.ttf"))
    return "Lexend"


def rgb(hex_color: str):
    h = hex_color.lstrip("#")
    return tuple(int(h[i : i + 2], 16) / 255 for i in (0, 2, 4))


def make_graphs() -> None:
    family = register_mpl_font()
    plt.rcParams["font.family"] = family
    plt.rcParams["axes.linewidth"] = 0
    cream = rgb("#FFF8F0")
    ink = rgb("#243140")
    teal = rgb("#0C6B66")
    coral = rgb("#C45C26")
    grid_c = rgb("#D9D1C4")
    axis_c = rgb("#243140")

    # ---- Main graph: y = 2x + 1 on -10..10 ----
    fig, ax = plt.subplots(figsize=(6.6, 6.6), dpi=220)
    fig.patch.set_facecolor(cream)
    ax.set_facecolor(cream)
    ax.set_xlim(-10.6, 10.6)
    ax.set_ylim(-10.6, 10.6)
    ax.set_aspect("equal")
    ax.set_xticks(range(-10, 11))
    ax.set_yticks(range(-10, 11))
    ax.tick_params(axis="both", which="both", length=0, labelsize=7.5, colors=ink, pad=2)
    # Hide 0 tick labels so origin can be labeled cleanly; keep others
    ax.xaxis.set_major_formatter(
        mticker.FuncFormatter(lambda v, _p: "" if int(v) == 0 else str(int(v)))
    )
    ax.yaxis.set_major_formatter(
        mticker.FuncFormatter(lambda v, _p: "" if int(v) == 0 else str(int(v)))
    )
    ax.grid(True, which="major", color=grid_c, linewidth=0.55, zorder=0)
    for s in ax.spines.values():
        s.set_visible(False)

    ax.axhline(0, color=axis_c, linewidth=1.35, zorder=2)
    ax.axvline(0, color=axis_c, linewidth=1.35, zorder=2)

    # Axis arrows
    arr = dict(
        arrowstyle="-|>",
        color=axis_c,
        lw=1.35,
        mutation_scale=11,
    )
    ax.annotate("", xy=(10.55, 0), xytext=(10.15, 0), arrowprops=arr, zorder=3)
    ax.annotate("", xy=(-10.55, 0), xytext=(-10.15, 0), arrowprops=arr, zorder=3)
    ax.annotate("", xy=(0, 10.55), xytext=(0, 10.15), arrowprops=arr, zorder=3)
    ax.annotate("", xy=(0, -10.55), xytext=(0, -10.15), arrowprops=arr, zorder=3)
    ax.text(10.15, -0.55, "x", fontsize=11, fontweight="bold", color=ink, ha="center")
    ax.text(0.45, 10.05, "y", fontsize=11, fontweight="bold", color=ink, va="center")

    # Visible ends of y = 2x + 1 in the -10.6..10.6 window (hits top and bottom)
    end_lo = np.array([-5.8, -10.6])
    end_hi = np.array([4.8, 10.6])
    vec = end_hi - end_lo
    nrm = vec / np.linalg.norm(vec)
    p0 = end_lo + nrm * 0.2
    p1 = end_hi - nrm * 0.2
    ax.plot(
        [p0[0], p1[0]],
        [p0[1], p1[1]],
        color=teal,
        linewidth=2.35,
        zorder=3,
        solid_capstyle="butt",
    )
    arr = dict(arrowstyle="-|>", mutation_scale=13, color=teal, lw=2.35, shrinkA=0, shrinkB=0)
    ax.annotate("", xy=p1, xytext=p1 - nrm * 0.7, arrowprops=arr, zorder=4)
    ax.annotate("", xy=p0, xytext=p0 + nrm * 0.7, arrowprops=arr, zorder=4)

    points = [(-1, -1), (0, 1), (1, 3), (2, 5)]
    offsets = {
        (-1, -1): (-58, -16),
        (1, 3): (10, 10),
        (2, 5): (10, 8),
    }
    for px, py in points:
        is_b = px == 0
        ax.scatter(
            [px],
            [py],
            s=78 if not is_b else 105,
            color=coral if is_b else teal,
            edgecolors="white",
            linewidths=1.15,
            zorder=5,
        )
        if is_b:
            continue
        ox, oy = offsets[(px, py)]
        ax.annotate(
            f"({px}, {py})",
            (px, py),
            textcoords="offset points",
            xytext=(ox, oy),
            fontsize=8.4,
            color=ink,
            zorder=6,
        )

    ax.annotate(
        "(0, 1)  y-intercept",
        (0, 1),
        textcoords="offset points",
        xytext=(-124, 10),
        fontsize=8.0,
        color=coral,
        fontweight="bold",
        zorder=6,
    )

    # Line label in a clear gap (upper right)
    ax.text(
        4.4,
        9.15,
        "y = 2x + 1",
        fontsize=11,
        fontweight="bold",
        color=teal,
        ha="left",
        va="center",
        bbox=dict(boxstyle="round,pad=0.28,rounding_size=0.35", fc="white", ec="#B7DBD7", lw=0.8),
        zorder=6,
    )

    fig.tight_layout(pad=0.25)
    fig.savefig(IMG_DIR / "graph_y2x1.png", dpi=220, facecolor=fig.get_facecolor())
    plt.close(fig)

    # ---- Zoomed rise/run check diagram ----
    fig, ax = plt.subplots(figsize=(5.15, 4.55), dpi=220)
    fig.patch.set_facecolor(cream)
    ax.set_facecolor(cream)
    ax.set_xlim(-1.6, 4.2)
    ax.set_ylim(-1.2, 6.2)
    ax.set_aspect("equal")
    ax.set_xticks(range(-1, 5))
    ax.set_yticks(range(-1, 7))
    ax.tick_params(axis="both", which="both", length=0, labelsize=8.5, colors=ink, pad=2)
    ax.xaxis.set_major_formatter(
        mticker.FuncFormatter(lambda v, _p: "" if int(v) == 0 else str(int(v)))
    )
    ax.yaxis.set_major_formatter(
        mticker.FuncFormatter(lambda v, _p: "" if int(v) == 0 else str(int(v)))
    )
    ax.grid(True, which="major", color=grid_c, linewidth=0.65, zorder=0)
    for s in ax.spines.values():
        s.set_visible(False)
    ax.axhline(0, color=axis_c, linewidth=1.3, zorder=2)
    ax.axvline(0, color=axis_c, linewidth=1.3, zorder=2)
    ax.text(3.95, -0.38, "x", fontsize=10, fontweight="bold", color=ink, ha="center")
    ax.text(0.18, 5.95, "y", fontsize=10, fontweight="bold", color=ink)

    xs = np.linspace(-1.6, 4.2, 300)
    ax.plot(xs, 2 * xs + 1, color=teal, linewidth=2.4, zorder=3, solid_capstyle="round")

    for px, py, label, col in [
        (0, 1, "(0, 1)\nstart at b", coral),
        (1, 3, "(1, 3)", teal),
        (2, 5, "(2, 5)", teal),
    ]:
        ax.scatter(
            [px],
            [py],
            s=95 if px == 0 else 80,
            color=col,
            edgecolors="white",
            linewidths=1.15,
            zorder=5,
        )

    ax.annotate(
        "(0, 1)  start here",
        (0, 1),
        textcoords="offset points",
        xytext=(-108, -6),
        fontsize=8,
        color=coral,
        fontweight="bold",
        zorder=6,
    )
    ax.annotate(
        "(1, 3)",
        (1, 3),
        textcoords="offset points",
        xytext=(10, 6),
        fontsize=8.5,
        color=ink,
        zorder=6,
    )
    ax.annotate(
        "(2, 5)",
        (2, 5),
        textcoords="offset points",
        xytext=(10, 4),
        fontsize=8.5,
        color=ink,
        zorder=6,
    )

    # Rise / run from (0,1) to (1,3): right 1, up 2
    ax.annotate(
        "",
        xy=(1, 1),
        xytext=(0, 1),
        arrowprops=dict(
            arrowstyle="-|>",
            color=coral,
            lw=2.0,
            mutation_scale=11,
        ),
        zorder=4,
    )
    ax.annotate(
        "",
        xy=(1, 3),
        xytext=(1, 1),
        arrowprops=dict(
            arrowstyle="-|>",
            color=teal,
            lw=2.0,
            mutation_scale=11,
        ),
        zorder=4,
    )
    ax.text(0.5, 0.58, "RUN 1", fontsize=8.4, color=coral, ha="center", fontweight="bold")
    ax.text(1.18, 2.0, "RISE 2", fontsize=8.4, color=teal, va="center", fontweight="bold")

    fig.tight_layout(pad=0.28)
    fig.savefig(IMG_DIR / "riserun_y2x1.png", dpi=220, facecolor=fig.get_facecolor())
    plt.close(fig)

    # ---- Mini uphill / downhill sketches ----
    def mini_slope(path: Path, slope: float, color):
        fig, ax = plt.subplots(figsize=(1.85, 1.15), dpi=220)
        fig.patch.set_facecolor("none")
        ax.set_facecolor("none")
        ax.set_xlim(-1.3, 1.3)
        ax.set_ylim(-0.85, 0.85)
        ax.set_aspect("equal")
        ax.axis("off")
        ax.axhline(0, color=axis_c, linewidth=1.05, zorder=1)
        ax.axvline(0, color=axis_c, linewidth=1.05, zorder=1)
        ax.annotate(
            "",
            xy=(1.25, 0),
            xytext=(1.05, 0),
            arrowprops=dict(arrowstyle="-|>", color=axis_c, lw=1.05, mutation_scale=8),
        )
        ax.annotate(
            "",
            xy=(0, 0.8),
            xytext=(0, 0.62),
            arrowprops=dict(arrowstyle="-|>", color=axis_c, lw=1.05, mutation_scale=8),
        )
        xs = np.linspace(-1.15, 1.15, 50)
        ax.plot(xs, slope * xs, color=color, linewidth=2.4, zorder=2, solid_capstyle="round")
        fig.savefig(path, dpi=220, transparent=True, bbox_inches="tight", pad_inches=0.04)
        plt.close(fig)

    mini_slope(IMG_DIR / "uphill.png", 0.7, teal)
    mini_slope(IMG_DIR / "downhill.png", -0.7, coral)


# ----------------- drawing helpers -----------------

def set_page(c: canvas.Canvas) -> None:
    c.setFillColor(CREAM)
    c.rect(0, 0, PAGE_W, PAGE_H, fill=1, stroke=0)


def rounded(c, x, y, w, h, r, fill, stroke=None, sw=0.9):
    c.saveState()
    c.setFillColor(fill)
    if stroke is None:
        c.setStrokeColor(fill)
        c.setLineWidth(0)
        c.roundRect(x, y, w, h, r, fill=1, stroke=0)
    else:
        c.setStrokeColor(stroke)
        c.setLineWidth(sw)
        c.roundRect(x, y, w, h, r, fill=1, stroke=1)
    c.restoreState()


def star(c, cx, cy, r, fill):
    pts = []
    for i in range(10):
        ang = math.pi / 2 + i * math.pi / 5
        rad = r if i % 2 == 0 else r * 0.42
        pts.append((cx + rad * math.cos(ang), cy + rad * math.sin(ang)))
    p = c.beginPath()
    p.moveTo(*pts[0])
    for pt in pts[1:]:
        p.lineTo(*pt)
    p.close()
    c.setFillColor(fill)
    c.drawPath(p, fill=1, stroke=0)


def wrap_text(text: str, font: str, size: float, max_width: float) -> list[str]:
    words = text.split()
    lines: list[str] = []
    cur = ""
    for w in words:
        trial = w if not cur else cur + " " + w
        if pdfmetrics.stringWidth(trial, font, size) <= max_width:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def draw_text(
    c,
    text,
    x,
    y,
    font="Lexend",
    size=11,
    color=INK,
    leading=None,
    max_width=None,
    align="left",
):
    if leading is None:
        leading = size + 5
    c.setFillColor(color)
    c.setFont(font, size)
    if max_width is None:
        if align == "center":
            c.drawCentredString(x, y, text)
        elif align == "right":
            c.drawRightString(x, y, text)
        else:
            c.drawString(x, y, text)
        return y - leading
    lines = wrap_text(text, font, size, max_width)
    for i, line in enumerate(lines):
        yy = y - i * leading
        if align == "center":
            c.drawCentredString(x, yy, line)
        elif align == "right":
            c.drawRightString(x, yy, line)
        else:
            c.drawString(x, yy, line)
    return y - len(lines) * leading


def footer(c, page: int, total: int = 5):
    c.setStrokeColor(RULE)
    c.setLineWidth(0.8)
    c.line(ML, 32, PAGE_W - MR, 32)
    c.setFont("Lexend", 8)
    c.setFillColor(INK_SOFT)
    c.drawString(ML, 20, "2.3h  ·  How to Graph a Line  ·  No homework answers in this guide")
    c.drawRightString(PAGE_W - MR, 20, f"Page {page} of {total}")


def step_badge(c, x, y, number: str, size=26):
    """Draw a numbered circle. y is the vertical center. Returns right edge."""
    r = size / 2
    c.setFillColor(TEAL)
    c.circle(x + r, y, r, fill=1, stroke=0)
    c.setFillColor(WHITE)
    c.setFont("Fredoka-Bold", 13 if size >= 26 else 11)
    c.drawCentredString(x + r, y - 4.5, number)
    return x + size


def section_title(c, y, number: str, title: str) -> float:
    """Draw step heading. y is baseline of the title text. Returns y under heading."""
    badge_cx = ML
    step_badge(c, badge_cx, y + 5, number, 26)
    c.setFillColor(TEAL_DARK)
    c.setFont("Fredoka-Bold", 18)
    c.drawString(ML + 34, y, title)
    return y - 28


def tip_box(c, x, y, w, h, title, body, fill=GOLD_PALE, accent=HexColor("#C9A227")):
    """y is top of box. Returns y at bottom."""
    rounded(c, x, y - h, w, h, 10, fill, accent, 0.9)
    c.setFillColor(TEAL_DARK)
    c.setFont("Lexend-Semibold", 10.5)
    c.drawString(x + 14, y - 20, title)
    draw_text(
        c,
        body,
        x + 14,
        y - 36,
        font="Lexend",
        size=10,
        color=INK,
        leading=14,
        max_width=w - 28,
    )
    return y - h


# ----------------- pages -----------------

def page_1(c: canvas.Canvas) -> None:
    set_page(c)

    # Top title block
    rounded(c, 0, PAGE_H - 148, PAGE_W, 148, 0, TEAL)
    # slight cream wave bottom of banner by covering lower corners? keep simple.
    c.setFillColor(WHITE)
    c.setFont("Fredoka-Bold", 32)
    c.drawString(ML, PAGE_H - 62, "How to Graph a Line")
    c.setFont("Lexend", 12.5)
    c.setFillColor(HexColor("#D5EFEC"))
    c.drawString(ML, PAGE_H - 86, "A simple step-by-step guide for 2.3h Homework")
    c.setFont("Lexend", 10)
    c.drawString(ML, PAGE_H - 108, "The Equation of a Linear Relationship")

    # Intro note
    top = PAGE_H - 172
    rounded(c, ML, top - 52, CONTENT_W, 52, 10, CORAL_PALE, HexColor("#E8C4A8"), 0.8)
    y = draw_text(
        c,
        "This guide shows you how to do each problem. It does not give you the answers.",
        ML + 16,
        top - 20,
        font="Lexend-Semibold",
        size=10.5,
        color=TEAL_DARK,
        leading=15,
        max_width=CONTENT_W - 32,
    )
    draw_text(
        c,
        "The examples use different equations than your homework. Learn the steps, then use them on your own problems. You can do this.",
        ML + 16,
        y - 2,
        font="Lexend",
        size=10,
        color=INK,
        leading=14,
        max_width=CONTENT_W - 32,
    )

    # Section
    y = top - 52 - 32
    c.setFillColor(TEAL_DARK)
    c.setFont("Fredoka-Bold", 18)
    c.drawString(ML, y, "What does  y  =  mx  +  b  mean?")

    y -= 18
    y = draw_text(
        c,
        "Every line in this homework is written in this form. The two important parts are m and b.",
        ML,
        y - 6,
        font="Lexend",
        size=11,
        color=INK,
        leading=15,
        max_width=CONTENT_W,
    )

    # Big equation card
    y -= 14
    card_h = 92
    rounded(c, ML, y - card_h, CONTENT_W, card_h, 14, WHITE, TEAL_MID, 1.2)

    # Draw y = [m] x + [b] centered
    eq_y = y - 40
    # Measure pieces
    c.setFont("Fredoka-Bold", 28)
    parts = []
    # We'll place manually
    # y =  m  x  +  b
    items_fonts = [
        ("y", "Fredoka-Bold", 30, INK),
        ("  =  ", "Fredoka-Bold", 30, INK_SOFT),
    ]
    # Compute start x to center the whole equation including pills
    # Approximate total width
    # y =  [pill m]  x  +  [pill b]
    pill_w, pill_h = 46, 40
    gap = 8
    w_y = pdfmetrics.stringWidth("y", "Fredoka-Bold", 30)
    w_eq = pdfmetrics.stringWidth("  =  ", "Fredoka-Bold", 30)
    w_x = pdfmetrics.stringWidth("x", "Fredoka-Bold", 30)
    w_plus = pdfmetrics.stringWidth("  +  ", "Fredoka-Bold", 30)
    total = w_y + w_eq + pill_w + gap + w_x + w_plus + pill_w
    start = ML + (CONTENT_W - total) / 2

    def baseline_center(yy, size):
        return yy

    c.setFillColor(INK)
    c.setFont("Fredoka-Bold", 30)
    c.drawString(start, eq_y, "y")
    c.setFillColor(INK_SOFT)
    c.drawString(start + w_y, eq_y, "  =  ")
    px = start + w_y + w_eq
    rounded(c, px, eq_y - 10, pill_w, pill_h, 10, TEAL_PALE, TEAL, 1.4)
    c.setFillColor(TEAL)
    c.setFont("Fredoka-Bold", 28)
    c.drawCentredString(px + pill_w / 2, eq_y, "m")
    c.setFillColor(INK)
    c.setFont("Fredoka-Bold", 30)
    c.drawString(px + pill_w + gap, eq_y, "x")
    c.setFillColor(INK_SOFT)
    wx = px + pill_w + gap
    c.drawString(wx + w_x, eq_y, "  +  ")
    bx = wx + w_x + w_plus
    rounded(c, bx, eq_y - 10, pill_w, pill_h, 10, CORAL_PALE, CORAL, 1.4)
    c.setFillColor(CORAL)
    c.setFont("Fredoka-Bold", 28)
    c.drawCentredString(bx + pill_w / 2, eq_y, "b")

    # labels under pills
    c.setFont("Lexend-Semibold", 9)
    c.setFillColor(TEAL)
    c.drawCentredString(px + pill_w / 2, y - card_h + 16, "slope")
    c.setFillColor(CORAL)
    c.drawCentredString(bx + pill_w / 2, y - card_h + 16, "y-intercept")

    y = y - card_h - 16

    # Two cards for m and b
    gap_c = 14
    cw = (CONTENT_W - gap_c) / 2
    ch = 168
    # m card
    rounded(c, ML, y - ch, cw, ch, 12, TEAL_PALE, TEAL_MID, 1.0)
    c.setFillColor(TEAL)
    c.setFont("Fredoka-Bold", 13)
    c.drawString(ML + 14, y - 22, "m  is the slope")
    ty = draw_text(
        c,
        "It's the number stuck to x. It tells you how steep the line is, and which way it goes.",
        ML + 14,
        y - 42,
        font="Lexend",
        size=10,
        color=INK,
        leading=13.5,
        max_width=cw - 28,
    )
    # mini uphill / downhill
    img_h = 44
    img_w = 72
    c.drawImage(
        str(IMG_DIR / "uphill.png"),
        ML + 14,
        y - ch + 14,
        width=img_w,
        height=img_h,
        mask="auto",
        preserveAspectRatio=True,
        anchor="sw",
    )
    c.drawImage(
        str(IMG_DIR / "downhill.png"),
        ML + cw / 2 + 2,
        y - ch + 14,
        width=img_w,
        height=img_h,
        mask="auto",
        preserveAspectRatio=True,
        anchor="sw",
    )
    c.setFont("Lexend-Semibold", 8)
    c.setFillColor(TEAL)
    c.drawCentredString(ML + 14 + img_w / 2, y - ch + 8, "positive  ·  uphill")
    c.setFillColor(CORAL)
    c.drawCentredString(ML + cw / 2 + 2 + img_w / 2, y - ch + 8, "negative  ·  downhill")

    # Extra lines above the sketches
    draw_text(
        c,
        "If m is positive, the line goes uphill from left to right. If m is negative, the line goes downhill from left to right.",
        ML + 14,
        ty - 6,
        font="Lexend",
        size=10,
        color=INK,
        leading=13.5,
        max_width=cw - 28,
    )

    # b card
    bx0 = ML + cw + gap_c
    rounded(c, bx0, y - ch, cw, ch, 12, CORAL_PALE, HexColor("#E8C4A8"), 1.0)
    c.setFillColor(CORAL)
    c.setFont("Fredoka-Bold", 13)
    c.drawString(bx0 + 14, y - 22, "b  is the y-intercept")
    ty = draw_text(
        c,
        "It's the plain number at the end — the one that is not stuck to x.",
        bx0 + 14,
        y - 42,
        font="Lexend",
        size=10,
        color=INK,
        leading=13.5,
        max_width=cw - 28,
    )
    ty = draw_text(
        c,
        "It's where the line crosses the y-axis (the up-and-down axis).",
        bx0 + 14,
        ty - 6,
        font="Lexend",
        size=10,
        color=INK,
        leading=13.5,
        max_width=cw - 28,
    )
    ty = draw_text(
        c,
        "When x is 0, y is equal to b. That point sits right on the y-axis.",
        bx0 + 14,
        ty - 6,
        font="Lexend",
        size=10,
        color=INK,
        leading=13.5,
        max_width=cw - 28,
    )

    y = y - ch - 16

    # Sign tip
    box_h = 86
    rounded(c, ML, y - box_h, CONTENT_W, box_h, 12, GOLD_PALE, GOLD_EDGE, 1.0)
    c.setFillColor(TEAL_DARK)
    c.setFont("Lexend-Semibold", 11)
    c.drawString(ML + 16, y - 20, "The minus sign goes with the number.")
    draw_text(
        c,
        "If you see a minus before a number, that minus is part of the number. It is not just a dash sitting there.",
        ML + 16,
        y - 38,
        font="Lexend",
        size=10.5,
        color=INK,
        leading=14.5,
        max_width=CONTENT_W - 32,
    )
    draw_text(
        c,
        "Example: in  y = 2x − 5,  the y-intercept is −5, not 5.",
        ML + 16,
        y - 68,
        font="Lexend-Med",
        size=10.5,
        color=INK,
        leading=14,
        max_width=CONTENT_W - 32,
    )

    footer(c, 1)
    c.showPage()


def draw_circled_example(c, cx, cy):
    """Draw y = (circled 2) x + 1 ★   cy is baseline. Centered at cx."""
    size = 26
    c.setFont("Fredoka-Bold", size)
    y_w = pdfmetrics.stringWidth("y  =  ", "Fredoka-Bold", size)
    two_w = pdfmetrics.stringWidth("2", "Fredoka-Bold", size)
    rest1 = pdfmetrics.stringWidth("x  +  ", "Fredoka-Bold", size)
    one_w = pdfmetrics.stringWidth("1", "Fredoka-Bold", size)
    gap_after_two = 12
    total = y_w + two_w + gap_after_two + rest1 + one_w + 22
    x = cx - total / 2

    c.setFillColor(INK)
    c.setFont("Fredoka-Bold", size)
    c.drawString(x, cy, "y  =  ")
    two_x = x + y_w
    c.setFillColor(TEAL)
    c.drawString(two_x, cy, "2")
    c.setStrokeColor(TEAL)
    c.setLineWidth(1.8)
    c.circle(two_x + two_w / 2, cy + 8, 14.5, fill=0, stroke=1)
    c.setFillColor(INK)
    c.drawString(two_x + two_w + gap_after_two, cy, "x  +  ")
    one_x = two_x + two_w + gap_after_two + rest1
    c.setFillColor(CORAL)
    c.drawString(one_x, cy, "1")
    star(c, one_x + one_w + 16, cy + 9, 9, CORAL)


def page_2(c: canvas.Canvas) -> None:
    set_page(c)
    y = PAGE_H - 52
    y = section_title(c, y, "1", "Find m and b")

    y = draw_text(
        c,
        "Look at the equation. Circle the slope. Put a star next to the y-intercept.",
        ML,
        y + 6,
        font="Lexend",
        size=11,
        color=INK,
        leading=15,
        max_width=CONTENT_W,
    )
    y -= 6

    bullets = [
        "The number stuck to x is m, the slope. Circle it.",
        "The plain number at the end is b, the y-intercept. Put a star next to it.",
    ]
    for b in bullets:
        c.setFillColor(TEAL)
        c.circle(ML + 6, y + 3.5, 3.1, fill=1, stroke=0)
        y = draw_text(
            c,
            b,
            ML + 18,
            y,
            font="Lexend",
            size=11,
            color=INK,
            leading=15,
            max_width=CONTENT_W - 18,
        )
        y -= 2

    y -= 8
    # Example card
    card_h = 118
    rounded(c, ML, y - card_h, CONTENT_W, card_h, 12, WHITE, TEAL_MID, 1.15)
    c.setFillColor(TEAL)
    c.setFont("Lexend-Semibold", 9.5)
    c.drawString(ML + 16, y - 18, "EXAMPLE   ·   not a homework problem")
    draw_circled_example(c, PAGE_W / 2, y - 58)
    c.setFont("Lexend", 10.5)
    c.setFillColor(INK)
    c.drawCentredString(
        PAGE_W / 2,
        y - 96,
        "The 2 is circled  (m = 2).    The 1 has a star  (b = 1).",
    )
    # small color keys
    c.setFillColor(TEAL)
    c.setFont("Lexend-Semibold", 9)
    c.drawString(ML + 16, y - card_h + 12, "circle  =  slope")
    c.setFillColor(CORAL)
    c.drawRightString(PAGE_W - MR - 16, y - card_h + 12, "star  =  y-intercept")

    y = y - card_h - 30
    y = section_title(c, y, "2", "Make a table of values")

    y = draw_text(
        c,
        "Your homework asks for 4 rows, with an x column and a y column.",
        ML,
        y + 6,
        font="Lexend",
        size=11,
        color=INK,
        leading=15,
        max_width=CONTENT_W,
    )
    y -= 4
    steps = [
        "Pick 4 easy x numbers. Good choices are −2, −1, 0, 1  or  0, 1, 2, 3. Include 0 if you can. It makes the math easier, and that point sits on the y-axis.",
        "Plug each x into the equation to find y.",
        "Multiply first, then add or subtract.",
    ]
    for i, s in enumerate(steps, 1):
        c.setFillColor(TEAL)
        c.setFont("Lexend-Bold", 10)
        c.drawString(ML, y, f"{i}.")
        y = draw_text(
            c,
            s,
            ML + 16,
            y,
            font="Lexend",
            size=10.5,
            color=INK,
            leading=14.5,
            max_width=CONTENT_W - 16,
        )
        y -= 5

    y -= 6
    c.setFillColor(TEAL_DARK)
    c.setFont("Lexend-Semibold", 11)
    c.drawString(ML, y, "Let's try it with  y = 2x + 1.    I'll use x = −1,  0,  1,  and  2.")
    y -= 16

    # Four worked rows in a 2x2 grid + table on the right? or stacked left and table right
    rows = [
        ("x = −1", "y = 2(−1) + 1", "y = −2 + 1", "y = −1", "(−1, −1)"),
        ("x = 0", "y = 2(0) + 1", "y = 0 + 1", "y = 1", "(0, 1)"),
        ("x = 1", "y = 2(1) + 1", "y = 2 + 1", "y = 3", "(1, 3)"),
        ("x = 2", "y = 2(2) + 1", "y = 4 + 1", "y = 5", "(2, 5)"),
    ]

    left_w = 330
    row_h = 62
    row_gap = 8
    block_h = 4 * row_h + 3 * row_gap
    # start y is top
    top = y
    for i, (xv, p1, p2, p3, pt) in enumerate(rows):
        ry = top - i * (row_h + row_gap)
        bg = TEAL_PALE if i % 2 == 0 else HexColor("#F4EFE6")
        rounded(c, ML, ry - row_h, left_w, row_h, 9, bg)
        c.setFillColor(TEAL_DARK)
        c.setFont("Lexend-Semibold", 10)
        c.drawString(ML + 10, ry - 16, xv)
        c.setFillColor(INK)
        c.setFont("Lexend", 10)
        c.drawString(ML + 10, ry - 32, f"{p1}      {p2}      {p3}")
        c.setFillColor(TEAL)
        c.setFont("Lexend-Semibold", 10)
        c.drawString(ML + 10, ry - 50, f"Point:  {pt}")

    # Table on the right — sized to its content, top-aligned with the work rows
    tw = CONTENT_W - left_w - 14
    tx = ML + left_w + 14
    title_h = 28
    hdr_h = 24
    trow_h = 32
    top_pad, bot_pad = 10, 14
    th = top_pad + title_h + 28 + 4 * trow_h + bot_pad + 6
    rounded(c, tx, top - th, tw, th, 10, WHITE, TEAL_MID, 1.15)
    c.setFillColor(TEAL)
    c.setFont("Lexend-Semibold", 9)
    c.drawCentredString(tx + tw / 2, top - top_pad - 14, "Finished table")

    # Header pill. Keep plenty of room below the baseline so "y" is not clipped.
    hy = top - top_pad - title_h - 8
    hdr_box_h = 26
    c.setFillColor(TEAL_PALE)
    c.roundRect(tx + 12, hy - 9, tw - 24, hdr_box_h, 5, fill=1, stroke=0)
    c.setFillColor(TEAL_DARK)
    c.setFont("Lexend-Bold", 12)
    c.drawCentredString(tx + tw * 0.32, hy, "x")
    c.drawCentredString(tx + tw * 0.70, hy, "y")

    table_vals = [("−1", "−1"), ("0", "1"), ("1", "3"), ("2", "5")]
    # First data baseline sits clearly below the header pill
    first_yy = hy - 9 - 12 - 4
    for i, (xv, yv) in enumerate(table_vals):
        yy = first_yy - i * trow_h
        if i % 2 == 0:
            c.setFillColor(HexColor("#F7F3EA"))
            c.roundRect(tx + 12, yy - 10, tw - 24, trow_h - 4, 4, fill=1, stroke=0)
        c.setFillColor(INK)
        c.setFont("Lexend-Med", 13)
        c.drawCentredString(tx + tw * 0.32, yy, xv)
        c.drawCentredString(tx + tw * 0.70, yy, yv)
        c.setStrokeColor(RULE)
        c.setLineWidth(0.6)
        c.line(tx + tw * 0.5, yy - 8, tx + tw * 0.5, yy + 14)

    # Tip under the work rows (the taller left column)
    y = top - block_h - 14
    draw_text(
        c,
        "Tip: When x is negative, keep the negative with the number.  2 times −1 is −2.",
        ML,
        y,
        font="Lexend",
        size=10,
        color=INK_SOFT,
        leading=13,
        max_width=CONTENT_W,
    )

    footer(c, 2)
    c.showPage()


def page_3(c: canvas.Canvas) -> None:
    set_page(c)
    y = PAGE_H - 52
    y = section_title(c, y, "3", "Graph the line")

    y = draw_text(
        c,
        "Your grid goes from −10 to 10 on both axes. Use the four points from your table.",
        ML,
        y + 6,
        font="Lexend",
        size=11,
        color=INK,
        leading=15,
        max_width=CONTENT_W,
    )
    y -= 6

    steps = [
        "Start at the origin (0, 0) — the middle, where the two axes cross.",
        "Go across for x. Right if x is positive. Left if x is negative.",
        "Then go up or down for y. Up if y is positive. Down if y is negative.",
        "Put a clear dot at that point. Do this for every row in your table.",
        "Use a ruler to connect the dots in a straight line. Add arrows on both ends, so it is clear the line keeps going.",
    ]
    for i, s in enumerate(steps, 1):
        c.setFillColor(TEAL)
        c.setFont("Lexend-Bold", 10)
        c.drawString(ML, y, f"{i}.")
        y = draw_text(
            c,
            s,
            ML + 16,
            y,
            font="Lexend",
            size=10.5,
            color=INK,
            leading=14.5,
            max_width=CONTENT_W - 16,
        )
        y -= 3

    y -= 6
    # Graph, with room for caption + tip above the footer
    img_path = str(IMG_DIR / "graph_y2x1.png")
    caption_space = 48
    avail = y - 44 - caption_space
    img_size = min(348, avail)
    img_x = ML + (CONTENT_W - img_size) / 2
    img_y = y - img_size
    c.drawImage(
        img_path,
        img_x,
        img_y,
        width=img_size,
        height=img_size,
        mask="auto",
        preserveAspectRatio=True,
        anchor="sw",
    )
    c.setStrokeColor(TEAL_MID)
    c.setLineWidth(1.0)
    c.roundRect(img_x - 2, img_y - 2, img_size + 4, img_size + 4, 8, fill=0, stroke=1)

    c.setFillColor(TEAL_DARK)
    c.setFont("Lexend-Semibold", 9.5)
    c.drawCentredString(
        PAGE_W / 2,
        img_y - 16,
        "The four points for  y = 2x + 1  all sit on one straight line.",
    )
    draw_text(
        c,
        "Tip: If your points do not make a straight line, check the math in your table. One y value may be wrong.",
        PAGE_W / 2,
        img_y - 32,
        font="Lexend",
        size=9.5,
        color=INK_SOFT,
        leading=13,
        max_width=CONTENT_W,
        align="center",
    )

    footer(c, 3)
    c.showPage()


def page_4(c: canvas.Canvas) -> None:
    set_page(c)
    y = PAGE_H - 52
    y = section_title(c, y, "4", "Check your work")

    y = draw_text(
        c,
        "Here is a quick way to see if your line is right. Start at b, then use the slope.",
        ML,
        y + 6,
        font="Lexend",
        size=11,
        color=INK,
        leading=15,
        max_width=CONTENT_W,
    )
    y -= 8

    # Left text, right diagram
    left_w = 250
    steps = [
        "Start at b on the y-axis. In the example, b = 1, so start at (0, 1).",
        "Write the slope as a fraction: rise over run. If the slope is a whole number like 2, write it as 2/1.",
        "Rise is the top number (up or down). Run is the bottom number (always go right).",
        "From your starting point, go right by the run, then up or down by the rise. You should land on another point that is already on your line.",
    ]
    ty = y
    for i, s in enumerate(steps, 1):
        c.setFillColor(TEAL)
        c.setFont("Lexend-Bold", 10)
        c.drawString(ML, ty, f"{i}.")
        ty = draw_text(
            c,
            s,
            ML + 16,
            ty,
            font="Lexend",
            size=10,
            color=INK,
            leading=13.5,
            max_width=left_w - 16,
        )
        ty -= 6

    # Rise/run image on the right
    img_w, img_h = 236, 208
    img_x = PAGE_W - MR - img_w
    img_y = y - img_h + 8
    # Don't let it collide; place top aligned with first step
    img_y = y + 12 - img_h
    c.drawImage(
        str(IMG_DIR / "riserun_y2x1.png"),
        img_x,
        img_y,
        width=img_w,
        height=img_h,
        mask="auto",
        preserveAspectRatio=True,
        anchor="sw",
    )
    c.setStrokeColor(TEAL_MID)
    c.setLineWidth(1.0)
    c.roundRect(img_x - 2, img_y - 2, img_w + 4, img_h + 4, 8, fill=0, stroke=1)

    y = min(ty, img_y - 8) - 6

    # Result callout
    box_h = 58
    rounded(c, ML, y - box_h, CONTENT_W, box_h, 10, TEAL_PALE, TEAL_MID, 1.0)
    draw_text(
        c,
        "For y = 2x + 1: start at 1 on the y-axis. Slope 2 is 2/1, so rise 2 and run 1. From (0, 1), go right 1 and up 2. You land on (1, 3), which matches the table.",
        ML + 14,
        y - 18,
        font="Lexend",
        size=10,
        color=INK,
        leading=14,
        max_width=CONTENT_W - 28,
    )
    y = y - box_h - 12

    # Negative slope note
    box_h = 44
    rounded(c, ML, y - box_h, CONTENT_W, box_h, 10, CORAL_PALE, HexColor("#E8C4A8"), 0.9)
    draw_text(
        c,
        "If the slope is negative, still run to the right — but go DOWN. A slope of −2 is −2/1: right 1, then down 2.",
        ML + 14,
        y - 18,
        font="Lexend",
        size=10,
        color=INK,
        leading=13.5,
        max_width=CONTENT_W - 28,
    )
    y = y - box_h - 24

    # Tricky ones
    c.setFillColor(TEAL_DARK)
    c.setFont("Fredoka-Bold", 18)
    c.drawString(ML, y, "Tricky ones")
    y -= 16
    y = draw_text(
        c,
        "These tips use different example equations — not the ones on your homework.",
        ML,
        y,
        font="Lexend",
        size=10,
        color=INK_SOFT,
        leading=13,
        max_width=CONTENT_W,
    )
    y -= 10

    cards = [
        (
            TEAL_PALE,
            TEAL_MID,
            "No number at the end",
            "Example:  y = −3x",
            "There is no plain number at the end, so b is 0. The line goes through the origin (0, 0). Think of it as  y = −3x + 0,  and star the 0.",
        ),
        (
            CORAL_PALE,
            HexColor("#E8C4A8"),
            "No number in front of x",
            "Example:  y = x − 5",
            "If you just see x, the slope is 1, because x means the same as 1x. If you just see −x, the slope is −1, because −x means the same as −1x.",
        ),
        (
            GOLD_PALE,
            GOLD_EDGE,
            "The slope is a fraction",
            "Example:  y = (2/5)x + 1",
            "Pick x values that are multiples of the bottom number (here, 5). Try −10, −5, 0, and 5, so y comes out as a whole number. Rise is the top, run is the bottom: for 2/5, go right 5, then up 2.",
        ),
        (
            HexColor("#EDE8F6"),
            HexColor("#C9C0E0"),
            "The slope is negative",
            "Run right, then go down.",
            "A slope of −2 is −2/1: right 1, down 2. A slope of −3/4: right 4, down 3. Do not run to the left. Keep the run going right, and let the down movement show that the slope is negative.",
        ),
    ]

    gap = 10
    cw = (CONTENT_W - gap) / 2
    ch = 128
    # two rows
    for i, (fill, edge, title, ex, body) in enumerate(cards):
        col = i % 2
        row = i // 2
        x = ML + col * (cw + gap)
        cy = y - row * (ch + gap)
        rounded(c, x, cy - ch, cw, ch, 10, fill, edge, 0.9)
        c.setFillColor(TEAL_DARK)
        c.setFont("Lexend-Semibold", 10.5)
        c.drawString(x + 12, cy - 18, title)
        c.setFillColor(TEAL if col == 0 and row != 1 else CORAL)
        if i == 2:
            c.setFillColor(HexColor("#8A7019"))
        if i == 3:
            c.setFillColor(HexColor("#5A4A86"))
        c.setFont("Lexend-Semibold", 9)
        c.drawString(x + 12, cy - 34, ex)
        draw_text(
            c,
            body,
            x + 12,
            cy - 50,
            font="Lexend",
            size=8.9,
            color=INK,
            leading=12.2,
            max_width=cw - 24,
        )

    footer(c, 4)
    c.showPage()


def checkbox(c, x, y, size=12):
    c.setStrokeColor(TEAL)
    c.setLineWidth(1.15)
    c.setFillColor(WHITE)
    c.roundRect(x, y - 2, size, size, 2.5, fill=1, stroke=1)


def page_5(c: canvas.Canvas) -> None:
    set_page(c)
    y = PAGE_H - 52
    c.setFillColor(TEAL_DARK)
    c.setFont("Fredoka-Bold", 24)
    c.drawString(ML, y, "Checklist for every problem")
    y -= 22
    y = draw_text(
        c,
        "Keep this page next to your homework. Check each box as you finish that step.",
        ML,
        y,
        font="Lexend",
        size=11,
        color=INK,
        leading=15,
        max_width=CONTENT_W,
    )
    y -= 12

    items = [
        "Write the equation.",
        "Find m (the number stuck to x). Circle it in the equation.",
        "Find b (the plain number). Put a star next to it.",
        "If there is no plain number at the end, b is 0. Star that 0.",
        "If you just see x, m is 1. If you just see −x, m is −1.",
        "Remember: the minus sign goes with the number.",
        "Make a table with 4 rows (an x column and a y column).",
        "Pick 4 easy x values. Include 0 if you can. If the slope is a fraction, pick multiples of the bottom number.",
        "Plug in each x. Multiply first, then add or subtract.",
        "Write each point as (x, y).",
        "Plot each point: go across for x, then up or down for y.",
        "Use a ruler to connect the points in a straight line.",
        "Add arrows on both ends of the line.",
        "Check: start at b on the y-axis, then use rise over run. If the slope is negative, run right and go down.",
        "Do your points make a straight line? If not, recheck the math in your table.",
    ]

    closing_box_h = 72
    cy = 50  # bottom of the closing box (footer line is at 32)
    chk = 13
    font_size = 10.5
    lead = 14
    pad_y = 7
    text_x = ML + 6 + chk + 10
    max_w = CONTENT_W - chk - 24

    measured = []
    for item in items:
        lines = wrap_text(item, "Lexend", font_size, max_w)
        h = pad_y * 2 + len(lines) * lead
        measured.append((item, lines, h))

    total_h = sum(h for _, _, h in measured)
    avail = y - (cy + closing_box_h + 14)
    if total_h > avail:
        scale = avail / total_h
        pad_y = max(5, pad_y * scale)
        lead = max(12.5, lead * scale)
        measured = []
        for item in items:
            lines = wrap_text(item, "Lexend", font_size, max_w)
            h = pad_y * 2 + len(lines) * lead
            measured.append((item, lines, h))

    cursor = y
    for i, (item, lines, h) in enumerate(measured):
        cursor -= h
        if i % 2 == 0:
            rounded(c, ML - 4, cursor, CONTENT_W + 8, h - 1, 6, HexColor("#F4EFE6"))
        box_mid = cursor + h / 2
        checkbox(c, ML + 6, box_mid - chk / 2 + 2, chk)
        text_top = cursor + h - pad_y - font_size
        draw_text(
            c,
            item,
            text_x,
            text_top,
            font="Lexend",
            size=font_size,
            color=INK,
            leading=lead,
            max_width=max_w,
        )

    rounded(c, ML, cy, CONTENT_W, closing_box_h, 12, TEAL, None)
    c.setFillColor(WHITE)
    c.setFont("Fredoka-Bold", 14)
    c.drawCentredString(PAGE_W / 2, cy + closing_box_h / 2 + 14, "You don’t have to rush.")
    c.setFont("Lexend", 11)
    c.drawCentredString(
        PAGE_W / 2,
        cy + closing_box_h / 2 - 4,
        "Do one step at a time. The steps stay the same on every problem.",
    )
    c.setFont("Lexend-Semibold", 11)
    c.drawCentredString(PAGE_W / 2, cy + closing_box_h / 2 - 22, "You can do this.")

    footer(c, 5)
    c.showPage()


def main():
    setup_fonts()
    make_graphs()
    c = canvas.Canvas(str(OUT_PDF), pagesize=letter)
    c.setTitle("How to Graph a Line  ·  2.3h Homework Guide")
    c.setAuthor("Study guide for Alex")
    c.setSubject("Step-by-step guide for graphing y = mx + b. Contains no homework answers.")
    page_1(c)
    page_2(c)
    page_3(c)
    page_4(c)
    page_5(c)
    c.save()
    print(f"Wrote {OUT_PDF}")


if __name__ == "__main__":
    main()
