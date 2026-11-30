---
title: Threads
depends_on: [model, format, global-rules, viewer/map/nodos-ocupados, viewer/buscador]
threads:
  - 2026-10-31 10:05 · Pantalla con todos los hilos | https://claude.ai/code/project/chan_01GmFabmbZMkMrshz1aTJxzL?thread=cmsg_01GmFabmbZMkMrshz1aTJxzLS3U2TuuagmxwdyKXyKdKhq
  - 2026-11-16 16:50 · Hilos abiertos y PR sin fusionar | https://claude.ai/code/project/chan_01GmFabmbZMkMrshz1aTJxzL?thread=cmsg_01GmFabmbZMkMrshz1aTJxzLGDerh4qSYa9WRrqssseAmG
  - 2026-11-16 18:10 · Pestaña de pull requests | https://claude.ai/code/project/chan_01GmFabmbZMkMrshz1aTJxzL?thread=cmsg_01GmFabmbZMkMrshz1aTJxzLGDerh4qSYa9WRrqssseAmG
  - 2026-11-30 10:45 · Ampliar búsqueda de hilos a los md | https://claude.ai/code/project/chan_01GmFabmbZMkMrshz1aTJxzL?thread=cmsg_01GmFabmbZMkMrshz1aTJxzL7LCdrMZaXmJnYs8eaXqGTh
---
## Summary
Pestaña "Threads" del selector de vista: todos los hilos del proyecto, del más nuevo al más antiguo, con su fecha, su título, los nodos en los que trabajó, una breve descripción (lo que el propietario le pidió) y su PR si sigue abierto.
Doble clic abre el hilo en Claude; "▸" despliega los requisitos y decisiones que se le atribuyen.
El selector "All / Open work (N)" deja ver solo los hilos con una rama o un PR sin fusionar. En un proyecto abierto desde GitHub, la columna "Pull requests" muestra también los PR fusionados y cerrados de cada hilo.
Mientras Threads es la vista, la casilla de búsqueda de la cabecera filtra los hilos: primero los que tienen las palabras en el título o en la descripción y, aparte, los que solo las tienen en los requisitos y decisiones de los md que se les atribuyen, con esas líneas a la vista.
La fecha sale de las líneas de `threads` ("YYYY-MM-DD HH:MM · Título | enlace"); `tools/date-threads.mjs` fecha con git las líneas antiguas.

## Decisions
- 2026-10-31 10:05 · Una fila por enlace de hilo distinto, reunido de las líneas `threads` de todos los nodos de la rama principal y de los hilos del trabajo abierto (`.open-work.md`), que aún no están en la rama principal. Respeta el zoom (Z).
- 2026-10-31 10:05 · [replaced by 2026-11-16 18:10] Columnas: fecha (la más antigua de sus líneas; en un hilo que solo está en el trabajo abierto, su "Since"), título enlazado al hilo, descripción, nodos (clic salta al nodo) y trabajo abierto ("PR #N" o "open"). Orden cronológico descendente; los hilos sin fecha van al final con un aviso que explica cómo fecharlos.
- 2026-10-31 10:05 · No hay campo de descripción: cada requisito y cada decisión de un nodo se atribuye al hilo de ese nodo con la primera fecha igual o posterior a la suya (un hilo apunta su enlace después del mensaje del propietario), o al último hilo del nodo si es posterior a todos; lo que es más de dos días anterior a ese hilo no se le atribuye (es historia del nodo previa a que el hilo llegara). La descripción es el primer requisito del propietario atribuido al hilo (sin los "Derived from", `question:` ni `answer:`); si no hay, la primera decisión, y si tampoco, el primer requisito. Se corta a tres líneas; el tooltip la muestra entera. Es una aproximación: puede fallar cuando dos hilos trabajan a la vez el mismo nodo.
- 2026-10-31 10:05 · `tools/date-threads.mjs <carpeta de docs>` pone a cada línea de `threads` sin fecha la del primer commit que añadió ese enlace a la carpeta de docs (UTC). Solo necesita Node y git, para que cualquier proyecto lo descargue y lo ejecute en su clon. Aplicado a CVP, eqmui, KillerFlies y ProContaVF.
- 2026-10-31 10:05 · La Action "Open work" quita la fecha del título del hilo e ignora los enlaces que una rama solo reescribe (los que también quita), para que una rama que fecha líneas no pase por hilo de todos ellos.
- 2026-11-16 16:50 · Selector "All / Open work (N)" en la cabecera de Threads, como el de Log, en vez de una pestaña aparte (que repetía casi lo mismo). Elegido por Ronald (opción A, 16:35). Con "Open work" solo salen los hilos que tienen trabajo abierto en `.open-work.md` (una rama o un PR sin fusionar) y, en filas propias marcadas "no thread", las ramas abiertas que no nombran hilo, para que no se escape ningún PR; con "All" esas filas no salen. La elección se recuerda tras F5.
- 2026-11-16 16:50 · "Abierto" quiere decir "con rama o PR sin fusionar": la página no puede saber si un hilo de Claude está resuelto, y un hilo que nunca creó rama no sale en "Open work". La vista lo dice en una nota, que avisa además cuando la lista de trabajo abierto de una carpeta local tiene más de un día.
- 2026-11-16 18:10 · Columnas: fecha (la más antigua de sus líneas; en un hilo que solo está en el trabajo abierto, su "Since"), título enlazado al hilo, descripción, nodos (clic salta al nodo) y "Pull requests": su trabajo abierto ("PR #N" o "open") y, si el proyecto se abrió desde GitHub, también sus PR fusionados y cerrados, con el color de su estado (`viewer/pull-requests`). Un PR es del hilo cuyo enlace lleva en su descripción. Orden cronológico descendente; los hilos sin fecha van al final con un aviso que explica cómo fecharlos.
- 2026-11-30 10:45 · Mientras Threads es la vista, la casilla de la cabecera ("Filter threads") filtra las filas al escribir, sin cambiar de vista, sin distinguir mayúsculas ni acentos y con cada palabra obligatoria. Primero salen los hilos que tienen todas las palabras en su título o su descripción; debajo, bajo el separador "Found in their requirements and decisions (N)", los que solo las reúnen contando los requisitos y decisiones que se les atribuyen. Estas filas se despliegan solas y enseñan solo las líneas que coinciden, con las palabras resaltadas; "▸" muestra todas. No se busca en el Summary de los nodos, que comparten todos sus hilos, para que los resultados de los md no tapen los de la descripción. Esc vacía el filtro. Elegido por Ronald (opción A, 10:43, y la casilla de la cabecera en vez de una propia, 10:44). Límite: la atribución de líneas a hilos es aproximada (ver la decisión de la descripción).

## Requirements
- 2026-10-31 09:18 · Tendría sentido añadir una pantalla con todos los hilos ? Ordenador cronológico descendente, con los nodos afectados, una breve descripción, etc.
- 2026-10-31 09:50 · Sí, pasa el script a todos los proyectos para poder hacer pruebas.
- 2026-11-16 16:34 · Qué tal una pestaña para ver solo los hilos de un proyecto que siguen abiertos o PR sin fusionar ?
- 2026-11-16 16:35 · A [selector en la pestaña Threads, sin pestaña nueva]
- 2026-11-16 18:10 · Derived from viewer/pull-requests: mostrar en cada hilo sus PR fusionados y cerrados.
- 2026-11-30 10:39 · Iría bien que la casilla de búsqueda en Threads buscase no solo en la descripción del hilo si no en los .md para poder encontar hilos dentro de un proyecto grande que no se saben donde están.
- 2026-11-30 10:43 · Opción A. [primero las coincidencias en título y descripción; debajo, separadas, las de sus requisitos y decisiones]
- 2026-11-30 10:43 · Si ya tenemos una casilla de búsqueda arriba (la que busca nodos del árbol), no la podemos aprovechar y transformarla en una casilla de búsqueda sobre la pestaña que tengamos activa ?
