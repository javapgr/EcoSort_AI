"""Interfaz Tkinter para la aplicación HT04."""

from __future__ import annotations

import base64
import tkinter as tk
from pathlib import Path
from tkinter import filedialog, messagebox

from tarea04 import DEFAULT_RESULT, Tarea04Error, predict_image


class Tarea04App:
    def __init__(self, root: tk.Tk) -> None:
        self.root = root
        self.root.title("EcoSort AI · HT04 Edge AI")
        self.root.geometry("720x620")
        self.image_path: Path | None = None
        self.preview: tk.PhotoImage | None = None

        tk.Label(root, text="EcoSort AI · Peso de papel", font=("Segoe UI", 16, "bold")).pack(pady=12)
        controls = tk.Frame(root)
        controls.pack(fill="x", padx=16)
        tk.Button(controls, text="Seleccionar fotografía", command=self.select_image).grid(row=0, column=0, padx=4, pady=4)
        tk.Label(controls, text="Área (cm²):").grid(row=0, column=1, padx=(18, 4))
        self.area_entry = tk.Entry(controls, width=12)
        self.area_entry.grid(row=0, column=2, padx=4)
        tk.Button(controls, text="Predecir", command=self.predict).grid(row=0, column=3, padx=4)
        self.file_label = tk.Label(root, text="No se ha seleccionado una fotografía.", anchor="w")
        self.file_label.pack(fill="x", padx=20, pady=6)
        self.result_label = tk.Label(root, text="Resultado pendiente.", font=("Segoe UI", 12), anchor="w", justify="left")
        self.result_label.pack(fill="x", padx=20, pady=6)
        self.image_label = tk.Label(root)
        self.image_label.pack(expand=True, padx=16, pady=12)

    def select_image(self) -> None:
        selected = filedialog.askopenfilename(
            title="Seleccionar fotografía",
            filetypes=[("Imágenes", "*.jpg *.jpeg *.png *.bmp"), ("Todos los archivos", "*.*")],
        )
        if selected:
            self.image_path = Path(selected)
            self.file_label.config(text=str(self.image_path))

    def predict(self) -> None:
        if self.image_path is None:
            messagebox.showerror("Entrada inválida", "Selecciona una fotografía.")
            return
        try:
            prediction = predict_image(self.image_path, self.area_entry.get(), result_path=DEFAULT_RESULT)
            self.result_label.config(text=f"Peso estimado: {prediction.weight_g:.3f} g\nÁrea: {prediction.area_cm2:.2f} cm²\nResultado: {prediction.result_path}")
            self._show_result(prediction.result_path)
        except Tarea04Error as exc:
            messagebox.showerror("No se pudo procesar", str(exc))

    def _show_result(self, result_path: Path) -> None:
        import cv2

        image = cv2.imread(str(result_path))
        if image is None:
            return
        success, encoded = cv2.imencode(".png", image)
        if success:
            data = base64.b64encode(encoded.tobytes()).decode("ascii")
            self.preview = tk.PhotoImage(data=data)
            self.image_label.config(image=self.preview)


def main() -> None:
    root = tk.Tk()
    Tarea04App(root)
    root.mainloop()


if __name__ == "__main__":
    main()
