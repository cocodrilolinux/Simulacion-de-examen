# Simulacro de Examen

Aplicación web **100 % estática** que lee `Banco_de_Preguntas.md` directamente en el
navegador y genera un examen de **60 preguntas**: 15 aleatorias por cada uno de los 4 cursos,
con calificación sobre 20, mapa de progreso y revisión detallada únicamente de los errores.

No necesita backend ni variables de entorno: funciona igual en local, en Vercel y en
GitHub Pages.

## Cómo ejecutar en local

Requiere Python 3 (sin dependencias externas). Desde esta carpeta:

```bash
python3 server.py
```

El servidor abre el navegador en `http://127.0.0.1:8000/`. Opciones útiles:

```bash
python3 server.py --port 8080 --no-open
```

También sirve cualquier servidor estático, por ejemplo `python3 -m http.server 8000`.
La aplicación debe abrirse por `http://` (no `file://`), porque usa `fetch` para leer el banco.

## Despliegue

### Vercel

El repositorio se despliega tal cual como sitio estático. `vercel.json` fija el preset
`Other`, el directorio de salida `.` y el tipo MIME de `Banco_de_Preguntas.md`.

- Framework Preset: **Other**
- Build Command: *(vacía)*
- Output Directory: `.` (ya definido en `vercel.json`)
- Install Command: *(vacía)*

Si Vercel está conectado al repositorio de GitHub, cada push a `main` despliega solo.
También se puede publicar manualmente con `npx vercel --prod`.

### GitHub Pages

El repositorio incluye `.nojekyll` para que GitHub Pages sirva `Banco_de_Preguntas.md` y
los archivos tal cual. En **Settings → Pages** elige *Deploy from a branch*, rama `main`
y carpeta `/ (root)`. Las rutas del frontend y del banco son relativas, así que funciona
tanto en la raíz como en una subruta `https://usuario.github.io/repositorio/`.

## Archivos

- `index.html`, `styles.css`, `app.js`: interfaz y parser del banco en el navegador.
- `Banco_de_Preguntas.md`: preguntas y claves de respuesta (tabla y formato en línea).
- `server.py`: servidor estático local sin dependencias.
- `vercel.json`: configuración de despliegue estático en Vercel.
- `.nojekyll`: evita el procesado de Jekyll en GitHub Pages.
