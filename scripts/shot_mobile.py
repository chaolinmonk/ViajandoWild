#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Capturas responsive reales a 390px via CDP (una instancia por pagina).

Evita carreras de navegacion: cada captura usa un navegador nuevo que abre
directamente la URL. Ademas comprueba desbordamiento horizontal real.
"""
import base64
import json
import os
import subprocess
import sys
import time
import urllib.request

import websocket

EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "_shots")
PORT = 9340
BASE = "http://localhost:3000"

PAGES = [
    ("m390-home", "/"),
    ("m390-viajes", "/viajes"),
    ("m390-paquete", "/viajes/lo-mejor-de-sud-africa"),
    ("m390-itinerario", "/viajes/lo-mejor-de-sud-africa/itinerario"),
    ("m390-dia-7", "/viajes/lo-mejor-de-sud-africa/itinerario/dia-7"),
    ("m390-guia", "/sobre-el-guia"),
    ("m390-galeria", "/galeria"),
    ("m390-contacto", "/contacto"),
]


def get_json(path):
    with urllib.request.urlopen("http://127.0.0.1:%d%s" % (PORT, path), timeout=10) as r:
        return json.loads(r.read().decode("utf-8"))


class CDP:
    def __init__(self, ws_url):
        self.ws = websocket.create_connection(ws_url, timeout=60)
        self._id = 0

    def send(self, method, params=None):
        self._id += 1
        self.ws.send(json.dumps({"id": self._id, "method": method, "params": params or {}}))
        while True:
            msg = json.loads(self.ws.recv())
            if msg.get("id") == self._id:
                if "error" in msg:
                    raise RuntimeError("%s: %s" % (method, msg["error"]))
                return msg.get("result", {})

    def close(self):
        try:
            self.ws.close()
        except Exception:
            pass


def shot_one(name, path):
    proc = subprocess.Popen(
        [
            EDGE,
            "--headless=new",
            "--disable-gpu",
            "--hide-scrollbars",
            "--force-device-scale-factor=1",
            "--remote-debugging-port=%d" % PORT,
            "--window-size=390,844",
            BASE + path,
        ],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    cdp = None
    try:
        ws_url = None
        for _ in range(60):
            time.sleep(0.5)
            try:
                targets = get_json("/json/list")
                page = next(
                    (t for t in targets if t.get("type") == "page" and "localhost" in t.get("url", "")),
                    None,
                ) or next((t for t in targets if t.get("type") == "page"), None)
                if page and "localhost" in page.get("url", ""):
                    ws_url = page["webSocketDebuggerUrl"]
                    break
            except Exception:
                continue
        if not ws_url:
            raise RuntimeError("sin objetivo CDP")

        cdp = CDP(ws_url)
        cdp.send("Emulation.setDeviceMetricsOverride", {
            "width": 390, "height": 844, "deviceScaleFactor": 1, "mobile": True,
            "screenWidth": 390, "screenHeight": 844,
        })

        # espera a que la URL este cargada
        for _ in range(40):
            time.sleep(0.5)
            state = cdp.send(
                "Runtime.evaluate",
                {"expression": "JSON.stringify({href: location.href, ready: document.readyState})",
                 "returnByValue": True},
            )["result"]["value"]
            info = json.loads(state)
            if info["href"].rstrip("/").endswith(path.rstrip("/")) and info["ready"] == "complete":
                break
        time.sleep(3)

        info = json.loads(cdp.send(
            "Runtime.evaluate",
            {"expression": "JSON.stringify({href: location.href, title: document.title, "
             "sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth})",
             "returnByValue": True},
        )["result"]["value"])

        ok_url = info["href"].rstrip("/").endswith(path.rstrip("/"))
        overflow = info["sw"] > info["cw"] + 1
        print("%-18s %-6s overflow=%-5s sw=%d cw=%d  %s" % (
            name, "URL-OK" if ok_url else "URL-BAD", overflow, info["sw"], info["cw"], info["title"][:40]))

        shot = cdp.send("Page.captureScreenshot", {"format": "png"})
        with open(os.path.join(OUT, name + ".png"), "wb") as f:
            f.write(base64.b64decode(shot["data"]))
        return ok_url and not overflow
    finally:
        if cdp:
            cdp.close()
        proc.terminate()
        try:
            proc.wait(timeout=10)
        except Exception:
            proc.kill()
        time.sleep(1)


def main():
    os.makedirs(OUT, exist_ok=True)
    results = []
    for name, path in PAGES:
        try:
            results.append((name, shot_one(name, path)))
        except Exception as e:
            print("%-18s ERROR: %s" % (name, e))
            results.append((name, False))

    print()
    bad = [n for n, ok in results if not ok]
    if bad:
        print("FALLOS:", ", ".join(bad))
        sys.exit(1)
    print("Todas las paginas: 390px sin desbordamiento y URL correcta.")


if __name__ == "__main__":
    main()
