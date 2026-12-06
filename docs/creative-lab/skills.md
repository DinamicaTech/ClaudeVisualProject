---
title: SKILLS
depends_on: []
status: idea
threads:
  - 2026-12-06 09:20 · Valorar gestión de Skills en CVP | https://claude.ai/code/project/chan_01GmFabmbZMkMrshz1aTJxzL?thread=cmsg_01GmFabmbZMkMrshz1aTJxzLTUaqDTbx2J5hMzXoFPzTXx
---
## Summary
Idea en debate: si CVP debe incorporar la gestión de Skills, las carpetas con un fichero `SKILL.md` que un asistente carga solo cuando la tarea lo pide, y, si es que sí, cómo y qué aportaría.
Valoración del hilo, aceptada por Ronald: todavía no. Lo que una Skill daría a CVP (cargar una regla solo cuando hace falta) ya lo resuelven el prompt de la página y `global-rules`, sin depender de un asistente concreto, y hoy ningún proyecto de Ronald tiene Skills que gestionar.
Aparcada por Ronald el 2026-12-06: no se hace nada y la idea queda en el lab, sin preguntas abiertas, para retomarla si aparece alguna de las señales de sus Decisions.

## Decisions
- 2026-12-06 09:20 · Creada en el lab como idea.
- 2026-12-06 09:20 · Qué es una Skill (documentación de Claude Code y de agentskills.io consultada el 2026-12-06): una carpeta con un `SKILL.md`, que lleva un nombre, una descripción de cuándo usarla y, debajo, instrucciones en Markdown; puede traer ficheros de referencia y scripts. El asistente solo tiene siempre presentes el nombre y la descripción de cada Skill; lee las instrucciones completas cuando la tarea encaja con la descripción o cuando el usuario escribe `/nombre`. En un repositorio viven en `.claude/skills/<nombre>/SKILL.md`; también pueden ser personales (en el ordenador o en la cuenta de claude.ai). El formato es un estándar abierto ("Agent Skills") creado por Anthropic y adoptado por otros asistentes, aunque cada uno lo busca en su propia carpeta y Claude Code le añade campos propios.
- 2026-12-06 09:20 · Solape con CVP: una Skill es un procedimiento que se carga bajo demanda, y eso es lo que ya hacen el prompt de la página (dice el nodo, los ficheros y la regla que toca) y `global-rules` (el procedimiento). La diferencia es quién decide cargarlo: en CVP lo decide el prompt, siempre; en una Skill lo decide el asistente según la descripción, y puede no activarla. Para reglas de obligado cumplimiento, el mecanismo de CVP es más fiable.
- 2026-12-06 09:20 · Formas posibles, de menos a más coste: (A) no hacer nada; (B) repartir las reglas poco frecuentes de las CVP rules ("Requirements load", "Ideas") en ficheros aparte que el prompt nombra solo cuando tocan, sin Skills; (C) que CVP entregue sus reglas como Skills en `.claude/skills/`; (D) que la página muestre, cree y edite las Skills de cada proyecto, como hace con los nodos.
- 2026-12-06 09:20 · Valoración del hilo: (C) duplica la entrega de reglas (dos sitios que mantener al día, uno de ellos atado a la carpeta de cada asistente) y rompe que CVP no dependa de un asistente; el ahorro es pequeño, porque el bloque de CVP rules ocupa unos 19 KB (una parte pequeña de lo que un hilo puede leer). (D) gestiona algo que hoy no existe en ningún proyecto de Ronald. (B) da el mismo ahorro que (C) sin Skills, y ya se descartó en la versión 16 de las reglas (`global-rules`, 2026-11-23 12:50). Recomendación: (A) por ahora, y retomar la idea si se da alguna de estas señales: los hilos empiezan a saltarse reglas por la longitud de `global-rules`; Ronald empieza a usar Skills en sus proyectos y quiere verlas en el mapa; o CVP necesita llevar scripts a proyectos que no tienen sus herramientas.
- 2026-12-06 09:22 · Idea aparcada por Ronald: CVP no incorpora por ahora ninguna gestión de Skills (forma A). Solo quería validar si se perdía algo por no usarlas, y los hilos no se saltan reglas. La idea no se descarta: sigue en el lab como idea y se retoma si se da alguna de las señales de la valoración anterior.

## Requirements
- 2026-12-06 09:15 · No hemos hecho ninguna gestión de Skills dentro del gestor del proyecto, básicamente porque no las he usado nunca ni tengo por la mano su creación y funcionamiento.
- 2026-12-06 09:15 · Crees que vale la pena incorporarlo a CVP ?
- 2026-12-06 09:15 · Si es que sí, cómo y qué aportaría ?
- 2026-12-06 09:15 · idea: Valorar si CVP debe incorporar la gestión de Skills (carpetas con un SKILL.md que el asistente carga bajo demanda) y, si es que sí, cómo y qué aportaría.
- 2026-12-06 09:20 · [answered 2026-12-06 09:22] question: Qué esperabas de "gestionar Skills" en CVP: A) que la página muestre y permita crear las Skills de cada proyecto; B) que CVP entregue sus propias reglas como Skills; C) solo saber si nos estamos perdiendo algo. Recomendado C: aparcar la idea en el lab con las señales para retomarla.
- 2026-12-06 09:20 · [answered 2026-12-06 09:22] question: Notas hoy que los hilos se saltan reglas u olvidan pasos de `global-rules`: A) no; B) sí, de vez en cuando. Con A no hay motivo para cargar reglas bajo demanda; con B valdría la pena estudiar la forma (B) de las Decisions antes que las Skills.
- 2026-12-06 09:22 · No, simplemente es una funcionalidad que no estoy usando y necesitaba validar si aportaba algo.
- 2026-12-06 09:22 · Me parece bien aparcar la idea
- 2026-12-06 09:22 · answer: qué esperabas de "gestionar Skills" → C, solo saber si nos estamos perdiendo algo.
- 2026-12-06 09:22 · answer: los hilos se saltan reglas → No.
