#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Copia y renombra las fotos elegidas a public/images/ segun un mapa explicito.

Fuentes:
  _scrape/imgs/   fotos descargadas del sitio anterior (fuente archivada)
  _excel_img/     imagenes incrustadas de la cotizacion (hoteles)
Verifica al final que todas las rutas referenciadas en data/*.json existan.
"""
import json
import os
import shutil
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRAPE = os.path.join(ROOT, "_scrape", "imgs")
EXCEL = os.path.join(ROOT, "_excel_img")
PUBLIC = os.path.join(ROOT, "public", "images")

# destino relativo a public/images  ->  archivo origen
MAP = {
    # ---------------------------------------------------------- portadas
    "hero/hero-savanna.jpg": "49.jpg",
    "hero/viajes-hero.jpg": "16dayssouthafrica23.jpg",
    "hero/og-cover.jpg": "20.jpg",
    "viajes/sud-africa-hero.jpg": "kruger3.jpg",

    # ---------------------------------------------------------- guia
    "guia/marcos-hero.jpg": "theguide3.jpg",
    "guia/marcos-1.jpg": "aboutus4.jpg",
    "guia/marcos-2.jpg": "theguide2.jpg",
    "guia/marcos-3.jpg": "aboutus1.jpg",

    # ---------------------------------------------------------- hoteles (Excel)
    "hoteles/cape-town-lodge.jpg": ("excel", 38),
    "hoteles/hlangana-lodge.jpg": ("excel", 41),
    "hoteles/knysna-log-inn.jpg": ("excel", 43),
    "hoteles/protea-kruger-gate.jpg": ("excel", 47),
    "hoteles/graskop-hotel.jpg": ("excel", 51),
    "hoteles/protea-balalaika.jpg": ("excel", 55),

    # ---------------------------------------------------------- dia 1
    "dias/dia-01.jpg": "tourspage8.jpg",
    "dias/dia-01a.jpg": "tourspage7.jpg",
    "dias/dia-01b.jpg": "tourspage9.jpg",
    # ---------------------------------------------------------- dia 2
    "dias/dia-02.jpg": "tourspage10.jpg",
    "dias/dia-02a.jpg": "tourspage11.jpg",
    "dias/dia-02b.jpg": "peninsula2.jpg",
    "dias/dia-02c.jpg": "tourspage6.jpg",
    # ---------------------------------------------------------- dia 3
    "dias/dia-03.jpg": "peninsula10.jpg",
    "dias/dia-03a.jpg": "peninsula11.jpg",
    "dias/dia-03b.jpg": "peninsula1.jpg",
    "dias/dia-03c.jpg": "peninsula7.jpg",
    # ---------------------------------------------------------- dia 4
    "dias/dia-04.jpg": "gardenroute10.jpg",
    "dias/dia-04a.jpg": "gardenroute2.jpg",
    "dias/dia-04b.jpg": "gardenroute4.jpg",
    # ---------------------------------------------------------- dia 5
    "dias/dia-05.jpg": "16dayssouthafrica16.jpg",
    "dias/dia-05a.jpg": "16dayssouthafrica15.jpg",
    "dias/dia-05b.jpg": "gardenroute5.jpg",
    "dias/dia-05c.jpg": "gardenroute7.jpg",
    # ---------------------------------------------------------- dia 6
    "dias/dia-06.jpg": "gardenroute9.jpg",
    "dias/dia-06a.jpg": "gardenroute6.jpg",
    "dias/dia-06b.jpg": "gardenroute12.jpg",
    # ---------------------------------------------------------- dia 7
    "dias/dia-07.jpg": "kruger7.jpg",
    "dias/dia-07a.jpg": "11.jpg",
    "dias/dia-07b.jpg": "16.jpg",
    "dias/dia-07c.jpg": "17.jpg",
    # ---------------------------------------------------------- dia 8
    "dias/dia-08.jpg": "20.jpg",
    "dias/dia-08a.jpg": "51.jpg",
    "dias/dia-08b.jpg": "47.jpg",
    "dias/dia-08c.jpg": "gallery15.jpg",
    # ---------------------------------------------------------- dia 9
    "dias/dia-09.jpg": "16dayssouthafrica23.jpg",
    "dias/dia-09a.jpg": "panorama6.jpg",
    "dias/dia-09b.jpg": "panorama2.jpg",
    "dias/dia-09c.jpg": "16dayssouthafrica21.jpg",
    # ---------------------------------------------------------- dia 10
    "dias/dia-10.jpg": "gardenroute8.jpg",
    # ---------------------------------------------------------- dia 11
    "dias/dia-11.jpg": "mandela.jpg",
    "dias/dia-11a.jpg": "aboutus3.jpg",
    # ---------------------------------------------------------- dia 12
    "dias/dia-12.jpg": "gallery19.jpg",
    "dias/dia-12a.jpg": "gallery4.jpg",

    # ---------------------------------------------------------- galeria
    "gallery/sud-africa-hero.jpg": "kruger3.jpg",
    "gallery/cape-town.jpg": "tourspage10.jpg",
    "gallery/cape-point.jpg": "peninsula10.jpg",
    "gallery/cango.jpg": "gardenroute10.jpg",
    "gallery/knysna.jpg": "16dayssouthafrica16.jpg",
    "gallery/tsitsikamma.jpg": "gardenroute9.jpg",
    "gallery/kruger.jpg": "48.jpg",
    "gallery/panorama.jpg": "16dayssouthafrica23.jpg",
    "gallery/johannesburg.jpg": "mandela.jpg",
    "gallery/soweto.jpg": "aboutus3.jpg",
    "gallery/elefante-sabana.jpg": "gallery16.jpg",
    "gallery/jirafa.jpg": "kruger10.jpg",
    "gallery/leopardo.jpg": "7.jpg",
    "gallery/rinoceronte.jpg": "40.jpg",
    "gallery/nus.jpg": "18.jpg",
    "gallery/pinguinos-boulders.jpg": "peninsula11.jpg",
    "gallery/avestruces.jpg": "1.jpg",
    "gallery/hipopotamo.jpg": "22.jpg",
    "gallery/cocodrilo.jpg": "23.jpg",
    "gallery/leonca.jpg": "5.jpg",
    "gallery/chita.jpg": "53.jpg",
    "gallery/babuinos.jpg": "3.jpg",
    "gallery/bueyes.jpg": "39.jpg",
    "gallery/aves-rivera.jpg": "12.jpg",
    "gallery/tortuga.jpg": "46.jpg",
    "gallery/karroo.jpg": "gallery5.jpg",
    "gallery/sendero-bosque.jpg": "gardenroute5.jpg",
    "gallery/puente-cajon.jpg": "gardenroute6.jpg",
    "gallery/costa-garden-route.jpg": "gardenroute7.jpg",
    "gallery/hout-bay.jpg": "peninsula5.jpg",
    "gallery/chapeau-coast.jpg": "peninsula1.jpg",
    "gallery/bo-kaap.jpg": "tourspage11.jpg",
    "gallery/waterfront.jpg": "peninsula2.jpg",
    "gallery/ciudad-cabo.jpg": "tourspage8.jpg",
    "gallery/mirador-blyde.jpg": "panorama2.jpg",
    "gallery/cajon-rocoso.jpg": "16dayssouthafrica22.jpg",
    "gallery/cascada.jpg": "panorama7.jpg",
    "gallery/gods-window.jpg": "panorama6.jpg",
    "gallery/atecer-cabo.jpg": "gallery19.jpg",
    "gallery/flores-silvestres.jpg": "gallery12.jpg",
    "gallery/arbol-quiver.jpg": "gallery14.jpg",
    "gallery/braai.jpg": "braai.jpg",
    "gallery/gatsby.jpg": "gatsby.jpg",
    "gallery/shisa-nyama.jpg": "shisa_nyama.jpg",
    "gallery/cultura-ndebele.jpg": "ndebele.jpg",
    "gallery/cultura-tswana.jpg": "tswana.jpg",
    "gallery/danzas.jpg": "gallery17.jpg",
    "gallery/guia-montana.jpg": "theguide3.jpg",
    "gallery/guia-baila.jpg": "theguide2.jpg",
    "gallery/guia-carrera.jpg": "aboutus1.jpg",
}


def excel_name(idx):
    # los archivos se guardaron como 00_image1.jpeg ... 58_image1.jpeg
    return "%02d_image1.jpeg" % idx


def main():
    copied, errors = 0, []
    for dest_rel, src in MAP.items():
        dest = os.path.join(PUBLIC, *dest_rel.split("/"))
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        if isinstance(src, tuple) and src[0] == "excel":
            origin = os.path.join(EXCEL, excel_name(src[1]))
        else:
            origin = os.path.join(SCRAPE, src)
        if not os.path.exists(origin):
            errors.append("%s -> falta origen %s" % (dest_rel, origin))
            continue
        shutil.copyfile(origin, dest)
        copied += 1
    print("copiadas: %d" % copied)
    for e in errors:
        print("ERROR:", e)

    # ------------------------------------------------ verificacion de rutas
    missing = []

    def walk_images(obj, where):
        if isinstance(obj, dict):
            for k, v in obj.items():
                if k in ("src", "image", "heroImage") and isinstance(v, str) and v.startswith("/images/"):
                    p = os.path.join(ROOT, "public", *v.split("/"))
                    if not os.path.exists(p):
                        missing.append("%s: %s" % (where, v))
                else:
                    walk_images(v, where)
        elif isinstance(obj, list):
            for it in obj:
                walk_images(it, where)

    for name in ["site.json", "guide.json", "gallery.json"]:
        path = os.path.join(ROOT, "data", name)
        if not os.path.exists(path):
            missing.append("no existe data/%s" % name)
            continue
        walk_images(json.load(open(path, encoding="utf-8")), name)

    pkg_dir = os.path.join(ROOT, "data", "packages")
    for f in sorted(os.listdir(pkg_dir)):
        if f.endswith(".json"):
            walk_images(json.load(open(os.path.join(pkg_dir, f), encoding="utf-8")), f)

    # rutas fijas de layout/home
    for fixed in ["/images/hero/og-cover.jpg", "/images/hero/hero-savanna.jpg",
                  "/images/hero/viajes-hero.jpg"]:
        if not os.path.exists(os.path.join(ROOT, "public", *fixed.split("/"))):
            missing.append("layout: " + fixed)

    if missing:
        print("\nRUTAS ROTAS (%d):" % len(missing))
        for m in missing:
            print("  -", m)
        sys.exit(1)
    print("\nTodas las rutas referenciadas en data/*.json existen.")


if __name__ == "__main__":
    main()
