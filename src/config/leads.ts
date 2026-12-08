/**
 * CONFIGURACIÓN DE GOOGLE APPS SCRIPT (HOJA "LEADS" EN CARPETA "PASAJE PEDRO")
 *
 * Para conectar el formulario con tu Google Sheets:
 * 1. Desplegá google-apps-script/Code.gs como Aplicación web en Google Apps Script.
 * 2. Pegá la URL generada (termina en /exec) en MANUAL_APPS_SCRIPT_URL debajo,
 *    o configurala como variable de entorno VITE_GOOGLE_APPS_SCRIPT_URL en Vercel / .env.local.
 */
const MANUAL_APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbw1KIJ46FFFyk72SRUtnPBjPwSaMrIxPz3VI9xuibuwX45Z0MtxLP6n1QGUROpi2wEP/exec';

export const GOOGLE_APPS_SCRIPT_WEB_APP_URL = (
  import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL ||
  MANUAL_APPS_SCRIPT_URL ||
  ''
).trim();
