from pathlib import Path

import cv2
import numpy as np
import pytest

from tarea04 import (
    DEFAULT_MODEL,
    KERAS_MODEL,
    MAX_AREA_CM2,
    MIN_AREA_CM2,
    Tarea04Error,
    predict_image,
    predict_keras,
    predict_tflite,
    read_image,
    validate_area,
)


def test_recovered_models_exist() -> None:
    assert KERAS_MODEL.is_file()
    assert DEFAULT_MODEL.is_file()


@pytest.mark.parametrize("value", [MIN_AREA_CM2, MAX_AREA_CM2, "250"])
def test_valid_area(value: float | str) -> None:
    assert MIN_AREA_CM2 <= validate_area(value) <= MAX_AREA_CM2


@pytest.mark.parametrize("value", ["", "abc", None, 99.99, 1000.01])
def test_invalid_area(value: object) -> None:
    with pytest.raises(Tarea04Error):
        validate_area(value)  # type: ignore[arg-type]


def test_missing_photo_is_rejected() -> None:
    with pytest.raises(Tarea04Error, match="No existe la fotografía"):
        read_image(Path(__file__).with_name("no-existe.jpg"))


@pytest.mark.parametrize("area", [200.0, 500.0, 900.0])
def test_keras_and_tflite_predictions_match(area: float) -> None:
    assert predict_tflite(area) == pytest.approx(predict_keras(area), abs=1e-6)


def test_opencv_processing_and_result_generation(tmp_path: Path) -> None:
    photo = tmp_path / "foto.png"
    result = tmp_path / "resultado.jpg"
    image = np.zeros((160, 240, 3), dtype=np.uint8)
    cv2.rectangle(image, (30, 30), (210, 130), (255, 255, 255), -1)
    assert cv2.imwrite(str(photo), image)
    prediction = predict_image(photo, 500, result_path=result)
    assert result.is_file()
    assert result.stat().st_size > 0
    assert prediction.weight_g == pytest.approx(predict_tflite(500), abs=1e-6)
