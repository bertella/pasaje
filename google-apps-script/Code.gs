/**
 * Google Apps Script — Registro de Leads en Google Sheets ("PASAJE PEDRO" / "LEADS")
 *
 * Cómo publicar este script:
 * 1. Abrí https://script.google.com/ con la cuenta propietaria de Google Drive.
 * 2. Creá un proyecto nuevo (por ejemplo: "Pasaje Pedro - Registro de Leads").
 * 3. Pegá todo este archivo dentro de Code.gs y guardá.
 * 4. Hacé clic en "Implementar" > "Nueva implementación" > Tipo: "Aplicación web".
 *    - Ejecutar como: "Yo" (tu cuenta de Google).
 *    - Quién tiene acceso: "Cualquier usuario" (Anyone).
 * 5. Autorizá los permisos de Google Drive y Google Sheets cuando te lo pida.
 * 6. Copiá la URL de la Aplicación web (termina en /exec) y pegala en
 *    src/config/leads.ts (o en VITE_GOOGLE_APPS_SCRIPT_URL).
 */

var TARGET_FOLDER_NAME = 'PASAJE PEDRO';
var TARGET_SPREADSHEET_NAME = 'LEADS';
var SHEET_HEADERS = [
  'Nombre y apellido o empresa',
  'WhatsApp',
  'Correo electrónico',
];
var DEDUPE_TTL_SECONDS = 600;

/**
 * Health check simple para verificar que la Web App está desplegada.
 * No expone datos de la hoja de cálculo.
 */
function doGet() {
  return buildJsonResponse({
    ok: true,
    service: 'leads-google-sheets',
  });
}

/**
 * Recibe un POST con JSON (enviado con Content-Type: text/plain;charset=utf-8
 * desde el navegador para evitar preflight CORS en Apps Script).
 */
function doPost(e) {
  var lock = LockService.getScriptLock();

  try {
    lock.waitLock(10000);
  } catch (lockErr) {
    return buildJsonResponse({
      ok: false,
      error: 'El servicio está ocupado. Por favor, intentá nuevamente.',
    });
  }

  try {
    var payload = parseRequestBody(e);
    if (!payload) {
      return buildJsonResponse({
        ok: false,
        error: 'Solicitud inválida o vacía.',
      });
    }

    var validation = validateAndSanitizeLead(payload);
    if (!validation.valid) {
      return buildJsonResponse({
        ok: false,
        error: validation.error,
      });
    }

    var submissionId = sanitizeControlChars(
      String(payload.submissionId || '')
    ).slice(0, 100);

    if (submissionId) {
      var cache = CacheService.getScriptCache();
      var cacheKey = 'lead_sub_' + submissionId;
      if (cache.get(cacheKey)) {
        return buildJsonResponse({
          ok: true,
          duplicate: true,
        });
      }
    }

    var spreadsheet = findExistingSpreadsheetInFolder(
      TARGET_FOLDER_NAME,
      TARGET_SPREADSHEET_NAME
    );

    if (!spreadsheet) {
      return buildJsonResponse({
        ok: false,
        error:
          'No se encontró la hoja de cálculo "' +
          TARGET_SPREADSHEET_NAME +
          '" dentro de la carpeta "' +
          TARGET_FOLDER_NAME +
          '".',
      });
    }

    var sheet = spreadsheet.getSheets()[0];
    if (!sheet) {
      return buildJsonResponse({
        ok: false,
        error: 'La hoja de cálculo no contiene ninguna pestaña disponible.',
      });
    }

    ensureHeadersInitialized(sheet);

    sheet.appendRow([
      escapeFormulaInjection(validation.data.nombre),
      escapeFormulaInjection(validation.data.whatsapp),
      escapeFormulaInjection(validation.data.email),
    ]);

    SpreadsheetApp.flush();

    if (submissionId) {
      CacheService.getScriptCache().put(
        'lead_sub_' + submissionId,
        '1',
        DEDUPE_TTL_SECONDS
      );
    }

    return buildJsonResponse({
      ok: true,
    });
  } catch (err) {
    return buildJsonResponse({
      ok: false,
      error: 'Error interno al registrar la solicitud en Google Sheets.',
    });
  } finally {
    lock.releaseLock();
  }
}

/**
 * Parsea el cuerpo JSON tanto si llega en postData.contents como en parameter.
 */
function parseRequestBody(e) {
  if (!e) {
    return null;
  }

  if (e.postData && e.postData.contents) {
    try {
      var parsed = JSON.parse(e.postData.contents);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch (err) {
      return null;
    }
  }

  if (
    e.parameter &&
    (typeof e.parameter.nombre === 'string' ||
      typeof e.parameter.whatsapp === 'string')
  ) {
    return e.parameter;
  }

  return null;
}

/**
 * Valida campos obligatorios y opcionales, normalizando espacios.
 */
function validateAndSanitizeLead(payload) {
  var nombre = normalizeField(payload.nombre, 150);
  var whatsapp = normalizeField(payload.whatsapp, 30);
  var email = normalizeField(payload.email, 254);

  if (nombre.length < 2) {
    return {
      valid: false,
      error: 'Ingresá tu nombre y apellido o empresa.',
    };
  }

  var whatsappDigits = whatsapp.replace(/\D/g, '');
  if (whatsappDigits.length < 8 || whatsappDigits.length > 20) {
    return {
      valid: false,
      error: 'Ingresá un número de WhatsApp válido.',
    };
  }

  if (email !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      valid: false,
      error: 'El formato del correo electrónico no es válido.',
    };
  }

  return {
    valid: true,
    data: {
      nombre: nombre,
      whatsapp: whatsapp,
      email: email,
    },
  };
}

/**
 * Busca la hoja de cálculo existente por nombre dentro de la carpeta indicada
 * en Google Drive, sin crear archivos nuevos.
 */
function findExistingSpreadsheetInFolder(folderName, fileName) {
  var folders = DriveApp.getFoldersByName(folderName);

  while (folders.hasNext()) {
    var folder = folders.next();
    if (folder.isTrashed()) continue;

    var files = folder.getFilesByName(fileName);
    while (files.hasNext()) {
      var file = files.next();
      if (file.isTrashed()) continue;

      if (file.getMimeType() === MimeType.GOOGLE_SHEETS) {
        return SpreadsheetApp.openById(file.getId());
      }
    }
  }

  return null;
}

/**
 * Inicializa los encabezados exactamente en la fila 1 si la hoja está vacía.
 */
function ensureHeadersInitialized(sheet) {
  var lastRow = sheet.getLastRow();

  if (lastRow === 0) {
    sheet.appendRow(SHEET_HEADERS);
    return;
  }

  if (lastRow === 1) {
    var firstRowValues = sheet
      .getRange(1, 1, 1, SHEET_HEADERS.length)
      .getValues()[0];
    var isFirstRowEmpty = firstRowValues.every(function (cell) {
      return String(cell).trim() === '';
    });

    if (isFirstRowEmpty) {
      sheet.getRange(1, 1, 1, SHEET_HEADERS.length).setValues([SHEET_HEADERS]);
    }
  }
}

/**
 * Elimina caracteres de control y normaliza saltos de línea.
 */
function sanitizeControlChars(value) {
  return String(value || '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeField(value, maxLength) {
  if (typeof value !== 'string' && typeof value !== 'number') {
    return '';
  }
  return sanitizeControlChars(String(value)).slice(0, maxLength);
}

/**
 * Previene inyección de fórmulas en Google Sheets (=, +, -, @, tab, CR).
 * Prefija con apóstrofe (') para forzar almacenamiento literal como texto plano,
 * preservando visualmente números como +54 9 351...
 */
function escapeFormulaInjection(value) {
  if (!value) return '';
  if (/^[=+\-@\t\r]/.test(value)) {
    return "'" + value;
  }
  return value;
}

function buildJsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}
