---
title: Buscador de nodos
depends_on: [viewer/map, viewer/tree, viewer/map/nodos-ocupados, viewer/map/pila-de-nodos]
threads:
  - 2026-10-31 09:47 · Añadir buscador de nodos | https://claude.ai/code/project/chan_01GmFabmbZMkMrshz1aTJxzL?thread=cmsg_01GmFabmbZMkMrshz1aTJxzL9PxVp6wo5KgnmeJRSC1BgE
  - 2026-12-21 11:27 · Hacer zoom legible al buscar nodos | https://claude.ai/code/project/chan_01GmFabmbZMkMrshz1aTJxzL?thread=cmsg_01GmFabmbZMkMrshz1aTJxzLKe7pWcszjNJmwkyzENzmuj
---
## Summary
Un campo en la cabecera (Ctrl+K o /) que en Tree y Project es "Search nodes": encuentra un nodo cuando el árbol ya es demasiado grande para localizarlo a ojo.
Busca, sin distinguir mayúsculas ni acentos, en el título, la ruta, los títulos de sus hilos (`threads`) y el título de su trabajo abierto (PR o rama); cada resultado dice dónde ha encontrado el texto.
En las demás vistas la misma casilla busca dentro de la vista: filtra las filas de Files, Mockups, Drafts, Questions, Threads, Pull requests y Log, y en Overview busca en el texto (`viewer/buscador/busqueda-por-vista`).
Enter o clic saltan al nodo como cualquier otro salto: lo selecciona, abre las ramas y las pilas que lo esconden y lo centra; en el mapa, si está tan alejado que los títulos no se leen, además lo acerca a tamaño natural. Funciona desde carpeta, GitHub y el HTML autónomo.

## Decisions
- 2026-10-31 09:55 · Un campo en la cabecera, junto al selector de vista, visible en cuanto hay un proyecto abierto. Ctrl+K (o Cmd+K) y / (fuera de un campo de texto) lo enfocan; Esc cierra la lista.
- 2026-10-31 09:55 · Se busca en el título, la ruta (la raíz es "(root)"), los títulos de la lista `threads` y el trabajo abierto del nodo ("#N título del PR", o la rama si no tiene PR), incluidos los nodos "new" de una rama. No se busca en Summary, Decisions ni Requirements. Mayúsculas y acentos dan igual.
- 2026-10-31 09:55 · Con varias palabras, un nodo sale si cada palabra está en alguno de sus campos. Orden: primero las coincidencias en el título, luego en la ruta, en los hilos y en el trabajo abierto; dentro de cada grupo, las que empiezan por la primera palabra y los nodos menos profundos. Se muestran 12 como máximo, con una nota de cuántos más hay.
- 2026-10-31 09:55 · Cada resultado muestra título (con las etiquetas draft, idea y de trabajo abierto), ruta y, si el texto está en un hilo o en el trabajo abierto, esa línea ("thread: …", "open work: …"), con las palabras resaltadas. Sin resultados, un mensaje dice dónde busca y propone acortar la búsqueda o abrir el proyecto del nodo.
- 2026-10-31 09:55 · [replaced by viewer/buscador/busqueda-por-vista 2026-11-30 11:05] ↑ ↓ eligen, Enter o clic saltan. El salto es el mismo que el de una dependencia ↗ (`viewer/map/pila-de-nodos`): selecciona el nodo, abre ramas plegadas y pilas y lo centra. Desde Overview, Drafts, Questions o Log pasa a la vista Tree; en Tree o Project se queda en la vista.
- 2026-11-30 10:45 · [replaced by viewer/buscador/busqueda-por-vista 2026-11-30 11:05] La casilla depende de la vista: en Threads filtra los hilos (`viewer/threads`), con el texto de ayuda "Filter threads (Ctrl+K)"; en las demás busca nodos como hasta ahora ("Search nodes (Ctrl+K)"). Al cambiar de vista se vacía, para que un filtro no se quede puesto sin verlo. Desde Threads ya no se salta a un nodo con la casilla: se pasa a Tree o se pulsa el nodo en la columna Nodes. Las demás vistas quedan pendientes en el draft `viewer/buscador/busqueda-por-vista`. Elegido por Ronald (10:44).
- 2026-11-30 10:45 · Pasa a carpeta (`viewer/buscador/README.md`) para tener el hijo `busqueda-por-vista`; su ruta de nodo no cambia.
- 2026-12-21 11:27 · Al saltar desde el buscador en la vista Tree, si el zoom del mapa deja las tarjetas por debajo del 80 % de su tamaño natural (títulos de menos de unos 11 px), el mapa se acerca al 100 % centrado en el nodo encontrado. Si ya está al 80 % o más cerca, solo centra, como antes; nunca aleja. En Project no cambia nada. Los demás saltos (dependencia ↗, tras renombrar o mover) solo centran. El 80 % y el 100 % son provisionales, a ajustar al probarlo. Elegido por Ronald (11:23): solo con el buscador.

## Requirements
- 2026-10-31 08:54 · No consigo localizar 'Validar prototipos...' en el árbol (creo que empieza ser necesario un buscador) ya que quizá ese nodo sí funciona bien para abrir el thread.
- 2026-11-30 10:45 · Derived from viewer/threads: en la pestaña Threads la casilla de la cabecera filtra hilos.
- 2026-12-21 11:16 · Al buscar nodos, hacer un zoom automático a un tamaño de nodo legible
- 2026-12-21 11:23 · Adelante, solo zoom con el buscador
