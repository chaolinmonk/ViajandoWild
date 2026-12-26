#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Verificacion del sitio en local: estados HTTP, enlaces WhatsApp, imagenes rotas y SEO."""
import html as html_mod
import re
import sys
import time
import urllib.request

BASE = "http://localhost:3000"

ROUTES = [
    "/",
    "/viajes",
    "/viajes/lo-mejor-de-sud-africa",
    "/viajes/lo-mejor-de-sud-africa/itinerario",
    "/viajes/lo-mejor-de-sud-africa/itinerario/dia-1",
    "/viajes/lo-mejor-de-sud-africa/itinerario/dia-12",
    "/itinerario",
    "/sobre-el-guia",
    "/galeria",
    "/contacto",
    "/ruta-inexistente",
    "/sitemap.xml",
    "/robots.txt",
]

IMG_RE = re.compile(r'(?:src|href)="(/_next/image\?[^"]+|/images/[^"]+)"')
WA_RE = re.compile(r'href="(https://wa\.me/[^"]+)"')
CANON_RE = re.compile(r'<link rel="canonical" href="([^"]+)"')
TITLE_RE = re.compile(r"<title>([^<]+)</title>")


def get(path, timeout=20):
    req = urllib.request.Request(BASE + path, headers={"User-Agent": "Mozilla/5.0"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.status, r.read().decode("utf-8", errors="replace")
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode("utf-8", errors="replace")
    except Exception as e:
        return 0, str(e)


def main():
    # espera al servidor
    for _ in range(30):
        st, _ = get("/", timeout=5)
        if st:
            break
        time.sleep(1)
    else:
        print("SERVIDOR NO RESPONDE")
        sys.exit(1)

    errors = []
    images = set()
    wa_links = set()

    for route in ROUTES:
        st, body = get(route)
        title = TITLE_RE.search(body)
        canon = CANON_RE.search(body)
        ok = st == 200 or (route == "/ruta-inexistente" and st == 404)
        print("%-58s %s  %s" % (route, st, (title.group(1)[:60] if title else "")))
        if not ok:
            errors.append("estado %s en %s" % (st, route))
        if route not in ("/sitemap.xml", "/robots.txt") and st == 200:
            if not title:
                errors.append("sin <title> en " + route)
            if not canon and route != "/ruta-inexistente":
                errors.append("sin canonical en " + route)
            images.update(html_mod.unescape(i) for i in IMG_RE.findall(body))
            wa_links.update(html_mod.unescape(w) for w in WA_RE.findall(body))

    # imagenes referenciadas
    print("\nimagenes referenciadas: %d" % len(images))
    bad_imgs = []
    for img in sorted(images):
        st, _ = get(img, timeout=30)
        if st != 200:
            bad_imgs.append((img, st))
    for img, st in bad_imgs:
        errors.append("imagen rota (%s): %s" % (st, img[:110]))
    print("imagenes rotas: %d" % len(bad_imgs))

    # whatsapp
    print("\nwa.me encontrados: %d" % len(wa_links))
    for w in sorted(wa_links):
        print("  ", w[:120])
        if "27828287674" not in w and "56934003592" not in w:
            errors.append("numero WhatsApp inesperado: " + w)
        if "text=" not in w:
            errors.append("enlace WhatsApp sin mensaje predefinido: " + w)

    # comprobaciones de contenido prohibido
    checks = {
        "/": ["ViajandoWild", "sin apuro"],
        "/viajes/lo-mejor-de-sud-africa": ["Lo Mejor de Sudáfrica", "12 días"],
        "/viajes/lo-mejor-de-sud-africa/itinerario": ["21 de abril de 2027", "Kruger"],
        "/contacto": ["WhatsApp", "@viajandowild.cl"],
        "/sobre-el-guia": ["Marcos Solis-Peralta"],
    }
    for route, needles in checks.items():
        _, body = get(route)
        for n in needles:
            if n not in body:
                errors.append("falta texto %r en %s" % (n, route))
        # contenido prohibido
        for banned in ["Durban", "Cataratas", "488005", "5083", "Marilyn"]:
            if banned in body:
                errors.append("contenido prohibido %r en %s" % (banned, route))

    print("\n" + "=" * 60)
    if errors:
        print("PROBLEMAS (%d):" % len(errors))
        for e in errors:
            print("  -", e)
        sys.exit(1)
    print("TODO CORRECTO")


if __name__ == "__main__":
    main()
