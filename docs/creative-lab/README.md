---
title: Creative lab
depends_on: []
threads:
  - 2026-10-03 13:46 · Creative lab | https://claude.ai/code/project/chan_01GmFabmbZMkMrshz1aTJxzL?thread=cmsg_01GmFabmbZMkMrshz1aTJxzLHYC3xQXTEZXFC2gNUuj8d3
---
## Summary
Sala de ideas ("brainstorming room") del proyecto: aquí se debaten ideas de mejoras y nuevos desarrollos antes de decidir si se hacen.
Cada idea es un nodo hijo del lab; una idea es el paso previo a un draft. Mientras se debate no se encamina a su nodo funcional.
Sale del lab cuando se decide: pasa a draft o se ejecuta, y entonces se mueve a su sitio funcional. Una idea descartada queda en el lab con una decisión que lo dice.

## Decisions
- 2026-10-03 13:50 · Nodo hijo de la raíz. Nombre "Creative lab" (`creative-lab`), corregido por Ronald desde "Creatibe lab".
- 2026-10-03 13:50 · Cada idea se debate en su propio hilo como nodo hijo del lab (`creative-lab/<idea>`). Al pasarla a draft o ejecutarla se mueve ("Mover nodo") a su sitio funcional; si se descarta, queda aquí con una decisión que lo dice.
- 2026-10-03 13:50 · [replaced by 2026-10-03 14:45] Una idea llevará `status: idea`, estado previo a draft (opción a de Ronald, 13:42). El prefijo `idea:` y ese estado quedan pendientes en el draft `context-pack/ideas`, porque tocan los prompts, el formato y el visor que cambia PR #10 (Decisiones sustituidas), aún abierto. Hasta entonces las ideas se crean como `draft` dentro del lab.
- 2026-10-03 13:46 · Validado por Ronald: el nodo pasa a estable. El draft `context-pack/ideas` sigue pendiente.
- 2026-10-03 14:16 · Primera idea debatida aquí: "Abrir la conversación del nodo". Ronald la aprobó y salió del lab como draft `viewer/node-card/abrir-conversacion`.
- 2026-10-03 14:45 · Cada idea es un nodo hijo del lab con `status: idea`, estado previo a draft (opción a de Ronald, 13:42), creado con el prefijo `idea:` según `context-pack/ideas`. Al pasarla a draft o ejecutarla, el hilo la encamina y mueve su fichero a su sitio funcional.
- 2026-10-06 11:17 · Idea "Pestaña Overview" debatida aquí (`creative-lab/overview`); Ronald la pasó a draft `viewer/overview`.
- 2026-12-06 09:20 · Nueva idea en debate: SKILLS (entonces `creative-lab/skills`, hoy `viewer/skills`). El nodo del lab pasa a ser carpeta (`creative-lab/README.md`) para alojarla; su ruta no cambia.
- 2026-12-06 18:59 · Idea "SKILLS" debatida aquí; Ronald la sacó del lab como draft `viewer/skills` para ejecutarla.
- 2026-12-07 11:43 · Nueva idea en debate: nombre del nodo en la pestaña (`creative-lab/titulo-pestana`).
- 2026-12-08 12:12 · Idea "Nombre del nodo en la pestaña" (`creative-lab/titulo-pestana`) descartada por Ronald: la lista "Hilos" del proyecto en Claude lo resuelve. Queda en el lab.

## Requirements
- 2026-10-03 10:37 · Esta rama aglutinará diferentes prompts destinados a debatir ideas de mejoras y nuevos desarrollos relacionados con este proyecto, una especie de 'brain storming room'.
- 2026-10-03 10:37 · Simplemente crea la tarea e iré insertando diferentes prompts.
- 2026-10-03 14:45 · Derived from context-pack/ideas: alojar las ideas como nodos hijos con `status: idea`.
