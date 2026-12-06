---
title: Búsqueda según la vista
depends_on: [viewer/buscador, viewer/threads, viewer/overview, viewer/ficheros, viewer/maquetas, viewer/drafts, viewer/log, viewer/pull-requests, context-pack/carga-de-requisitos]
threads:
  - 2026-11-30 11:05 · Buscar dentro de cada pestaña | https://claude.ai/code/project/chan_01GmFabmbZMkMrshz1aTJxzL?thread=cmsg_01GmFabmbZMkMrshz1aTJxzLK1NAK2W3ZzDq23SPmkrLiA
---
## Summary
La casilla de búsqueda de la cabecera busca dentro de la pestaña activa: en Tree y Project busca nodos y salta a ellos; en Files, Mockups, Skills, Drafts, Questions, Threads, Pull requests y Log filtra las filas mientras se escribe; en Overview busca en el texto como el Ctrl+F del navegador.
Su texto de ayuda dice qué hace en cada pestaña ("Filter files", "Find in overview"…) y su tooltip, dónde busca.

## Decisions
- 2026-11-30 10:44 · Created in "Ampliar búsqueda de hilos a los md" (viewer/threads), que hizo la casilla contextual solo en Threads para entregar una sola cosa que validar.
- 2026-11-30 11:05 · La casilla depende de la vista. En Tree y Project es "Search nodes (Ctrl+K)": busca nodos como dice `viewer/buscador`; ↑ ↓ eligen, Enter o clic saltan al nodo (lo selecciona, abre ramas plegadas y pilas y lo centra) sin cambiar de vista. En las demás vistas busca dentro de la vista y ya no salta a nodos: para eso se pasa a Tree. Al cambiar de vista se vacía, para que un filtro no se quede puesto sin verlo; Esc la vacía. Ctrl+K o / la enfocan en todas. Elegido por Ronald (opción B, 10:59).
- 2026-11-30 11:05 · En Files, Mockups, Drafts, Questions, Pull requests y Log la casilla ("Filter <pestaña>") filtra las filas al escribir, igual que en Threads (`viewer/threads`): cada palabra obligatoria, en cualquiera de los textos de la fila, sin distinguir mayúsculas ni acentos; las palabras salen resaltadas, la cabecera de la lista dice "N of M … match" y, sin resultados, un aviso dice dónde ha buscado y propone acortar la búsqueda, cambiar de selector o pulsar Esc. El filtro se suma al zoom (Z) y a los selectores de cada pestaña. Qué textos mira cada pestaña está en la decisión de su nodo; cuando la palabra está en un texto que la fila no enseña (el resto del Summary, un requisito del draft, la rama), la fila lo enseña debajo en una línea pequeña.
- 2026-11-30 11:05 · En Overview la casilla ("Find in overview") resalta cada palabra en el texto de la página, marca y centra la coincidencia actual, y Enter / Shift+Enter van a la siguiente / anterior; una línea arriba dice "N of M matches". Ver `viewer/overview`.
- 2026-11-30 17:23 · Validated by the owner.
- 2026-12-06 19:15 · Derived from viewer/skills: en la pestaña Skills la casilla ("Filter skills") filtra las Skills por su nombre, su descripción y los nodos y Skills que cita.

## Requirements
- 2026-11-30 10:44 · Crea también al draft para particularizar la búsqueda en función de cada pestaña.
- 2026-11-30 10:44 · draft: Que la casilla de búsqueda de la cabecera busque dentro de la vista activa también en Overview, Files, Drafts, Questions, Log y Pull requests, como ya hace en Threads. Hecho cuando, en cada una de esas pestañas, escribir en la casilla filtra o encuentra lo que esa pestaña muestra, su texto de ayuda dice qué busca, y Tree y Project siguen buscando nodos.
- 2026-11-30 10:59 · B [las seis pestañas de listas, Mockups incluida, y además Overview buscando en su texto como un Ctrl+F]
- 2026-12-06 19:15 · Derived from viewer/skills: filtrar también la pestaña Skills.
