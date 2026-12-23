#!/usr/bin/env python3
"""Turn a white-particles-on-black TouchDesigner render into the site's
black-particles-on-paper page background.

Source posters (in the TouchDesigner project) -> page:
    postershit.7.jpg   -> about
    postershit.8.jpg   -> contact
    postershit.10.jpg  -> work

Usage:
    python3 scripts/invert-backgrounds.py SOURCE.jpg DEST.jpg [--page about|contact|work]

Requires Pillow + numpy (`pip install pillow numpy`).
The output is 1080x1350, matching the source render's 4:5 aspect.
"""
import argparse
import os

import numpy as np
from PIL import Image

PAPER = np.array([0xF2, 0xF2, 0xEE], dtype=np.float32)  # --paper
INK = np.array([0x14, 0x14, 0x13], dtype=np.float32)     # --ink

# lo: luminance treated as pure paper (below = no particle)
# hi: luminance mapped to full ink density
# gamma: mid-tone shaping; strength: overall ink cap (1 = full black)
PRESETS = {
    "about": dict(lo=20.0, hi=200.0, gamma=1.05, strength=1.00),
    "contact": dict(lo=26.0, hi=205.0, gamma=1.15, strength=0.95),
    "work": dict(lo=24.0, hi=205.0, gamma=1.10, strength=1.00),
}


def invert(src: str, dst: str, preset: dict) -> None:
    rgb = np.asarray(Image.open(src).convert("RGB")).astype(np.float32)
    lum = rgb @ np.array([0.299, 0.587, 0.114], dtype=np.float32)
    alpha = np.clip((lum - preset["lo"]) / (preset["hi"] - preset["lo"]), 0.0, 1.0)
    alpha = (alpha ** preset["gamma"]) * preset["strength"]
    out = PAPER[None, None, :] * (1.0 - alpha[..., None]) + INK[None, None, :] * alpha[..., None]
    out = np.clip(out + 0.5, 0, 255).astype(np.uint8)
    os.makedirs(os.path.dirname(os.path.abspath(dst)), exist_ok=True)
    Image.fromarray(out, "RGB").save(
        dst, "JPEG", quality=86, optimize=True, progressive=True, subsampling=0
    )


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("source")
    ap.add_argument("dest")
    ap.add_argument("--page", choices=PRESETS, default="about")
    args = ap.parse_args()
    invert(args.source, args.dest, PRESETS[args.page])
    print(f"wrote {args.dest}")
