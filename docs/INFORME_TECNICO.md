# Informe técnico — EcoSort AI

## Alcance y arquitectura

El portafolio contiene cuatro bloques curriculares. HT-01/HT-02 se documentan en los notebooks Colab conservados. HT-03 combina interfaz estática HTML/CSS/JavaScript, Teachable Machine Image y TensorFlow.js; Python `http.server` entrega archivos, mientras la inferencia web ocurre en el navegador. HT-04 usa Python/Tkinter, OpenCV para leer/preprocesar fotografías y TensorFlow Lite para estimar peso desde un área ingresada manualmente.

## HT-03 — flujo web

JPG/JPEG/JFIF, PNG y WebP hasta 10 MB se validan y decodifican para preview/clasificación. La cámara captura un fotograma cuando el usuario concede permiso. Las etiquetas se mapean por nombre (Papel, Plástico, Cartón). Si la probabilidad máxima no redondeada es estrictamente menor a 0,70, el resultado se marca incierto.

La evaluación acepta cinco imágenes por clase, registra siempre 15 filas y conserva errores técnicos e incertidumbre. Exactitud = aciertos/15 × 100. El resultado real almacenado es 13/15 = 86,67 %, con un error, un incierto y cero errores técnicos. Se observó confusión papel/cartón; esta muestra no acredita generalización.

## HT-04 — procesamiento e inferencia

OpenCV lee/redimensiona/convierte imágenes; área se ingresa en cm². Keras y TFLite reciben un escalar y producen peso estimado. No se infiere área automáticamente. Las comparaciones y evidencias están en `evidencias/tarea04/`. TinyML, Edge/Fog y Raspberry Pi/Arduino Nano 33 BLE Sense son propuesta documentada; no hay despliegue físico reportado.

## Evidencia y QA

- Web: `evidencias/tarea02/`, CSV: `webapp/resultados/evaluacion-15.csv`.
- HT-04: `evidencias/tarea04/`.
- Notebooks originales: `notebooks/EcoSort_AI (1).ipynb` y `notebooks/EcoSort_AI_HT04.ipynb`; dos notebooks auténticos distintos, conservados sin editar.
- Estado detallado, pendientes y límites: `docs/QA_REPORT.md` y `docs/PORTFOLIO_NOTES.md`.

OpenAI Codex apoyó implementación, QA técnico y documentación. No se usó para generar fotos, pesos o métricas reportadas.
