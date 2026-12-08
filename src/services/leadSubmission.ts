import {GOOGLE_APPS_SCRIPT_WEB_APP_URL} from '../config/leads';

export interface LeadSubmissionPayload {
  nombre: string;
  whatsapp: string;
  email: string;
  submissionId: string;
}

export type LeadSubmissionResult =
  | {ok: true; duplicate?: boolean}
  | {ok: false; error: string};

const REQUEST_TIMEOUT_MS = 15000;

function sanitizeInput(value: string, maxLength: number): string {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

export function createSubmissionId(): string {
  if (
    typeof crypto !== 'undefined' &&
    typeof crypto.randomUUID === 'function'
  ) {
    return crypto.randomUUID();
  }
  return `lead_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

const APPS_SCRIPT_URL_PATTERN =
  /^https:\/\/script\.google\.com\/(?:a\/(?:macros\/)?[^/]+\/(?:macros\/)?|macros\/)s\/[^/]+\/exec$/i;

export async function submitLeadToGoogleSheets(
  rawPayload: LeadSubmissionPayload
): Promise<LeadSubmissionResult> {
  const endpoint = GOOGLE_APPS_SCRIPT_WEB_APP_URL;

  if (!endpoint || !APPS_SCRIPT_URL_PATTERN.test(endpoint)) {
    return {
      ok: false,
      error:
        'La integración con Google Sheets todavía no está configurada. Contactanos por WhatsApp o intentá más tarde.',
    };
  }

  const nombre = sanitizeInput(rawPayload.nombre, 150);
  const whatsapp = sanitizeInput(rawPayload.whatsapp, 30);
  const email = sanitizeInput(rawPayload.email, 254);

  if (nombre.length < 2) {
    return {ok: false, error: 'Ingresá tu nombre o empresa.'};
  }

  const whatsappDigits = whatsapp.replace(/\D/g, '');
  if (whatsappDigits.length < 8 || whatsappDigits.length > 20) {
    return {
      ok: false,
      error: 'Ingresá un número de WhatsApp válido (con código de área).',
    };
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      ok: false,
      error: 'El formato del correo electrónico no es válido.',
    };
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(
    () => controller.abort(),
    REQUEST_TIMEOUT_MS
  );

  try {
    // Se utiliza text/plain;charset=utf-8 para enviar JSON como solicitud CORS simple
    // sin preflight OPTIONS, el cual Google Apps Script no soporta.
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify({
        nombre,
        whatsapp,
        email,
        submissionId: rawPayload.submissionId,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      return {
        ok: false,
        error:
          'No pudimos registrar tus datos en este momento. Por favor, intentá nuevamente.',
      };
    }

    const rawText = await response.text();
    let data: unknown;
    try {
      data = JSON.parse(rawText);
    } catch {
      return {
        ok: false,
        error:
          'No recibimos una respuesta válida del servidor. Por favor, intentá nuevamente.',
      };
    }

    if (
      typeof data === 'object' &&
      data !== null &&
      'ok' in data &&
      (data as {ok: unknown}).ok === true
    ) {
      return {
        ok: true,
        duplicate: Boolean((data as {duplicate?: unknown}).duplicate),
      };
    }

    const serverError =
      typeof data === 'object' &&
      data !== null &&
      'error' in data &&
      typeof (data as {error: unknown}).error === 'string'
        ? (data as {error: string}).error
        : 'No pudimos guardar tu solicitud. Por favor, reintentá en unos segundos.';

    return {ok: false, error: serverError};
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      return {
        ok: false,
        error:
          'La conexión tardó demasiado en responder. Verificá tu internet y volvé a intentar.',
      };
    }

    return {
      ok: false,
      error:
        'Ocurrió un problema de conexión al enviar tus datos. Por favor, reintentá.',
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}
