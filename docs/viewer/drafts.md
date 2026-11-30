---
title: Drafts
depends_on: [model]
threads:
  - 2026-10-03 07:40 · Hoja de ruta: mejoras | https://claude.ai/code/project/chan_01GmFabmbZMkMrshz1aTJxzL?thread=cmsg_01GmFabmbZMkMrshz1aTJxzLVFRxvSDxqMyLhLQWpW5ipJ
---
## Summary
Pestaña "Drafts" del selector de vista: una tabla con todos los nodos `draft` del proyecto (tareas pendientes guardadas en su sitio funcional y trabajo aún sin validar), ordenable por columnas.
Clic selecciona el nodo y muestra su ficha; doble clic abre su hilo más reciente, o si no tiene ninguno lo arranca (copia su paquete de contexto y abre el chat del proyecto).

## Decisions
- 2026-10-03 07:50 · Columnas: título, ruta, área (nodo de primer nivel, con su color), "Since" (fecha de su requisito o decisión más antiguo), última fecha, número de requisitos y número de hilos (0 = sin empezar). Clic en la cabecera ordena; otro clic invierte. Por defecto, los más recientes primero.
- 2026-10-03 07:50 · Solo los nodos con `status: draft` propio, no los hijos de un draft. Respeta el zoom (Z): con zoom, solo los drafts de esa rama.
- 2026-10-03 07:50 · La columna de orden y el sentido se recuerdan tras F5.
- 2026-10-03 07:50 · Sustituye a la hoja de ruta (`roadmap`) como lista de pendientes: los pendientes viven como drafts en su nodo y esta vista los reúne.
- 2026-10-03 14:45 · Los nodos `idea` no salen en esta vista: son ideas en debate en `creative-lab`, no tareas pendientes (ver `context-pack/ideas`).
- 2026-10-03 18:40 · Columna "Questions" con el número de preguntas abiertas de cada draft ("?N"), ordenable; al ordenar por ella, primero los que más tienen. Elegido por Ronald (18:33).

- 2026-10-31 11:15 · El doble clic en una fila abre el hilo más reciente del nodo y, sin hilos, hace "New thread" (`viewer/node-card/abrir-conversacion`).
- 2026-11-30 11:05 · En la pestaña Drafts, la casilla de búsqueda de la cabecera ("Filter drafts") filtra las filas al escribir, como en Threads: cada palabra obligatoria, sin distinguir mayúsculas ni acentos, con las palabras resaltadas y el recuento "N of M" en la cabecera de la lista. Busca en el título, la ruta, el área y los requisitos del draft; si la palabra solo está en un requisito, la fila enseña debajo ese requisito ("requirement: …"). Sin resultados, un aviso dice dónde ha buscado y cómo ampliar la búsqueda. Ver `viewer/buscador/busqueda-por-vista`.
## Requirements
- 2026-10-03 07:34 · Eso no quita que sea útil ver todos los drafts juntos, eso lo podríamos resolver con una nueva pestaña con una vista de drafts ordenable por columnas
- 2026-10-03 14:45 · Derived from context-pack/ideas: no mezclar las ideas con los drafts.
- 2026-10-03 18:33 · La primera opción [marca "?N" en las tarjetas y columna "Questions" en Drafts para ver las preguntas no críticas pendientes]
- 2026-10-05 09:17 · Derived from viewer/map/nodos-ocupados: los nodos nuevos de ramas sin fusionar no se cuentan aquí; solo la rama principal.
- 2026-10-05 09:56 · Derived from context-pack/ideas: la vista Questions y el "?N" del mapa cuentan también las preguntas de las ideas (status: idea).
- 2026-10-31 11:15 · Derived from viewer/node-card/abrir-conversacion: el doble clic abre el hilo más reciente del nodo en vez de copiar su context pack.
- 2026-11-30 11:05 · Derived from viewer/buscador/busqueda-por-vista: la casilla de la cabecera filtra lo que muestra la pestaña Drafts.
