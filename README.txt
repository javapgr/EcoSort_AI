EcoSort AI — SENATI PIAD-528
Tarea 02 | Ingeniería de Software con Inteligencia Artificial | V semestre

La aplicación identifica papel, plástico y cartón a partir de una foto o del
fotograma actual de una cámara. La inferencia se ejecuta en el navegador:
las imágenes no se envían a un servidor. Python solo sirve archivos estáticos.

ALCANCE LOCAL
Este workspace contiene solo el desarrollo de la web de la Tarea 02.
Las tareas 01 y 03 y la exportación HDF5 se trabajan por separado en Google
Colab. Aquí no se implementan notebooks, regresión lineal, OpenCV ni
TensorFlow Lite. Las tres tareas se organizarán juntas al preparar el ZIP final.

DEPENDENCIAS
- Navegador moderno (Chrome, Edge o Firefox) y Python 3.
- Internet para descargar TensorFlow.js 1.3.1 y Teachable Machine Image 0.8.5
  desde jsDelivr al cargar un modelo. Google Fonts es opcional; hay fuentes locales
  de respaldo. No se necesita npm ni instalar paquetes de Python.
- Una exportación TensorFlow.js de Google Teachable Machine Image (pendiente).
- Cámara opcional para el modo de captura; localhost es un contexto seguro.

ESTRUCTURA
  Tarea02/web/                HTML, CSS, JavaScript, model/ y assets/.
  Tarea02/dataset/            entrenamiento/ y prueba/, separados por clase.
  Tarea02/resultados/         CSV reales una vez ejecutada la evaluación.
  evidencias/tarea02/         Evidencias de la aplicación y su evaluación.
  docs/                       Requisitos, informe técnico y QA.

PREPARAR EL DATASET E INTEGRAR EL MODELO
1. Captura como mínimo 15 fotos propias de entrenamiento y cinco propias e
   independientes de prueba por clase (45 de entrenamiento y 15 de prueba).
   Usa distintos objetos, fondos e iluminaciones. No uses fotos de prueba
   ni sus copias o tomas casi idénticas para entrenar.
2. Coloca las fotos en las subcarpetas papel/, plastico/ y carton/ correspondientes.
3. En Teachable Machine, crea un Proyecto de imagen estándar con las clases
   Papel, Plástico y Cartón. Carga solo las fotos de entrenamiento y entrena.
4. Exporta el modelo: TensorFlow.js > Descargar mi modelo. Descomprime en
   Tarea02/web/model/ sin anidar otro directorio. Deben quedar model.json,
   metadata.json y todos los pesos con sus nombres originales. No edites
   el manifiesto ni renombres los pesos. No se requiere cambiar app.js.
5. Recarga la página o selecciona «Reintentar carga». Debe mostrar «Modelo listo».
   Si no carga, revisa la exportación, las clases, los archivos y el acceso al CDN.

EJECUCIÓN (desde la raíz del repositorio)
  cd Tarea02/web
  python -m http.server 8000

  Abrir http://localhost:8000 (no usar file://).
  Para limitar el acceso al equipo: python -m http.server 8000 --bind 127.0.0.1
  Para detener el servidor: Ctrl+C.

PROCEDIMIENTO DE PRUEBAS
- Selecciona o arrastra una foto JPG, PNG o WebP (hasta 10 MB). Revisa la
  vista previa, pulsa «Clasificar» y comprueba clase, confianza y tres barras.
  Si la confianza es inferior al 70 %, debe aparecer «Resultado incierto».
  Pulsa «Limpiar» y verifica que desaparezcan imagen y resultado.
- Prueba con un archivo incompatible y con un archivo de imagen dañado.
- Inicia la cámara, concede o deniega permisos y comprueba el mensaje.
  Con permiso, clasifica un fotograma y detén la cámara.
- En Evaluación, selecciona cinco imágenes de prueba por cada clase, pulsa
  «Evaluar 15 imágenes» y revisa todas las filas. Solo los aciertos no inciertos
  cuentan para el numerador; el denominador siempre es 15.
- Pulsa «Exportar CSV» y copia el archivo descargado a Tarea02/resultados/.
  Si la hoja de cálculo no detecta columnas automáticamente, importa el
  archivo como UTF-8, separado por coma. Conserva la tabla y capturas reales.
- Consulta docs/QA_REPORT.md para ver qué se comprobó y qué queda pendiente.

APOYO DE IA
Se utilizó OpenAI Codex para implementar la web, redactar la documentación y
apoyar el QA técnico. No se generaron fotos académicas ni resultados del modelo.
