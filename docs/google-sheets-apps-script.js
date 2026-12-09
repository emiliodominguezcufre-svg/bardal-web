/* eslint-disable @typescript-eslint/no-unused-vars -- doPost lo llama Google Apps Script */
// Pega este código en Extensiones → Apps Script de tu hoja de Google.
// Después: Implementar → Nueva implementación → Aplicación web
//   · Ejecutar como: yo   · Quién tiene acceso: cualquier usuario
// Copia la URL que termina en /exec y ponla en SHEETS_WEBHOOK_URL.

const COLUMNAS = [
  "recibido", "nombre", "empresa", "email", "telefono", "servicio", "sentido",
  "origen", "destino", "fecha", "fechaFlexible", "furgoneta", "carga",
  "embalaje", "acceso", "frecuencia",
];

function doPost(e) {
  const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (hoja.getLastRow() === 0) hoja.appendRow(COLUMNAS);
  const datos = JSON.parse(e.postData.contents);
  hoja.appendRow(COLUMNAS.map((c) => datos[c] ?? ""));
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
