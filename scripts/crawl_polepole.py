#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Rastrea polepoleman.com, extrae imagenes (mismo dominio) y genera un inventario CSV.

No descarga recursos de dominios externos. Respeta nombres originales de archivo.
"""
import csv
import os
import re
import sys
import time
import urllib.parse
import urllib.request
from html.parser import HTMLParser

BASE = "https://polepoleman.com/"
OUT_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "_scrape")
IMG_DIR = os.path.join(OUT_DIR, "imgs")
os.makedirs(IMG_DIR, exist_ok=True)

PAGES = [
    "index.htm",
    "polepoletours/index.htm",
    "polepoletours/theguide.htm",
    "polepoletours/gallery.htm",
    "polepoletours/tours.htm",
    "polepoletours/itineraries.htm",
    "polepoletours/wildlife.htm",
    "polepoletours/big5.htm",
    "polepoletours/things.htm",
    "polepoletours/sathings.htm",
    "polepoletours/aboutus.htm",
    "polepoletours/stories.htm",
    "polepoletours/news.htm",
    "photos/default.htm",
]

UA = "Mozilla/5.0 (compatible; SiteMigrationBot/1.0; +local project)"


def fetch(url, dest=None, timeout=30):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        data = r.read()
    if dest:
        with open(dest, "wb") as f:
            f.write(data)
    return data


class ImgParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.srcs = []      # (url, tag, attrs_dict)
        self.links = []

    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        if tag == "img":
            for k in ("src", "srcset", "data-src", "data-original", "lowsrc"):
                v = d.get(k)
                if v:
                    self.srcs.append((v, "img", d))
        elif tag == "source":
            v = d.get("srcset") or d.get("src")
            if v:
                self.srcs.append((v, "source", d))
        elif tag == "a":
            v = d.get("href")
            if v:
                self.links.append(v)
        elif tag == "meta":
            if d.get("property") in ("og:image", "twitter:image") and d.get("content"):
                self.srcs.append((d["content"], "meta", d))
        elif tag in ("td", "div", "body", "table", "tr"):
            v = d.get("background")
            if v:
                self.srcs.append((v, "bg", d))


CSS_URL_RE = re.compile(r"url\(\s*['\"]?([^'\")]+)['\"]?\s*\)", re.I)


def abs_urls(raw, page_url):
    out = []
    if not raw:
        return out
    for part in raw.split(","):
        part = part.strip()
        if not part:
            continue
        candidate = part.split()[0]
        u = urllib.parse.urljoin(page_url, candidate)
        out.append(u)
    return out


def same_domain(u):
    p = urllib.parse.urlparse(u)
    return p.scheme in ("http", "https") and p.netloc.lower() in ("polepoleman.com", "www.polepoleman.com")


def local_name(u):
    p = urllib.parse.urlparse(u)
    name = urllib.parse.unquote(os.path.basename(p.path))
    if not name:
        name = "index.jpg"
    name = re.sub(r"[^A-Za-z0-9._-]", "_", name)
    return name


def write_inventory(inventory, append=False):
    path = os.path.join(OUT_DIR, "inventory.csv")
    fields = ["url_original", "pagina_origen", "nombre_local", "categoria_sugerida", "estado", "tag"]
    mode = "a" if append and os.path.exists(path) else "w"
    with open(path, mode, newline="", encoding="utf-8-sig") as f:
        w = csv.DictWriter(f, fieldnames=fields)
        if mode == "w":
            w.writeheader()
        for row in inventory:
            row.setdefault("tag", "")
            w.writerow(row)


def main():
    inventory = []
    seen_urls = set()
    queue = list(PAGES)
    visited = set()
    allowed_prefixes = ("polepoletours/", "photos/")
    inv_path = os.path.join(OUT_DIR, "inventory.csv")
    start_append = os.path.exists(inv_path)
    if start_append:
        with open(inv_path, newline="", encoding="utf-8-sig") as f:
            for row in csv.DictReader(f):
                if row.get("url_original"):
                    seen_urls.add(row["url_original"])
    write_inventory(inventory, append=start_append)
    inventory = []

    while queue:
        page = queue.pop(0)
        if page in visited:
            continue
        visited.add(page)
        page_url = urllib.parse.urljoin(BASE, page)
        try:
            html = fetch(page_url).decode("windows-1252", errors="replace")
        except Exception as e:
            print(f"[ERR page] {page_url}: {e}")
            inventory.append({
                "url_original": page_url, "pagina_origen": page_url, "nombre_local": "",
                "categoria_sugerida": "ERROR", "estado": f"pagina_no_descargable: {e}",
            })
            write_inventory(inventory, append=True)
            inventory = []
            continue
        print(f"[page] {page_url} ({len(html)} bytes)")

        parser = ImgParser()
        try:
            parser.feed(html)
        except Exception as e:
            print(f"  parse error: {e}")

        # links internos (solo se amplia el rastreo dentro de tours y fotos)
        for href in parser.links:
            u = urllib.parse.urljoin(page_url, href)
            if not same_domain(u):
                continue
            rel = urllib.parse.urlparse(u).path.lstrip("/")
            if not rel.endswith((".htm", ".html")) or rel in visited:
                continue
            if rel.startswith(allowed_prefixes) and rel not in queue:
                queue.append(rel)

        found = []
        for raw, tag, _d in parser.srcs:
            for u in abs_urls(raw, page_url):
                if same_domain(u):
                    found.append((u, tag))
        # fondos en CSS inline / bloques <style>
        for m in CSS_URL_RE.findall(html):
            u = urllib.parse.urljoin(page_url, m.strip())
            if same_domain(u):
                found.append((u, "css"))

        for u, tag in found:
            if u in seen_urls:
                continue
            seen_urls.add(u)
            ext = os.path.splitext(urllib.parse.urlparse(u).path)[1].lower()
            if ext not in (".jpg", ".jpeg", ".png", ".gif", ".webp", ".bmp"):
                continue
            name = local_name(u)
            dest = os.path.join(IMG_DIR, name)
            if os.path.exists(dest):
                state = "ya_descargado"
            else:
                try:
                    fetch(u, dest)
                    state = "descargado"
                    time.sleep(0.05)
                except Exception as e:
                    state = f"error: {e}"
            size = os.path.getsize(dest) if os.path.exists(dest) else 0
            inventory.append({
                "url_original": u,
                "pagina_origen": page_url,
                "nombre_local": name if size else "",
                "categoria_sugerida": "",
                "estado": state + (f" ({size} bytes)" if size else ""),
                "tag": tag,
            })
            print(f"  [{state}] {name} <- {u}")
        write_inventory(inventory, append=True)
        inventory = []

    write_inventory(inventory, append=True)
    print(f"\nPaginas visitadas: {len(visited)}")
    print(f"Recursos unicos: {len(seen_urls)}")
    print(f"Descargados en: {IMG_DIR}")


if __name__ == "__main__":
    main()
