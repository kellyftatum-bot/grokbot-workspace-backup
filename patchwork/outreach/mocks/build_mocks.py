#!/usr/bin/env python3
"""Render one-screen homepage preview mocks for PatchWork outreach leads (original 6 + Dec 4 batch of 4).

Usage: build_mocks.py [--only all|orig|new]

Facts come only from /workspace/patchwork/outreach/leads-2026-11-30.md
(name, trade, address, phone). No reviews, prices, logos, people, or shop photos.
"""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path
from urllib.parse import quote

from PIL import Image

ROOT = Path("/workspace/patchwork/outreach/mocks")
SRC = ROOT / "_src"
FONT_ROOT = Path("/usr/share/fonts/truetype/sand-box")

MOBILE = (1080, 1920)
DESKTOP = (1920, 1200)


def font_url(*parts: str) -> str:
    path = FONT_ROOT.joinpath(*parts)
    if not path.exists():
        raise FileNotFoundError(path)
    return "file://" + quote(str(path), safe="/")


def font_face(family: str, rel: tuple[str, ...], weight: str = "100 900", style: str = "normal") -> str:
    return (
        "@font-face{"
        f"font-family:'{family}';"
        f"src:url('{font_url(*rel)}') format('truetype');"
        f"font-weight:{weight};font-style:{style};font-display:block;"
        "}"
    )


FONTS = "\n".join(
    [
        font_face("Barlow Condensed", ("google", "Barlow Condensed", "BarlowCondensed-Regular.ttf"), "400"),
        font_face("Barlow Condensed", ("google", "Barlow Condensed", "BarlowCondensed-Medium.ttf"), "500"),
        font_face("Barlow Condensed", ("google", "Barlow Condensed", "BarlowCondensed-SemiBold.ttf"), "600"),
        font_face("Barlow Condensed", ("google", "Barlow Condensed", "BarlowCondensed-Bold.ttf"), "700"),
        font_face("Source Sans 3", ("google", "Source Sans 3", "SourceSans3-VariableFont_wght.ttf")),
        font_face("Fraunces", ("google", "Fraunces", "Fraunces-VariableFont_SOFT,WONK,opsz,wght.ttf")),
        font_face(
            "Fraunces",
            ("google", "Fraunces", "Fraunces-Italic-VariableFont_SOFT,WONK,opsz,wght.ttf"),
            style="italic",
        ),
        font_face("Karla", ("google", "Karla", "Karla-VariableFont_wght.ttf")),
        font_face("Syne", ("google", "Syne", "Syne-VariableFont_wght.ttf")),
        font_face("Geist", ("google", "Geist", "Geist-VariableFont_wght.ttf")),
        font_face("Big Shoulders Display", ("custom", "Big Shoulders Display", "BigShouldersDisplay[wght].ttf")),
        font_face("Barlow", ("google", "Barlow", "Barlow-Regular.ttf"), "400"),
        font_face("Barlow", ("google", "Barlow", "Barlow-Medium.ttf"), "500"),
        font_face("Barlow", ("google", "Barlow", "Barlow-SemiBold.ttf"), "600"),
        font_face("Barlow", ("google", "Barlow", "Barlow-Bold.ttf"), "700"),
        font_face("IBM Plex Sans", ("google", "IBM Plex Sans", "IBMPlexSans-VariableFont_wdth,wght.ttf")),
        font_face("Figtree", ("google", "Figtree", "Figtree-VariableFont_wght.ttf")),
        font_face("Newsreader", ("google", "Newsreader", "Newsreader-VariableFont_opsz,wght.ttf")),
        font_face(
            "Newsreader",
            ("google", "Newsreader", "Newsreader-Italic-VariableFont_opsz,wght.ttf"),
            style="italic",
        ),
    ]
)

# ---------------------------------------------------------------------------
# Shared device / browser chrome
# ---------------------------------------------------------------------------

CHROME_CSS = r"""
*{box-sizing:border-box;margin:0;padding:0;}
html,body{width:100%;height:100%;overflow:hidden;background:#000;}
body{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;}

/* ----- Phone frame ----- */
.phone{width:1080px;height:1920px;background:#121212;position:relative;border-radius:86px;overflow:hidden;}
.phone-bezel{position:absolute;inset:0;border-radius:86px;box-shadow:inset 0 0 0 3px #2a2a2a, inset 0 0 0 18px #121212;pointer-events:none;z-index:20;}
.phone-screen{position:absolute;inset:18px;border-radius:70px;overflow:hidden;background:#fff;}
.island{position:absolute;top:28px;left:50%;transform:translateX(-50%);width:210px;height:36px;background:#000;border-radius:20px;z-index:30;}
.status{position:absolute;top:0;left:0;right:0;height:78px;display:flex;align-items:flex-end;justify-content:space-between;padding:0 56px 10px;z-index:25;font-family:'Geist',sans-serif;font-weight:600;font-size:26px;letter-spacing:0.02em;}
.status.light{color:#fff;}
.status.dark{color:#111;}
.status-icons{display:flex;align-items:center;gap:8px;}
.safari{position:absolute;top:78px;left:0;right:0;height:64px;display:flex;align-items:center;justify-content:center;padding:0 36px;z-index:24;}
.safari-pill{height:44px;border-radius:22px;padding:0 28px;display:flex;align-items:center;justify-content:center;font-family:'Geist',sans-serif;font-size:20px;font-weight:500;letter-spacing:0.01em;max-width:820px;width:100%;white-space:nowrap;overflow:hidden;}
.safari.light .safari-pill{background:rgba(255,255,255,0.18);color:#fff;}
.safari.dark .safari-pill{background:rgba(0,0,0,0.07);color:#222;}
.home-bar{position:absolute;bottom:14px;left:50%;transform:translateX(-50%);width:180px;height:8px;border-radius:4px;z-index:30;}
.home-bar.light{background:rgba(255,255,255,0.85);}
.home-bar.dark{background:rgba(0,0,0,0.45);}
.page-mobile{position:absolute;inset:0;padding:0;overflow:hidden;}

/* ----- Desktop browser ----- */
.browser{width:1920px;height:1200px;background:#d8d8dc;display:flex;flex-direction:column;overflow:hidden;}
.tb{height:52px;background:linear-gradient(#ececee,#e2e2e6);display:flex;align-items:flex-end;padding:0 16px;gap:10px;flex-shrink:0;}
.dots{display:flex;gap:8px;padding:0 10px 14px;align-items:center;}
.dot{width:14px;height:14px;border-radius:50%;}
.dot.r{background:#ee6a5f;}
.dot.y{background:#f5be4f;}
.dot.g{background:#62c554;}
.tab{height:40px;background:#fff;border-radius:10px 10px 0 0;padding:0 22px;display:flex;align-items:center;min-width:220px;max-width:420px;font-family:'Geist',sans-serif;font-size:16px;color:#222;font-weight:500;box-shadow:0 -1px 0 #d0d0d4;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;}
.toolbar{height:56px;background:#fff;display:flex;align-items:center;gap:14px;padding:0 18px;border-bottom:1px solid #e2e2e6;flex-shrink:0;}
.navbtns{display:flex;gap:4px;color:#666;}
.navbtns svg{display:block;}
.omni{flex:1;height:36px;background:#f1f1f4;border-radius:18px;display:flex;align-items:center;justify-content:center;font-family:'Geist',sans-serif;font-size:15px;color:#444;font-weight:500;letter-spacing:0.01em;}
.page-desktop{flex:1;overflow:hidden;position:relative;background:#fff;}

.tag{position:absolute;z-index:40;background:#fff;color:#111;border:1.5px solid #111;box-shadow:0 2px 8px rgba(0,0,0,0.18);font-family:'Geist',sans-serif;font-weight:650;letter-spacing:0.02em;white-space:nowrap;border-radius:6px;}
.tag.m{top:auto;bottom:48px;right:40px;font-size:18px;padding:8px 12px;}
.tag.d{top:16px;right:24px;font-size:14px;padding:6px 10px;}
"""

STATUS_ICONS = """
<div class="status-icons">
  <svg width="22" height="14" viewBox="0 0 22 14" fill="currentColor" aria-hidden="true">
    <rect x="0" y="8" width="3.2" height="6" rx="0.6"/>
    <rect x="5.2" y="5.5" width="3.2" height="8.5" rx="0.6"/>
    <rect x="10.4" y="3" width="3.2" height="11" rx="0.6"/>
    <rect x="15.6" y="0" width="3.2" height="14" rx="0.6"/>
  </svg>
  <svg width="20" height="14" viewBox="0 0 20 14" fill="currentColor" aria-hidden="true">
    <path d="M2 6.2c4.2-4.2 11.8-4.2 16 0l-1.7 1.7c-3.2-3.2-9.4-3.2-12.6 0L2 6.2zm3.6 3.5c2.3-2.3 6.5-2.3 8.8 0L12.7 11c-1.3-1.3-3.5-1.3-4.8 0L5.6 9.7zM10 14l-1.8-1.8c1-1 2.6-1 3.6 0L10 14z"/>
  </svg>
  <svg width="30" height="14" viewBox="0 0 30 14" fill="currentColor" aria-hidden="true">
    <rect x="0.6" y="0.6" width="25.2" height="12.8" rx="3" fill="none" stroke="currentColor" stroke-width="1.4"/>
    <rect x="2.4" y="2.5" width="19.5" height="9" rx="1.6"/>
    <rect x="26.6" y="4.2" width="2.2" height="5.6" rx="0.8"/>
  </svg>
</div>
"""

NAV_BTNS = """
<div class="navbtns" aria-hidden="true">
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M14 5l-7 6 7 6"/></svg>
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 5l7 6-7 6"/></svg>
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11a7 7 0 1 0 2-5"/><path d="M4 4v4h4"/></svg>
</div>
"""


def wrap_mobile(inner: str, status: str, tab_label: str, home: str = "dark", extra_fonts: str = "") -> str:
    return f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<style>{FONTS}{extra_fonts}\n{CHROME_CSS}</style></head>
<body>
<div class="phone">
  <div class="phone-screen">
    <div class="island"></div>
    <div class="status {status}"><div>9:41</div>{STATUS_ICONS}</div>
    <div class="safari {status}"><div class="safari-pill">Preview by PatchWork, not live</div></div>
    <div class="page-mobile">{inner}</div>
    <div class="tag m">Preview by PatchWork, not live</div>
    <div class="home-bar {home}"></div>
  </div>
  <div class="phone-bezel"></div>
</div>
</body></html>
"""


def wrap_desktop(inner: str, tab_title: str, extra_fonts: str = "") -> str:
    return f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<style>{FONTS}{extra_fonts}\n{CHROME_CSS}</style></head>
<body>
<div class="browser">
  <div class="tb">
    <div class="dots"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span></div>
    <div class="tab">{esc(tab_title)}</div>
  </div>
  <div class="toolbar">
    {NAV_BTNS}
    <div class="omni">Preview by PatchWork, not live</div>
  </div>
  <div class="page-desktop">{inner}<div class="tag d">Preview by PatchWork, not live</div></div>
</div>
</body></html>
"""


def esc(s: str) -> str:
    return (
        s.replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
        .replace('"', "&quot;")
    )


# ---------------------------------------------------------------------------
# Business-specific pages
# ---------------------------------------------------------------------------

# 1. Chuck's Service Center -------------------------------------------------

CHUCK_CSS = r"""
.ck{--ink:#1A1F28;--cream:#F3EDE3;--paper:#E8DFD0;--brass:#B08D57;--brick:#8E3B2F;--muted:#5C564E;
  font-family:'Source Sans 3',sans-serif;color:var(--ink);background:var(--cream);height:100%;}
.ck h1,.ck h2,.ck .word{font-family:'Barlow Condensed',sans-serif;font-weight:700;letter-spacing:0.02em;}
.ck .muted{color:var(--muted);}
.ck-nav{display:flex;align-items:center;justify-content:space-between;background:var(--ink);color:var(--cream);padding:0 64px;height:88px;}
.ck-nav .word{font-size:34px;letter-spacing:0.08em;text-transform:uppercase;}
.ck-nav .trade{font-size:16px;letter-spacing:0.16em;text-transform:uppercase;color:var(--brass);font-weight:600;font-family:'Source Sans 3',sans-serif;}
.ck-hero{position:relative;padding:48px 64px 40px;overflow:hidden;background:var(--cream);}
.ck-hero .kicker{font-family:'Barlow Condensed',sans-serif;font-weight:600;letter-spacing:0.18em;text-transform:uppercase;color:var(--brick);font-size:22px;margin-bottom:10px;}
.ck-hero h1{font-size:86px;line-height:0.92;text-transform:uppercase;letter-spacing:0.02em;max-width:14ch;}
.ck-hero .addr{margin-top:22px;font-size:26px;color:var(--muted);}
.ck-cta{display:inline-flex;align-items:center;justify-content:center;margin-top:28px;background:var(--brick);color:#fff;font-family:'Barlow Condensed',sans-serif;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;text-decoration:none;border-radius:6px;}
.ck-rule{height:3px;background:var(--brass);width:80px;margin:18px 0 0;}
.ck-art{position:absolute;right:24px;top:36px;opacity:0.9;}
.ck-mid{display:grid;gap:24px;padding:0 64px;}
.ck-card{background:var(--paper);border-radius:8px;padding:28px 32px;border-top:3px solid var(--brass);}
.ck-card h2{font-size:28px;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:8px;}
.ck-card p{font-size:24px;color:var(--muted);}
.ck-svc{padding:8px 64px 0;}
.ck-svc h2{font-size:28px;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:16px;}
.ck-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
.ck-pill{background:var(--ink);color:var(--cream);padding:22px 22px;font-family:'Barlow Condensed',sans-serif;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;border-radius:6px;display:flex;align-items:center;}
.ck-foot{padding:20px 64px 0;color:var(--muted);font-size:20px;}

/* mobile */
.m .ck-nav{height:auto;padding:142px 48px 28px;}
.m .ck-nav .word{font-size:30px;}
.m .ck-nav .trade,.d .ck-nav .trade{display:none;}
.m .ck-hero{padding:36px 48px 28px;}
.m .ck-hero h1{font-size:96px;}
.m .ck-hero .addr{font-size:30px;}
.m .ck-cta{width:100%;height:84px;font-size:38px;margin-top:32px;}
.m .ck-mid{grid-template-columns:1fr;padding:0 48px;gap:18px;}
.m .ck-card{padding:26px 28px;}
.m .ck-card h2{font-size:30px;}
.m .ck-card p{font-size:28px;}
.m .ck-svc{padding:20px 48px 0;}
.m .ck-pill{font-size:30px;padding:26px 24px;}
.m .ck-art{width:220px;right:8px;top:70px;}
.m .ck-foot{padding:22px 48px 56px;font-size:22px;}

/* desktop */
.d .ck-nav{height:64px;padding:0 72px;}
.d .ck-nav .word{font-size:28px;}
.d .ck-hero{padding:36px 72px 28px;min-height:390px;}
.d .ck-hero h1{font-size:92px;max-width:12ch;}
.d .ck-hero .addr{font-size:22px;}
.d .ck-cta{height:64px;padding:0 36px;font-size:28px;}
.d .ck-mid{grid-template-columns:1fr 1fr;padding:0 72px;gap:24px;}
.d .ck-card h2{font-size:22px;}
.d .ck-card p{font-size:20px;}
.d .ck-svc{padding:22px 72px 0;}
.d .ck-svc h2{font-size:22px;}
.d .ck-pill{font-size:22px;padding:18px 20px;}
.d .ck-grid{grid-template-columns:repeat(4,1fr);}
.d .ck-art{width:340px;right:64px;top:40px;}
.d .ck-foot{padding:16px 72px 0;font-size:16px;}
"""

CHUCK_ART = """
<svg class="ck-art" viewBox="0 0 280 280" fill="none" aria-hidden="true">
  <circle cx="150" cy="140" r="96" stroke="#B08D57" stroke-width="10" opacity="0.55"/>
  <circle cx="150" cy="140" r="58" stroke="#1A1F28" stroke-width="8" opacity="0.25"/>
  <g transform="translate(150 140)">
    <g fill="#1A1F28" opacity="0.2">
      <rect x="-10" y="-100" width="20" height="36" rx="3"/>
      <rect x="-10" y="64" width="20" height="36" rx="3" />
      <rect x="-100" y="-10" width="36" height="20" rx="3"/>
      <rect x="64" y="-10" width="36" height="20" rx="3"/>
    </g>
  </g>
  <g transform="rotate(-35 90 200)" fill="#8E3B2F">
    <rect x="20" y="168" width="26" height="110" rx="8"/>
    <rect x="8" y="148" width="50" height="28" rx="6"/>
    <rect x="14" y="268" width="38" height="22" rx="4"/>
  </g>
</svg>
"""


def chuck_page(mode: str) -> str:
    cta = "Call (801) 467-4922"
    addr = "1955 E 2700 S, Salt Lake City, UT 84106"
    return f"""
<style>{CHUCK_CSS}</style>
<div class="ck {mode}">
  <div class="ck-nav">
    <div>
      <div class="word">Chuck’s Service Center</div>
    </div>
    <div class="trade">Auto repair</div>
  </div>
  <div class="ck-hero">
    {CHUCK_ART}
    <div class="kicker">Auto repair</div>
    <h1>Chuck’s<br>Service Center</h1>
    <div class="ck-rule"></div>
    <div class="addr">{esc(addr)}</div>
    <div class="ck-cta">{esc(cta)}</div>
  </div>
  <div class="ck-mid">
    <div class="ck-card">
      <h2>Your hours here</h2>
    </div>
    <div class="ck-card">
      <h2>Find us</h2>
      <p>{esc(addr)}</p>
    </div>
  </div>
  <div class="ck-svc">
    <h2>Services</h2>
    <div class="ck-grid">
      <div class="ck-pill">Diagnostics</div>
      <div class="ck-pill">Brakes</div>
      <div class="ck-pill">Oil &amp; maintenance</div>
      <div class="ck-pill">Tires &amp; wheels</div>
    </div>
  </div>
  <div class="ck-foot">{esc(addr)} · (801) 467-4922</div>
</div>
"""


# 2. Good Food Gluten Free Bakery -------------------------------------------

BAKERY_CSS = r"""
.bk{--cocoa:#4A2E24;--cream:#F8F1E6;--card:#FFFBF5;--terra:#A34430;--sage:#6E7F62;--muted:#6B5A4E;--line:#E6D8C6;
  font-family:'Karla',sans-serif;color:var(--cocoa);background:var(--cream);height:100%;}
.bk h1,.bk h2,.bk .word{font-family:'Fraunces',serif;}
.bk-nav{display:flex;align-items:center;justify-content:space-between;padding:0 64px;height:88px;border-bottom:1px solid var(--line);}
.bk-nav .word{font-size:30px;font-weight:600;letter-spacing:-0.01em;}
.bk-nav .trade{font-size:15px;letter-spacing:0.14em;text-transform:uppercase;color:var(--sage);font-weight:700;}
.bk-hero{position:relative;padding:44px 64px 28px;overflow:hidden;}
.bk-hero .kicker{font-size:15px;letter-spacing:0.16em;text-transform:uppercase;color:var(--terra);font-weight:700;margin-bottom:12px;}
.bk-hero h1{font-size:68px;line-height:1.05;font-weight:600;letter-spacing:-0.02em;max-width:16ch;}
.bk-hero .addr{margin-top:18px;font-size:24px;color:var(--muted);}
.bk-cta{display:inline-flex;align-items:center;justify-content:center;margin-top:26px;background:var(--terra);color:#fff;font-weight:700;letter-spacing:0.02em;text-decoration:none;border-radius:999px;}
.bk-art{position:absolute;right:40px;top:20px;}
.bk-mid{display:grid;gap:20px;padding:0 64px;}
.bk-card{background:var(--card);border-radius:20px;padding:26px 30px;border:1px solid var(--line);}
.bk-card h2{font-size:26px;font-weight:600;margin-bottom:6px;}
.bk-card p{font-size:22px;color:var(--muted);}
.bk-svc{padding:18px 64px 0;}
.bk-svc h2{font-size:26px;font-weight:600;margin-bottom:14px;}
.bk-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
.bk-pill{background:#fff;border:1px solid var(--line);border-radius:16px;padding:20px 22px;font-weight:600;display:flex;align-items:center;gap:12px;}
.bk-dot{width:10px;height:10px;border-radius:50%;background:var(--sage);flex-shrink:0;}
.bk-foot{padding:18px 64px 0;color:var(--muted);font-size:18px;}
.bk-scallop{position:absolute;left:0;right:0;bottom:-18px;height:18px;background:radial-gradient(circle at 50% 0,var(--cream) 18px,transparent 19px);background-size:36px 18px;background-repeat:repeat-x;}

.m .bk-nav{height:auto;padding:142px 48px 28px;}
.m .bk-nav .word{font-size:28px;}
.m .bk-nav .trade,.d .bk-nav .trade{display:none;}
.m .bk-hero{padding:32px 48px 24px;}
.m .bk-hero h1{font-size:76px;}
.m .bk-hero .addr{font-size:28px;}
.m .bk-cta{width:100%;height:84px;font-size:34px;margin-top:30px;}
.m .bk-mid{padding:8px 48px 0;grid-template-columns:1fr;gap:14px;}
.m .bk-card h2{font-size:30px;}
.m .bk-card p{font-size:26px;}
.m .bk-svc{padding:18px 48px 0;}
.m .bk-svc h2{font-size:30px;}
.m .bk-pill{font-size:28px;padding:24px 24px;}
.m .bk-art{width:260px;right:10px;top:110px;opacity:0.95;}
.m .bk-foot{padding:20px 48px 56px;font-size:22px;}

.d .bk-nav{height:64px;padding:0 72px;}
.d .bk-nav .word{font-size:24px;}
.d .bk-hero{padding:32px 72px 20px;min-height:360px;}
.d .bk-hero h1{font-size:70px;max-width:14ch;}
.d .bk-hero .addr{font-size:20px;}
.d .bk-cta{height:60px;padding:0 34px;font-size:22px;}
.d .bk-mid{grid-template-columns:1fr 1fr;padding:0 72px;gap:20px;}
.d .bk-card h2{font-size:24px;}
.d .bk-card p{font-size:18px;}
.d .bk-svc{padding:18px 72px 0;}
.d .bk-svc h2{font-size:24px;}
.d .bk-grid{grid-template-columns:repeat(4,1fr);}
.d .bk-pill{font-size:20px;padding:18px 18px;}
.d .bk-art{width:300px;right:80px;top:24px;}
.d .bk-foot{padding:14px 72px 0;font-size:16px;}
"""

BAKERY_ART = """
<svg class="bk-art" viewBox="0 0 260 260" fill="none" aria-hidden="true">
  <ellipse cx="130" cy="170" rx="86" ry="28" fill="#E6D8C6"/>
  <path d="M50 168c8-62 42-96 80-96s72 34 80 96H50z" fill="#E8C9A0"/>
  <path d="M62 166c8-50 36-78 68-78s60 28 68 78H62z" fill="#F3D7B0"/>
  <path d="M88 150c6-18 14-28 22-30" stroke="#C9A06A" stroke-width="3" stroke-linecap="round"/>
  <path d="M150 148c6-16 14-26 22-28" stroke="#C9A06A" stroke-width="3" stroke-linecap="round"/>
  <circle cx="200" cy="64" r="28" fill="#6E7F62" opacity="0.85"/>
  <circle cx="228" cy="86" r="16" fill="#A34430" opacity="0.7"/>
  <circle cx="46" cy="72" r="10" fill="#A34430" opacity="0.45"/>
</svg>
"""


def bakery_page(mode: str) -> str:
    addr = "423 W 800 S A113, Salt Lake City, UT 84101"
    cta = "Call (801) 413-4978"
    return f"""
<style>{BAKERY_CSS}</style>
<div class="bk {mode}">
  <div class="bk-nav">
    <div class="word">Good Food</div>
    <div class="trade">Bakery</div>
  </div>
  <div class="bk-hero">
    {BAKERY_ART}
    <div class="kicker">Gluten-free bakery</div>
    <h1>Good Food<br>Gluten Free Bakery</h1>
    <div class="addr">{esc(addr)}</div>
    <div class="bk-cta">{esc(cta)}</div>
  </div>
  <div class="bk-mid">
    <div class="bk-card"><h2>Your hours here</h2></div>
    <div class="bk-card"><h2>Visit us</h2><p>{esc(addr)}</p></div>
  </div>
  <div class="bk-svc">
    <h2>Services</h2>
    <div class="bk-grid">
      <div class="bk-pill"><span class="bk-dot"></span>Breads</div>
      <div class="bk-pill"><span class="bk-dot"></span>Pastries</div>
      <div class="bk-pill"><span class="bk-dot"></span>Cakes</div>
      <div class="bk-pill"><span class="bk-dot"></span>Cookies</div>
    </div>
  </div>
  <div class="bk-foot">{esc(addr)} · (801) 413-4978</div>
</div>
"""


# 3. Top Stop Automotive ----------------------------------------------------

TOP_CSS = r"""
.ts{--ink:#111111;--yellow:#F0C000;--paper:#F4F5F7;--card:#fff;--muted:#3A3F45;--line:#D8DBE0;
  font-family:'Geist',sans-serif;color:var(--ink);background:var(--paper);height:100%;}
.ts h1,.ts h2,.ts .word{font-family:'Syne',sans-serif;font-weight:800;}
.ts-nav{display:flex;align-items:center;justify-content:space-between;background:var(--ink);color:#fff;padding:0 64px;height:80px;}
.ts-nav .word{font-size:28px;letter-spacing:-0.03em;}
.ts-nav .trade{font-size:13px;letter-spacing:0.16em;text-transform:uppercase;font-weight:600;color:var(--yellow);font-family:'Geist',sans-serif;}
.ts-hero{position:relative;padding:44px 64px 32px;overflow:hidden;}
.ts-stripe{position:absolute;left:0;top:0;width:12px;height:100%;background:var(--yellow);}
.ts-hero .kicker{font-size:14px;letter-spacing:0.18em;text-transform:uppercase;font-weight:700;margin-bottom:10px;}
.ts-hero h1{font-size:80px;line-height:0.92;letter-spacing:-0.04em;}
.ts-hero .addr{margin-top:20px;font-size:24px;color:var(--muted);}
.ts-cta{display:inline-flex;align-items:center;justify-content:center;margin-top:26px;background:var(--yellow);color:var(--ink);font-family:'Syne',sans-serif;font-weight:800;letter-spacing:-0.02em;border-radius:4px;}
.ts-art{position:absolute;right:48px;bottom:24px;}
.ts-mid{display:grid;gap:18px;padding:0 64px;}
.ts-card{background:var(--card);border:1px solid var(--line);border-radius:4px;padding:24px 28px;border-left:6px solid var(--yellow);}
.ts-card h2{font-size:24px;letter-spacing:-0.03em;margin-bottom:6px;}
.ts-card p{font-size:20px;color:var(--muted);font-weight:500;}
.ts-svc{padding:20px 64px 0;}
.ts-svc h2{font-size:24px;margin-bottom:14px;letter-spacing:-0.03em;}
.ts-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
.ts-pill{background:var(--ink);color:#fff;padding:20px 22px;font-family:'Syne',sans-serif;font-weight:700;letter-spacing:-0.02em;border-radius:4px;}
.ts-foot{padding:18px 64px 0;color:var(--muted);font-size:18px;font-weight:500;}

.m .ts-nav{height:auto;padding:142px 48px 28px;}
.m .ts-nav .word{font-size:30px;}
.m .ts-nav .trade,.d .ts-nav .trade{display:none;}
.m .ts-hero{padding:40px 48px 32px;}
.m .ts-hero h1{font-size:96px;}
.m .ts-hero .addr{font-size:28px;}
.m .ts-cta{width:100%;height:84px;font-size:36px;margin-top:32px;}
.m .ts-mid{padding:0 48px;grid-template-columns:1fr;}
.m .ts-card h2{font-size:30px;}
.m .ts-card p{font-size:26px;}
.m .ts-svc{padding:22px 48px 0;}
.m .ts-svc h2{font-size:30px;}
.m .ts-pill{font-size:28px;padding:26px 24px;}
.m .ts-art{display:none;}
.m .ts-foot{padding:22px 48px 56px;font-size:22px;}

.d .ts-nav{height:60px;padding:0 72px;}
.d .ts-nav .word{font-size:26px;}
.d .ts-hero{padding:36px 72px 24px;min-height:360px;}
.d .ts-hero h1{font-size:86px;}
.d .ts-hero .addr{font-size:20px;}
.d .ts-cta{height:60px;padding:0 32px;font-size:24px;}
.d .ts-mid{grid-template-columns:1fr 1fr;padding:0 72px;}
.d .ts-card h2{font-size:22px;}
.d .ts-card p{font-size:18px;}
.d .ts-svc{padding:18px 72px 0;}
.d .ts-svc h2{font-size:22px;}
.d .ts-grid{grid-template-columns:repeat(4,1fr);}
.d .ts-pill{font-size:20px;padding:18px 18px;}
.d .ts-art{width:360px;right:80px;bottom:28px;}
.d .ts-foot{padding:14px 72px 0;font-size:16px;}
"""

TOP_ART = """
<svg class="ts-art" viewBox="0 0 360 160" fill="none" aria-hidden="true">
  <rect x="0" y="36" width="360" height="10" fill="#F0C000"/>
  <rect x="40" y="56" width="280" height="6" fill="#111" opacity="0.15"/>
  <rect x="80" y="72" width="200" height="6" fill="#111" opacity="0.10"/>
  <g fill="#111" opacity="0.85">
    <path d="M70 118h220c8 0 14-6 14-12v-10c0-8-4-18-18-26l-28-12H120l-24 16H70c-8 0-14 6-14 14v16c0 8 6 14 14 14z"/>
    <circle cx="120" cy="130" r="18"/>
    <circle cx="250" cy="130" r="18"/>
  </g>
  <circle cx="120" cy="130" r="8" fill="#F4F5F7"/>
  <circle cx="250" cy="130" r="8" fill="#F4F5F7"/>
</svg>
"""


def topstop_page(mode: str) -> str:
    addr = "2729 W 9000 S, West Jordan, UT 84088"
    cta = "Call (801) 567-1401"
    return f"""
<style>{TOP_CSS}</style>
<div class="ts {mode}">
  <div class="ts-nav">
    <div class="word">Top Stop Automotive</div>
    <div class="trade">Auto repair</div>
  </div>
  <div class="ts-hero">
    <div class="ts-stripe"></div>
    {TOP_ART}
    <div class="kicker">Auto repair</div>
    <h1>Top Stop<br>Automotive</h1>
    <div class="addr">{esc(addr)}</div>
    <div class="ts-cta">{esc(cta)}</div>
  </div>
  <div class="ts-mid">
    <div class="ts-card"><h2>Your hours here</h2></div>
    <div class="ts-card"><h2>Find us</h2><p>{esc(addr)}</p></div>
  </div>
  <div class="ts-svc">
    <h2>Services</h2>
    <div class="ts-grid">
      <div class="ts-pill">Engine repair</div>
      <div class="ts-pill">Brakes &amp; suspension</div>
      <div class="ts-pill">Routine maintenance</div>
      <div class="ts-pill">Inspections</div>
    </div>
  </div>
  <div class="ts-foot">{esc(addr)} · (801) 567-1401</div>
</div>
"""


# 4. Next Level Mechanical & Kustomz ----------------------------------------

NL_CSS = r"""
.nl{--bg:#161411;--surf:#1F1C18;--text:#EDE6DA;--muted:#A39888;--copper:#E08A52;--line:rgba(237,230,218,0.12);
  font-family:'Barlow',sans-serif;color:var(--text);background:var(--bg);height:100%;
  background-image:linear-gradient(rgba(237,230,218,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(237,230,218,0.04) 1px,transparent 1px);
  background-size:48px 48px;background-position:0 0;}
.nl h1,.nl h2,.nl .word{font-family:'Big Shoulders Display',sans-serif;font-weight:700;letter-spacing:0.02em;}
.nl-nav{display:flex;align-items:center;justify-content:space-between;padding:0 64px;height:84px;border-bottom:1px solid var(--line);background:rgba(22,20,17,0.92);}
.nl-nav .word{font-size:30px;text-transform:uppercase;letter-spacing:0.06em;}
.nl-nav .trade{font-size:13px;letter-spacing:0.18em;text-transform:uppercase;color:var(--copper);font-weight:600;font-family:'Barlow',sans-serif;}
.nl-hero{position:relative;padding:44px 64px 28px;overflow:hidden;}
.nl-hero .kicker{font-size:15px;letter-spacing:0.2em;text-transform:uppercase;color:var(--copper);font-weight:600;margin-bottom:12px;}
.nl-hero h1{font-size:78px;line-height:0.9;text-transform:uppercase;letter-spacing:0.01em;}
.nl-hero .addr{margin-top:20px;font-size:24px;color:var(--muted);}
.nl-cta{display:inline-flex;align-items:center;justify-content:center;margin-top:26px;background:var(--copper);color:#161411;font-family:'Big Shoulders Display',sans-serif;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;border-radius:2px;}
.nl-art{position:absolute;right:40px;top:48px;}
.nl-mid{display:grid;gap:18px;padding:0 64px;}
.nl-card{background:var(--surf);border:1px solid var(--line);padding:24px 28px;border-radius:2px;}
.nl-card h2{font-size:28px;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:6px;}
.nl-card p{font-size:20px;color:var(--muted);}
.nl-svc{padding:20px 64px 0;}
.nl-svc h2{font-size:28px;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:14px;}
.nl-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
.nl-pill{border:1px solid var(--copper);color:var(--text);padding:20px 22px;font-family:'Big Shoulders Display',sans-serif;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;border-radius:2px;}
.nl-foot{padding:18px 64px 0;color:var(--muted);font-size:18px;}

.m .nl-nav{height:auto;padding:142px 48px 28px;}
.m .nl-nav .word{font-size:26px;}
.m .nl-nav .trade,.d .nl-nav .trade{display:none;}
.m .nl-hero{padding:36px 48px 24px;}
.m .nl-hero h1{font-size:86px;}
.m .nl-hero .addr{font-size:28px;}
.m .nl-cta{width:100%;height:84px;font-size:38px;margin-top:30px;}
.m .nl-mid{padding:0 48px;grid-template-columns:1fr;}
.m .nl-card h2{font-size:30px;}
.m .nl-card p{font-size:26px;}
.m .nl-svc{padding:20px 48px 0;}
.m .nl-svc h2{font-size:30px;}
.m .nl-pill{font-size:30px;padding:26px 24px;}
.m .nl-art{width:280px;right:8px;top:120px;opacity:0.85;}
.m .nl-foot{padding:20px 48px 56px;font-size:22px;}

.d .nl-nav{height:62px;padding:0 72px;}
.d .nl-nav .word{font-size:26px;}
.d .nl-hero{padding:32px 72px 20px;min-height:360px;}
.d .nl-hero h1{font-size:80px;}
.d .nl-hero .addr{font-size:20px;}
.d .nl-cta{height:60px;padding:0 32px;font-size:26px;}
.d .nl-mid{grid-template-columns:1fr 1fr;padding:0 72px;}
.d .nl-card h2{font-size:22px;}
.d .nl-card p{font-size:18px;}
.d .nl-svc{padding:16px 72px 0;}
.d .nl-svc h2{font-size:22px;}
.d .nl-grid{grid-template-columns:repeat(4,1fr);}
.d .nl-pill{font-size:22px;padding:18px 16px;}
.d .nl-art{width:360px;right:64px;top:28px;}
.d .nl-foot{padding:14px 72px 0;font-size:16px;}
"""

NL_ART = """
<svg class="nl-art" viewBox="0 0 360 220" fill="none" aria-hidden="true">
  <!-- simple RV silhouette -->
  <g fill="#EDE6DA" opacity="0.18">
    <rect x="40" y="80" width="220" height="80" rx="8"/>
    <rect x="250" y="108" width="70" height="52" rx="6"/>
    <rect x="60" y="96" width="48" height="36" rx="3"/>
    <rect x="128" y="96" width="48" height="36" rx="3"/>
    <rect x="196" y="96" width="40" height="36" rx="3"/>
    <circle cx="100" cy="168" r="22"/>
    <circle cx="250" cy="168" r="22"/>
  </g>
  <g fill="none" stroke="#E08A52" stroke-width="3" opacity="0.9">
    <path d="M300 36l18 18-18 18"/>
    <path d="M270 36l18 18-18 18"/>
  </g>
</svg>
"""


def nextlevel_page(mode: str) -> str:
    addr = "4653 W Skyhawk Dr, West Jordan, UT 84084"
    cta = "Call (801) 878-9249"
    return f"""
<style>{NL_CSS}</style>
<div class="nl {mode}">
  <div class="nl-nav">
    <div class="word">Next Level</div>
    <div class="trade">RV / auto repair</div>
  </div>
  <div class="nl-hero">
    {NL_ART}
    <div class="kicker">RV / auto repair</div>
    <h1>Next Level<br>Mechanical &amp;<br>Kustomz</h1>
    <div class="addr">{esc(addr)}</div>
    <div class="nl-cta">{esc(cta)}</div>
  </div>
  <div class="nl-mid">
    <div class="nl-card"><h2>Your hours here</h2></div>
    <div class="nl-card"><h2>Find us</h2><p>{esc(addr)}</p></div>
  </div>
  <div class="nl-svc">
    <h2>Services</h2>
    <div class="nl-grid">
      <div class="nl-pill">RV repair</div>
      <div class="nl-pill">Auto repair</div>
      <div class="nl-pill">Maintenance</div>
      <div class="nl-pill">Inspections</div>
    </div>
  </div>
  <div class="nl-foot">{esc(addr)} · (801) 878-9249</div>
</div>
"""


# 5. V & L Auto Services & Repair (The Smog Shop) ---------------------------

VL_CSS = r"""
.vl{--forest:#1E3A2F;--mid:#2D5645;--cream:#F4F6F3;--card:#fff;--gold:#C4A35A;--muted:#4A5A52;--line:#D5DDD7;
  font-family:'IBM Plex Sans',sans-serif;color:var(--forest);background:var(--cream);height:100%;}
.vl h1,.vl h2,.vl .word{font-family:'IBM Plex Sans',sans-serif;font-weight:650;}
.vl-nav{display:flex;align-items:center;justify-content:space-between;background:var(--forest);color:#fff;padding:0 64px;height:84px;}
.vl-nav .word{font-size:26px;letter-spacing:-0.01em;}
.vl-nav .trade{font-size:13px;letter-spacing:0.14em;text-transform:uppercase;color:var(--gold);font-weight:600;}
.vl-hero{padding:32px 64px 20px;position:relative;}
.vl-hero .kicker{font-size:14px;letter-spacing:0.16em;text-transform:uppercase;color:var(--mid);font-weight:650;margin-bottom:8px;}
.vl-hero h1{font-size:54px;line-height:1.05;letter-spacing:-0.02em;}
.vl-hero .aka{font-size:22px;color:var(--mid);margin-top:6px;font-weight:500;}
.vl-ctas{display:flex;flex-wrap:wrap;gap:12px;margin-top:22px;}
.vl-cta{display:inline-flex;align-items:center;justify-content:center;background:var(--forest);color:#fff;font-weight:650;border-radius:6px;}
.vl-cta.alt{background:#fff;color:var(--forest);border:2px solid var(--forest);}
.vl-mid{display:grid;gap:16px;padding:8px 64px 0;}
.vl-card{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:22px 24px;border-top:3px solid var(--gold);}
.vl-card h2{font-size:22px;margin-bottom:8px;}
.vl-card p,.vl-card li{font-size:20px;color:var(--muted);font-weight:500;}
.vl-card ul{list-style:none;display:flex;flex-direction:column;gap:6px;}
.vl-svc{padding:16px 64px 0;}
.vl-svc h2{font-size:22px;margin-bottom:12px;}
.vl-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
.vl-pill{background:var(--forest);color:#fff;padding:18px 20px;font-weight:600;border-radius:6px;}
.vl-foot{padding:14px 64px 0;color:var(--muted);font-size:16px;}
.vl-note{font-size:16px;color:var(--muted);margin-top:10px;font-weight:500;}

.m .vl-nav{height:auto;padding:142px 48px 28px;}
.m .vl-nav .word{font-size:24px;}
.m .vl-nav .trade,.d .vl-nav .trade{display:none;}
.m .vl-hero{padding:28px 48px 16px;}
.m .vl-hero h1{font-size:58px;}
.m .vl-hero .aka{font-size:26px;}
.m .vl-ctas{flex-direction:column;}
.m .vl-cta{width:100%;height:76px;font-size:30px;}
.m .vl-note{font-size:22px;}
.m .vl-mid{padding:8px 48px 0;grid-template-columns:1fr;}
.m .vl-card h2{font-size:28px;}
.m .vl-card p,.m .vl-card li{font-size:26px;}
.m .vl-svc{padding:16px 48px 0;}
.m .vl-svc h2{font-size:28px;}
.m .vl-pill{font-size:26px;padding:22px 22px;}
.m .vl-foot{padding:16px 48px 56px;font-size:20px;}

.d .vl-nav{height:60px;padding:0 72px;}
.d .vl-nav .word{font-size:22px;}
.d .vl-hero{padding:24px 72px 12px;}
.d .vl-hero h1{font-size:52px;}
.d .vl-hero .aka{font-size:20px;}
.d .vl-cta{height:56px;padding:0 26px;font-size:20px;}
.d .vl-note{font-size:15px;}
.d .vl-mid{grid-template-columns:1.2fr 1fr;padding:4px 72px 0;}
.d .vl-card h2{font-size:20px;}
.d .vl-card p,.d .vl-card li{font-size:18px;}
.d .vl-svc{padding:14px 72px 0;}
.d .vl-svc h2{font-size:20px;}
.d .vl-grid{grid-template-columns:repeat(4,1fr);}
.d .vl-pill{font-size:18px;padding:16px 16px;}
.d .vl-foot{padding:12px 72px 0;font-size:15px;}
"""


def vandl_page(mode: str) -> str:
    loc1 = "1310 S 900 W, Salt Lake City, UT 84104"
    loc2 = "836 S Redwood Rd, Salt Lake City, UT"
    return f"""
<style>{VL_CSS}</style>
<div class="vl {mode}">
  <div class="vl-nav">
    <div class="word">V &amp; L Auto Services &amp; Repair</div>
    <div class="trade">Auto repair / smog</div>
  </div>
  <div class="vl-hero">
    <div class="kicker">Auto repair / smog</div>
    <h1>V &amp; L Auto Services<br>&amp; Repair</h1>
    <div class="aka">The Smog Shop</div>
    <div class="vl-ctas">
      <div class="vl-cta">Call (801) 886-3381</div>
    </div>
  </div>
  <div class="vl-mid">
    <div class="vl-card">
      <h2>Locations</h2>
      <ul>
        <li>{esc(loc1)}</li>
        <li>{esc(loc2)}</li>
      </ul>
    </div>
    <div class="vl-card">
      <h2>Your hours here</h2>
    </div>
  </div>
  <div class="vl-svc">
    <h2>Services</h2>
    <div class="vl-grid">
      <div class="vl-pill">Auto repair</div>
      <div class="vl-pill">Smog checks</div>
      <div class="vl-pill">Maintenance</div>
      <div class="vl-pill">Diagnostics</div>
    </div>
  </div>
  <div class="vl-foot">Salt Lake City, UT · (801) 886-3381 · (801) 972-0990</div>
</div>
"""


# 6. The Window Cleaners L.L.C. ---------------------------------------------

WIN_CSS = r"""
.wn{--deep:#163A52;--cta:#185872;--ice:#F5FAFD;--sky:#D8EAF4;--card:#fff;--muted:#3E5A6B;--line:#C9DCE6;
  font-family:'Figtree',sans-serif;color:var(--deep);background:var(--ice);height:100%;}
.wn h1,.wn h2,.wn .word{font-family:'Newsreader',serif;font-weight:500;}
.wn-nav{display:flex;align-items:center;justify-content:space-between;padding:0 64px;height:84px;background:transparent;border-bottom:1px solid var(--line);}
.wn-nav .word{font-size:28px;letter-spacing:-0.01em;}
.wn-nav .trade{font-size:13px;letter-spacing:0.16em;text-transform:uppercase;color:var(--cta);font-weight:700;font-family:'Figtree',sans-serif;}
.wn-hero{position:relative;padding:40px 64px 24px;overflow:hidden;}
.wn-hero .kicker{font-size:14px;letter-spacing:0.16em;text-transform:uppercase;color:var(--cta);font-weight:700;margin-bottom:10px;font-family:'Figtree',sans-serif;}
.wn-hero h1{font-size:68px;line-height:1.05;letter-spacing:-0.02em;}
.wn-hero .addr{margin-top:16px;font-size:22px;color:var(--muted);font-weight:500;}
.wn-hero .area{margin-top:6px;font-size:20px;color:var(--muted);}
.wn-cta{display:inline-flex;align-items:center;justify-content:center;margin-top:24px;background:var(--cta);color:#fff;font-weight:700;border-radius:999px;font-family:'Figtree',sans-serif;}
.wn-art{position:absolute;right:56px;top:28px;}
.wn-mid{display:grid;gap:16px;padding:4px 64px 0;}
.wn-card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:24px 26px;box-shadow:0 8px 24px rgba(22,58,82,0.04);}
.wn-card h2{font-size:26px;margin-bottom:6px;}
.wn-card p{font-size:20px;color:var(--muted);font-weight:500;}
.wn-svc{padding:16px 64px 0;}
.wn-svc h2{font-size:26px;margin-bottom:12px;}
.wn-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
.wn-pill{background:#fff;border:1px solid var(--line);border-radius:14px;padding:20px 22px;font-weight:650;color:var(--deep);}
.wn-foot{padding:16px 64px 0;color:var(--muted);font-size:17px;}

.m .wn-nav{height:auto;padding:142px 48px 28px;}
.m .wn-nav .word{font-size:26px;}
.m .wn-nav .trade,.d .wn-nav .trade{display:none;}
.m .wn-hero{padding:32px 48px 20px;}
.m .wn-hero h1{font-size:72px;}
.m .wn-hero .addr,.m .wn-hero .area{font-size:26px;}
.m .wn-cta{width:100%;height:84px;font-size:32px;margin-top:28px;}
.m .wn-mid{padding:8px 48px 0;grid-template-columns:1fr;}
.m .wn-card h2{font-size:30px;}
.m .wn-card p{font-size:26px;}
.m .wn-svc{padding:16px 48px 0;}
.m .wn-svc h2{font-size:30px;}
.m .wn-pill{font-size:26px;padding:24px 22px;}
.m .wn-art{width:200px;right:16px;top:70px;}
.m .wn-foot{padding:18px 48px 56px;font-size:22px;}

.d .wn-nav{height:62px;padding:0 72px;}
.d .wn-nav .word{font-size:24px;}
.d .wn-hero{padding:28px 72px 16px;min-height:340px;}
.d .wn-hero h1{font-size:64px;}
.d .wn-hero .addr,.d .wn-hero .area{font-size:18px;}
.d .wn-cta{height:58px;padding:0 32px;font-size:20px;}
.d .wn-mid{grid-template-columns:1fr 1fr;padding:0 72px;}
.d .wn-card h2{font-size:24px;}
.d .wn-card p{font-size:18px;}
.d .wn-svc{padding:14px 72px 0;}
.d .wn-svc h2{font-size:24px;}
.d .wn-grid{grid-template-columns:repeat(4,1fr);}
.d .wn-pill{font-size:18px;padding:16px 16px;}
.d .wn-art{width:300px;right:80px;top:20px;}
.d .wn-foot{padding:12px 72px 0;font-size:16px;}
"""

WIN_ART = """
<svg class="wn-art" viewBox="0 0 260 260" fill="none" aria-hidden="true">
  <rect x="28" y="28" width="204" height="204" rx="8" fill="#D8EAF4" stroke="#163A52" stroke-width="6"/>
  <line x1="130" y1="28" x2="130" y2="232" stroke="#163A52" stroke-width="6"/>
  <line x1="28" y1="130" x2="232" y2="130" stroke="#163A52" stroke-width="6"/>
  <path d="M52 86l18-10 6 18" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>
  <path d="M168 168l22 8-8 20" stroke="#185872" stroke-width="4" stroke-linecap="round" opacity="0.35"/>
</svg>
"""


def window_page(mode: str) -> str:
    addr = "1580 S 2300 E, Salt Lake City, UT 84108"
    cta = "Call (801) 989-8669"
    return f"""
<style>{WIN_CSS}</style>
<div class="wn {mode}">
  <div class="wn-nav">
    <div class="word">The Window Cleaners</div>
    <div class="trade">Window cleaning</div>
  </div>
  <div class="wn-hero">
    {WIN_ART}
    <div class="kicker">Window cleaning</div>
    <h1>The Window<br>Cleaners L.L.C.</h1>
    <div class="addr">{esc(addr)}</div>
    <div class="area">Salt Lake City, East Bench</div>
    <div class="wn-cta">{esc(cta)}</div>
  </div>
  <div class="wn-mid">
    <div class="wn-card"><h2>Your hours here</h2></div>
    <div class="wn-card"><h2>Find us</h2><p>{esc(addr)}</p></div>
  </div>
  <div class="wn-svc">
    <h2>Services</h2>
    <div class="wn-grid">
      <div class="wn-pill">Residential</div>
      <div class="wn-pill">Commercial</div>
      <div class="wn-pill">Interior</div>
      <div class="wn-pill">Exterior</div>
    </div>
  </div>
  <div class="wn-foot">{esc(addr)} · (801) 989-8669</div>
</div>
"""


# ---------------------------------------------------------------------------
# Dec 4 batch: four more homepage previews (top-10 leads #2, #4, #8, #10).
# Kept in separate fonts/jobs so the original six outputs are untouched.
# ---------------------------------------------------------------------------

NEW_FONTS = "\n".join(
    [
        font_face("Oswald", ("google", "Oswald", "Oswald-VariableFont_wght.ttf")),
        font_face("Work Sans", ("google", "Work Sans", "WorkSans-VariableFont_wght.ttf")),
        font_face("Bricolage Grotesque", ("google", "Bricolage Grotesque", "BricolageGrotesque-VariableFont_opsz,wdth,wght.ttf")),
        font_face("DM Sans", ("google", "DM Sans", "DMSans-VariableFont_opsz,wght.ttf")),
        font_face("Cormorant Garamond", ("google", "Cormorant Garamond", "CormorantGaramond-VariableFont_wght.ttf")),
        font_face("Cormorant Garamond", ("google", "Cormorant Garamond", "CormorantGaramond-Italic-VariableFont_wght.ttf"), style="italic"),
        font_face("Hanken Grotesk", ("google", "Hanken Grotesk", "HankenGrotesk-VariableFont_wght.ttf")),
        font_face("Zilla Slab", ("google", "Zilla Slab", "ZillaSlab-Medium.ttf"), "500"),
        font_face("Zilla Slab", ("google", "Zilla Slab", "ZillaSlab-Bold.ttf"), "700"),
        font_face("Instrument Sans", ("google", "Instrument Sans", "InstrumentSans-VariableFont_wdth,wght.ttf")),
    ]
)

# Shared skeleton for the four new pages (colors, fonts and art differ per business).
NEW_BASE_CSS = r"""
.nb{height:100%;position:relative;overflow:hidden;}
.nb-nav{display:flex;align-items:center;justify-content:space-between;}
.nb-hero{position:relative;overflow:hidden;}
.nb-art{position:absolute;}
.nb-cta{display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;}
.nb-mid{display:grid;}
.nb-svc-grid{display:grid;}
"""


def new_page(cfg: dict, mode: str) -> str:
    p = cfg["p"]
    addr = cfg["addr"]
    phone = cfg["phone"]
    pills = "".join(f'<div class="{p}-pill">{esc(s)}</div>' for s in cfg["services"])
    return f"""
<style>{NEW_BASE_CSS}{cfg["css"]}</style>
<div class="nb {p} {mode}">
  <div class="nb-nav {p}-nav">
    <div class="{p}-word">{esc(cfg["nav"])}</div>
    <div class="{p}-trade">{esc(cfg["trade"])}</div>
  </div>
  <div class="nb-hero {p}-hero">
    {cfg["art"]}
    <div class="{p}-kicker">{esc(cfg["trade"])}</div>
    <h1>{cfg["h1"]}</h1>
    <div class="{p}-rule"></div>
    <div class="{p}-addr">{esc(addr)}</div>
    <div class="nb-cta {p}-cta">Call {esc(phone)}</div>
  </div>
  <div class="nb-mid {p}-mid">
    <div class="{p}-card"><h2>Your hours here</h2></div>
    <div class="{p}-card"><h2>Find us</h2><p>{esc(addr)}</p></div>
  </div>
  <div class="{p}-svc">
    <h2>Services</h2>
    <div class="nb-svc-grid {p}-grid">{pills}</div>
  </div>
  <div class="{p}-foot">{esc(addr)} · {esc(phone)}</div>
</div>
"""


# 7. Addictive Behavior Motor Works -- asphalt black + signal orange, condensed display
ABM_CSS = r"""
.abm{--ink:#101213;--steel:#1E2326;--chrome:#C9CED1;--orange:#F26B1D;--bone:#ECE8E1;--muted:#8D969B;
  font-family:'Work Sans',sans-serif;color:var(--bone);background:var(--ink);}
.abm h1,.abm h2,.abm .abm-word{font-family:'Oswald',sans-serif;font-weight:700;text-transform:uppercase;}
.abm-nav{background:var(--steel);border-bottom:4px solid var(--orange);}
.abm-word{letter-spacing:0.1em;}
.abm-trade{color:var(--chrome);text-transform:uppercase;letter-spacing:0.14em;font-weight:600;}
.abm-hero{background:linear-gradient(115deg,#101213 0%,#101213 55%,#181c1e 55%,#181c1e 100%);}
.abm-kicker{font-family:'Oswald',sans-serif;color:var(--orange);text-transform:uppercase;letter-spacing:0.16em;font-weight:500;}
.abm-hero h1{line-height:0.95;letter-spacing:0.02em;color:var(--bone);}
.abm-rule{height:6px;width:96px;background:var(--orange);margin-top:20px;transform:skewX(-24deg);}
.abm-addr{color:var(--chrome);margin-top:20px;}
.abm-cta{background:var(--orange);color:#101213;font-family:'Oswald',sans-serif;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;border-radius:3px;margin-top:28px;}
.abm-card{background:var(--steel);border-left:6px solid var(--orange);border-radius:3px;}
.abm-card h2{letter-spacing:0.08em;margin-bottom:8px;color:var(--bone);}
.abm-card p{color:var(--chrome);}
.abm-svc h2{letter-spacing:0.08em;color:var(--bone);}
.abm-pill{background:transparent;border:2px solid var(--chrome);color:var(--bone);font-family:'Oswald',sans-serif;font-weight:500;letter-spacing:0.1em;text-transform:uppercase;border-radius:3px;display:flex;align-items:center;}
.abm-foot{color:var(--muted);}

.m .abm-nav{padding:136px 48px 26px;}
.m .abm-word{font-size:30px;}
.m .abm-trade,.d .abm-trade{display:none;}
.m .abm-hero{padding:44px 48px 40px;}
.m .abm-kicker{font-size:26px;margin-bottom:14px;max-width:560px;}
.m .abm-hero h1{font-size:112px;max-width:9ch;}
.m .abm-addr{font-size:30px;}
.m .abm-cta{width:100%;height:92px;font-size:40px;}
.m .abm-art{width:330px;right:-6px;top:40px;opacity:0.95;}
.m .abm-mid{grid-template-columns:1fr;gap:18px;padding:0 48px;}
.m .abm-card{padding:28px 30px;}
.m .abm-card h2{font-size:32px;}.m .abm-card p{font-size:28px;}
.m .abm-svc{padding:34px 48px 0;}
.m .abm-svc h2{font-size:32px;margin-bottom:16px;}
.m .abm-grid{grid-template-columns:1fr 1fr;gap:14px;}
.m .abm-pill{font-size:30px;padding:28px 24px;}
.m .abm-foot{padding:34px 48px 0;font-size:22px;}

.d .abm-nav{height:68px;padding:0 72px;}
.d .abm-word{font-size:28px;}.d .abm-trade{font-size:16px;}
.d .abm-hero{padding:48px 72px 40px;min-height:430px;}
.d .abm-kicker{font-size:22px;margin-bottom:10px;}
.d .abm-hero h1{font-size:104px;max-width:12ch;}
.d .abm-addr{font-size:24px;}
.d .abm-cta{height:70px;padding:0 40px;font-size:30px;}
.d .abm-art{width:520px;right:80px;top:36px;}
.d .abm-mid{grid-template-columns:1fr 1fr;gap:24px;padding:0 72px;}
.d .abm-card{padding:26px 30px;}.d .abm-card h2{font-size:26px;}.d .abm-card p{font-size:22px;}
.d .abm-svc{padding:34px 72px 0;}
.d .abm-svc h2{font-size:26px;margin-bottom:16px;}
.d .abm-grid{grid-template-columns:repeat(4,1fr);gap:16px;}
.d .abm-pill{font-size:24px;padding:22px 22px;}
.d .abm-foot{padding:28px 72px 0;font-size:17px;}
"""

ABM_ART = """
<svg class="nb-art abm-art" viewBox="0 0 360 240" fill="none" aria-hidden="true">
  <circle cx="82" cy="170" r="58" stroke="#C9CED1" stroke-width="12"/>
  <circle cx="82" cy="170" r="14" fill="#F26B1D"/>
  <circle cx="278" cy="170" r="58" stroke="#C9CED1" stroke-width="12"/>
  <circle cx="278" cy="170" r="14" fill="#F26B1D"/>
  <path d="M82 170 L142 96 L226 96 L278 170" stroke="#ECE8E1" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M142 96 L160 170 L226 170" stroke="#8D969B" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>
  <rect x="150" y="62" width="76" height="28" rx="10" fill="#F26B1D"/>
  <path d="M226 96 L262 66 L300 66" stroke="#ECE8E1" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
"""

# 8. Hello!Bulk Markets -- oat + sage + terracotta, soft rounded, jars
HBM_CSS = r"""
.hbm{--oat:#F5EFE2;--sage:#7C9A7A;--deep:#2F4A3A;--clay:#C8643C;--cream:#FFFBF2;--muted:#5E6B5C;
  font-family:'DM Sans',sans-serif;color:var(--deep);background:var(--oat);}
.hbm h1,.hbm h2,.hbm .hbm-word{font-family:'Bricolage Grotesque',sans-serif;font-weight:700;letter-spacing:-0.01em;}
.hbm-nav{background:var(--deep);color:var(--oat);}
.hbm-word{}
.hbm-trade{color:#BCD2B6;font-weight:600;letter-spacing:0.04em;}
.hbm-hero{background:var(--oat);}
.hbm-kicker{display:inline-block;background:var(--sage);color:#fff;font-weight:700;letter-spacing:0.04em;border-radius:999px;}
.hbm-hero h1{line-height:0.98;color:var(--deep);}
.hbm-rule{height:8px;width:72px;background:var(--clay);border-radius:8px;margin-top:20px;}
.hbm-addr{color:var(--muted);margin-top:20px;}
.hbm-cta{background:var(--clay);color:#fff;font-family:'Bricolage Grotesque',sans-serif;font-weight:700;border-radius:999px;margin-top:28px;}
.hbm-card{background:var(--cream);border:2px solid #DDD3BD;border-radius:28px;}
.hbm-card h2{margin-bottom:8px;}
.hbm-card p{color:var(--muted);}
.hbm-svc h2{}
.hbm-pill{background:var(--sage);color:#fff;font-weight:700;border-radius:999px;display:flex;align-items:center;justify-content:center;text-align:center;}
.hbm-pill:nth-child(2){background:var(--clay);}
.hbm-pill:nth-child(3){background:var(--deep);}
.hbm-foot{color:var(--muted);}

.m .hbm-nav{padding:136px 48px 26px;}
.m .hbm-word{font-size:32px;}
.m .hbm-trade,.d .hbm-trade{display:none;}
.m .hbm-hero{padding:40px 48px 40px;}
.m .hbm-kicker{font-size:24px;padding:10px 24px;margin-bottom:22px;}
.m .hbm-hero h1{font-size:110px;max-width:6.4ch;}
.m .hbm-addr{font-size:30px;}
.m .hbm-cta{width:100%;height:92px;font-size:38px;}
.m .hbm-art{width:340px;right:0;top:30px;}
.m .hbm-mid{grid-template-columns:1fr;gap:18px;padding:0 48px;}
.m .hbm-card{padding:28px 32px;}
.m .hbm-card h2{font-size:34px;}.m .hbm-card p{font-size:28px;}
.m .hbm-svc{padding:34px 48px 0;}
.m .hbm-svc h2{font-size:34px;margin-bottom:16px;}
.m .hbm-grid{grid-template-columns:1fr 1fr;gap:14px;}
.m .hbm-pill{font-size:28px;padding:28px 20px;}
.m .hbm-foot{padding:34px 48px 0;font-size:22px;}

.d .hbm-nav{height:68px;padding:0 72px;}
.d .hbm-word{font-size:28px;}.d .hbm-trade{font-size:16px;}
.d .hbm-hero{padding:48px 72px 40px;min-height:430px;}
.d .hbm-kicker{font-size:18px;padding:8px 20px;margin-bottom:18px;}
.d .hbm-hero h1{font-size:100px;max-width:10ch;}
.d .hbm-addr{font-size:24px;}
.d .hbm-cta{height:70px;padding:0 44px;font-size:28px;}
.d .hbm-art{width:520px;right:90px;top:30px;}
.d .hbm-mid{grid-template-columns:1fr 1fr;gap:24px;padding:0 72px;}
.d .hbm-card{padding:26px 32px;}.d .hbm-card h2{font-size:26px;}.d .hbm-card p{font-size:22px;}
.d .hbm-svc{padding:34px 72px 0;}
.d .hbm-svc h2{font-size:26px;margin-bottom:16px;}
.d .hbm-grid{grid-template-columns:repeat(4,1fr);gap:16px;}
.d .hbm-pill{font-size:22px;padding:22px 16px;}
.d .hbm-foot{padding:28px 72px 0;font-size:17px;}
"""

HBM_ART = """
<svg class="nb-art hbm-art" viewBox="0 0 340 260" fill="none" aria-hidden="true">
  <rect x="20" y="70" width="86" height="150" rx="18" fill="#FFFBF2" stroke="#2F4A3A" stroke-width="8"/>
  <rect x="30" y="46" width="66" height="26" rx="8" fill="#2F4A3A"/>
  <rect x="34" y="150" width="58" height="56" rx="8" fill="#7C9A7A"/>
  <rect x="126" y="40" width="96" height="180" rx="20" fill="#FFFBF2" stroke="#2F4A3A" stroke-width="8"/>
  <rect x="136" y="14" width="76" height="28" rx="8" fill="#C8643C"/>
  <rect x="140" y="120" width="68" height="86" rx="10" fill="#C8643C" opacity="0.85"/>
  <rect x="244" y="90" width="76" height="130" rx="16" fill="#FFFBF2" stroke="#2F4A3A" stroke-width="8"/>
  <rect x="252" y="66" width="60" height="26" rx="8" fill="#2F4A3A"/>
  <rect x="256" y="156" width="52" height="50" rx="8" fill="#7C9A7A"/>
  <path d="M10 228 H330" stroke="#2F4A3A" stroke-width="8" stroke-linecap="round"/>
</svg>
"""

# 9. Belle's Furniture Design & Upholstery -- deep green, blush and brass, soft serif
BEL_CSS = r"""
.bel{--green:#21453E;--blush:#F2E3DA;--rose:#D9A89A;--brass:#B8924A;--cream:#FAF4EE;--ink:#2A2523;--muted:#6B5F58;
  font-family:'Hanken Grotesk',sans-serif;color:var(--ink);background:var(--cream);}
.bel h1,.bel h2,.bel .bel-word{font-family:'Cormorant Garamond',serif;font-weight:600;}
.bel-nav{background:var(--cream);border-bottom:2px solid var(--brass);}
.bel-word{color:var(--green);font-style:italic;}
.bel-trade{color:var(--brass);text-transform:uppercase;letter-spacing:0.18em;font-weight:600;}
.bel-hero{background:var(--blush);}
.bel-kicker{color:var(--green);text-transform:uppercase;letter-spacing:0.2em;font-weight:700;}
.bel-hero h1{line-height:0.95;color:var(--green);}
.bel-rule{height:3px;width:90px;background:var(--brass);margin-top:20px;}
.bel-addr{color:var(--muted);margin-top:20px;}
.bel-cta{background:var(--green);color:var(--cream);font-weight:700;letter-spacing:0.04em;border-radius:40px;margin-top:28px;}
.bel-card{background:#fff;border:1.5px solid var(--rose);border-radius:20px;}
.bel-card h2{color:var(--green);margin-bottom:8px;}
.bel-card p{color:var(--muted);}
.bel-svc h2{color:var(--green);}
.bel-pill{background:var(--green);color:var(--cream);font-weight:600;letter-spacing:0.03em;border-radius:14px;display:flex;align-items:center;justify-content:center;text-align:center;border-bottom:5px solid var(--brass);}
.bel-foot{color:var(--muted);}

.m .bel-nav{padding:136px 48px 24px;}
.m .bel-word{font-size:36px;line-height:1;}
.m .bel-trade,.d .bel-trade{display:none;}
.m .bel-hero{padding:40px 48px 44px;}
.m .bel-kicker{font-size:22px;margin-bottom:14px;}
.m .bel-hero h1{font-size:96px;max-width:7.5ch;}
.m .bel-addr{font-size:30px;}
.m .bel-cta{width:100%;height:90px;font-size:34px;}
.m .bel-art{width:310px;right:10px;top:60px;}
.m .bel-mid{grid-template-columns:1fr;gap:18px;padding:30px 48px 0;}
.m .bel-card{padding:28px 32px;}
.m .bel-card h2{font-size:42px;}.m .bel-card p{font-size:28px;}
.m .bel-svc{padding:34px 48px 0;}
.m .bel-svc h2{font-size:42px;margin-bottom:14px;}
.m .bel-grid{grid-template-columns:1fr 1fr;gap:14px;}
.m .bel-pill{font-size:28px;padding:30px 18px;}
.m .bel-foot{padding:34px 48px 0;font-size:22px;}

.d .bel-nav{height:68px;padding:0 72px;}
.d .bel-word{font-size:32px;}.d .bel-trade{font-size:15px;}
.d .bel-hero{padding:44px 72px 40px;min-height:430px;}
.d .bel-kicker{font-size:18px;margin-bottom:10px;}
.d .bel-hero h1{font-size:92px;max-width:11ch;}
.d .bel-addr{font-size:24px;}
.d .bel-cta{height:68px;padding:0 44px;font-size:26px;}
.d .bel-art{width:460px;right:100px;top:44px;}
.d .bel-mid{grid-template-columns:1fr 1fr;gap:24px;padding:30px 72px 0;}
.d .bel-card{padding:26px 32px;}.d .bel-card h2{font-size:34px;}.d .bel-card p{font-size:22px;}
.d .bel-svc{padding:30px 72px 0;}
.d .bel-svc h2{font-size:34px;margin-bottom:14px;}
.d .bel-grid{grid-template-columns:repeat(4,1fr);gap:16px;}
.d .bel-pill{font-size:22px;padding:22px 16px;}
.d .bel-foot{padding:28px 72px 0;font-size:17px;}
"""

BEL_ART = """
<svg class="nb-art bel-art" viewBox="0 0 320 260" fill="none" aria-hidden="true">
  <rect x="60" y="20" width="200" height="120" rx="44" fill="#21453E"/>
  <rect x="84" y="46" width="152" height="94" rx="30" fill="#2F5C53"/>
  <rect x="20" y="104" width="64" height="104" rx="26" fill="#D9A89A"/>
  <rect x="236" y="104" width="64" height="104" rx="26" fill="#D9A89A"/>
  <rect x="64" y="132" width="192" height="74" rx="22" fill="#B8924A"/>
  <rect x="82" y="206" width="14" height="36" rx="4" fill="#2A2523"/>
  <rect x="224" y="206" width="14" height="36" rx="4" fill="#2A2523"/>
  <circle cx="160" cy="96" r="5" fill="#B8924A"/><circle cx="130" cy="86" r="5" fill="#B8924A"/><circle cx="190" cy="86" r="5" fill="#B8924A"/>
</svg>
"""

# 10. Homewood Creations -- walnut + warm white + slate blue, slab serif, cabinet fronts
HWC_CSS = r"""
.hwc{--wal:#6B4A33;--oak:#C9A27A;--white:#F7F3EC;--slate:#34475A;--paper:#EAE2D5;--muted:#6A6258;--ink:#25201B;
  font-family:'Instrument Sans',sans-serif;color:var(--ink);background:var(--white);}
.hwc h1,.hwc h2,.hwc .hwc-word{font-family:'Zilla Slab',serif;font-weight:700;}
.hwc-nav{background:var(--wal);color:var(--white);}
.hwc-word{letter-spacing:0.02em;}
.hwc-trade{color:var(--oak);text-transform:uppercase;letter-spacing:0.16em;font-weight:600;}
.hwc-hero{background:var(--white);border-bottom:2px solid var(--paper);}
.hwc-kicker{color:var(--slate);text-transform:uppercase;letter-spacing:0.18em;font-weight:700;}
.hwc-hero h1{line-height:0.96;color:var(--wal);}
.hwc-rule{height:5px;width:84px;background:var(--slate);margin-top:20px;}
.hwc-addr{color:var(--muted);margin-top:20px;}
.hwc-cta{background:var(--slate);color:#fff;font-family:'Zilla Slab',serif;font-weight:700;letter-spacing:0.02em;border-radius:4px;margin-top:28px;}
.hwc-card{background:var(--paper);border-radius:4px;border-top:5px solid var(--wal);}
.hwc-card h2{color:var(--wal);margin-bottom:8px;}
.hwc-card p{color:var(--muted);}
.hwc-svc h2{color:var(--wal);}
.hwc-pill{background:var(--slate);color:var(--white);font-family:'Zilla Slab',serif;font-weight:500;letter-spacing:0.03em;border-radius:4px;display:flex;align-items:center;border-left:8px solid var(--oak);}
.hwc-foot{color:var(--muted);}

.m .hwc-nav{padding:136px 48px 26px;}
.m .hwc-word{font-size:34px;}
.m .hwc-trade,.d .hwc-trade{display:none;}
.m .hwc-hero{padding:44px 48px 44px;}
.m .hwc-kicker{font-size:22px;margin-bottom:14px;}
.m .hwc-hero h1{font-size:112px;max-width:7ch;}
.m .hwc-addr{font-size:30px;}
.m .hwc-cta{width:100%;height:90px;font-size:38px;}
.m .hwc-art{width:300px;right:30px;top:50px;}
.m .hwc-mid{grid-template-columns:1fr;gap:18px;padding:30px 48px 0;}
.m .hwc-card{padding:28px 32px;}
.m .hwc-card h2{font-size:38px;}.m .hwc-card p{font-size:28px;}
.m .hwc-svc{padding:34px 48px 0;}
.m .hwc-svc h2{font-size:38px;margin-bottom:14px;}
.m .hwc-grid{grid-template-columns:1fr 1fr;gap:14px;}
.m .hwc-pill{font-size:30px;padding:28px 22px;}
.m .hwc-foot{padding:34px 48px 0;font-size:22px;}

.d .hwc-nav{height:68px;padding:0 72px;}
.d .hwc-word{font-size:30px;}.d .hwc-trade{font-size:15px;}
.d .hwc-hero{padding:44px 72px 40px;min-height:430px;}
.d .hwc-kicker{font-size:18px;margin-bottom:10px;}
.d .hwc-hero h1{font-size:104px;max-width:9ch;}
.d .hwc-addr{font-size:24px;}
.d .hwc-cta{height:68px;padding:0 44px;font-size:28px;}
.d .hwc-art{width:440px;right:110px;top:40px;}
.d .hwc-mid{grid-template-columns:1fr 1fr;gap:24px;padding:30px 72px 0;}
.d .hwc-card{padding:26px 32px;}.d .hwc-card h2{font-size:30px;}.d .hwc-card p{font-size:22px;}
.d .hwc-svc{padding:30px 72px 0;}
.d .hwc-svc h2{font-size:30px;margin-bottom:14px;}
.d .hwc-grid{grid-template-columns:repeat(4,1fr);gap:16px;}
.d .hwc-pill{font-size:24px;padding:22px 20px;}
.d .hwc-foot{padding:28px 72px 0;font-size:17px;}
"""

HWC_ART = """
<svg class="nb-art hwc-art" viewBox="0 0 320 280" fill="none" aria-hidden="true">
  <rect x="10" y="10" width="300" height="130" rx="6" fill="#EAE2D5" stroke="#6B4A33" stroke-width="8"/>
  <rect x="24" y="24" width="84" height="102" rx="3" fill="#C9A27A"/>
  <rect x="118" y="24" width="84" height="102" rx="3" fill="#C9A27A"/>
  <rect x="212" y="24" width="84" height="102" rx="3" fill="#34475A"/>
  <circle cx="96" cy="76" r="6" fill="#6B4A33"/><circle cx="130" cy="76" r="6" fill="#6B4A33"/><circle cx="224" cy="76" r="6" fill="#EAE2D5"/>
  <rect x="10" y="156" width="300" height="114" rx="6" fill="#EAE2D5" stroke="#6B4A33" stroke-width="8"/>
  <rect x="24" y="170" width="272" height="40" rx="3" fill="#6B4A33"/>
  <rect x="24" y="218" width="272" height="40" rx="3" fill="#C9A27A"/>
  <rect x="140" y="184" width="40" height="8" rx="4" fill="#EAE2D5"/><rect x="140" y="232" width="40" height="8" rx="4" fill="#6B4A33"/>
</svg>
"""

NEW_JOBS = [
    {
        "slug": "addictive-behavior-motor-works",
        "tab": "Addictive Behavior Motor Works",
        "status": "light",
        "home": "light",
        "cfg": {
            "p": "abm", "css": ABM_CSS, "art": ABM_ART,
            "nav": "Addictive Behavior Motor Works",
            "h1": "Addictive<br>Behavior<br>Motor Works",
            "trade": "Motorcycle / powersports sales & repair",
            "addr": "454 S 500 W, Salt Lake City, UT 84101",
            "phone": "(801) 839-3999",
            "services": ["Sales", "Service & repair", "Parts & accessories", "Tires"],
        },
    },
    {
        "slug": "hello-bulk-markets",
        "tab": "Hello!Bulk Markets",
        "status": "light",
        "home": "light",
        "cfg": {
            "p": "hbm", "css": HBM_CSS, "art": HBM_ART,
            "nav": "Hello!Bulk Markets",
            "h1": "Hello!Bulk<br>Markets",
            "trade": "Zero-waste refill shop",
            "addr": "1185 S 300 W, Salt Lake City, UT 84101",
            "phone": "(385) 775-4191",
            "services": ["Pantry refills", "Household refills", "Personal care", "Containers"],
        },
    },
    {
        "slug": "belles-furniture-design-upholstery",
        "tab": "Belle’s Furniture Design & Upholstery",
        "status": "dark",
        "home": "dark",
        "cfg": {
            "p": "bel", "css": BEL_CSS, "art": BEL_ART,
            "nav": "Belle’s Furniture Design & Upholstery",
            "h1": "Belle’s Furniture<br>Design &amp;<br>Upholstery",
            "trade": "Upholstery shop",
            "addr": "4719 Dorilee Dr, West Jordan, UT 84088",
            "phone": "(801) 282-6717",
            "services": ["Chairs", "Sofas", "Cushions", "Repairs"],
        },
    },
    {
        "slug": "homewood-creations",
        "tab": "Homewood Creations",
        "status": "light",
        "home": "light",
        "cfg": {
            "p": "hwc", "css": HWC_CSS, "art": HWC_ART,
            "nav": "Homewood Creations",
            "h1": "Homewood<br>Creations",
            "trade": "Custom cabinets",
            "addr": "1837 S 3230 W, Salt Lake City, UT 84104",
            "phone": "(801) 410-8116",
            "services": ["Kitchen cabinets", "Bath vanities", "Built-ins", "Storage"],
        },
    },
]

# ---------------------------------------------------------------------------
# Jobs
# ---------------------------------------------------------------------------

JOBS = [
    {
        "slug": "chucks-service-center",
        "tab": "Chuck’s Service Center",
        "status": "light",
        "home": "dark",
        "page": chuck_page,
    },
    {
        "slug": "good-food-gluten-free-bakery",
        "tab": "Good Food Gluten Free Bakery",
        "status": "dark",
        "home": "dark",
        "page": bakery_page,
    },
    {
        "slug": "top-stop-automotive",
        "tab": "Top Stop Automotive",
        "status": "light",
        "home": "dark",
        "page": topstop_page,
    },
    {
        "slug": "next-level-mechanical-kustomz",
        "tab": "Next Level Mechanical & Kustomz",
        "status": "light",
        "home": "light",
        "page": nextlevel_page,
    },
    {
        "slug": "v-and-l-auto-services",
        "tab": "V & L Auto Services & Repair",
        "status": "light",
        "home": "dark",
        "page": vandl_page,
    },
    {
        "slug": "the-window-cleaners",
        "tab": "The Window Cleaners L.L.C.",
        "status": "dark",
        "home": "dark",
        "page": window_page,
    },
]


def write_html(only: str = "all") -> list[tuple[Path, tuple[int, int], Path]]:
    """only: "all" (original six + Dec 4 four), "orig" (six), or "new" (four)."""
    SRC.mkdir(parents=True, exist_ok=True)
    jobs = []
    entries = []
    if only in ("all", "orig"):
        entries += [(biz, False) for biz in JOBS]
    if only in ("all", "new"):
        entries += [(biz, True) for biz in NEW_JOBS]
    for biz, is_new in entries:
        slug = biz["slug"]
        out_dir = ROOT / slug
        out_dir.mkdir(parents=True, exist_ok=True)

        mobile_html = SRC / f"{slug}-mobile.html"
        desktop_html = SRC / f"{slug}-desktop.html"
        if is_new:
            xf = "\n" + NEW_FONTS
            m_inner = new_page(biz["cfg"], "m")
            d_inner = new_page(biz["cfg"], "d")
        else:
            xf = ""
            m_inner = biz["page"]("m")
            d_inner = biz["page"]("d")
        mobile_html.write_text(wrap_mobile(m_inner, biz["status"], biz["tab"], biz.get("home", "dark"), xf), encoding="utf-8")
        desktop_html.write_text(wrap_desktop(d_inner, biz["tab"], xf), encoding="utf-8")

        jobs.append((mobile_html, MOBILE, out_dir / "mobile-9x16.png"))
        jobs.append((desktop_html, DESKTOP, out_dir / "desktop-16x10.png"))
    return jobs


def render(html: Path, size: tuple[int, int], dest: Path) -> None:
    w, h = size
    cmd = [
        "google-chrome",
        "--headless=new",
        "--disable-gpu",
        "--no-sandbox",
        "--hide-scrollbars",
        "--disable-extensions",
        "--force-device-scale-factor=1",
        "--force-color-profile=srgb",
        f"--window-size={w},{h}",
        f"--screenshot={dest}",
        "--virtual-time-budget=8000",
        html.resolve().as_uri(),
    ]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        print(r.stdout)
        print(r.stderr)
        raise RuntimeError(f"Chrome failed for {html} (exit {r.returncode})")
    im = Image.open(dest)
    if im.size != size:
        # Crop or pad to exact size rather than stretch.
        canvas = Image.new("RGB", size, (0, 0, 0) if size == MOBILE else (216, 216, 220))
        canvas.paste(im, (0, 0))
        if im.size[0] >= size[0] and im.size[1] >= size[1]:
            im.crop((0, 0, size[0], size[1])).save(dest, "PNG")
        else:
            canvas.paste(im, (0, 0))
            canvas.save(dest, "PNG")
            im = Image.open(dest)
        im = Image.open(dest)
    print(f"OK {dest.relative_to(ROOT)}  {im.size}  {dest.stat().st_size//1024} KB")


def main() -> int:
    only = "all"
    if "--only" in sys.argv:
        only = sys.argv[sys.argv.index("--only") + 1]
    jobs = write_html(only)
    for html, size, dest in jobs:
        render(html, size, dest)
    return 0


if __name__ == "__main__":
    sys.exit(main())
