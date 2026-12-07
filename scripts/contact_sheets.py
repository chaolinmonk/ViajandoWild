#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Construye hojas de contacto (contact sheets) de las imágenes descargadas,
agrupadas por página de origen, con etiqueta de nombre en cada miniatura."""
import csv
import math
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG_DIR = os.path.join(ROOT, "_scrape", "imgs")
OUT_DIR = os.path.join(ROOT, "_scrape", "sheets")
os.makedirs(OUT_DIR, exist_ok=True)

COLS, ROWS = 6, 5
TW, TH = 300, 210
LABEL_H = 22

inv = list(csv.DictReader(open(os.path.join(ROOT, "_scrape", "inventory.csv"), encoding="utf-8-sig")))

# grupo por página
groups = {}
seen = set()
for r in inv:
    name = r.get("nombre_local") or ""
    page = (r.get("pagina_origen") or "").replace("viajandowild.cl/", "")
    if not name or name in seen:
        continue
    if not os.path.exists(os.path.join(IMG_DIR, name)):
        continue
    seen.add(name)
    groups.setdefault(page, []).append(name)

try:
    font = ImageFont.truetype("arial.ttf", 14)
except Exception:
    font = ImageFont.load_default()


def build_sheet(items, out_path, title):
    per = COLS * ROWS
    pages = math.ceil(len(items) / per)
    for p in range(pages):
        chunk = items[p * per:(p + 1) * per]
        sheet = Image.new("RGB", (COLS * TW, ROWS * (TH + LABEL_H)), (20, 24, 20))
        draw = ImageDraw.Draw(sheet)
        for i, name in enumerate(chunk):
            col, row = i % COLS, i // COLS
            x, y = col * TW, row * (TH + LABEL_H)
            try:
                with Image.open(os.path.join(IMG_DIR, name)) as im:
                    im = im.convert("RGB")
                    im.thumbnail((TW - 8, TH - 8))
                    sheet.paste(im, (x + (TW - im.width) // 2, y + (TH - im.height) // 2))
            except Exception:
                draw.rectangle([x, y, x + TW, y + TH], fill=(60, 30, 30))
            draw.text((x + 6, y + TH + 3), name[:38], fill=(230, 230, 220), font=font)
        suffix = "" if pages == 1 else f"_{p+1}"
        path = os.path.join(OUT_DIR, f"{out_path}{suffix}.png")
        sheet.save(path)
        print("hoja:", path, f"({len(chunk)} imgs)")


def pick(page_prefix, limit=None):
    for page, names in sorted(groups.items()):
        if page.startswith(page_prefix):
            yield page, (names[:limit] if limit else names)


# Grupos de interés
custom = [
    ("wildlife", ["polepoletours/wildlife.htm"], None),
    ("photos", ["photos/"], None),
    ("sa_destinos", ["polepoletours/kruger", "polepoletours/peninsula", "polepoletours/gardenroute",
                     "polepoletours/panorama", "polepoletours/cederberge", "polepoletours/winelands",
                     "polepoletours/hermanus", "polepoletours/cultures", "polepoletours/things",
                     "polepoletours/gallery", "polepoletours/mandela"], None),
    ("africa_otras", ["polepoletours/tanzania", "polepoletours/kenya", "polepoletours/botswana",
                      "polepoletours/namibia", "polepoletours/zambezi", "polepoletours/flowers",
                      "polepoletours/southernafrica", "polepoletours/16days", "polepoletours/tours",
                      "polepoletours/big5"], None),
    ("guia_y_home", ["polepoletours/theguide", "polepoletours/aboutus", "polepoletours/index",
                     "index.htm"], None),
    ("resto_paginas", ["polepoletours/cities", "polepoletours/parks", "polepoletours/history",
                       "polepoletours/itinerar", "polepoletours/news", "polepoletours/sathings",
                       "polepoletours/contactus", "polepoletours/toursoverseas",
                       "polepoletours/stories", "polepoletours/wildlifeauto",
                       "polepoletours/default"], None),
    ("sa_rutas", ["polepoletours/16days", "polepoletours/southernafrica", "polepoletours/tours.htm",
                  "polepoletours/big5", "polepoletours/flowers"], None),
]

for label, prefixes, limit in custom:
    items = []
    for page, names in sorted(groups.items()):
        if any(page.startswith(p) for p in prefixes):
            items.extend(names)
    # dedupe preservando orden
    out, seen2 = [], set()
    for n in items:
        if n not in seen2:
            seen2.add(n)
            out.append(n)
    if out:
        build_sheet(out, label, label)

print("\ngrupos:")
for page, names in sorted(groups.items()):
    print(" %-50s %d" % (page, len(names)))
