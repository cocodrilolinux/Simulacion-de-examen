#!/usr/bin/env python3
"""
Servidor estático local del simulacro de examen.

Sirve esta misma carpeta (index.html, styles.css, app.js y
Banco_de_Preguntas.md) sin dependencias externas. El frontend descarga
Banco_de_Preguntas.md como archivo estático y lo parsea en el navegador,
igual que ocurre en Vercel o GitHub Pages.

Uso:
    python3 server.py
    python3 server.py --port 8080 --no-open
"""

from __future__ import annotations

import argparse
import threading
import webbrowser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any

BASE_DIR = Path(__file__).resolve().parent
REQUIRED_FILES = ("index.html", "styles.css", "app.js", "Banco_de_Preguntas.md")


class StaticHandler(SimpleHTTPRequestHandler):
    """Sirve archivos estáticos con tipos MIME correctos y sin caché agresiva."""

    server_version = "SimulacroExamen/1.0"
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".md": "text/markdown; charset=utf-8",
    }

    def __init__(self, *args: Any, **kwargs: Any) -> None:
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def end_headers(self) -> None:
        # Refleja siempre la versión más reciente del banco y del frontend.
        path = self.path.split("?", 1)[0]
        if path.endswith((".html", ".css", ".js", ".md")) or path == "/":
            self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, format: str, *args: Any) -> None:
        # Registra solo peticiones con error para no ensuciar la consola.
        if args and str(args[1]).startswith(("4", "5")):
            super().log_message(format, *args)


def find_server(host: str, start_port: int, attempts: int = 20) -> tuple[ThreadingHTTPServer, int]:
    for port in range(start_port, start_port + attempts):
        try:
            return ThreadingHTTPServer((host, port), StaticHandler), port
        except OSError:
            continue
    raise SystemExit(
        f"No se pudo abrir un puerto entre {start_port} y {start_port + attempts - 1}."
    )


def main() -> None:
    parser = argparse.ArgumentParser(description="Servidor estático local del simulacro de examen.")
    parser.add_argument("--port", type=int, default=8000, help="Puerto inicial (por defecto 8000).")
    parser.add_argument("--host", default="127.0.0.1", help="Host de escucha (por defecto 127.0.0.1).")
    parser.add_argument("--no-open", action="store_true", help="No abrir el navegador automáticamente.")
    args = parser.parse_args()

    missing = [name for name in REQUIRED_FILES if not (BASE_DIR / name).is_file()]
    if missing:
        raise SystemExit(f"Faltan archivos necesarios en {BASE_DIR}: {', '.join(missing)}")

    httpd, port = find_server(args.host, args.port)
    url = f"http://{args.host}:{port}/"
    print("Simulacro de examen listo.")
    print(f"  Sirviendo: {BASE_DIR}")
    print(f"  Abre: {url}")
    print("  Ctrl+C para detener el servidor.")

    if not args.no_open:
        threading.Timer(0.6, lambda: webbrowser.open(url)).start()

    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServidor detenido.")
    finally:
        httpd.server_close()


if __name__ == "__main__":
    main()
