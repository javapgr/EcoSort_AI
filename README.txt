EcoSort AI — SENATI PIAD-528

COMPONENTES
notebooks/EcoSort_AI (1).ipynb       Notebook principal auténtico.
notebooks/EcoSort_AI_HT04.ipynb      Notebook HT-04 auténtico.
notebooks/artifacts/                 Modelos y CSV históricos Colab.
webapp/web/                          Clasificador web TensorFlow.js.
webapp/dataset/                      Dataset dividido por clase/partición.
webapp/resultados/                   Evaluación real de 15 imágenes.
desktop_app/                         GUI Python, OpenCV, modelos y pruebas.
evidencias/                          Capturas y comparaciones.

EJECUCIÓN WEB (desde la raíz)
python -m http.server 8000 --bind 127.0.0.1
Abrir http://127.0.0.1:8000/webapp/web/

ESCRITORIO
python -m pip install -r desktop_app/requirements.txt
python desktop_app/app.py
python -m pytest desktop_app/test_tarea04.py -q

RESULTADO WEB REGISTRADO
15 pruebas: 13 aciertos, 1 error de clasificación, 1 incierto, 0 errores técnicos; 86,67 %.
Se observó confusión papel-cartón; no implica garantía de generalización.

LIMITACIONES
HT-04 requiere área manual. TinyML está documentado como propuesta, sin hardware probado.
OpenAI Codex apoyó implementación, QA y documentación; no generó datos ni métricas.
