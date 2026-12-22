# Cómo sumarse al Alto Valle Agent Stack

Gracias por sumarse. Este es un proyecto abierto de Alto Valle Technologies ([altovalletechnologies.com](https://altovalletechnologies.com)) y el stack que usamos para programar con agentes.

## Antes de escribir código

1. Leer el `README.md` completo y la norma en `00-norma/origen.md`.
2. Completar el preflight de su tarea (`01-preflight/preflight.md`): definición de terminado, cómo se verifica, qué no se toca, qué lo frena y quién aprueba.

## Reglas del trabajo

- **Puertas de un solo sentido:** borrar datos, envíos externos y gastos los aprueba siempre una persona. Nunca un agente solo.
- **Sin secretos en el código:** las credenciales viven fuera del repositorio, en variables de entorno o bóveda.
- **Lo repetitivo va a la CLI:** si una verificación se hace dos veces, se convierte en comando determinista en `03-verificacion/`, no en texto de reglas.
- **Evidencia al cerrar:** cada tarea entrega la ficha de `05-evidencia/plantilla-evidencia.md` con el comando corrido y su salida.
- **Correcciones que enseñan:** si el chef corrige lo mismo dos veces, eso se vuelve un chequeo automático o una skill de recall en `07-skills/`.

## Flujo de colaboración

1. Bifurcar el repositorio y trabajar en una rama por tarea.
2. Correr `node 03-verificacion/verificar.mjs` y dejarlo en verde (los `PENDIENTE` del área que toca se completan o se explican en el PR).
3. Abrir el pull request con la ficha de evidencia adjunta.
4. Un commit por bloque de cambio, con mensaje claro: qué cambió y por qué.

## Métricas

Medimos entrega real, tasa de retrabajo, reversiones y costo de verificación (`06-metricas/metricas.md`). El volumen de cambios no se reporta como éxito por sí solo.
