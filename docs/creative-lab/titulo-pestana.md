---
title: Nombre del nodo en la pestaña
depends_on: [viewer/node-card/abrir-conversacion]
status: idea
threads:
  - 2026-12-07 11:43 · Nombrar la pestaña con el nodo | https://claude.ai/code/project/chan_01GmFabmbZMkMrshz1aTJxzL?thread=cmsg_01GmFabmbZMkMrshz1aTJxzL3HRefghpATjsvuQcYyL5k2
---
## Summary
Idea en debate: que las pestañas que abre CVP para crear o abrir hilos en Claude se distingan por el nodo, porque hoy todas muestran "<proyecto> - Claude Code" (Ronald tenía 13 abiertas en ProContaVF sin poder distinguirlas).
Valoración inicial del hilo: poner el nombre del nodo como título de la pestaña no es viable desde CVP; sí lo es reutilizar pestañas en vez de abrir una nueva cada vez, y pedir en el prompt que el hilo se llame como el nodo.
Queda abierta la pregunta de sus Requirements; la idea sigue en el lab hasta que Ronald decida.

## Decisions
- 2026-12-07 11:43 · Creada en el lab como idea.
- 2026-12-07 11:43 · El título de la pestaña lo pone la página de claude.ai, no CVP: el navegador no deja que una página cambie el título de una pestaña de otro dominio, así que el visor no puede poner ahí el nombre del nodo. Que las 13 pestañas muestren el nombre del proyecto indica que Claude no pone el título del hilo en la pestaña (no comprobado en el navegador del propietario).
- 2026-12-07 11:43 · Formas posibles: (A) reutilizar pestañas: "Copy and open chat" abre siempre la misma pestaña del chat del proyecto, y "Threads ▾" y el doble clic llevan a la pestaña donde ya está ese hilo en vez de abrir otra; pasa de muchas pestañas iguales a pocas, y se cambia de hilo con la lista de Claude. Efecto a valorar: si en la pestaña del chat se ha entrado en un hilo, el siguiente "New thread" la devuelve al chat. (B) que el prompt de CVP pida que el hilo se llame como el nodo: el hilo se encuentra fácil en la lista de hilos de Claude, pero la pestaña no cambia. (C) una extensión del navegador para renombrar pestañas: lo resolvería tal cual, pero obliga a instalar algo y queda fuera de CVP. Recomendación del hilo: (A), sola o con (B).

## Requirements
- 2026-12-07 11:31 · Al abrir una nueva pestaña para crear un hilo, habría forma que el 'caption' de la pestaña fuese el nombre del nodo ? Actualmente tengo 13 pestañas abiertas y todas con 'ProContaVF - Claude code'
- 2026-12-07 11:43 · idea: Que la pestaña que abre CVP para crear o abrir un hilo se distinga por el nombre del nodo, en vez de mostrar todas '<proyecto> - Claude Code'.
- 2026-12-07 11:43 · question: ¿Qué camino seguimos? (A) reutilizar pestañas: una sola para el chat del proyecto y una por hilo, sin duplicados; (B) pedir en el prompt que el hilo se llame como el nodo, sin cambiar la pestaña; (A+B) las dos; (D) descartar la idea. Recomendación: A+B.
