---
title: Mockups
depends_on: [model, format, global-rules, viewer/ficheros, viewer/overview, build/github, build/html-autonomo]
threads:
  - 2026-11-30 10:45 · Añadir pestaña de maquetas | https://claude.ai/code/project/chan_01GmFabmbZMkMrshz1aTJxzL?thread=cmsg_01GmFabmbZMkMrshz1aTJxzLPmG9cEv9Gji4T3pge8LZTR
---
## Summary
Pestaña "Mockups" del selector de vista: todas las maquetas que han hecho los hilos del proyecto, de la más nueva a la más antigua, en lista o en miniaturas de 500 px de ancho.
Desde cada una se abre la maqueta (el artifact, o el fichero en github.com) y el hilo que la hizo; el doble clic abre la maqueta.
La lista sale de las líneas `mockups` de la cabecera de los nodos, que escribe el hilo que hace la maqueta, y la miniatura es una captura que ese hilo guarda en `docs/mockups/`.

## Decisions
- 2026-11-30 10:45 · Viable solo a partir de lo que está en el repositorio: la página no puede listar los artifacts de claude.ai ni la carpeta de ficheros del proyecto de Claude (las dos son privadas y no se llega a ellas desde el navegador). Por eso cada maqueta se apunta en el md de su nodo, como los hilos en `threads`. Elegido por Ronald (10:34).
- 2026-11-30 10:45 · Cada maqueta es una línea de la lista `mockups` de la cabecera de su nodo: `- AAAA-MM-DD HH:MM · Título | enlace | enlace al hilo | mockups/<nombre>.png` (ver `format`). El enlace es la URL del artifact o la ruta del fichero desde la raíz del repositorio; el hilo y la imagen pueden faltar. Sin enlace al hilo, la pestaña usa el hilo del nodo fechado igual o justo después de la maqueta y lo marca con "?".
- 2026-11-30 10:45 · La miniatura es una captura PNG de la primera pantalla de la maqueta (1000 × 640 px) que el hilo guarda en `docs/mockups/`. Es la única forma de tener miniatura de un artifact: la página no puede enseñar un artifact privado dentro de un recuadro. La regla "One version of each prototype" de las CVP rules (versión 18) pide la línea y la captura.
- 2026-11-30 10:45 · Pestaña entre "Files" y "Drafts", con el selector "List / Thumbnails" (se recuerda tras F5). List: fecha, maqueta (enlace que la abre), nodo e hilo. Thumbnails: tarjetas de 500 px con la captura, el título, la fecha, el nodo y el hilo. Clic selecciona su nodo, como en las demás vistas; el doble clic abre la maqueta. Respeta el zoom (Z).
- 2026-11-30 10:45 · Una maqueta guardada como fichero del repositorio solo se abre desde un proyecto abierto desde GitHub (en github.com); desde una carpeta local, su título no es un enlace.
- 2026-11-30 10:45 · Las capturas se leen con las imágenes de Overview (carpeta local o GitHub) y el HTML autónomo las lleva incrustadas, también con `tools/build-html.mjs`.
- 2026-11-30 10:45 · Se apuntan las maquetas que ya existían: los artifacts "Draft node styles" (`viewer/map`) y "Map Design Proposals" (`viewer/map/mejora-visual`, la misma página que `design/map-proposals/`). Las copias de prueba de la página entera de la carpeta de ficheros del proyecto no son maquetas y no se apuntan. Elegido por Ronald (10:34).
- 2026-11-30 10:41 · Validated by the owner.
- 2026-11-30 11:05 · En la pestaña Mockups, la casilla de búsqueda de la cabecera ("Filter mockups") filtra las filas al escribir, como en Threads: cada palabra obligatoria, sin distinguir mayúsculas ni acentos, con las palabras resaltadas y el recuento "N of M" en la cabecera de la lista. Busca en el título de la maqueta, su fecha, el título y la ruta del nodo y el título del hilo, tanto en la lista como en las miniaturas. Sin resultados, un aviso dice dónde ha buscado y cómo ampliar la búsqueda. Ver `viewer/buscador/busqueda-por-vista`.

## Requirements
- 2026-11-30 10:30 · Es posible una pestaña para poder acceder a todas las maquetas (artifacts?) que ha generado el proyecto, poderlas abrir y también acceder a su hilo ? Si es que sí, visualización el lista y en miniaturas de 500px de ancho ?
- 2026-11-30 10:41 · Ok, está perfecto. Puedes actualizar mi index.html y github ?
- 2026-11-30 11:05 · Derived from viewer/buscador/busqueda-por-vista: la casilla de la cabecera filtra lo que muestra la pestaña Mockups.
