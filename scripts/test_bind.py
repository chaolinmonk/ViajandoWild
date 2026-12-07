#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Prueba de vinculacion captura<->DOM: marca la pagina con un cuadro rojo
fijo en la esquina, captura y guarda ademas el h1. Si el PNG tiene el rojo,
la captura pertenece a la pestana cuyo DOM leimos."""
import base64
import json
import os
import subprocess
import time
import urllib.request

import websocket

EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "_shots")
PORT = 9361
URL = os.environ.get("TEST_URL", "http://localhost:3000/galeria")
NAME = os.environ.get("TEST_NAME", "bind-galeria")


def get_json(path):
    with urllib.request.urlopen("http://127.0.0.1:%d%s" % (PORT, path), timeout=10) as r:
        return json.loads(r.read().decode("utf-8"))


proc = subprocess.Popen(
    [EDGE, "--headless=new", "--disable-gpu", "--hide-scrollbars",
     "--force-device-scale-factor=1", "--remote-debugging-port=%d" % PORT,
     "--window-size=390,844", URL],
    stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
)
try:
    ws_url = None
    for _ in range(60):
        time.sleep(0.5)
        try:
            targets = get_json("/json/list")
            page = next((t for t in targets if t.get("type") == "page" and "localhost" in t.get("url", "")), None)
            if page:
                ws_url = page["webSocketDebuggerUrl"]
                break
        except Exception:
            continue

    ws = websocket.create_connection(ws_url, timeout=60)
    _id = [0]

    def send(method, params=None):
        _id[0] += 1
        ws.send(json.dumps({"id": _id[0], "method": method, "params": params or {}}))
        while True:
            msg = json.loads(ws.recv())
            if msg.get("id") == _id[0]:
                return msg.get("result", {})

    send("Emulation.setDeviceMetricsOverride", {
        "width": 390, "height": 844, "deviceScaleFactor": 1, "mobile": True,
        "screenWidth": 390, "screenHeight": 844})

    for _ in range(40):
        time.sleep(0.5)
        st = json.loads(send("Runtime.evaluate", {
            "expression": "JSON.stringify({h: location.href, r: document.readyState})",
            "returnByValue": True})["result"]["value"])
        if st["h"].rstrip("/") == URL.rstrip("/") and st["r"] == "complete":
            break
    time.sleep(3)

    # marca visual vinculada a esta pestana
    send("Runtime.evaluate", {"expression": """
        (() => {
          const d = document.createElement('div');
          d.id = 'bind-marker';
          d.style.cssText = 'position:fixed;top:0;left:0;width:80px;height:80px;' +
            'background:#ff0000;z-index:2147483647;';
          document.documentElement.appendChild(d);
          return 'ok';
        })()
    """})
    time.sleep(1)

    probe = json.loads(send("Runtime.evaluate", {
        "expression": "JSON.stringify({href: location.href, title: document.title, "
        "h1: (document.querySelector('h1')||{}).innerText || '', "
        "marker: !!document.getElementById('bind-marker')})",
        "returnByValue": True})["result"]["value"])
    print("DOM:", json.dumps(probe, ensure_ascii=False))

    shot = send("Page.captureScreenshot", {"format": "png"})
    path = os.path.join(OUT, NAME + ".png")
    with open(path, "wb") as f:
        f.write(base64.b64decode(shot["data"]))

    # comprueba el rojo en el PNG
    from PIL import Image
    im = Image.open(path).convert("RGB")
    px = im.getpixel((40, 40))
    print("PNG:", path, im.size, "pixel(40,40)=", px,
          "=> MARKER-VISIBLE" if px[0] > 200 and px[1] < 60 and px[2] < 60 else "=> MARCA NO VISTA")
finally:
    proc.terminate()
