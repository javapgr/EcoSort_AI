# Organización y conservación

## Componentes finales

- `notebooks/`: notebooks auténticos distintos y outputs originales.
- `notebooks/artifacts/`: peso_papel.csv, peso_papel.keras, peso_papel.h5 y peso_papel.tflite históricos únicos conservados para el flujo Colab.
- `webapp/`: web, modelo TF.js, datasets y CSV evaluación.
- `desktop_app/`: GUI, OpenCV/TFLite, modelos Keras/TFLite, pruebas y resultado existente.

## Limpieza por SHA256

Se calcularon nuevamente hashes para estos pares confirmados idénticos:

- `Tarea01/peso_papel.keras` = `Tarea02/peso_papel.keras`; se conservó un ejemplar en `notebooks/artifacts/peso_papel.keras`.
- `Tarea01/peso_papel.csv` = `Tarea02/peso_papel (1).csv`; se conservó `notebooks/artifacts/peso_papel.csv`.
- `Tarea01/tarea01.ipynb` = `Tarea02/EcoSort_AI.ipynb`; eran copias antiguas, distintas de los notebooks auténticos actuales.

Se eliminaron únicamente los duplicados Tarea02 de esos pares y ambas copias antiguas de notebook. Los archivos únicos peso_papel.h5/TFLite de Tarea02 se conservaron en `notebooks/artifacts/`; los modelos de la aplicación, imágenes de datos, resultado HT-04, notebooks auténticos y evidencias también se conservaron. Las carpetas Tarea01/Tarea02/Tarea04, vacías tras reubicar artefactos, se retiraron.
