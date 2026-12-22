# Capa Oracle: la parte determinista, en código

La suite Oracle (de Segtem, en PyPI) implementa con una CLI lo que esta fábrica pide en prosa: un acuerdo con spec aprobada por una persona, una tarea registrada, evidencia producida por un sensor sobre un checkout limpio, una revisión independiente con su informe validado, y un juicio contra medidas declaradas. **La norma v7 sigue mandando; Oracle es la herramienta, no una fuente nueva de la norma.** Todo lo que Oracle automatiza es lo mecánico: el criterio, los hallazgos y el cierre los decide una persona.

## Paquetes y su rol en la fábrica

| Paquete (versión fijada) | Qué hace | Rol acá | Estado |
|---|---|---|---|
| [oracle-factory](https://pypi.org/project/oracle-factory/) 0.1.0a23 | Coordina el cambio completo: spec en OpenSpec, tarea, sensor de evidencia, revisión, juicio y cierre con aprobación humana | La CLI determinista del paso 3 y el registro del paso 5 | Alpha |
| [oracle-metalenguaje](https://pypi.org/project/oracle-metalenguaje/) 0.39.0 | Lenguaje de medidas: cada medida declara umbral con defensa, testigos, qué requiere y qué NO ve (su alcance es obligatorio); un verde enumera su punto ciego | El motor de medidas del Juez de Evidencia | Beta, se declara experimental |
| [oracle-task](https://pypi.org/project/oracle-task/) 0.2.0 | Tareas como carpetas Markdown dentro del repo, con historia en Git y hechos JSON exportables | El registro del Jefe de Gabinete: registrar y agrupar antes de repartir | Public |
| [oracle-clue](https://pypi.org/project/oracle-clue/) 0.1.0a2 | Prepara un paquete de contexto reproducible de un cambio Git y valida que un informe de revisión externo corresponda a ese paquete (hashes, rutas, rangos) | El sobre cerrado del Juez: contexto inalterable y hallazgos comprobables | Alpha |
| [oracle-mcp](https://pypi.org/project/oracle-mcp/) 0.1.3 | Servidor MCP estrictamente de solo lectura: catálogo, evaluación, desafío, juicio, tareas y cobertura de requisitos | Para que un agente consulte y juzgue sin poder tocar el proyecto | Public (MIT) |

## Mapa a los roles de la fábrica

- **Chef (Sr. Bagli):** aprueba la spec, aprueba el sensor, resuelve cada hallazgo y confirma el cierre. Factory no avanza sin esas cuatro decisiones humanas; un «sin juicio» no habilita el cierre.
- **Jefe de Gabinete:** abre la tarea con oracle-task y sigue el estado del cambio con `oracle-factory estado`: primero registrar y agrupar, después repartir una sola vez lo que era lo mismo.
- **Sous-chef Constructor:** implementa y deja su sensor declarado en la configuración del proyecto. Ojo con el límite que la propia suite declara: el sensor es código de quien trabaja, no una medida independiente. Por eso el sensor lo aprueba una persona antes de correr, y la evidencia vale solo para el commit vigente.
- **Juez de Evidencia:** recibe el paquete de Clue (diff con hashes, contexto declarado, omisiones nombradas), valida el informe contra ese paquete y juzga la evidencia con Oracle contra las medidas acordadas. Clue no encuentra defectos ni aprueba: prepara el contexto y comprueba la integridad del informe.

## Instalación fijada

Factory fija las versiones de sus dependencias (`oracle-metalenguaje==0.39.0`, `oracle-task==0.2.0`, `oracle-clue==0.1.0a2`); se instala todo junto así:

```bash
uv tool install --python 3.13 --with-executables-from oracle-metalenguaje,oracle-task,oracle-clue oracle-factory==0.1.0a23
oracle-factory --proyecto ./mi-proyecto init
oracle-factory --proyecto ./mi-proyecto nuevo --con-ejemplo notas "Comprobar el título de una nota"
```

Requiere Python 3.11+ y Git. Para usar el MCP suelto (proyectos Oracle sin Factory, o agentes sin terminal): `uv tool install oracle-mcp`. **Un solo MCP por proyecto:** Factory trae el suyo (`oracle-factory mcp`); elegir uno, no montar ambos.

## Piloto verificado (2026-12-22, en esta máquina)

- `oracle-factory 0.1.0a23`, `oracle-clue 0.1.0a2` y `oracle-task 0.2.0` quedaron instalados con uv y responden a `--version`; `oracle` (metalenguaje 0.39.0) y `oracle-mcp 0.1.3` también.
- En un proyecto temporal nuevo: `init` creó la estructura, los hooks de Git y la guía para agentes sin crear commits; `nuevo --con-ejemplo notas` creó el cambio `20261222-220357-kxj-notas` y `listar` lo mostró en `espera_aprobacion_spec`. Es el comportamiento correcto: el flujo se detiene donde debe decidir una persona.
- **No verificado todavía:** el recorrido completo hasta `cerrar` en un proyecto real, ni el despliegue. Como manda la norma, primero un bucle chico en local y observado; recién después, producción.

## Límites honestos

- Son versiones alpha/beta/experimentales: fijar versión exacta por proyecto y no perseguir cada release.
- El sensor lo escribe quien trabaja: Factory lo corre sobre un checkout limpio y registra su huella, pero que el sensor mida bien lo revisa una persona.
- Sin la opción de firmas, Factory no autentica a nadie: responsable y modo de trabajo son protocolo entre quienes colaboran, no control de acceso.
- Una medida sin alcance o sin defensa del umbral no carga; si una medida acusa un falso verde, la salida es la mutación, la prueba diferencial o una persona que lo diga. Nunca aflojar la medida para que dé verde.
