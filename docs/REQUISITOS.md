# Mapa de requisitos curriculares — EcoSort AI

| Bloque | Operaciones | Artefactos | Estado basado en evidencia |
|---|---|---|---|
| HT-01 | HO-01 Colab; HO-02 recursos, archivos, NumPy, Pandas, Matplotlib | `notebooks/EcoSort_AI (1).ipynb` | Código y outputs persistidos; ejecución integral no certificada (ver notas QA/notebook). |
| HT-02 | HO-03 redes TensorFlow; HO-04 regresión lineal/gráficos | `notebooks/EcoSort_AI (1).ipynb`, `notebooks/artifacts/` | Implementación presente; métricas de notebook no se deben confundir con los resultados de evaluación web. |
| HT-03 | HO-05 Teachable Machine; HO-06 exportación con Python; HO-07 integración web TensorFlow.js | `notebooks/EcoSort_AI_HT04.ipynb`, `webapp/web/`, `webapp/dataset/`, `webapp/resultados/` | Modelo cargado y 15 imágenes evaluadas; 13 aciertos, 1 error, 1 incierto, 0 técnicos, 86,67 %. |
| HT-04 | HO-08 OpenCV; HO-09 TensorFlow Lite; HO-10 TinyML | `desktop_app/`, `evidencias/tarea04/`, sección HT-04 del notebook | Pruebas Keras/TFLite y procesamiento OpenCV disponibles; TinyML es propuesta, no despliegue en hardware. |

## Límites y trazabilidad

- El dataset tiene carpetas separadas; independencia visual/procedencia de cada foto no queda probada por la estructura por sí sola.
- El conjunto de 15 evaluaciones mostró confusión papel/cartón y no demuestra generalización.
- HT-04 usa área manual y no calcula dimensiones desde píxeles.
- Los notebooks auténticos son distintos. Las copias históricas Tarea01/Tarea02 no los sustituyen. Véase `PORTFOLIO_NOTES.md`.
- Consultar `QA_REPORT.md` para pruebas verificadas, pendientes y bloqueadas.
