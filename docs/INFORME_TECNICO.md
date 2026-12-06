# Informe técnico — EcoSort AI, Tarea 02

## Arquitectura

Python sirve los archivos estáticos. El navegador controla la interfaz, decodifica imágenes y solicita permisos de cámara. Una vez detectada una exportación válida, carga TensorFlow.js y Teachable Machine Image. La biblioteca aplica el preprocesamiento del modelo y realiza la inferencia en el navegador, sin enviar imágenes al servidor. Las fotos y el historial no se guardan en la web.

## Flujo de clasificación

1. Seleccionar una imagen o iniciar la cámara. Se acepta JPG, PNG o WebP de hasta 10 MB; el navegador comprueba que puede decodificar el archivo.
2. Clasificar la imagen o el fotograma actual. Las tres probabilidades se asocian por etiqueta, sin depender del orden de la exportación ni de mayúsculas o tildes.
3. Mostrar la clase de mayor probabilidad y su confianza. Si la probabilidad máxima sin redondear es estrictamente inferior a 0,70, mostrar «Resultado incierto» y conservar la clase candidata.
4. Limpiar la fuente y el resultado para empezar otra vez. Detener la cámara, cambiar de fuente o salir de la página libera sus pistas de vídeo.

## Evaluación y métrica

El usuario carga cinco fotos independientes de cada clase. Cada fila registra archivo, clase esperada, clase candidata si se obtuvo, confianza, estado y detalle técnico si aplica. Un resultado incierto no se cuenta como acierto aunque la candidata coincida. Un fallo técnico deja vacía la confianza, no la establece en cero. La tasa de aciertos es aciertos ÷ 15 × 100; ninguna fila se excluye. El CSV conserva las 15 filas con encabezado y codificación UTF-8.

## Evidencias

| Evidencia | Ubicación y estado |
|---|---|
| Entrenamiento y exportación | Guardar la captura en [evidencias de Tarea 02](../evidencias/tarea02/). Pendiente. |
| Interfaz local sin modelo | [Captura real](../evidencias/tarea02/interfaz-sin-modelo.png). Disponible. |
| Clasificación real y casos de error o incertidumbre observados con el modelo | Guardar capturas en [evidencias de Tarea 02](../evidencias/tarea02/). Pendiente. |
| Tabla de 15 pruebas y descarga | Guardar captura de tabla en [evidencias de Tarea 02](../evidencias/tarea02/) y CSV en [resultados](../Tarea02/resultados/). Pendiente. |

No se incluye una cifra de rendimiento: faltan la exportación entrenada y las fotografías propias.

## Apoyo de IA

Se usó OpenAI Codex para implementación, pruebas técnicas y redacción. Los dobles de prueba únicamente comprueban la lógica del software. No se usaron para generar predicciones académicas, fotografías, pesos, métricas finales ni evidencias de entrenamiento.
