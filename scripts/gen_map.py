#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Genera src/lib/geo.ts a partir de datos GeoJSON de fronteras (johan/world.geo.json,
derivado de Natural Earth, dominio público). Proyección equirectangular simple."""

import json
import math
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# viewBox fijo
W, H = 1000.0, 900.0
# Encuadre geográfico (sur de Africa)
LNG0, LNG1 = 16.0, 33.5
LAT_NORTH, LAT_SOUTH = -22.0, -35.5   # encuadre geográfico del sur de África
LAT_REF = -29.0


def project(lng, lat):
    x = (lng - LNG0) / (LNG1 - LNG0) * W
    y = (lat - LAT_NORTH) / (LAT_SOUTH - LAT_NORTH) * H
    return x, y


def ring_to_path(ring):
    pts = []
    for lng, lat in ring:
        x, y = project(lng, lat)
        pts.append(f"{x:.1f} {y:.1f}")
    return "M " + " L ".join(pts) + " Z"


def load_polygon(path):
    with open(path, encoding="utf-8") as f:
        data = json.load(f)
    geom = data["features"][0]["geometry"]
    if geom["type"] == "Polygon":
        return [geom["coordinates"][0]]
    if geom["type"] == "MultiPolygon":
        return [poly[0] for poly in geom["coordinates"]]
    return []


def main():
    zaf = load_polygon(os.path.join(ROOT, "_geo", "ZAF.geo.json"))
    lso = load_polygon(os.path.join(ROOT, "_geo", "LSO.geo.json"))

    zaf_paths = [ring_to_path(r) for r in zaf]
    lso_paths = [ring_to_path(r) for r in lso]

    out = f"""// Generado por scripts/gen_map.py — fronteras: johan/world.geo.json (Natural Earth, dominio público).
// Proyección equirectangular sencilla para el mapa ilustrativo del recorrido.

export const MAP_VIEWBOX = "0 0 {W:.0f} {H:.0f}";

export const SOUTH_AFRICA_PATHS: string[] = {json.dumps(zaf_paths)};

export const LESOTHO_PATHS: string[] = {json.dumps(lso_paths)};

const LNG0 = {LNG0};
const LNG1 = {LNG1};
const LAT_TOP = {LAT_NORTH};
const LAT_BOTTOM = {LAT_SOUTH};

/** Convierte coordenadas geográficas reales a puntos del SVG. */
export function projectPoint(lng: number, lat: number): {{ x: number; y: number }} {{
  const x = ((lng - LNG0) / (LNG1 - LNG0)) * {W:.0f};
  const y = ((lat - LAT_TOP) / (LAT_BOTTOM - LAT_TOP)) * {H:.0f};
  return {{ x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 }};
}}
"""
    dest = os.path.join(ROOT, "src", "lib", "geo.ts")
    with open(dest, "w", encoding="utf-8") as f:
        f.write(out)
    print("escrito:", dest)

    # vista previa de coordenadas proyectadas de las paradas
    stops = [
        ("Ciudad del Cabo", 18.4241, -33.9249),
        ("Oudtshoorn", 22.2000, -33.6000),
        ("Knysna", 23.0472, -34.0363),
        ("Kruger", 31.7900, -24.6760),
        ("Graskop", 30.6700, -24.9290),
        ("Johannesburgo", 28.0473, -26.2041),
    ]
    for n, lng, lat in stops:
        print(n, project(lng, lat))


if __name__ == "__main__":
    main()
