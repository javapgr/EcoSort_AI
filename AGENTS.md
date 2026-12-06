# EcoSort AI — SENATI PIAD-528

## Alcance

- Este workspace es exclusivo de la web de la Tarea 02 (V semestre): interfaz, integración del modelo TensorFlow.js, dataset y evaluación.
- Las tareas 01 y 03 y la exportación HDF5 se desarrollan por separado en Google Colab. No implementar notebooks, regresión lineal, OpenCV ni TensorFlow Lite en este workspace.
- Organizar las tres tareas juntas solo al preparar el ZIP de entrega. No agregar archivos a las carpetas de tareas ajenas a la web; conservar los archivos existentes y eliminar esas carpetas únicamente si están vacías.
- Usar HTML5, CSS3, JavaScript vanilla, TensorFlow.js, Teachable Machine Image y Python HTTP Server. No agregar frameworks frontend, backend, base de datos ni servicios de pago.
- Mantener responsabilidades claras y cambios pequeños. Etiquetar las clases Papel, Plástico y Cartón. No falsificar pesos, predicciones, métricas ni evidencias.

## Datos y verificación

- Mantener al menos 15 fotos propias de entrenamiento y cinco fotos propias e independientes de prueba **por clase**. Separarlas antes de entrenar; evitar duplicados y tomas casi idénticas cruzadas.
- Colocar la exportación TensorFlow.js completa en `Tarea02/web/model/`, conservando los nombres de los pesos.
- La web debe funcionar vía localhost sin el modelo, informar su ausencia y habilitar la inferencia al incorporar una exportación válida sin modificar el código.
- Verificar selección y arrastre, vista previa, limpieza, cámara, resultado, barras y el límite estricto de confianza inferior al 70 %. La evaluación debe registrar 15 casos y calcular aciertos/15 × 100; los inciertos y los fallos no reducen el denominador.
- Separar en QA lo verificado, lo pendiente y lo bloqueado. Los dobles de pruebas de software no son evidencia académica del modelo.
- Declarar el apoyo de IA en el informe y guardar únicamente las nuevas evidencias de la web en `evidencias/tarea02/`.
