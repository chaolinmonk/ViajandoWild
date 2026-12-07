#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Reporta las imágenes descargadas con sus dimensiones y página de origen."""
import csv
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

rows = list(csv.DictReader(open(os.path.join(ROOT, "_scrape", "dims.csv"), encoding="utf-8-sig")))
inv = list(csv.DictReader(open(os.path.join(ROOT, "_scrape", "inventory.csv"), encoding="utf-8-sig")))
src = {}
for r in inv:
    n = r.get("nombre_local")
    if n:
        src.setdefault(n, r.get("pagina_origen", ""))

min_w = int(os.sys.argv[1]) if len(os.sys.argv) > 1 else 500
sel = [r for r in rows if int(r["w"]) >= min_w]
sel.sort(key=lambda r: -(int(r["w"]) * int(r["h"])))
print("imagenes >= %dpx ancho: %d" % (min_w, len(sel)))
for r in sel:
    origin = src.get(r["name"], "?").replace("viajandowild.cl/", "")
    print("%-34s %4sx%-4s %4sKB  %s" % (r["name"], r["w"], r["h"], int(r["size"]) // 1024, origin))
