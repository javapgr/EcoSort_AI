# Reporte de QA — EcoSort AI, Tarea 02

Entorno: Windows, Python 3.14.7, HTTP local en el puerto 8000, navegador integrado automatizado con Playwright y Node.js 24 para comprobaciones aisladas. No había modelo, pesos ni fotos académicas en el repositorio.

## Verificaciones ejecutadas

| Caso | Método | Resultado |
|---|---|---|
| Servidor, sintaxis y diagnóstico | HTTP local, `node --check` y diagnósticos del editor | HTTP 200; sin errores de sintaxis ni diagnósticos reportados |
| Modelo ausente y reintento | Navegador, servidor real sin exportación | Se muestra el aviso; no se habilitan clasificación ni evaluación. Las dos solicitudes de archivos ausentes dan HTTP 404 esperados. No se detectaron excepciones JavaScript no capturadas en los recorridos observados. |
| Foto válida y arrastre | PNG de QA por el control de archivo y evento drop automatizado | En ambos casos se decodifica y aparece la vista previa. La foto de QA no se incorporó al dataset. |
| Archivo incompatible e imagen corrupta | Texto sin formato y un archivo con MIME PNG pero contenido inválido | Dos rechazos, con mensajes diferenciados; [captura del rechazo de formato](../evidencias/tarea02/rechazo-archivo.png). |
| Limpieza | Navegador, pulsación de «Limpiar» | Oculta la vista previa, restablece el panel de resultado y borra el aviso de archivo inválido. La limpieza de un resultado **real** queda pendiente. |
| Escritorio y anchura estrecha | Navegador; la herramienta impuso un viewport efectivo de 450 px en la comprobación móvil | Tarjetas apiladas y anchura de desplazamiento igual al viewport (450 px). [Captura de escritorio](../evidencias/tarea02/interfaz-sin-modelo.png). |
| Navegación con teclado | Tab y Enter en el enlace de salto | Foco visible y transferencia a la región principal. No equivale a una auditoría completa de accesibilidad. |
| Cámara sin dispositivo | API real de navegador sin cámara disponible | Muestra «No se encontró una cámara disponible». |
| Cámara denegada, inicio y liberación | Simulación controlada del permiso y pista de vídeo de un canvas en el navegador | Se muestra el aviso de permiso denegado; al iniciar aparece la vista previa y al detener la pista queda en estado `ended`. No se usó una cámara física ni se verificó el diálogo nativo de permiso. |
| Umbral y mapeo de etiquetas | Prueba aislada con valores controlados y etiquetas en orden distinto | 69 %: incierto; 70 % y 71 %: no inciertos. Se mantuvo el mapeo por nombre con diferencias de mayúsculas y tildes. |
| Denominador y errores | Prueba aislada con 15 entradas controladas, una incompatible | Permanecen 15 filas; se verificó el denominador fijo y que la entrada inválida queda como error técnico. No es una medición académica. |
| Exportación CSV | Generación aislada y lectura del Blob | Encabezado y 15 filas, comillas/escape y protección de celdas de texto interpretables como fórmulas. No se archivó ningún CSV sintético. |
| Contrato de dependencia | Consulta a los archivos publicados de Teachable Machine Image 0.8.5 | La dependencia declara TensorFlow.js 1.3.1 y la API acepta un objeto de metadatos. No se cargó un modelo real. |

Durante la revisión se ajustó el enlace de salto para transferir el foco al contenido, se permitió limpiar también un aviso de entrada y se fijó la versión de TensorFlow.js declarada por Teachable Machine Image.

## Pendientes y bloqueos

### Preparación de Teachable Machine en VS Code

- Se abrió Teachable Machine Image en el navegador integrado y se configuraron las clases Papel, Plástico y Cartón. WebGL está disponible y el selector local admite seleccionar varias imágenes. No se cargaron archivos.
- El control de entrenamiento permanece deshabilitado sin muestras. El entrenamiento y la descarga de la exportación no se han verificado de extremo a extremo. No se observó un bloqueo del flujo que requiera cambiar a Chrome en esta etapa.
- Las seis carpetas del dataset contienen únicamente marcadores: hay 0 fotos de entrenamiento y 0 fotos de prueba por clase. El servidor local devuelve HTTP 200 para la web y HTTP 404 para el manifiesto del modelo, todavía ausente.

| Caso | Estado | Siguiente verificación |
|---|---|---|
| Permiso nativo y cámara física | Pendiente | Probar con webcam real, conceder y denegar, iniciar y detener. |
| Fotos propias de entrenamiento y prueba | Pendiente: material no suministrado | Incorporar al menos 45 fotos de entrenamiento y 15 independientes de prueba. Validar que no haya cruces. |
| Carga del modelo y pesos, inferencia, probabilidades e incertidumbre reales | Bloqueado por la exportación no disponible | Incorporar el modelo auténtico y probar una foto por clase y un fotograma real. |
| Tabla, descarga CSV e índice de aciertos en las 15 fotos | Bloqueado por falta del modelo y del dataset reservado | Ejecutar el lote y conservar tabla, CSV y capturas reales; documentar errores e inciertos si aparecen. |
| Confirmación curricular | Pendiente | Contrastar la matriz HO-05/06/07 con la ficha oficial. La preparación del ZIP de las tres tareas queda fuera del QA de la web. |
