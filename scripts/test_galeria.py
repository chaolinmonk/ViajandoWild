#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Prueba aislada: captura /galeria y registra URL + h1 antes/despus de capturar."""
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
PORT = 9351
URL = "http://localhost:3000/galeria"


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

    def probe(tag):
        st = json.loads(send("Runtime.evaluate", {
            "expression": "JSON.stringify({href: location.href, title: document.title, "
            "h1: (document.querySelector('h1')||{}).innerText || ''})",
            "returnByValue": True})["result"]["value"])
        print(tag, json.dumps(st, ensure_ascii=False))
        return st

    before = probe("ANTES   ")
    shot = send("Page.captureScreenshot", {"format": "png"})
    with open(os.path.join(OUT, "test-galeria.png"), "wb") as f:
        f.write(base64.b64decode(shot["data"]))
    after = probe("DESPUES ")

    # guarda tambien el texto principal de la zona del hero para comparar
    hero = send("Runtime.evaluate", {
        "expression": "document.body.innerText.slice(0, 300)",
        "returnByValue": True})["result"]["value"]
    print("TEXTO  :", json.dumps(hero, ensure_ascii=False))
finally:
    proc.terminate()
