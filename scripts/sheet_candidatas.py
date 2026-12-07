#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Hoja de contacto con las candidatas a portadas y fotos de destino."""
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG_DIR = os.path.join(ROOT, "_scrape", "imgs")
OUT = os.path.join(ROOT, "_scrape", "sheets")

NAMES = [
    # animales / safari (wildlife 680x480)
    "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15",
    "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28",
    "29", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "40",
    "41", "42", "43", "44", "45", "46", "47", "48", "49", "50", "51", "52", "53",
    # destinos
    "tourspage2", "tourspage3", "tourspage4", "tourspage6", "tourspage7",
    "tourspage8", "tourspage9", "tourspage10", "tourspage11", "tourspage12",
    "peninsula1", "peninsula2", "peninsula3", "peninsula4", "peninsula5",
    "peninsula6", "peninsula7", "peninsula8", "peninsula9", "peninsula10", "peninsula11",
    "gardenroute2", "gardenroute4", "gardenroute5", "gardenroute6", "gardenroute7",
    "gardenroute8", "gardenroute9", "gardenroute10", "gardenroute11",
    "gardenroute12", "gardenroute13",
    "panorama1", "panorama2", "panorama3", "panorama4", "panorama5",
    "panorama6", "panorama7",
    "kruger1", "kruger2", "kruger3", "kruger4", "kruger5", "kruger6", "kruger7",
    "kruger8", "kruger9", "kruger10", "kruger11", "kruger12", "kruger16", "kruger17",
    # rutas / 16 dias / big5 / galeria
    "16dayssouthafrica3", "16dayssouthafrica4", "16dayssouthafrica9",
    "16dayssouthafrica13", "16dayssouthafrica14", "16dayssouthafrica15",
    "16dayssouthafrica16", "16dayssouthafrica20", "16dayssouthafrica21",
    "16dayssouthafrica22", "16dayssouthafrica23", "16dayssouthafrica26",
    "16dayssouthafrica28", "16dayssouthafrica29",
    "big5page1", "big5page2", "big5page3", "big5page4", "big5page6",
    "big5page8", "big5page9", "big5page12",
    "gallery1", "gallery2", "gallery3", "gallery4", "gallery5", "gallery6",
    "gallery7", "gallery8", "gallery9", "gallery10", "gallery11", "gallery12",
    "gallery13", "gallery14", "gallery15", "gallery16", "gallery17",
    "gallery18", "gallery19",
    # guia / home / cultura / grandes
    "theguide1", "theguide2", "theguide3", "aboutus1", "aboutus2", "aboutus3",
    "aboutus4", "aboutus5", "mandela", "braai", "gatsby", "ndebele", "tswana",
    "afrikaans", "venda", "shisa_nyama", "samap3", "samap4", "tsonga",
    "PolePolemainlogo", "polepole", "marcosstories",
]

COLS, ROWS = 8, 7
TW, TH = 260, 185
LABEL_H = 20

try:
    font = ImageFont.truetype("arial.ttf", 13)
except Exception:
    font = ImageFont.load_default()

items = [n for n in NAMES if os.path.exists(os.path.join(IMG_DIR, n + ".jpg"))]
missing = [n for n in NAMES if not os.path.exists(os.path.join(IMG_DIR, n + ".jpg"))]
print("faltantes:", missing)

per = COLS * ROWS
pages = (len(items) + per - 1) // per
for p in range(pages):
    chunk = items[p * per:(p + 1) * per]
    sheet = Image.new("RGB", (COLS * TW, ROWS * (TH + LABEL_H)), (18, 22, 18))
    draw = ImageDraw.Draw(sheet)
    for i, name in enumerate(chunk):
        col, row = i % COLS, i // COLS
        x, y = col * TW, row * (TH + LABEL_H)
        try:
            with Image.open(os.path.join(IMG_DIR, name + ".jpg")) as im:
                im = im.convert("RGB")
                im.thumbnail((TW - 8, TH - 8))
                sheet.paste(im, (x + (TW - im.width) // 2, y + (TH - im.height) // 2))
        except Exception:
            draw.rectangle([x, y, x + TW, y + TH], fill=(70, 30, 30))
        draw.text((x + 6, y + TH + 2), name[:36], fill=(235, 235, 225), font=font)
    path = os.path.join(OUT, f"candidatas_{p+1}.png")
    sheet.save(path)
    print("hoja:", path, len(chunk))
