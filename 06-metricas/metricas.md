# Métricas propias

Sin estas cuatro, el volumen de PRs no se reporta como éxito. Las cifras de los videos son autodeclaradas y sin marco común (norma v7, sección 7).

| Métrica | Definición | Cómo se mide | Valor |
|---|---|---|---|
| Entrega real | Cambio que llegó a producción y alguien usó | Registro de despliegue más uso observado | PENDIENTE |
| Tasa de retrabajo | Correcciones sobre lo ya entregado | Correcciones / entregas del período | PENDIENTE |
| Reversiones | Entregas revertidas | Conteo de reversiones del período | PENDIENTE |
| Costo de verificación | Tokens y tiempo gastados en verificar | Registro de la CLI y de los agentes | PENDIENTE |

## Reglas

- El volumen es consecuencia del sistema, no su prueba.
- «solo vas a automatizar la producción de basura» [F4 · 6:55] si se escala antes de que el bucle chico funcione: primero local, después escala. «the best place to start is local» [F5 · 23:18].
- Si algo tiene que pasar todas las veces, se vuelve hook o comando de CLI: «si algo tiene que pasar todas las veces, hazlo un hook» [F6 · 8:00].
