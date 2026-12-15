# EcoSort AI — SENATI PIAD-528

## Alcance del repositorio

Este repositorio reúne cuatro bloques curriculares HT-01…HT-04 del portafolio EcoSort AI. La estructura actual mantiene notebooks Colab, clasificador web, dataset y aplicación Edge/TFLite. Antes de mover archivos, verificar rutas relativas, imports y manifiestos; mantener pequeños los cambios.

## Mapa curricular

- HT-01 (HO-01/02): Colab, recursos, archivos, NumPy, Pandas y Matplotlib; notebook `notebooks/EcoSort_AI (1).ipynb`.
- HT-02 (HO-03/04): TensorFlow, redes neuronales y regresión lineal; mismo notebook original.
- HT-03 (HO-05/07): Teachable Machine, exportación e integración TensorFlow.js; `webapp/web/` y notebook `notebooks/EcoSort_AI (1).ipynb`.
- HT-04 (HO-08/10): OpenCV, TensorFlow Lite y propuesta TinyML; `desktop_app/` y `notebooks/EcoSort_AI_HT04.ipynb`.

Conservar los dos notebooks auténticos con nombre y outputs originales. Son distintos de las copias antiguas en Tarea01/Tarea02. No editar outputs para fabricar una ejecución completa.

## Reglas de cambios

- Conservar nombres y rutas de los archivos de pesos referenciados por aplicaciones y tests.
- Etiquetas web: Papel, Plástico y Cartón. Umbral incierto estricto: confianza inferior a 70 %.
- Mantener 15 pruebas registradas y denominador fijo de 15; registrar errores e inciertos, no excluirlos.
- Conservar fotos/modelos/evidencias académicas reales. No falsificar pesos, predicciones, métricas ni evidencias.
- No reentrenar modelos salvo instrucción explícita; no añadir frameworks/backend innecesarios.
- No crear archivos sintéticos como evidencia académica. Dobles de pruebas solo prueban software.
- Declarar apoyo de IA en documentación.

## Verificación

- Web: servir desde raíz con `python -m http.server 8000 --bind 127.0.0.1`, luego abrir `/webapp/web/`.
- HT-04: `python -m pytest desktop_app/test_tarea04.py -q` con dependencias declaradas en `desktop_app/requirements.txt`.
- Distinguir pruebas funcionales, pruebas simuladas, pendientes y bloqueadas en `docs/QA_REPORT.md`.
- No iniciar entrenamiento ni modificar resultados persistidos como parte de una validación.
