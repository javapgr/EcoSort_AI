# EcoSort AI

**SENATI · PIAD-528 · Tarea 02 · Ingeniería de Software con Inteligencia Artificial · V semestre**

EcoSort AI es una aplicación web local para clasificar residuos a partir de una imagen o de un fotograma de cámara. La interfaz está preparada para identificar tres clases: **Papel**, **Plástico** y **Cartón**.

La inferencia está diseñada para ejecutarse en el navegador. Las imágenes no se envían a un servidor; Python se utiliza únicamente para servir los archivos estáticos durante el desarrollo local.

> **Estado actual:** la interfaz y la lógica de integración están implementadas y cuentan con verificaciones técnicas. La exportación real de Teachable Machine, las fotografías académicas y la evaluación de 15 casos todavía están pendientes. Por ese motivo, este repositorio no declara métricas de rendimiento del modelo.

## Contenido y alcance

Este repositorio contiene exclusivamente la web de la **Tarea 02**. Las tareas 01 y 03, así como la exportación HDF5, se desarrollan por separado en Google Colab y no forman parte de este workspace.

No se implementan aquí notebooks, regresión lineal, OpenCV, TensorFlow Lite, backend, base de datos ni servicios de pago.

## Stack tecnológico

- **HTML5, CSS3 y JavaScript vanilla** para la interfaz responsive.
- **TensorFlow.js 1.3.1** para la ejecución de inferencia en el navegador.
- **Teachable Machine Image 0.8.5** para cargar el modelo exportado y obtener predicciones.
- **MediaDevices API** para el modo de cámara.
- **Python 3 / `http.server`** para servir la aplicación localmente.
- **CDN jsDelivr** para descargar TensorFlow.js y Teachable Machine al cargar un modelo.

No se requiere npm ni instalar paquetes de Python. La conexión a Internet es necesaria para descargar las librerías del CDN cuando se utiliza el modelo.

## Arquitectura

```text
Usuario
  ├─ selecciona o arrastra una imagen
  └─ inicia la cámara y captura un fotograma
             │
             ▼
Interfaz web (HTML + CSS + JavaScript)
  ├─ valida formato, tamaño y decodificación
  ├─ muestra vista previa y estados
  ├─ solicita y libera permisos/pistas de cámara
  ├─ carga model.json, metadata.json y pesos desde web/model/
  └─ ejecuta la inferencia en el navegador
             │
             ▼
TensorFlow.js + Teachable Machine Image
  ├─ Papel
  ├─ Plástico
  └─ Cartón

Python http.server ── sirve archivos estáticos; no procesa imágenes
```

La aplicación comprueba que la exportación tenga exactamente las clases esperadas, relaciona las predicciones por nombre y aplica un umbral estricto: una probabilidad máxima **inferior a 70 %** se muestra como resultado incierto.

## Estructura del proyecto

```text
EcoSort_AI/
├─ Tarea02/
│  ├─ dataset/
│  │  ├─ entrenamiento/
│  │  │  ├─ papel/
│  │  │  ├─ plastico/
│  │  │  └─ carton/
│  │  └─ prueba/
│  │     ├─ papel/
│  │     ├─ plastico/
│  │     └─ carton/
│  ├─ resultados/             # CSV reales después de evaluar
│  └─ web/
│     ├─ assets/
│     ├─ model/               # exportación TensorFlow.js pendiente
│     ├─ app.js
│     ├─ index.html
│     └─ styles.css
├─ docs/
│  ├─ INFORME_TECNICO.md
│  ├─ QA_REPORT.md
│  └─ REQUISITOS.md
├─ evidencias/
│  └─ tarea02/
├─ AGENTS.md
├─ README.md                  # documentación del proyecto
└─ README.txt                 # requisito obligatorio de SENATI
```

> En el árbol anterior, el archivo técnico se encuentra realmente como [`docs/INFORME_TECNICO.md`](docs/INFORME_TECNICO.md). Se mantiene la referencia a [`README.txt`](README.txt) porque su conservación es obligatoria.

## Ejecución local

Desde la raíz del repositorio:

```powershell
cd Tarea02/web
python -m http.server 8000
```

Abrir en el navegador:

```text
http://localhost:8000
```

No abrir la aplicación mediante `file://`. Para limitar el servidor al equipo local:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Detener el servidor con `Ctrl+C`. Se recomienda utilizar Chrome, Edge o Firefox actualizado. La cámara requiere un contexto seguro como `localhost` y permiso del navegador.

## Integración del modelo TensorFlow.js

1. Preparar al menos **15 fotografías propias de entrenamiento** y **5 fotografías propias e independientes de prueba por clase**.
2. Guardarlas en las carpetas correspondientes de [`Tarea02/dataset/`](Tarea02/dataset/), sin mezclar entrenamiento y prueba.
3. Crear en Teachable Machine Image un proyecto de imagen con las clases `Papel`, `Plástico` y `Cartón`.
4. Entrenar utilizando únicamente las fotografías de entrenamiento.
5. Exportar como **TensorFlow.js** y descomprimir el resultado directamente en [`Tarea02/web/model/`](Tarea02/web/model/).

La carpeta del modelo debe contener, como mínimo, `model.json`, `metadata.json` y todos los archivos de pesos con sus nombres originales. No se deben renombrar los pesos ni anidar la exportación dentro de otra carpeta.

Al iniciar, la web comprueba la disponibilidad y las etiquetas del modelo. Si la exportación no está presente, informa la ausencia y mantiene deshabilitadas la clasificación y la evaluación. Cuando se incorpora una exportación válida, la carga se realiza sin modificar el código fuente y debe aparecer el estado **“Modelo listo”**.

## Funcionalidades implementadas

- Selección y arrastre de imágenes JPG, PNG o WebP de hasta 10 MB.
- Validación de formato, tamaño y decodificación de archivos.
- Vista previa y limpieza de la fuente y del resultado.
- Inicio, detención y liberación de la cámara.
- Resultado por clase, confianza y tres barras de probabilidad.
- Resultado incierto para confianza estrictamente menor a 70 %.
- Evaluación de cinco imágenes por clase, con 15 filas conservadas.
- Exportación CSV en UTF-8, manteniendo los casos inciertos y los errores técnicos.

La tasa de aciertos de la evaluación se calcula como **aciertos / 15 × 100**. No hay un valor publicado porque el modelo real y las fotografías reservadas de prueba aún no se han incorporado.

## Estado real del desarrollo

| Área | Estado | Observación |
|---|---|---|
| Interfaz web y responsive | Implementado | Verificado en escritorio y en una anchura estrecha. |
| Servidor local | Verificado | HTTP 200 con Python HTTP Server. |
| Selección, arrastre y validación | Verificado | Incluye rechazo de formato e imagen dañada. |
| Ausencia del modelo | Verificado | Informa el problema y conserva bloqueadas las acciones dependientes. |
| Cámara | Parcialmente verificado | Se probaron estados sin dispositivo y permisos controlados; falta webcam física. |
| Dataset académico | Pendiente | Actualmente hay 0 fotografías de entrenamiento y 0 de prueba por clase. |
| Exportación e inferencia real | Bloqueado | Falta la exportación auténtica de Teachable Machine y sus pesos. |
| Evaluación de 15 imágenes y CSV real | Bloqueado | Depende del dataset reservado y del modelo integrado. |

Para el detalle de verificaciones, pendientes y bloqueos, consultar [`docs/QA_REPORT.md`](docs/QA_REPORT.md). La matriz de requisitos está en [`docs/REQUISITOS.md`](docs/REQUISITOS.md) y la arquitectura técnica en [`docs/INFORME_TECNICO.md`](docs/INFORME_TECNICO.md).

## Capturas disponibles

Las siguientes capturas son evidencias reales de la aplicación durante el QA técnico. No representan una clasificación del modelo ni una métrica académica.

### Interfaz sin modelo

![Interfaz de EcoSort AI sin exportación del modelo](evidencias/tarea02/interfaz-sin-modelo.png)

### Rechazo de archivo

![Mensaje de rechazo de archivo incompatible](evidencias/tarea02/rechazo-archivo.png)

Las evidencias de entrenamiento, clasificación real, tabla de 15 pruebas y CSV se incorporarán cuando estén disponibles; no se generan datos sintéticos para sustituirlas.

## Apoyo de IA

Se utilizó OpenAI Codex para implementar la web, redactar documentación y apoyar el QA técnico. No se generaron fotografías académicas, pesos, predicciones, métricas finales ni evidencias de entrenamiento con IA.

## Documentación relacionada

- [`README.txt`](README.txt): guía base obligatoria de SENATI; se conserva sin reemplazar.
- [`docs/QA_REPORT.md`](docs/QA_REPORT.md): verificaciones realizadas, pendientes y bloqueos.
- [`docs/REQUISITOS.md`](docs/REQUISITOS.md): matriz de trazabilidad de la Tarea 02.
- [`docs/INFORME_TECNICO.md`](docs/INFORME_TECNICO.md): arquitectura, flujo de clasificación y evaluación.
- [`evidencias/tarea02/`](evidencias/tarea02/): evidencias disponibles de la aplicación.
