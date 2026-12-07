---
title: Aviso de carga
depends_on: [build/github, build/selector-de-proyectos, viewer/pull-requests]
status: draft
threads:
  - 2026-12-07 08:47 · Mostrar carga al abrir proyecto | https://claude.ai/code/project/chan_01GmFabmbZMkMrshz1aTJxzL?thread=cmsg_01GmFabmbZMkMrshz1aTJxzL69CZQgXT7q6LBAUcewBJVk
---
## Summary
Mientras la página lee un proyecto (al elegirlo en el selector, con F5 o con "Reload"), un recuadro flotante bajo la cabecera dice qué proyecto se abre, en qué fase va y cuánto lleva ("Downloading the docs · 57 / 190", con barra), y lo que hay detrás se atenúa y no admite clics.
El proyecto aparece en cuanto llegan sus docs: las pull requests se leen detrás y rellenan las pestañas Pull requests y Threads cuando llegan.

## Decisions
- 2026-12-07 08:47 · La espera al abrir un proyecto grande es de red (desde GitHub, ProContaVF son unos 190 md, unos 3 MB, descargados de 8 en 8) y no trabajo que bloquee la página: dibujar 200 nodos tarda menos de 0,1 s en el mapa y unos 0,7 s en Log. Por eso un aviso con progreso se pinta y se anima; se descartó un esqueleto del mapa porque no dice cuánto falta. Elegido por Ronald (08:45).
- 2026-12-07 08:47 · El recuadro dice "Opening <proyecto> from GitHub…" (o "Reloading…" si es el mismo proyecto) y la fase: lista de ficheros, descarga de los docs con "N / total" y barra, trabajo abierto, Skills y "Drawing the project". Desde una carpeta local cuenta los md leídos, sin total. Aparece a los 150 ms, para que una recarga rápida no parpadee; en la instantánea (`build/html-autonomo`) no sale.
- 2026-12-07 08:47 · Durante la carga, el proyecto anterior (o la pantalla de inicio) se atenúa y no admite clics, para no trabajar sobre el que ya no toca; la cabecera sigue activa, así que se puede elegir otro proyecto, y entonces la carga anterior se descarta.
- 2026-12-07 08:47 · Si la lectura falla, el recuadro desaparece y queda el mensaje de error de siempre, con su causa.
- 2026-12-07 08:47 · Las pull requests ya no retrasan la apertura (ver `viewer/pull-requests`).

## Requirements
- 2026-12-07 08:30 · Cuando selecciono un proyecto un poco grande, como ProcontaVF, la pantalla queda 'congelada' durante unos segundos mientras lo carga.
- 2026-12-07 08:30 · ¿Algo que podemos mostrar para no dar esa sensación de abandono?
- 2026-12-07 08:45 · Aviso de carga con progreso [banda con la fase y el contador de ficheros, el proyecto anterior atenuado, y las pull requests dejan de retrasar la apertura]
