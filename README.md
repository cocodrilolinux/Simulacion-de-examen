# Simulacro de Examen

Aplicación web local que lee `Banco_de_Preguntas.md` y genera un examen de **60 preguntas**:
15 aleatorias por cada uno de los 4 cursos, con calificación sobre 20, mapa de progreso y
revisión detallada únicamente de los errores.

## Cómo ejecutar

Requiere Python 3 (sin dependencias externas). Desde esta carpeta:

```bash
python3 server.py
```

El servidor abre el navegador en `http://127.0.0.1:8000/`. Opciones útiles:

```bash
python3 server.py --port 8080 --no-open
```

## Archivos

- `server.py`: servidor local y parser de `Banco_de_Preguntas.md` (claves en tabla y en línea).
- `index.html`, `styles.css`, `app.js`: interfaz del simulacro.
- `Banco_de_Preguntas.md`: banco de preguntas y respuestas (se lee directamente al iniciar).
