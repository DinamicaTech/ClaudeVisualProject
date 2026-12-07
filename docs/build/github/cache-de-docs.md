---
title: Caché de los docs en el navegador
depends_on: [build/aviso-de-carga]
status: draft
---
## Summary
Pendiente: guardar en el navegador una copia de los md leídos de GitHub, por versión de fichero, para que volver a abrir un proyecto o pulsar F5 descargue solo los ficheros que han cambiado.

## Decisions
- 2026-12-07 09:02 · Creado como draft en el hilo "Mostrar carga al abrir proyecto", que construyó el aviso de carga (`build/aviso-de-carga`): hoy la copia de cada fichero vive solo en memoria, así que cada F5 vuelve a bajar todos los md (unos 190 en ProContaVF).

## Requirements
- 2026-12-07 09:01 · Ok, sí guárdalo como borrador.
- 2026-12-07 09:01 · draft: Guardar en el navegador (IndexedDB) una copia de cada md leído de GitHub, indexada por su versión (sha), para que al volver a abrir un proyecto o pulsar F5 solo se descarguen los ficheros que han cambiado. Decir cuánto ocupa y cómo se borra, y medir la mejora con ProContaVF.
