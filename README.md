# Alto Valle Agent Stack

El stack de programación con agentes de **Alto Valle Technologies** ([altovalletechnologies.com](https://altovalletechnologies.com)). Es el modo oficial de trabajo para programar con agentes en la empresa, publicado como open source para que cualquier persona o empresa lo haga suyo: fork, copia y uso libre, sin costo.

Construido desde la norma v7 de Lauren Tan (SpaceXAI), con su charla y el LIVE de Matt Pocock como fuentes principales. Es una adaptación fiel a ese método: todavía no es la fábrica en producción ni una copia de sistemas internos de SpaceXAI, que no son públicos.

## Mención especial: Proyecto Oracle

Un agradecimiento especial a **Segtem**, autor de la suite [Oracle en PyPI](https://pypi.org/project/oracle-factory/) ([oracle-factory](https://pypi.org/project/oracle-factory/), [oracle-metalenguaje](https://pypi.org/project/oracle-metalenguaje/), [oracle-task](https://pypi.org/project/oracle-task/), [oracle-clue](https://pypi.org/project/oracle-clue/) y [oracle-mcp](https://pypi.org/project/oracle-mcp/)), la implementación determinista de referencia de este stack. Su integración en Alto Valle Agent Stack cuenta con la autorización de su autor, gestionada directamente por Alto Valle Technologies. El detalle de la integración está en `03-verificacion/oracle.md`, y el flujo completo de trabajo, en `FLUJO.md`.

## Qué es

Un orden de trabajo completo para programar con agentes: qué se define primero, cómo se organiza el código, qué se automatiza y qué queda para juicio humano. Cada corrección permanente se vuelve una comprobación automática, no una línea más de texto: «make that a deterministic check instead of adding another line to your rules» [F1 · 6:02].

## Orden de activación

1. Responder el preflight y declarar las puertas de un solo sentido (`01-preflight/`). Sin esto no hay autonomía.
2. Dejar el entorno como ingrediente: mapa de funcionalidades y prohibiciones (`02-entorno/`).
3. Convertir lo repetitivo en una CLI determinista (`03-verificacion/`). Lo mecánico va a código; el juicio queda en el modelo. La implementación de referencia adoptada es la suite Oracle en PyPI (factory, metalenguaje, task, clue, mcp): ver `03-verificacion/oracle.md`.
4. Asignar roles de cocina: chef, jefe de gabinete y sous-chefs (`04-agentes/`).
5. Cerrar cada tarea con evidencia y revisión por muestreo (`05-evidencia/`).
6. Medir entrega, retrabajo, reversiones y costo de verificación (`06-metricas/`).
7. Minar las propias correcciones para crear skills de recall (`07-skills/`).

## Cómo usarlo

Hagan un fork o copien el repositorio y adáptenlo a su contexto: ese es el uso previsto, y la licencia MIT lo permite a personas y empresas por igual, sin costo. Este repo oficial no recibe cambios de terceros: cada fork es una copia propia, con su propio historial. La guía de uso está en `USO.md`. En resumen: cada tarea empieza con su preflight, ningún secreto entra al código, cada cambio cierra con evidencia y las puertas de un solo sentido las aprueba siempre una persona.

## Verificación rápida

```sh
node 03-verificacion/verificar.mjs
```

El verificador confirma estructura, ausencia de secretos evidentes y pendientes marcados. No confirma que una regla esté bien aplicada: eso lo revisa una persona o un juez con contexto fresco.

## Licencia

Código y documentación bajo licencia MIT, ver `LICENSE`. Las citas de las fuentes se usan con su referencia visible en cada archivo.
