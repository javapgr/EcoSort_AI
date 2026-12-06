# Matriz de trazabilidad — Tarea 02

Asignación de las operaciones para esta tarea: HO-05 (datos y entrenamiento), HO-06 (integración y clasificación), HO-07 (evaluación y evidencias). Los nombres oficiales no se adjuntaron; contrastar esta asignación con la ficha curricular de SENATI antes de entregar.

| Requisito | Operación | Implementación | Archivo relacionado | Estado | Evidencia requerida |
|---|---|---|---|---|---|
| 15 fotos propias de entrenamiento y 5 de prueba por clase, sin cruces | HO-05 | Árbol separado por partición y clase | [Dataset](../Tarea02/dataset/), [README](../README.txt) | Estructura preparada; fotos pendientes | Inventario y revisión de independencia |
| Entrenar y exportar un modelo real con las tres clases | HO-05 | Procedimiento de Teachable Machine y destino de la exportación | [README](../README.txt), [Modelo](../Tarea02/web/model/) | Pendiente de entrenamiento | Captura de clases/entrenamiento y exportación |
| Servir en localhost con Python; interfaz responsive y accesible por teclado | HO-06 | Web estática con controles nativos, foco visible y estados anunciados | [HTML](../Tarea02/web/index.html), [CSS](../Tarea02/web/styles.css) | Implementado; ver QA para cobertura | Captura local y comprobaciones de foco/anchura |
| Selección, arrastre, vista previa, rechazo y limpieza | HO-06 | Validación PNG/JPG/WebP, límite de tamaño y decodificación | [JS](../Tarea02/web/app.js) | Verificado en navegador; ver QA | Carga, rechazo y limpieza observables |
| Detectar modelo ausente y cargar la exportación sin cambiar el código | HO-06 | Verificación HTTP, validación de etiquetas y carga diferida de librerías | [JS](../Tarea02/web/app.js) | Ausencia verificada; exportación real pendiente | Captura sin modelo y con modelo listo |
| Clase, confianza, tres probabilidades y umbral < 70 % | HO-06 | Inferencia local con el modelo; umbral sobre valor sin redondear | [JS](../Tarea02/web/app.js) | Límite verificado con dobles; inferencia real bloqueada | Clasificación real y caso incierto si ocurre |
| Cámara con inicio, detención y liberación | HO-06 | MediaDevices, captura de fotograma y cierre de pistas | [JS](../Tarea02/web/app.js) | Sin dispositivo verificado; cámara real y permiso pendientes | Prueba con dispositivo y permisos |
| Registrar las 15 pruebas y exportar CSV sin excluir fallos | HO-07 | Carga por clase, cuatro estados, aciertos/15 y CSV UTF-8 | [JS](../Tarea02/web/app.js) | Lógica verificada con dobles; evaluación real bloqueada | Tabla y CSV reales |
| Documentar QA y organizar evidencias | HO-07 | Informe, reporte QA y carpeta de evidencias | [QA](QA_REPORT.md), [Informe](INFORME_TECNICO.md), [Evidencias](../evidencias/tarea02/) | Parcial: captura de interfaz disponible | Completar capturas, tabla y resultado tras integrar modelo |
