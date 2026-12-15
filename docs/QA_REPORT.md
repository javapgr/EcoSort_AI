# Reporte de QA — EcoSort AI, Tarea 02

## Validación funcional JFIF — 2026-12-14

**Causa raíz:** las imágenes de prueba son JPEG/JFIF válidas (`FF D8 FF E0 … JFIF`). El navegador entrega estos archivos con MIME `image/jpeg`, pero la aplicación no admitía la extensión `.jfif`; algunas rutas de carga dependían además de `Image.decode()`.

**Corrección:** `app.js` acepta `.jfif` y `image/jfif` junto con JPG/JPEG, PNG y WebP, conserva la comprobación de tamaño y decodifica mediante eventos `load`/`error`. La etiqueta Cartón se normaliza correctamente y fue mostrada sin problemas.

**Evaluación real del conjunto reservado (15 imágenes):**

| Total | Aciertos | Errores de clasificación | Inciertos | Errores técnicos | Exactitud |
|---:|---:|---:|---:|---:|---:|
| 15 | 13 | 1 | 1 | 0 | 86,67 % |

El error de clasificación observado fue papel predicho como cartón (79,26 %); un segundo caso de papel/cartón resultó incierto (57,29 %). La confusión papel-cartón es una limitación observada del modelo; no se reentrenó. El CSV íntegro está en [`webapp/resultados/evaluacion-15.csv`](../webapp/resultados/evaluacion-15.csv) y la captura de la tabla en [`evidencias/tarea02/evaluacion-15-resultados.png`](../evidencias/tarea02/evaluacion-15-resultados.png).

El CSV anterior del intento fallido no se encontró en las ubicaciones de resultados/evidencias al iniciar este cierre; por tanto, no fue posible conservarlo.

## Verificaciones anteriores y pendientes

La interfaz, selección/arrastre, preview, limpieza, clasificación, umbral estricto `<70 %`, evaluación fija de 15 filas y exportación CSV tienen lógica implementada. En esta sesión se probó la carga real del modelo TF.js, la decodificación JFIF y el lote real de 15 imágenes. Cámara física y permisos reales siguen pendientes. La exactitud aquí reportada corresponde únicamente al conjunto local evaluado y no certifica generalización.

No se ejecutaron pruebas sintéticas para sustituir resultados académicos. No se hicieron cambios al diseño ni se reentrenó el modelo.
