import {useCallback, useEffect, useRef, useState} from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Download,
  FileText,
  Loader2,
  MessageCircle,
  X,
} from 'lucide-react';
import {
  DOSSIER_PDF_PATH,
  getWhatsAppDossierFollowUpUrl,
  getWhatsAppVisitUrl,
} from '../data/assetData';
import {
  createSubmissionId,
  submitLeadToGoogleSheets,
} from '../services/leadSubmission';
import {trackEvent} from '../utils/analytics';

const DOSSIER_DOWNLOAD_FILENAME = 'Dossier-Edificio-Bv-San-Juan-600.pdf';

function triggerDossierDownload(): void {
  const link = document.createElement('a');
  link.href = DOSSIER_PDF_PATH;
  link.download = DOSSIER_DOWNLOAD_FILENAME;
  link.rel = 'noopener noreferrer';
  link.className = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export type DossierOrigin = 'hero' | 'seccion_dossier' | 'seccion_contacto';

interface DossierModalProps {
  open: boolean;
  origin: DossierOrigin;
  onClose: () => void;
}

export function DossierModal({open, origin, onClose}: DossierModalProps) {
  const [nombre, setNombre] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<{
    nombre?: string;
    whatsapp?: string;
    email?: string;
  }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const submittingRef = useRef(false);
  const submissionIdRef = useRef<string | null>(null);

  const handleCloseAndReset = useCallback(() => {
    if (submittingRef.current) return;
    setErrors({});
    setSubmitError(null);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleCloseAndReset();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, handleCloseAndReset]);

  if (!open) return null;

  const validate = () => {
    const nextErrors: {
      nombre?: string;
      whatsapp?: string;
      email?: string;
    } = {};

    const cleanName = nombre.trim();
    const digitsWhatsapp = whatsapp.replace(/\D/g, '');
    const cleanEmail = email.trim();

    if (cleanName.length < 2) {
      nextErrors.nombre = 'Ingresá tu nombre o empresa.';
    }
    if (digitsWhatsapp.length < 8 || digitsWhatsapp.length > 20) {
      nextErrors.whatsapp =
        'Ingresá un número de WhatsApp válido (con código de área).';
    }
    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      nextErrors.email = 'El formato del correo electrónico no es válido.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submittingRef.current) return;
    if (!validate()) return;

    if (!submissionIdRef.current) {
      submissionIdRef.current = createSubmissionId();
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const result = await submitLeadToGoogleSheets({
        nombre,
        whatsapp,
        email,
        submissionId: submissionIdRef.current,
      });

      if (!result.ok) {
        setSubmitError(result.error);
        return;
      }

      submissionIdRef.current = null;
      trackEvent('dossier_request_submit', {origen: origin});
      triggerDossierDownload();
      trackEvent('dossier_download', {origen: 'registro_automatico'});
      setSubmitted(true);
    } catch {
      setSubmitError(
        'Ocurrió un problema inesperado al enviar tu solicitud. Por favor, intentá nuevamente.'
      );
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C0E11]/85 p-4 backdrop-blur-sm"
      onClick={handleCloseAndReset}
    >
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-xl border border-white/15 bg-[#121417] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-5">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#E28A6B]">
              GMAJ Desarrollos · Bv. San Juan 600
            </p>
            <h2
              id="dossier-modal-title"
              className="mt-1 font-display text-xl font-bold tracking-tight text-white"
            >
              {submitted
                ? 'Tu dossier comercial está listo'
                : 'Solicitar dossier de inversión'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleCloseAndReset}
            disabled={isSubmitting}
            aria-label="Cerrar ventana"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 text-white/80 transition-colors hover:border-[#C2451F] hover:text-white cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="space-y-5">
              <div className="rounded-xl border border-[#15803D]/40 bg-[#15803D]/15 p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#4ADE80]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-display text-sm font-bold text-white">
                      Solicitud recibida correctamente
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#D0D4DC]">
                      Ya podés acceder al dossier comercial en PDF con la
                      composición del edificio, ingresos informados, indicadores
                      orientativos y ubicación.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <a
                  href={DOSSIER_PDF_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Dossier-Edificio-Bv-San-Juan-600.pdf"
                  onClick={() =>
                    trackEvent('dossier_download', {
                      origen: 'confirmacion_modal',
                    })
                  }
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#C2451F] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#A93917]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Descargar dossier de inversión (PDF)</span>
                </a>

                <div className="border-t border-white/10 pt-4">
                  <p className="text-xs text-[#B8BCC4]">
                    ¿Querés conocer el edificio personalmente o resolver alguna
                    consulta puntual?
                  </p>

                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <a
                      href={getWhatsAppVisitUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent('visit_request', {
                          origen: 'confirmacion_modal',
                        })
                      }
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                    >
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Coordinar visita privada</span>
                    </a>

                    <a
                      href={getWhatsAppDossierFollowUpUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent('whatsapp_click', {
                          origen: 'confirmacion_modal',
                        })
                      }
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#15803D] px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#116932]"
                    >
                      <MessageCircle
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      <span>Continuar por WhatsApp</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <p className="text-xs leading-relaxed text-[#B8BCC4]">
                Completá tus datos para acceder de inmediato al dossier
                comercial del edificio completo en Bv. San Juan 600.
              </p>

              <div>
                <label
                  htmlFor="dossier-nombre"
                  className="block text-xs font-medium text-[#D0D4DC]"
                >
                  Nombre y apellido o empresa *
                </label>
                <input
                  ref={nameInputRef}
                  id="dossier-nombre"
                  name="nombre"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={150}
                  disabled={isSubmitting}
                  value={nombre}
                  onChange={(e) => {
                    setNombre(e.target.value);
                    submissionIdRef.current = null;
                    if (submitError) setSubmitError(null);
                    if (errors.nombre)
                      setErrors((prev) => ({...prev, nombre: undefined}));
                  }}
                  placeholder="Ej. Martín Echeverría"
                  className={`mt-1.5 w-full rounded-lg border bg-[#1A1D22] px-4 py-2.5 text-sm text-white placeholder-[#6B707A] focus:outline-none disabled:opacity-60 ${
                    errors.nombre
                      ? 'border-[#F09A7C] focus:border-[#F09A7C]'
                      : 'border-white/15 focus:border-[#C2451F]'
                  }`}
                />
                {errors.nombre && (
                  <p role="alert" className="mt-1 text-xs text-[#F09A7C]">
                    {errors.nombre}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="dossier-whatsapp"
                  className="block text-xs font-medium text-[#D0D4DC]"
                >
                  WhatsApp *
                </label>
                <input
                  id="dossier-whatsapp"
                  name="whatsapp"
                  type="tel"
                  autoComplete="tel"
                  required
                  maxLength={30}
                  disabled={isSubmitting}
                  value={whatsapp}
                  onChange={(e) => {
                    setWhatsapp(e.target.value);
                    submissionIdRef.current = null;
                    if (submitError) setSubmitError(null);
                    if (errors.whatsapp)
                      setErrors((prev) => ({...prev, whatsapp: undefined}));
                  }}
                  placeholder="Ej. +54 9 351 555-1234"
                  className={`mt-1.5 w-full rounded-lg border bg-[#1A1D22] px-4 py-2.5 text-sm text-white placeholder-[#6B707A] focus:outline-none disabled:opacity-60 ${
                    errors.whatsapp
                      ? 'border-[#F09A7C] focus:border-[#F09A7C]'
                      : 'border-white/15 focus:border-[#C2451F]'
                  }`}
                />
                {errors.whatsapp && (
                  <p role="alert" className="mt-1 text-xs text-[#F09A7C]">
                    {errors.whatsapp}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="dossier-email"
                  className="block text-xs font-medium text-[#D0D4DC]"
                >
                  Correo electrónico (opcional)
                </label>
                <input
                  id="dossier-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  disabled={isSubmitting}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    submissionIdRef.current = null;
                    if (submitError) setSubmitError(null);
                    if (errors.email)
                      setErrors((prev) => ({...prev, email: undefined}));
                  }}
                  placeholder="Ej. nombre@empresa.com"
                  className={`mt-1.5 w-full rounded-lg border bg-[#1A1D22] px-4 py-2.5 text-sm text-white placeholder-[#6B707A] focus:outline-none disabled:opacity-60 ${
                    errors.email
                      ? 'border-[#F09A7C] focus:border-[#F09A7C]'
                      : 'border-white/15 focus:border-[#C2451F]'
                  }`}
                />
                {errors.email && (
                  <p role="alert" className="mt-1 text-xs text-[#F09A7C]">
                    {errors.email}
                  </p>
                )}
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-lg border border-[#F09A7C]/45 bg-[#C2451F]/15 px-3.5 py-3 text-xs leading-relaxed text-[#F09A7C]"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{submitError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#C2451F] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#A93917] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2451F] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2
                      className="h-4 w-4 animate-spin"
                      aria-hidden="true"
                    />
                    <span>Registrando solicitud...</span>
                  </>
                ) : (
                  <>
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {submitError
                        ? 'Reintentar y acceder al dossier'
                        : 'Acceder al dossier de inversión'}
                    </span>
                  </>
                )}
              </button>

              <p className="text-[11px] leading-relaxed text-[#9BA0AA]">
                Al continuar aceptás nuestra{' '}
                <a
                  href="/politica-de-privacidad/"
                  className="text-white underline underline-offset-2 hover:text-[#E28A6B]"
                >
                  Política de Privacidad
                </a>
                .
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
