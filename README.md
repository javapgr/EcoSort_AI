# EcoSort AI

Portafolio SENATI PIAD-528 con dos notebooks de Google Colab, un clasificador web de residuos y una aplicación de escritorio Python para estimación de peso con OpenCV/TensorFlow Lite.

## Componentes

1. **Notebook principal:** [`notebooks/EcoSort_AI (1).ipynb`](notebooks/EcoSort_AI%20%281%29.ipynb).
2. **Notebook HT-04:** [`notebooks/EcoSort_AI_HT04.ipynb`](notebooks/EcoSort_AI_HT04.ipynb).
   Modelos/CSV históricos del flujo Colab: [`notebooks/artifacts/`](notebooks/artifacts/).
3. **Web:** [`webapp/web/`](webapp/web/), dataset y resultados en `webapp/`.
4. **Escritorio:** [`desktop_app/`](desktop_app/), con código, modelos y pruebas.

## Resultado web

Evaluación local de 15 imágenes: **13 aciertos, 1 error, 1 incierto, 0 errores técnicos; 86,67 % (13/15)**. Se observó confusión entre papel y cartón. [CSV](webapp/resultados/evaluacion-15.csv) · [captura](evidencias/tarea02/evaluacion-15-resultados.png).

## Ejecutar

Desde la raíz, servir la aplicación web:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Abrir `http://127.0.0.1:8000/webapp/web/`. Requiere Internet para bibliotecas CDN; cámara disponible en localhost con permiso.

Escritorio, con dependencias de `desktop_app/requirements.txt`:

```powershell
python -m pip install -r desktop_app/requirements.txt
python desktop_app/app.py
python -m pytest desktop_app/test_tarea04.py -q
```

## Limitaciones

HT-04 utiliza área ingresada manualmente. TinyML se presenta como propuesta; no se declara ejecución en hardware. Los resultados disponibles no garantizan generalización. Ver [QA](docs/QA_REPORT.md) y [notas de consolidación](docs/PORTFOLIO_NOTES.md).

Se utilizó OpenAI Codex para implementación, QA y documentación; no generó fotos, modelos ni resultados reportados.
