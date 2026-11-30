---
title: Log
depends_on: [model]
threads:
  - 2026-10-03 07:40 · Hoja de ruta: mejoras | https://claude.ai/code/project/chan_01GmFabmbZMkMrshz1aTJxzL?thread=cmsg_01GmFabmbZMkMrshz1aTJxzLVFRxvSDxqMyLhLQWpW5ipJ
---
## Summary
Pestaña "Log" del selector de vista: todas las decisiones y todos los requisitos del proyecto, del más nuevo al más antiguo, agrupados por día, con el nodo de cada uno.
Responde a "¿qué ha cambiado?" sin abrir nodos, y muestra qué pasó con un draft absorbido por otro nodo (la decisión "Takes over the draft …").

## Decisions
- 2026-10-03 07:50 · Une la propuesta 2 (Activity) y la pestaña "log" pedida por Ronald: la página solo lee los md actuales, no el historial de git, así que el rastro de un draft borrado es la decisión que deja el nodo que lo recoge.
- 2026-10-03 07:50 · Cada entrada: hora, tipo (Decision o Requirement), título y ruta del nodo en el color de su área, y el texto con sus enlaces. Un filtro All / Decisions / Requirements, que se recuerda tras F5.
- 2026-10-03 07:50 · Las líneas sin fecha van al final, bajo "No date". Respeta el zoom (Z).
- 2026-10-03 07:50 · [replaced by 2026-10-31 11:15] Clic selecciona el nodo y muestra su ficha; doble clic copia su paquete de contexto.
- 2026-10-03 08:30 · [replaced by 2026-10-03 08:47] Las decisiones sustituidas salen atenuadas, con su marca "[replaced by …]" delante del texto. Siguen en el Log porque son historia.
- 2026-10-03 08:47 · Las decisiones sustituidas están ocultas por defecto. El botón "Replaced (N)", junto al filtro All / Decisions / Requirements, las muestra atenuadas y con su marca "[replaced by …]" delante. Es el mismo interruptor que el de la ficha y se recuerda tras F5.

- 2026-10-31 11:15 · Clic selecciona el nodo y muestra su ficha; doble clic abre su hilo más reciente y, sin hilos, hace "New thread" (`viewer/node-card/abrir-conversacion`).
- 2026-11-30 11:05 · En la pestaña Log, la casilla de búsqueda de la cabecera ("Filter log") filtra las filas al escribir, como en Threads: cada palabra obligatoria, sin distinguir mayúsculas ni acentos, con las palabras resaltadas y el recuento "N of M" en la cabecera de la lista. Busca en el texto de cada requisito o decisión y el título y la ruta de su nodo, sobre lo que ya dejan ver All / Decisions / Requirements y Replaced; solo salen los días con alguna línea que coincide. Sin resultados, un aviso dice dónde ha buscado y cómo ampliar la búsqueda. Ver `viewer/buscador/busqueda-por-vista`.
## Requirements
- 2026-10-03 07:23 · El 1 y el 2 son muy buenas propuestas. [2: una vista con todas las decisiones y requisitos del proyecto por fecha]
- 2026-10-03 07:50 · Derived from context-pack/routing: poder consultar qué pasó con un draft que ha pasado a tarea en otro nodo.
- 2026-10-03 08:30 · Derived from format/decisiones-sustituidas: atenuar las decisiones sustituidas.
- 2026-10-03 08:47 · Derived from format/decisiones-sustituidas: ocultar por defecto las decisiones sustituidas, con un interruptor para verlas.
- 2026-10-05 09:17 · Derived from viewer/map/nodos-ocupados: los nodos nuevos de ramas sin fusionar no se cuentan aquí; solo la rama principal.
- 2026-10-31 11:15 · Derived from viewer/node-card/abrir-conversacion: el doble clic abre el hilo más reciente del nodo en vez de copiar su context pack.
- 2026-11-30 11:05 · Derived from viewer/buscador/busqueda-por-vista: la casilla de la cabecera filtra lo que muestra la pestaña Log.
