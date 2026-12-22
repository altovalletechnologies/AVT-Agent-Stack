# Flujo de trabajo de la fábrica de software

El recorrido completo de un cambio: desde el pedido hasta el cierre, con las decisiones humanas marcadas como puertas. La norma v7 manda el método; la suite Oracle ejecuta la parte mecánica.

```mermaid
flowchart TD
    A["Pedido: Sr. Bagli o un agente de proyecto"] --> B["Jefe de Gabinete registra la tarea<br/>oracle-task: registrar y agrupar antes de repartir"]
    B --> C{"Preflight completo:<br/>qué es terminado, cómo se verifica,<br/>qué no se toca, qué frena al agente,<br/>dónde queda el resultado, quién aprueba"}
    C -->|falta algo| B
    C -->|completo| D["Propuesta y spec del cambio<br/>OpenSpec"]
    D --> E{"El Sr. Bagli aprueba la spec<br/>puerta de un solo sentido"}
    E -->|no| D
    E -->|sí| F["Factory importa los requisitos a Oracle<br/>nacen sin medir"]
    F --> G{"Medidas confirmadas por una persona:<br/>umbral con defensa y alcance declarado"}
    G -->|no| F
    G -->|sí| H["Sous-chef Constructor construye<br/>bucle interno, hacia la intención aprobada"]
    H --> I["Sensor del proyecto sobre un checkout limpio<br/>evidencia atada al commit vigente"]
    I --> J["Clue prepara el paquete de revisión<br/>diff, hashes y contexto reproducible"]
    J --> K["Juez de Evidencia, contexto fresco<br/>sin ver la conversación del constructor"]
    K --> L["Informe validado contra el paquete Clue<br/>hashes, rutas y rangos comprobados"]
    L --> M{"¿Hallazgos abiertos?"}
    M -->|sí| H
    M -->|no| N["Oracle juzga la evidencia<br/>contra las medidas acordadas"]
    N -->|rojo o sin juicio| H
    N -->|verde| O{"El Sr. Bagli confirma el cierre<br/>puerta de un solo sentido"}
    O -->|no| H
    O -->|sí| P["Cierre y entrega medida"]
    P --> Q["Toda corrección repetida se vuelve<br/>chequeo automático o skill de recall"]
    Q --> F
```

## El flujo, paso a paso

1. **Pedido y registro.** El Sr. Bagli o un agente de proyecto (Q Pinta?, Sofía, ORBI, Alto Valle Technologies) pasa la tarea al Jefe de Gabinete, que la registra con oracle-task antes de repartir nada. Primero registrar y agrupar; después, arreglar una sola vez lo que era lo mismo.
2. **Preflight.** Sin las seis respuestas y sin declarar las puertas de un solo sentido (enviar, borrar, pagar, publicar), no hay autonomía: el flujo vuelve al registro.
3. **Spec aprobada.** La propuesta se escribe como spec y la aprueba el Sr. Bagli. Un agente puede proponer; aprobar es de una persona.
4. **Medidas acordadas.** Factory pasa los requisitos a Oracle sin medir; una persona confirma qué medida prueba cada requisito, con su umbral defendido y su alcance (qué NO ve) declarado.
5. **Construcción.** El Sous-chef Constructor trabaja en el bucle interno hacia la foto de intención aprobada. Lo mecánico ya está en código; el juicio queda en el modelo.
6. **Evidencia.** El sensor del proyecto corre sobre un checkout limpio del commit y deja los hechos registrados. Cambia el código: la evidencia vence y hay que repetir revisión y juicio.
7. **Revisión independiente.** Clue arma el paquete reproducible; el Juez de Evidencia, con contexto fresco y sin la conversación del constructor, emite el informe y este se valida contra el paquete.
8. **Juicio.** Oracle juzga la evidencia contra las medidas. Sin juicio verde no hay cierre; el «sin juicio» no habilita nada.
9. **Cierre humano.** El Sr. Bagli confirma el cierre. Es la segunda puerta de un solo sentido del recorrido.
10. **Aprendizaje.** Cada corrección que se repite se convierte en un chequeo automático o en una skill de recall, nunca en una línea más de texto. El bucle vuelve a las medidas.

La suite Oracle que ejecuta los pasos 1, 4, 6, 7 y 8 está documentada en `03-verificacion/oracle.md`. Esta fábrica no escala antes de que este bucle chico funcione en local: primero un cambio observado de punta a punta, recién después volumen.
