---
title: Ficha del nodo
depends_on: [model]
---
## Summary
Muestra el nodo seleccionado: título, ruta, estado, chats vinculados, Summary, requisitos del propietario, Decisions, dependencias (propias y heredadas) y dependientes, las Skills del proyecto que lo citan, avisos de formato y un acceso al md completo.

## Decisions
- 2026-10-02 09:13 · Muestra los bloques fijos tal como están escritos; no se genera nada al vuelo.
- 2026-10-02 09:19 · Muestra el estado del nodo y, si es obsoleto, enlaza a su sustituto.
- 2026-10-02 09:13 · Lista las dependencias (de quién depende) y los dependientes (quién lo usa), con un clic para saltar a cada uno.
- 2026-10-02 09:46 · [replaced by 2026-10-31 11:15] Botones "Copy context pack" (igual que el doble clic) y "Open full document", que muestra el md entero renderizado con su cabecera.
- 2026-10-02 09:46 · Las dependencias heredadas de ascendientes se listan aparte, indicando de qué ascendiente vienen.
- 2026-10-02 09:46 · Los enlaces relativos entre md dentro del texto saltan al nodo enlazado.
- 2026-10-02 09:46 · Un botón en la cabecera de la página cuenta todos los avisos y los lista por nodo, con salto a cada uno.
- 2026-10-02 10:38 · Sección "Threads" bajo los botones, con los chats del nodo (campo `threads`): las URL se abren en una pestaña nueva y el resto se muestra como texto para copiar.
- 2026-10-02 10:38 · [replaced by 2026-12-06 19:05] Botón "New sub-task": pide un título y copia el prompt de subtarea (ver `context-pack`).
- 2026-10-02 10:52 · Botón "Rename" (también F2 con el nodo seleccionado): abre el diálogo de `viewer/rename`.
- 2026-10-02 11:50 · Sección "Requirements" entre Summary y Decisions, con los requisitos literales del propietario (bloque `## Requirements`), en cursiva y con su fecha. Si no hay, una nota explica cómo se rellena.
- 2026-10-03 08:30 · [replaced by 2026-10-03 08:47] Las decisiones sustituidas salen atenuadas y tachadas, con la etiqueta "replaced by …"; un clic en ella lleva a la decisión vigente (en el mismo nodo o en otro) y la resalta.
- 2026-10-03 08:47 · Las decisiones sustituidas están ocultas por defecto. Bajo Decisions, "Show replaced (N)" las muestra (atenuadas y tachadas, con la etiqueta "replaced by …", que lleva a la decisión vigente y la resalta) y "Hide replaced" las vuelve a ocultar. Es el mismo interruptor que el del Log y se recuerda tras F5.
- 2026-10-03 14:45 · El estado `idea` se muestra en la cabecera de la ficha con una etiqueta ámbar.
- 2026-10-03 15:18 · Si una rama o un PR cambia el md del nodo, un recuadro "Open work" bajo los botones lista cada uno: el PR con su título (enlace a GitHub) o la rama si aún no tiene PR, desde cuándo y un enlace "Open thread" a su hilo (`viewer/map/nodos-ocupados`).
- 2026-10-03 15:55 · [replaced by model/avisos-de-desactualizacion 2026-10-03 17:31] Si el nodo tiene aviso de revisión (`model/avisos-de-desactualizacion`), la ficha muestra un bloque "⏱ Review", tras los avisos de formato, con cada dependencia que ha cambiado (enlace para saltar a ella, cuántas decisiones y la fecha de la última).

- 2026-10-31 11:15 · Botones "Threads ▾" (`viewer/node-card/abrir-conversacion`), "New sub-task", "Rename" y "Open full document", que muestra el md entero renderizado con su cabecera. Se quita "Copy context pack": "New thread", dentro de "Threads ▾", copia el context pack y abre el chat del proyecto.
- 2026-12-06 19:05 · Botón "New sub-task": pide un título y, con "Continue", abre la ventana "Context pack" con el prompt de subtarea y el botón "Copy and open chat", como "New thread" (ver `viewer/node-card/abrir-conversacion` y `context-pack`).
- 2026-12-06 19:15 · Derived from viewer/skills: la ficha añade, antes de "Used by", la sección "Cited by Skills" cuando alguna Skill del proyecto cita el nodo: cada Skill con la primera frase de su descripción; un clic lleva a su fila en la pestaña Skills.

## Requirements
- 2026-10-02 11:46 · Me gustaría poder acceder a los requerimientos escritos por mí relacionados con un nodo.
- 2026-10-03 08:30 · Derived from format/decisiones-sustituidas: atenuar las decisiones sustituidas y enlazar a la que las sustituye.
- 2026-10-03 08:47 · Derived from format/decisiones-sustituidas: ocultar por defecto las decisiones sustituidas, con un interruptor para verlas.
- 2026-10-03 14:16 · Pasa de fichero a carpeta (`viewer/node-card/README.md`) para tener hijos; su ruta de nodo no cambia. Primer hijo: el draft `viewer/node-card/abrir-conversacion` (botón que abre la conversación del nodo).
- 2026-10-03 14:45 · Derived from context-pack/ideas: mostrar el estado `idea`.
- 2026-10-03 15:18 · Derived from viewer/map/nodos-ocupados: mostrar el trabajo abierto del nodo con enlace a su PR y a su hilo.
- 2026-10-03 15:55 · Derived from model/avisos-de-desactualizacion: mostrar en la ficha qué dependencias han cambiado después de la última decisión del nodo.
- 2026-10-31 11:15 · Derived from viewer/node-card/abrir-conversacion: botón "Threads ▾" con "New thread", en lugar de "Open thread" y "Copy context pack".
- 2026-12-06 19:05 · Derived from viewer/node-card/abrir-conversacion: New sub-task abre la ventana del context pack en vez de solo copiar.
- 2026-12-06 19:15 · Derived from viewer/skills: mostrar en la ficha las Skills que citan el nodo.
