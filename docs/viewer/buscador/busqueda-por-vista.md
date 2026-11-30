---
title: Búsqueda según la vista
status: draft
depends_on: [viewer/buscador, viewer/threads]
---
## Summary
Pendiente: que la casilla de búsqueda de la cabecera busque dentro de la vista activa en el resto de pestañas, como ya hace en Threads.

## Decisions
- 2026-11-30 10:44 · Created in "Ampliar búsqueda de hilos a los md" (viewer/threads), que hizo la casilla contextual solo en Threads para entregar una sola cosa que validar.

## Requirements
- 2026-11-30 10:44 · Crea también al draft para particularizar la búsqueda en función de cada pestaña.
- 2026-11-30 10:44 · draft: Que la casilla de búsqueda de la cabecera busque dentro de la vista activa también en Overview, Files, Drafts, Questions, Log y Pull requests, como ya hace en Threads. Hecho cuando, en cada una de esas pestañas, escribir en la casilla filtra o encuentra lo que esa pestaña muestra, su texto de ayuda dice qué busca, y Tree y Project siguen buscando nodos.
