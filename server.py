#!/usr/bin/env python3
"""
Servidor local del simulacro de examen.

Lee y valida Banco_de_Preguntas.md, expone el banco parseado en /api/bank
y sirve los archivos estáticos del frontend.

Uso:
    python3 server.py
    python3 server.py --port 8080 --no-open
"""

from __future__ import annotations

import argparse
import json
import re
import threading
import webbrowser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any

BASE_DIR = Path(__file__).resolve().parent
BANK_PATH = BASE_DIR / "Banco_de_Preguntas.md"
PER_COURSE = 15

COURSE_RE = re.compile(r"^#\s+(CURSO\s+\d+)\s*:\s*(.+?)\s*$", re.MULTILINE)
KEY_HEADING_RE = re.compile(r"^##\s+Clave de respuestas\s*$", re.MULTILINE | re.IGNORECASE)
QUESTION_RE = re.compile(
    r"^(?:###\s+(\d+)\.\s+(.*?)|\*\*(\d+)\.\s+(.*?)\*\*)\s*$", re.MULTILINE
)
OPTION_RE = re.compile(
    r"^\s*(?:[-*]\s+)?\*\*([A-E])[.)]\*\*\s*(.+?)\s*$"
    r"|^\s*([A-E])[.)]\s*(.+?)\s*$"
)
TABLE_ANSWER_RE = re.compile(r"(\d+)\s*\|\s*([A-E])(?=\s*\|)")
INLINE_ANSWER_RE = re.compile(r"(\d+)\.\s*([A-E])(?=\s*(?:[·•]|\n|$))", re.MULTILINE)
OPTION_LETTERS = ("A", "B", "C", "D", "E")


class BankError(Exception):
    """Error de formato en el banco de preguntas."""


def _clean_inline(text: str) -> str:
    text = text.strip()
    text = re.sub(r"\s{2,}$", "", text)
    return text.strip()


def parse_answers(key_text: str, course_label: str) -> dict[int, str]:
    answers: dict[int, str] = {}

    for raw_number, letter in TABLE_ANSWER_RE.findall(key_text):
        answers[int(raw_number)] = letter

    for raw_number, letter in INLINE_ANSWER_RE.findall(key_text):
        answers.setdefault(int(raw_number), letter)

    if not answers:
        raise BankError(f"{course_label}: no se encontró ninguna clave de respuestas.")

    return answers


def parse_question_block(
    number: int, question_text: str, block: str, course_label: str
) -> dict[str, Any]:
    question_parts = [_clean_inline(question_text)]
    options: dict[str, str] = {}
    current_letter: str | None = None

    for line in block.splitlines():
        stripped = line.strip()
        if not stripped or stripped == "---":
            continue
        if stripped.startswith("#"):
            # Encabezados de sección que aparecen entre bloques de preguntas.
            continue

        match = OPTION_RE.match(line)
        if match:
            letter = match.group(1) or match.group(3)
            text = match.group(2) or match.group(4)
            if letter in options:
                raise BankError(
                    f"{course_label}, pregunta {number}: alternativa {letter} duplicada."
                )
            options[letter] = _clean_inline(text)
            current_letter = letter
            continue

        # Texto de continuación (enunciado o alternativa partida en varias líneas).
        if current_letter is not None:
            options[current_letter] = f"{options[current_letter]} {stripped}".strip()
        else:
            question_parts.append(stripped)

    statement = _clean_inline(" ".join(question_parts))

    missing = [letter for letter in OPTION_LETTERS if letter not in options]
    if missing:
        raise BankError(
            f"{course_label}, pregunta {number}: faltan las alternativas {', '.join(missing)}."
        )

    return {
        "number": number,
        "text": statement,
        "options": {letter: options[letter] for letter in OPTION_LETTERS},
    }


def parse_course(label: str, title: str, body: str) -> dict[str, Any]:
    key_match = KEY_HEADING_RE.search(body)
    if not key_match:
        raise BankError(f"{label}: falta la sección '## Clave de respuestas'.")

    questions_text = body[: key_match.start()]
    key_text = body[key_match.end() :]
    answers = parse_answers(key_text, label)

    matches = list(QUESTION_RE.finditer(questions_text))
    if not matches:
        raise BankError(f"{label}: no se encontraron preguntas.")

    questions: list[dict[str, Any]] = []
    seen_numbers: set[int] = set()

    for index, match in enumerate(matches):
        number = int(match.group(1) or match.group(3))
        raw_text = match.group(2) or match.group(4) or ""
        block_end = matches[index + 1].start() if index + 1 < len(matches) else len(questions_text)
        block = questions_text[match.end() : block_end]

        if number in seen_numbers:
            raise BankError(f"{label}: número de pregunta duplicado ({number}).")
        seen_numbers.add(number)

        question = parse_question_block(number, raw_text, block, label)
        answer = answers.get(number)
        if answer is None:
            raise BankError(f"{label}, pregunta {number}: no tiene respuesta en la clave.")
        if answer not in question["options"]:
            raise BankError(f"{label}, pregunta {number}: respuesta {answer} inválida.")

        question["id"] = f"{label.lower().replace(' ', '')}-q{number:02d}"
        question["answer"] = answer
        questions.append(question)

    questions.sort(key=lambda item: item["number"])

    return {
        "id": label.replace(" ", "").lower(),
        "label": label,
        "title": title.strip(),
        "total": len(questions),
        "questions": questions,
    }


def load_bank(path: Path = BANK_PATH) -> dict[str, Any]:
    if not path.exists():
        raise BankError(f"No se encontró el archivo {path.name} junto a server.py.")

    raw = path.read_text(encoding="utf-8")
    matches = list(COURSE_RE.finditer(raw))
    if not matches:
        raise BankError("No se encontraron secciones '# CURSO NN: ...' en el banco.")

    courses: list[dict[str, Any]] = []
    for index, match in enumerate(matches):
        block_end = matches[index + 1].start() if index + 1 < len(matches) else len(raw)
        courses.append(
            parse_course(match.group(1).strip(), match.group(2), raw[match.end() : block_end])
        )

    for course in courses:
        if course["total"] < PER_COURSE:
            raise BankError(
                f"{course['label']}: solo hay {course['total']} preguntas, "
                f"se necesitan al menos {PER_COURSE}."
            )

    return {
        "source": path.name,
        "perCourse": PER_COURSE,
        "totalQuestions": sum(course["total"] for course in courses),
        "courses": courses,
    }


class ExamRequestHandler(SimpleHTTPRequestHandler):
    server_version = "SimulacroExamen/1.0"

    def __init__(self, *args: Any, **kwargs: Any) -> None:
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def do_GET(self) -> None:  # noqa: N802 (nombre requerido por http.server)
        if self.path.split("?", 1)[0] == "/api/bank":
            self._send_bank()
            return
        if self.path.split("?", 1)[0] == "/api/health":
            self._send_json({"status": "ok"})
            return
        super().do_GET()

    def _send_bank(self) -> None:
        try:
            bank = load_bank()
        except BankError as error:
            self._send_json({"error": str(error)}, status=500)
            return
        self._send_json(bank)

    def _send_json(self, payload: dict[str, Any], status: int = 200) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def end_headers(self) -> None:
        # Evita que el navegador sirva versiones viejas mientras se edita el proyecto.
        if self.path.endswith((".html", ".css", ".js")) or self.path.startswith("/api/"):
            self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, format: str, *args: Any) -> None:
        if self.path.startswith("/api/"):
            super().log_message(format, *args)


def find_server(host: str, start_port: int, attempts: int = 20) -> tuple[ThreadingHTTPServer, int]:
    for port in range(start_port, start_port + attempts):
        try:
            return ThreadingHTTPServer((host, port), ExamRequestHandler), port
        except OSError:
            continue
    raise SystemExit(
        f"No se pudo abrir un puerto entre {start_port} y {start_port + attempts - 1}."
    )


def main() -> None:
    parser = argparse.ArgumentParser(description="Servidor local del simulacro de examen.")
    parser.add_argument("--port", type=int, default=8000, help="Puerto inicial (por defecto 8000).")
    parser.add_argument("--host", default="127.0.0.1", help="Host de escucha (por defecto 127.0.0.1).")
    parser.add_argument("--no-open", action="store_true", help="No abrir el navegador automáticamente.")
    args = parser.parse_args()

    # Valida el banco antes de levantar el servidor para fallar con un mensaje claro.
    try:
        bank = load_bank()
    except BankError as error:
        raise SystemExit(f"Error al leer Banco_de_Preguntas.md: {error}")

    httpd, port = find_server(args.host, args.port)
    url = f"http://{args.host}:{port}/"
    print("Simulacro de examen listo.")
    print(f"  {len(bank['courses'])} cursos · {bank['totalQuestions']} preguntas en el banco")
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
