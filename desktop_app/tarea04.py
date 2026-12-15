"""Procesamiento OpenCV e inferencia de peso con los modelos HT04."""

from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path
from typing import Any

try:
    import cv2
except ImportError:  # Permite probar validaciones antes de instalar dependencias.
    cv2 = None  # type: ignore[assignment]

try:
    import numpy as np
except ImportError:  # Permite importar validaciones sin NumPy.
    np = None  # type: ignore[assignment]


MIN_AREA_CM2 = 100.0
MAX_AREA_CM2 = 1000.0
MODEL_DIR = Path(__file__).with_name("imagenes")
KERAS_MODEL = MODEL_DIR / "peso_papel.keras"
DEFAULT_MODEL = MODEL_DIR / "peso_papel.tflite"
DEFAULT_RESULT = Path(__file__).with_name("resultado.jpg")


class Tarea04Error(Exception):
    """Error esperado de entrada, procesamiento o inferencia."""


@dataclass(frozen=True)
class Prediction:
    area_cm2: float
    weight_g: float
    result_path: Path


def validate_area(area_cm2: float | str) -> float:
    """Valida el área física permitida, incluidos los límites."""
    try:
        area = float(area_cm2)
    except (TypeError, ValueError) as exc:
        raise Tarea04Error("El área debe ser un número en cm².") from exc
    if not MIN_AREA_CM2 <= area <= MAX_AREA_CM2:
        raise Tarea04Error("El área debe estar entre 100 y 1000 cm².")
    return area


def _dependencies() -> tuple[Any, Any]:
    if cv2 is None or np is None:
        raise Tarea04Error("Faltan dependencias. Instala requirements.txt antes de ejecutar HT04.")
    return cv2, np


def _tensorflow() -> Any:
    try:
        import tensorflow as tf
    except ImportError as exc:
        raise Tarea04Error("TensorFlow no está instalado. Instala requirements.txt manualmente.") from exc
    return tf


def load_keras_model(model_path: str | Path = KERAS_MODEL) -> Any:
    model = Path(model_path)
    if not model.is_file():
        raise Tarea04Error(f"No existe el modelo Keras: {model}")
    return _tensorflow().keras.models.load_model(str(model), compile=False)


def load_interpreter(model_path: str | Path = DEFAULT_MODEL) -> Any:
    """Carga el intérprete TensorFlow Lite real."""
    model = Path(model_path)
    if not model.is_file():
        raise Tarea04Error(f"No existe el modelo TFLite: {model}")
    interpreter = _tensorflow().lite.Interpreter(model_path=str(model))
    interpreter.allocate_tensors()
    return interpreter


def read_image(image_path: str | Path) -> Any:
    """Lee una fotografía con OpenCV y rechaza rutas o imágenes inválidas."""
    path = Path(image_path)
    if not path.is_file():
        raise Tarea04Error(f"No existe la fotografía: {path}")
    cv, _ = _dependencies()
    image = cv.imread(str(path), cv.IMREAD_COLOR)
    if image is None:
        raise Tarea04Error(f"OpenCV no pudo leer la fotografía: {path}")
    return image


def _scalar_output(values: Any, output_detail: dict[str, Any] | None = None) -> float:
    _, numpy = _dependencies()
    result = numpy.asarray(values, dtype=numpy.float32).reshape(-1)
    if result.size != 1:
        raise Tarea04Error(f"El modelo debe devolver un peso escalar; devolvió {result.size} valores.")
    if output_detail:
        scale, zero_point = output_detail.get("quantization", (0.0, 0))
        if scale:
            result = (result - zero_point) * scale
    return float(result[0])


def predict_keras(area_cm2: float | str, model_path: str | Path = KERAS_MODEL) -> float:
    """Obtiene la predicción real del modelo Keras para un área."""
    area = validate_area(area_cm2)
    _, numpy = _dependencies()
    model = load_keras_model(model_path)
    values = model.predict(numpy.array([[area]], dtype=numpy.float32), verbose=0)
    return _scalar_output(values)


def predict_tflite(area_cm2: float | str, model_path: str | Path = DEFAULT_MODEL) -> float:
    """Obtiene la predicción real del modelo TFLite para un área."""
    area = validate_area(area_cm2)
    _, numpy = _dependencies()
    interpreter = load_interpreter(model_path)
    input_detail = interpreter.get_input_details()[0]
    shape = tuple(int(value) for value in input_detail["shape"])
    if int(numpy.prod(shape)) != 1:
        raise Tarea04Error(f"El modelo espera una entrada escalar; forma recibida: {shape}")
    tensor = numpy.full(shape, area, dtype=input_detail["dtype"])
    interpreter.set_tensor(input_detail["index"], tensor)
    interpreter.invoke()
    output_detail = interpreter.get_output_details()[0]
    return _scalar_output(interpreter.get_tensor(output_detail["index"]), output_detail)


def _annotate(image: Any, area_cm2: float, weight_g: float) -> Any:
    cv, _ = _dependencies()
    gray = cv.cvtColor(image, cv.COLOR_BGR2GRAY)
    _, mask = cv.threshold(gray, 0, 255, cv.THRESH_BINARY + cv.THRESH_OTSU)
    contours, _ = cv.findContours(mask, cv.RETR_EXTERNAL, cv.CHAIN_APPROX_SIMPLE)
    if contours:
        contour = max(contours, key=cv.contourArea)
        cv.drawContours(image, [contour], -1, (0, 180, 0), 2)
    cv.putText(image, f"Papel: {weight_g:.3f} g", (20, 35), cv.FONT_HERSHEY_SIMPLEX, 0.8, (0, 80, 180), 2, cv.LINE_AA)
    cv.putText(image, f"Area: {area_cm2:.2f} cm2", (20, 70), cv.FONT_HERSHEY_SIMPLEX, 0.65, (0, 80, 180), 2, cv.LINE_AA)
    return image


def predict_image(
    image_path: str | Path,
    area_cm2: float | str,
    model_path: str | Path = DEFAULT_MODEL,
    result_path: str | Path = DEFAULT_RESULT,
) -> Prediction:
    """Procesa una fotografía, infiere con TFLite y guarda resultado.jpg."""
    area = validate_area(area_cm2)
    image = read_image(image_path)
    weight = predict_tflite(area, model_path)
    output = Path(result_path)
    output.parent.mkdir(parents=True, exist_ok=True)
    cv_module, _ = _dependencies()
    if not cv_module.imwrite(str(output), _annotate(image.copy(), area, weight)):
        raise Tarea04Error(f"No se pudo guardar el resultado: {output}")
    return Prediction(area, weight, output)
