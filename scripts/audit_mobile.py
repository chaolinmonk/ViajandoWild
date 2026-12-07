#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Auditoria funcional movil (390x844) via CDP.

Comprueba, para cada pagina:
  - sin desbordamiento horizontal (y localiza el elemento culpable si lo hay)
  - imagenes rotas (naturalWidth == 0)
  - h1 visible dentro del viewport
  - cabecera movil: hamburger visible, nav oculta; al pulsar, el menu se abre
  - errores de consola
  - reveals visibles tras hacer scroll hasta el final
"""
import json
import os
import subprocess
import sys
import time
import urllib.request

import websocket

EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORT = 9371
BASE = "http://localhost:3000"

PAGES = [
    ("home", "/"),
    ("viajes", "/viajes"),
    ("paquete", "/viajes/lo-mejor-de-sud-africa"),
    ("itinerario", "/viajes/lo-mejor-de-sud-africa/itinerario"),
    ("dia-7", "/viajes/lo-mejor-de-sud-africa/itinerario/dia-7"),
    ("guia", "/sobre-el-guia"),
    ("galeria", "/galeria"),
    ("contacto", "/contacto"),
]


def get_json(path):
    with urllib.request.urlopen("http://127.0.0.1:%d%s" % (PORT, path), timeout=10) as r:
        return json.loads(r.read().decode("utf-8"))


class CDP:
    def __init__(self, ws_url):
        self.ws = websocket.create_connection(ws_url, timeout=90)
        self._id = 0
        self.console_errors = []

    def send(self, method, params=None):
        self._id += 1
        self.ws.send(json.dumps({"id": self._id, "method": method, "params": params or {}}))
        while True:
            msg = json.loads(self.ws.recv())
            if msg.get("method") == "Runtime.consoleAPICalled" and msg.get("params", {}).get("type") == "error":
                self.console_errors.append("console.error")
            if msg.get("id") == self._id:
                if "error" in msg:
                    raise RuntimeError("%s: %s" % (method, msg["error"]))
                return msg.get("result", {})

    def js(self, expr):
        r = self.send("Runtime.evaluate", {"expression": expr, "returnByValue": True})
        if "exceptionDetails" in r:
            raise RuntimeError(r["exceptionDetails"].get("text", "js error"))
        return r["result"].get("value")

    def close(self):
        try:
            self.ws.close()
        except Exception:
            pass


AUDIT_JS = r"""
(() => {
  const vw = document.documentElement.clientWidth;
  const out = {vw, sw: document.documentElement.scrollWidth, broken: [], overflow: [], h1: null};

  document.querySelectorAll('img').forEach(img => {
    if (!img.complete || img.naturalWidth === 0) out.broken.push(img.currentSrc || img.src);
  });

  const all = document.querySelectorAll('body *');
  for (const el of all) {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && (r.right > vw + 1 || r.left < -1)) {
      const cs = getComputedStyle(el);
      if (cs.position === 'fixed') continue;
      out.overflow.push({
        tag: el.tagName, cls: (el.className || '').toString().slice(0, 70),
        left: Math.round(r.left), right: Math.round(r.right)
      });
      if (out.overflow.length > 4) break;
    }
  }

  const h1 = document.querySelector('h1');
  if (h1) {
    const r = h1.getBoundingClientRect();
    out.h1 = {text: (h1.innerText || '').slice(0, 50), right: Math.round(r.right),
              visible: r.width > 0 && r.height > 0};
  }

  const nav = document.querySelector('header nav ul, header [role="navigation"]');
  const burger = document.querySelector('header button[aria-expanded], header button[aria-controls]');
  out.navHidden = nav ? getComputedStyle(nav).display === 'none' || getComputedStyle(nav).visibility === 'hidden' : null;
  out.burger = burger ? {visible: burger.getBoundingClientRect().width > 0,
                         expanded: burger.getAttribute('aria-expanded')} : null;
  return JSON.stringify(out);
})()
"""


def audit_page(name, path):
    proc = subprocess.Popen(
        [EDGE, "--headless=new", "--disable-gpu", "--hide-scrollbars",
         "--force-device-scale-factor=1", "--remote-debugging-port=%d" % PORT,
         "--window-size=390,844", BASE + path],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    problems = []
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
        if not ws_url:
            return [name + ": sin conexion CDP"]

        cdp = CDP(ws_url)
        try:
            cdp.send("Runtime.enable")
            cdp.send("Page.enable")
            cdp.send("Emulation.setDeviceMetricsOverride", {
                "width": 390, "height": 844, "deviceScaleFactor": 1, "mobile": True,
                "screenWidth": 390, "screenHeight": 844})

            for _ in range(40):
                time.sleep(0.5)
                st = json.loads(cdp.js("JSON.stringify({h: location.href, r: document.readyState})"))
                if st["h"].rstrip("/").endswith(path.rstrip("/")) and st["r"] == "complete":
                    break
            time.sleep(2)

            res = json.loads(cdp.js(AUDIT_JS))

            if res["sw"] > res["vw"] + 1:
                problems.append("%s: overflow horizontal %d>%d" % (name, res["sw"], res["vw"]))
                for o in res["overflow"]:
                    problems.append("   elemento: %s.%s [%d..%d]" % (o["tag"], o["cls"], o["left"], o["right"]))
            for b in res["broken"]:
                problems.append("%s: imagen rota %s" % (name, b[:100]))
            if not res["h1"] or not res["h1"]["visible"]:
                problems.append("%s: h1 no visible" % name)
            elif res["h1"]["right"] > res["vw"] + 1:
                problems.append("%s: h1 desborda (%d>%d)" % (name, res["h1"]["right"], res["vw"]))

            # cabecera movil
            if res["burger"] is None:
                problems.append("%s: no hay boton de menu movil" % name)
            else:
                if not res["burger"]["visible"]:
                    problems.append("%s: boton de menu oculto" % name)
                if res["navHidden"] is False:
                    problems.append("%s: nav visible en movil (deberia estar oculta)" % name)
                # abre el menu
                cdp.js("""
                  (() => {
                    const b = document.querySelector('header button[aria-expanded], header button[aria-controls]');
                    if (b) b.click();
                    return 'ok';
                  })()
                """)
                time.sleep(1)
                opened = json.loads(cdp.js("""
                  (() => {
                    const b = document.querySelector('header button[aria-expanded]');
                    const nav = document.querySelector('header nav ul, header [role="navigation"]');
                    const r = nav ? nav.getBoundingClientRect() : null;
                    return JSON.stringify({expanded: b && b.getAttribute('aria-expanded'),
                                           navShown: !!r && r.width > 0 && r.height > 0 &&
                                                     getComputedStyle(nav).visibility !== 'hidden'});
                  })()
                """))
                if not opened["navShown"]:
                    problems.append("%s: el menu no se abre (%s)" % (name, opened))
                # cierra
                cdp.js("""
                  (() => {
                    const b = document.querySelector('header button[aria-expanded]');
                    if (b) b.click();
                    return 'ok';
                  })()
                """)
                time.sleep(0.5)

            # reveals: baja al final y comprueba opacidad
            cdp.js("window.scrollTo(0, document.body.scrollHeight)")
            time.sleep(2.5)
            hidden = json.loads(cdp.js("""
              (() => {
                const els = [...document.querySelectorAll('.reveal')];
                const hid = els.filter(e => !e.classList.contains('is-visible') &&
                  getComputedStyle(e).opacity === '0');
                return JSON.stringify({total: els.length, hidden: hid.length});
              })()
            """))
            if hidden["total"] and hidden["hidden"]:
                problems.append("%s: %d/%d reveals sin mostrar tras scroll" %
                                (name, hidden["hidden"], hidden["total"]))

            if cdp.console_errors:
                problems.append("%s: errores de consola (%d)" % (name, len(cdp.console_errors)))
        finally:
            cdp.close()
    finally:
        proc.terminate()
        try:
            proc.wait(timeout=10)
        except Exception:
            proc.kill()
        time.sleep(1)

    print("%-12s %s" % (name, "OK" if not problems else "PROBLEMAS"))
    return problems


def main():
    all_problems = []
    for name, path in PAGES:
        all_problems += audit_page(name, path)

    print()
    if all_problems:
        print("RESULTADO: %d problemas" % len(all_problems))
        for p in all_problems:
            print("  -", p)
        sys.exit(1)
    print("RESULTADO: todo correcto en 390px")


if __name__ == "__main__":
    main()
