"""يجمع قطع الصفحة (من scripts/pdf-flow.mjs) في صفحة PDF واحدة طويلة.

الاستخدام: py scripts/pdf-stitch.py <مجلد القطع> <ملف PDF الناتج>
تُصغَّر وحدة الصفحة (لا الصورة) حتى يبقى طولها ضمن حد قارئات PDF (200 بوصة = 14400 نقطة)،
والصور بدقتها المضاعفة كما هي.
"""
import json
import sys
from pathlib import Path

import pymupdf

src, out = Path(sys.argv[1]), sys.argv[2]
info = json.loads((src / "tiles.json").read_text(encoding="utf-8"))
W, H = info["width"], info["height"]
k = min(0.75, 14000 / H)  # نقطة لكل بكسل
doc = pymupdf.open()
page = doc.new_page(width=W * k, height=H * k)
# القطع مرتبة من الأعلى؛ كل قطعة أطول قليلًا من مسافتها فتغطي حد التي تليها (لا خطوط فاصلة)
for t in info["tiles"]:
    rect = pymupdf.Rect(0, t["y"] * k, W * k, (t["y"] + t["h"]) * k)
    page.insert_image(rect, filename=str(Path(t["file"])), keep_proportion=False)
doc.save(out, deflate=True, garbage=3)
print(f"PDF: {out}  page {W * k:.0f} x {H * k:.0f} pt, {len(info['tiles'])} tiles")
