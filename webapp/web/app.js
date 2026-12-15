'use strict';

const CLASSES = [
  { id: 'papel', name: 'Papel' },
  { id: 'plastico', name: 'Plástico' },
  { id: 'carton', name: 'Cartón' }
];
const MIN_CONFIDENCE = 0.70;
const PER_CLASS = 5;
const TEST_TOTAL = CLASSES.length * PER_CLASS;
const MODEL_URL = './model/model.json';
const METADATA_URL = './model/metadata.json';
const MAX_BYTES = 10 * 1024 * 1024;
const IMAGE_TYPES = ['image/jpeg', 'image/jfif', 'image/png', 'image/webp'];
const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.jfif', '.png', '.webp'];

const byId = (id) => document.getElementById(id);
const preview = byId('preview');
const video = byId('video');
const imageFile = byId('image-file');
const drop = byId('drop');
const testInputs = CLASSES.map(({ id }) => byId('test-' + id));
let model = null;
let loadingModel = false;
let busy = false;
let imageLoading = false;
let imageReady = false;
let previewUrl = null;
let cameraStream = null;
let cameraStarting = false;
let cameraReady = false;
let sourceVersion = 0;
let rows = [];

function status(id, message, tone = 'neutral') {
  const element = byId(id);
  element.textContent = message;
  element.dataset.tone = tone;
}

function refreshControls() {
  byId('reload').disabled = loadingModel || busy || Boolean(model);
  byId('classify').disabled = busy || !model || !(imageReady || cameraReady);
  byId('clear').disabled = busy || !(imageLoading || previewUrl || cameraStream || cameraStarting || byId('input-status').textContent);
  byId('camera').disabled = busy;
  byId('camera').textContent = cameraStream || cameraStarting ? 'Detener cámara' : 'Iniciar cámara';
  imageFile.disabled = busy;
  testInputs.forEach((input) => { input.disabled = busy; });
  byId('evaluate').disabled = busy || !model || !testInputs.every((input) => input.files.length === PER_CLASS);
  byId('export').disabled = busy || rows.length !== TEST_TOTAL;
  byId('export-xlsx').disabled = busy || rows.length !== TEST_TOTAL;
}

function classId(label) {
  return label.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function loadScript(url) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = url;
    script.onload = resolve;
    script.onerror = () => {
      script.remove();
      reject(new Error('No se pudo descargar TensorFlow.js o Teachable Machine. Verifica Internet.'));
    };
    document.head.append(script);
  });
}

async function loadModel() {
  loadingModel = true;
  byId('model-panel').dataset.tone = 'neutral';
  status('model-status', 'Comprobando la exportación de Teachable Machine…');
  refreshControls();
  try {
    const responses = await Promise.all([MODEL_URL, METADATA_URL].map((url) => fetch(url, { cache: 'no-cache' })));
    if (responses.some((response) => response.status === 404)) {
      throw new Error('Modelo no disponible. Copia model.json, metadata.json y los pesos originales en la carpeta model.');
    }
    if (responses.some((response) => !response.ok)) {
      throw new Error('No se pudo leer la exportación. Revisa el servidor local.');
    }
    const metadata = await responses[1].json();
    const ids = Array.isArray(metadata.labels) && metadata.labels.every((label) => typeof label === 'string')
      ? metadata.labels.map(classId)
      : [];
    if (ids.length !== CLASSES.length || !CLASSES.every(({ id }) => ids.includes(id))) {
      throw new Error('La exportación debe tener exactamente las clases Papel, Plástico y Cartón.');
    }
    status('model-status', 'Cargando TensorFlow.js y los pesos del modelo…');
    if (!globalThis.tf) {
      await loadScript('https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@1.3.1/dist/tf.min.js');
    }
    if (!globalThis.tmImage) {
      await loadScript('https://cdn.jsdelivr.net/npm/@teachablemachine/image@0.8.5/dist/teachablemachine-image.min.js');
    }
    model = await globalThis.tmImage.load(MODEL_URL, metadata);
    byId('model-panel').dataset.tone = 'success';
    status('model-status', 'Modelo listo. La inferencia se ejecuta en este navegador.');
  } catch (error) {
    byId('model-panel').dataset.tone = 'warning';
    const known = /^(Modelo no disponible|No se pudo|La exportación)/.test(error.message);
    status('model-status', known ? error.message : 'No se pudo cargar el modelo. Revisa el formato de exportación y que estén todos los pesos originales.');
  } finally {
    loadingModel = false;
    refreshControls();
  }
}

function validateFile(file) {
  const extension = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
  if (!IMAGE_EXTENSIONS.includes(extension) || (file.type && !IMAGE_TYPES.includes(file.type))) {
    throw new Error('Formato incompatible. Usa JPG, JFIF, PNG o WebP.');
  }
  if (file.size === 0 || file.size > MAX_BYTES) throw new Error('La imagen está vacía o supera los 10 MB.');
}

function decodeImage(url) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('No se pudo decodificar la imagen.'));
    image.src = url;
  });
}

function stopCamera() {
  if (cameraStream) cameraStream.getTracks().forEach((track) => track.stop());
  cameraStream = null;
  cameraStarting = false;
  cameraReady = false;
  video.pause();
  video.srcObject = null;
  video.hidden = true;
}

function resetResult() {
  status('result-state', 'ESPERANDO IMAGEN');
  byId('result-material').textContent = '—';
  byId('result-confidence').textContent = '—';
  byId('result-progress').value = 0;
  byId('result-progress').hidden = true;
  byId('result-guidance').hidden = true;
  byId('result-summary').dataset.tone = 'neutral';
  for (const { id } of CLASSES) {
    byId('bar-' + id).value = 0;
    byId('bar-' + id).hidden = true;
    byId('value-' + id).textContent = '—';
  }
}

function clearSource() {
  sourceVersion += 1;
  stopCamera();
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = null;
  imageLoading = false;
  imageReady = false;
  preview.removeAttribute('src');
  preview.hidden = true;
  imageFile.value = '';
  resetResult();
  status('input-status', '');
  refreshControls();
}

async function selectImage(file) {
  if (busy || !file) return;
  clearSource();
  const version = sourceVersion;
  try {
    validateFile(file);
    imageLoading = true;
    previewUrl = URL.createObjectURL(file);
    preview.src = previewUrl;
    status('input-status', 'Cargando imagen…');
    refreshControls();
    await decodeImage(previewUrl);
    if (version !== sourceVersion) return;
    preview.hidden = false;
    imageReady = true;
    status('input-status', 'Imagen lista: ' + file.name);
  } catch (error) {
    if (version !== sourceVersion) return;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = null;
    preview.removeAttribute('src');
    status('input-status', error.name === 'EncodingError' ? 'No se pudo leer la imagen. Puede estar dañada.' : error.message, 'error');
  } finally {
    if (version === sourceVersion) {
      imageLoading = false;
      refreshControls();
    }
  }
}

async function toggleCamera() {
  if (cameraStream || cameraStarting) {
    clearSource();
    status('input-status', 'Cámara detenida.');
    return;
  }
  clearSource();
  const version = sourceVersion;
  if (!navigator.mediaDevices?.getUserMedia) {
    status('input-status', 'La cámara no está disponible aquí. Usa localhost o HTTPS en un navegador compatible.', 'error');
    refreshControls();
    return;
  }
  cameraStarting = true;
  status('input-status', 'Esperando permiso para usar la cámara…');
  refreshControls();
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false });
    if (version !== sourceVersion) {
      stream.getTracks().forEach((track) => track.stop());
      return;
    }
    cameraStream = stream;
    video.srcObject = stream;
    video.hidden = false;
    await video.play();
    if (version !== sourceVersion) return;
    if (!video.videoWidth) throw new Error('No se pudo obtener una imagen de la cámara.');
    stream.getVideoTracks().forEach((track) => track.addEventListener('ended', () => {
      if (cameraStream !== stream) return;
      clearSource();
      status('input-status', 'La cámara se desconectó.', 'error');
      refreshControls();
    }));
    cameraReady = true;
    status('input-status', 'Cámara lista. Clasificar analiza un fotograma.');
  } catch (error) {
    if (version !== sourceVersion) return;
    stopCamera();
    const messages = {
      NotAllowedError: 'Permiso de cámara denegado. Puedes habilitarlo en el navegador o cargar una imagen.',
      NotFoundError: 'No se encontró una cámara disponible.',
      NotReadableError: 'No se pudo acceder a la cámara. Puede estar ocupada.'
    };
    status('input-status', messages[error.name] || 'No se pudo iniciar la cámara.', 'error');
  } finally {
    if (version === sourceVersion) {
      cameraStarting = false;
      refreshControls();
    }
  }
}

async function predict(source) {
  const predictions = await model.predict(source);
  const probabilities = CLASSES.map(({ id, name }) => {
    const score = predictions.find(({ className }) => classId(className) === id)?.probability;
    if (!Number.isFinite(score) || score < 0 || score > 1) {
      throw new Error('El modelo devolvió probabilidades inválidas.');
    }
    return { id, name, score };
  });
  const best = probabilities.reduce((highest, current) => current.score > highest.score ? current : highest);
  return { probabilities, best, uncertain: best.score < MIN_CONFIDENCE };
}

function percent(value) {
  return new Intl.NumberFormat('es-PE', { style: 'percent', maximumFractionDigits: 2 }).format(value);
}

async function classify() {
  const version = sourceVersion;
  busy = true;
  resetResult();
  status('result-state', 'CLASIFICANDO');
  refreshControls();
  try {
    let source = preview;
    if (cameraReady) {
      source = document.createElement('canvas');
      source.width = video.videoWidth;
      source.height = video.videoHeight;
      source.getContext('2d').drawImage(video, 0, 0);
    }
    const { probabilities, best, uncertain } = await predict(source);
    if (version !== sourceVersion) return;
    status('result-state', uncertain ? 'BAJA CONFIANZA' : 'CLASIFICADO');
    byId('result-material').textContent = best.name.toLocaleUpperCase('es-PE');
    byId('result-confidence').textContent = percent(best.score);
    byId('result-progress').value = best.score;
    byId('result-progress').hidden = false;
    byId('result-guidance').hidden = !uncertain;
    byId('result-summary').dataset.tone = uncertain ? 'warning' : 'success';
    for (const { id, score } of probabilities) {
      byId('bar-' + id).value = score;
      byId('bar-' + id).hidden = false;
      byId('value-' + id).textContent = percent(score);
    }
  } catch {
    if (version === sourceVersion) {
      status('result-state', 'ERROR');
      byId('result-material').textContent = '—';
      byId('result-confidence').textContent = '—';
      byId('result-summary').dataset.tone = 'warning';
      byId('result-guidance').textContent = 'No se pudo clasificar. Intenta con otra imagen.';
      byId('result-guidance').hidden = false;
    }
  } finally {
    busy = false;
    refreshControls();
  }
}

function resetEvaluation() {
  rows = [];
  byId('rows').replaceChildren();
  byId('evaluation-results').hidden = true;
  const counts = testInputs.map((input) => input.files.length);
  const total = counts.reduce((sum, count) => sum + count, 0);
  const invalid = counts.some((count) => count > PER_CLASS);
  status('evaluation-status', total + ' de ' + TEST_TOTAL + ' imágenes seleccionadas. Selecciona exactamente cinco por clase.', invalid ? 'error' : 'neutral');
  refreshControls();
}

async function evaluateImage(file, expected) {
  let url;
  try {
    validateFile(file);
    url = URL.createObjectURL(file);
    const image = await decodeImage(url);
    const { best, uncertain } = await predict(image);
    let outcome = 'Error de clasificación';
    if (uncertain) outcome = 'Resultado incierto';
    else if (best.name === expected) outcome = 'Acierto';
    return { file: file.name, expected, predicted: best.name, score: best.score, outcome, detail: '' };
  } catch (error) {
    const detail = error.name === 'EncodingError' ? 'No se pudo decodificar la imagen.' : error.message;
    return { file: file.name, expected, predicted: '', score: null, outcome: 'Error técnico', detail };
  } finally {
    if (url) URL.revokeObjectURL(url);
  }
}

function rowValues(row, csv = false) {
  const confidence = row.score === null ? '' : csv ? (row.score * 100).toFixed(6) : percent(row.score);
  return [row.file, row.expected, row.predicted, confidence, row.outcome, row.detail];
}

async function evaluate() {
  resetEvaluation();
  busy = true;
  refreshControls();
  try {
    for (const [index, input] of testInputs.entries()) {
      for (const file of input.files) {
        status('evaluation-status', 'Evaluando imagen ' + (rows.length + 1) + ' de ' + TEST_TOTAL + '…');
        rows.push(await evaluateImage(file, CLASSES[index].name));
      }
    }
    const counts = ['Acierto', 'Error de clasificación', 'Resultado incierto', 'Error técnico']
      .map((outcome) => rows.filter((row) => row.outcome === outcome).length);
    const [correct, incorrect, uncertain, failed] = counts;
    status('metrics', percent(correct / TEST_TOTAL) + ' de aciertos (' + correct + '/' + TEST_TOTAL + ') · ' +
      incorrect + ' errores de clasificación · ' + uncertain + ' inciertos · ' + failed + ' errores técnicos');
    for (const row of rows) {
      const tr = byId('rows').insertRow();
      for (const value of rowValues(row)) tr.insertCell().textContent = value || '—';
    }
    byId('evaluation-results').hidden = false;
    status('evaluation-status', 'Evaluación finalizada: ' + rows.length + ' de ' + TEST_TOTAL + ' imágenes registradas.');
  } catch {
    resetEvaluation();
    status('evaluation-status', 'No se pudo finalizar la evaluación. Vuelve a intentarlo.', 'error');
  } finally {
    busy = false;
    refreshControls();
  }
}

function csvCell(value) {
  // Evita interpretar nombres de archivo o mensajes como fórmulas de hojas de cálculo.
  const safe = /^(\s*[=+@-]|[\t\r\n])/.test(value) ? "'" + value : value;
  return '"' + safe.replaceAll('"', '""') + '"';
}

function exportCsv() {
  const header = ['Imagen', 'Esperada', 'Predicha', 'Confianza (%)', 'Estado', 'Detalle'];
  const csv = [header, ...rows.map((row) => rowValues(row, true))]
    .map((row) => row.map(csvCell).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob(['\uFEFF', csv, '\r\n'], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'ecosort-evaluacion.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  status('evaluation-status', 'CSV preparado con las 15 pruebas.');
}

async function exportXlsx() {
  try {
    if (!globalThis.ExcelJS) {
      await new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js';
        script.onload = resolve;
        script.onerror = () => reject(new Error('No se pudo cargar ExcelJS desde el CDN. Verifica tu conexión e inténtalo de nuevo.'));
        document.head.append(script);
      });
    }
    if (!globalThis.ExcelJS) throw new Error('ExcelJS no está disponible.');
    const workbook = new ExcelJS.Workbook();
    workbook.creator = 'EcoSort AI';
    const summary = workbook.addWorksheet('Resumen');
    summary.columns = [{ width: 30 }, { width: 22 }];
    summary.addRow(['Resumen de evaluación', '']);
    summary.mergeCells('A1:B1');
    summary.addRows([['Total de imágenes evaluadas', rows.length], ['Exactitud global', rows.filter(r => r.outcome === 'Acierto').length / rows.length], ['Aciertos', rows.filter(r => r.outcome === 'Acierto').length], ['Errores', rows.filter(r => r.outcome === 'Error de clasificación').length], ['Inciertos', rows.filter(r => r.outcome === 'Resultado incierto').length], [], ['Exactitud por categoría', '']]);
    summary.addRow(['Categoría', 'Exactitud']);
    CLASSES.forEach(({ name }) => {
      const subset = rows.filter(r => r.expected === name);
      summary.addRow([name, subset.filter(r => r.outcome === 'Acierto').length / subset.length]);
    });
    summary.getCell('B3').numFmt = '0.00%';
    for (let i = 9; i <= 8 + CLASSES.length; i++) summary.getCell(`B${i}`).numFmt = '0.00%';
    const results = workbook.addWorksheet('Resultados');
    results.columns = [{ header: 'Nombre de la imagen', key: 'file', width: 28 }, { header: 'Material esperado', key: 'expected', width: 20 }, { header: 'Material predicho', key: 'predicted', width: 20 }, { header: 'Confianza', key: 'score', width: 16 }, { header: 'Estado de clasificación', key: 'outcome', width: 28 }];
    rows.forEach(r => results.addRow({ file: r.file, expected: r.expected, predicted: r.predicted || '—', score: r.score, outcome: r.outcome }));
    results.autoFilter = { from: 'A1', to: `E${rows.length + 1}` };
    results.getColumn('score').numFmt = '0.00%';
    for (const sheet of [summary, results]) {
      sheet.getRow(1).eachCell(cell => { cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF171717' } }; cell.font = { bold: true, color: { argb: 'FFFFFFFF' }, size: 14 }; });
      sheet.eachRow((row, rowNumber) => row.eachCell(cell => { cell.border = { bottom: { style: 'thin', color: { argb: 'FFFF8A00' } } }; if (rowNumber > 1 && rowNumber % 2 === 0) cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFF4E5' } }; }));
    }
    results.eachRow((row, n) => {
      if (n === 1) return;
      const state = row.getCell(5);
      const color = state.value === 'Acierto' ? 'FFE2F0D9' : state.value === 'Resultado incierto' ? 'FFFFF2CC' : 'FFFCE4D6';
      state.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: color } };
    });
    const buffer = await workbook.xlsx.writeBuffer();
    const url = URL.createObjectURL(new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }));
    const link = document.createElement('a'); link.href = url; link.download = 'ecosort-evaluacion.xlsx'; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status('evaluation-status', 'Excel XLSX preparado con Resumen y Resultados.');
  } catch (error) { status('evaluation-status', error.message || 'No se pudo generar el archivo Excel.', 'error'); }
}

imageFile.addEventListener('change', () => selectImage(imageFile.files[0]));
drop.addEventListener('dragover', (event) => {
  event.preventDefault();
  if (!busy) drop.classList.add('is-over');
});
drop.addEventListener('dragleave', () => drop.classList.remove('is-over'));
drop.addEventListener('drop', (event) => {
  event.preventDefault();
  drop.classList.remove('is-over');
  if (busy) return;
  if (event.dataTransfer.files.length === 1) selectImage(event.dataTransfer.files[0]);
  else status('input-status', 'Arrastra una sola imagen.', 'error');
});
testInputs.forEach((input) => input.addEventListener('change', resetEvaluation));
byId('reload').addEventListener('click', loadModel);
byId('classify').addEventListener('click', classify);
byId('camera').addEventListener('click', toggleCamera);
byId('clear').addEventListener('click', clearSource);
byId('evaluate').addEventListener('click', evaluate);
byId('export').addEventListener('click', exportCsv);
byId('export-xlsx').addEventListener('click', exportXlsx);
window.addEventListener('pagehide', clearSource);

loadModel();
