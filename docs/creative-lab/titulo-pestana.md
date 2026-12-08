---
title: Nombre del nodo en la pestaña
depends_on: [viewer/node-card/abrir-conversacion]
status: idea
threads:
  - 2026-12-07 11:43 · Nombrar la pestaña con el nodo | https://claude.ai/code/project/chan_01GmFabmbZMkMrshz1aTJxzL?thread=cmsg_01GmFabmbZMkMrshz1aTJxzL3HRefghpATjsvuQcYyL5k2
---
## Summary
Idea descartada (2026-12-08): que las pestañas que abre CVP para crear o abrir hilos en Claude se distinguieran por el nodo, porque hoy todas muestran "<proyecto> - Claude Code" (Ronald tenía 13 abiertas en ProContaVF sin poder distinguirlas).
CVP no puede poner el título de una pestaña de claude.ai, ni leer el estado de los hilos dentro de Claude. El problema de fondo lo resuelve Claude: en el proyecto, "Hilos" (arriba del panel derecho) lista todos los hilos con su estado y los abre en ese mismo panel, en una sola pestaña.
Queda en el lab como idea descartada; no se construye nada.

## Decisions
- 2026-12-07 11:43 · Creada en el lab como idea.
- 2026-12-07 11:43 · El título de la pestaña lo pone la página de claude.ai, no CVP: el navegador no deja que una página cambie el título de una pestaña de otro dominio, así que el visor no puede poner ahí el nombre del nodo. Que las 13 pestañas muestren el nombre del proyecto indica que Claude no pone el título del hilo en la pestaña (no comprobado en el navegador del propietario).
- 2026-12-07 11:43 · Formas posibles: (A) reutilizar pestañas: "Copy and open chat" abre siempre la misma pestaña del chat del proyecto, y "Threads ▾" y el doble clic llevan a la pestaña donde ya está ese hilo en vez de abrir otra; pasa de muchas pestañas iguales a pocas, y se cambia de hilo con la lista de Claude. Efecto a valorar: si en la pestaña del chat se ha entrado en un hilo, el siguiente "New thread" la devuelve al chat. (B) que el prompt de CVP pida que el hilo se llame como el nodo: el hilo se encuentra fácil en la lista de hilos de Claude, pero la pestaña no cambia. (C) una extensión del navegador para renombrar pestañas: lo resolvería tal cual, pero obliga a instalar algo y queda fuera de CVP. Recomendación del hilo: (A), sola o con (B).
- 2026-12-08 11:20 · Lista de hilos con su estado en tiempo real (pregunta de Ronald): lo viable depende de dónde vive cada estado. "Trabajando", "esperando respuesta", "listo para revisar" y "terminado" son estados del hilo dentro de Claude: Claude ya los muestra en la lista de hilos de su proyecto, pero no ofrece una forma pública de leerlos desde otra página, así que CVP no puede mostrarlos en tiempo real. Lo que CVP sí sabe, porque está en el repositorio o en GitHub, ya sale en las pestañas Threads y Pull requests: si el hilo tiene trabajo abierto (rama o PR sin fusionar), si su PR está abierta, fusionada o cerrada, y si su nodo está en idea o en draft. Ampliación posible: que cada hilo marque su PR con una etiqueta de GitHub ("esperando al propietario", "listo para validar") y que CVP la lea al momento; cubre los momentos clave, no el "trabajando" minuto a minuto, y depende de que los hilos sigan la regla. Recomendación del hilo: para el estado en vivo, usar la lista de hilos del proyecto en Claude, que es una sola pestaña y ya distingue los estados; la etiqueta en la PR, solo si hace falta verlo dentro de CVP.
- 2026-12-08 12:12 · Descartada por Ronald: la lista "Hilos" del proyecto en Claude (en la cabecera del panel derecho) era lo que buscaba; muestra los hilos con su estado y los abre en la misma pestaña. No se hace ni (A) ni (B). Queda en el lab como idea descartada.

## Requirements
- 2026-12-07 11:31 · Al abrir una nueva pestaña para crear un hilo, habría forma que el 'caption' de la pestaña fuese el nombre del nodo ? Actualmente tengo 13 pestañas abiertas y todas con 'ProContaVF - Claude code'
- 2026-12-07 11:43 · idea: Que la pestaña que abre CVP para crear o abrir un hilo se distinga por el nombre del nodo, en vez de mostrar todas '<proyecto> - Claude Code'.
- 2026-12-07 11:43 · [answered 2026-12-08 12:12] question: ¿Qué camino seguimos? (A) reutilizar pestañas: una sola para el chat del proyecto y una por hilo, sin duplicados; (B) pedir en el prompt que el hilo se llame como el nodo, sin cambiar la pestaña; (A+B) las dos; (D) descartar la idea. Recomendación: A+B.
- 2026-12-08 11:19 · Es viable tener una lista de threads abiertos con su estado en tiempo real ? (trabajando, esperando respuesta, en borrador, finalizado...)
- 2026-12-08 12:12 · answer: ¿Qué camino seguimos? → Descartar la idea; la lista "Hilos" de Claude cubre lo que buscaba.
