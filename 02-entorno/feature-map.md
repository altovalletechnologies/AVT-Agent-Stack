# Mapa de funcionalidades

Origen: los guard files de GrokBot se partieron en directorios de funcionalidades (norma v7, sección 4). Cada funcionalidad lleva sus reglas junto al código, para que el agente tropiece con ellas a tiempo: «it stumbles into the rules» [F10 · 31:30].

## Plantilla por funcionalidad

### PENDIENTE: nombre de la funcionalidad

- **Qué hace:** PENDIENTE
- **Archivos:** PENDIENTE
- **Reglas que no puede romper:** PENDIENTE
- **Cómo se verifica:** PENDIENTE (comando de la CLI determinista)
- **Puertas de un solo sentido cercanas:** PENDIENTE

## Prohibiciones del entorno

- Nada de secretos en el código: van fuera del repositorio, en variables de entorno o bóveda.
- Nada de reconstruir la verificación desde cero por agente: si se repite, es un comando de la CLI.
- Nada de cargar todas las reglas en el contexto: cada regla vive junto a su funcionalidad.
- El código bueno es el fácil de cambiar: «a good code base is a code base that's easy to make changes in» [F10 · 25:50].
