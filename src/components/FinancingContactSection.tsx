import {useState} from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {ASSET_INFO, getWhatsAppUrl} from '../data/assetData';
import {trackEvent} from '../utils/analytics';
import {BrandLogo} from './BrandLogo';

export type FinancingTopic =
  | 'Solicitar dossier informativo'
  | 'Opciones de financiación'
  | 'Anticipo y cuotas'
  | 'Coordinar visita';

interface FinancingContactSectionProps {
  nameInputRef: React.RefObject<HTMLInputElement | null>;
  selectedTopic: FinancingTopic;
  onSelectTopic: (topic: FinancingTopic) => void;
}

const TOPICS: FinancingTopic[] = [
  'Solicitar dossier informativo',
  'Coordinar visita',
  'Opciones de financiación',
  'Anticipo y cuotas',
];

const BUYER_PROFILES_SELECT = [
  'Inversor patrimonial',
  'Empresa / PyME (sede propia)',
  'Gente de campo / Familia',
  'Otro',
];

export function FinancingContactSection({
  nameInputRef,
  selectedTopic,
  onSelectTopic,
}: FinancingContactSectionProps) {
  const [nombre, setNombre] = useState('');
  const [contacto, setContacto] = useState('');
  const [perfil, setPerfil] = useState(BUYER_PROFILES_SELECT[0]);
  const [mensaje, setMensaje] = useState('');
  const [aceptaPrivacidad, setAceptaPrivacidad] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  const cleanName = nombre.trim();
  const cleanContact = contacto.trim();
  const cleanMsg = mensaje.trim();

  const whatsappText = [
    `Hola GMAJ Desarrollos${cleanName ? `, soy ${cleanName}` : ''}.`,
    `Quiero consultar sobre "${selectedTopic}" (${perfil}) para la compra en bloque del edificio en ${ASSET_INFO.address}, Córdoba Capital (${ASSET_INFO.priceUsd}).`,
    cleanContact ? `Contacto: ${cleanContact}.` : '',
    cleanMsg ? `Detalle: ${cleanMsg}` : '',
  ]
    .filter(Boolean)
    .join(' ');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!cleanName || !cleanContact || !aceptaPrivacidad) return;

    trackEvent('submit_dossier_form', {
      tema: selectedTopic,
      perfil,
    });
    setSubmitted(true);
  };

  return (
    <>
      <section
        id="financiacion"
        className="bg-[#121417] py-16 text-white lg:py-20"
      >
        <div className="mx-auto max-w-[1360px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#E28A6B]">
                05 · Contacto, dossier y visitas
              </p>
              <h2
                className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl leading-[1.1]"
                style={{textWrap: 'balance'}}
              >
                Pedí el dossier, coordiná una visita o consultá financiación.
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#B8BCC4]">
                Comercialización exclusiva del edificio completo en bloque en{' '}
                {ASSET_INFO.address}, Córdoba Capital (sin venta por unidad ni
                alquiler individual). Evaluamos propuestas de anticipo y
                financiación directa con inversores, gente de campo y empresas.
              </p>

              <div className="mt-7 rounded-xl border border-white/10 bg-[#1A1D22] p-5 space-y-3 text-sm text-[#D0D4DC]">
                <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#E28A6B]">
                  Canales directos · GMAJ Desarrollos
                </h3>

                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#E28A6B]"
                    aria-hidden="true"
                  />
                  <span>
                    {ASSET_INFO.address}, {ASSET_INFO.district}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#E28A6B]"
                    aria-hidden="true"
                  />
                  <a
                    href={ASSET_INFO.phoneHref}
                    onClick={() =>
                      trackEvent('click_phone', {origen: 'seccion_contacto'})
                    }
                    className="font-mono text-white underline-offset-4 hover:underline"
                  >
                    {ASSET_INFO.phoneDisplay}
                  </a>
                </div>

                <div className="flex items-start gap-2.5">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#E28A6B]"
                    aria-hidden="true"
                  />
                  <span>{ASSET_INFO.email}</span>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#E28A6B]"
                    aria-hidden="true"
                  />
                  <span>{ASSET_INFO.officeHours}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-xl border border-white/10 bg-[#1A1D22] p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-white">
                Solicitar el dossier técnico o coordinar visita
              </h3>
              <p className="mt-1 text-xs text-[#9BA0AA]">
                Dejanos tus datos para recibir el dossier del edificio completo o
                abrí WhatsApp con tu consulta precargada.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-[#15803D]/40 bg-[#15803D]/15 p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#4ADE80]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-display text-base font-bold text-white">
                        ¡Solicitud registrada!
                      </p>
                      <p className="mt-1 text-sm text-[#D0D4DC]">
                        Para recibir el dossier en el momento o confirmar día de
                        visita en Bv. San Juan 600, podés enviar tu resumen por
                        WhatsApp ahora mismo.
                      </p>
                      <div className="mt-4 flex flex-wrap gap-3">
                        <a
                          href={getWhatsAppUrl(whatsappText)}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackEvent('click_whatsapp', {
                              origen: 'post_submit_dossier',
                              tema: selectedTopic,
                            })
                          }
                          className="inline-flex items-center gap-2 rounded-lg bg-[#15803D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#116932]"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          <span>Recibir dossier por WhatsApp</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                        <button
                          type="button"
                          onClick={() => setSubmitted(false)}
                          className="rounded-lg border border-white/20 px-4 py-3 text-xs font-medium text-white hover:border-white/40 cursor-pointer"
                        >
                          Editar consulta
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fin-topic"
                        className="block text-xs font-medium text-[#D0D4DC]"
                      >
                        Motivo de la consulta
                      </label>
                      <select
                        id="fin-topic"
                        value={selectedTopic}
                        onChange={(e) =>
                          onSelectTopic(e.target.value as FinancingTopic)
                        }
                        className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#121417] px-4 py-2.5 text-sm text-white focus:border-[#C2451F] focus:outline-none"
                      >
                        {TOPICS.map((topic) => (
                          <option key={topic} value={topic}>
                            {topic}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="fin-profile"
                        className="block text-xs font-medium text-[#D0D4DC]"
                      >
                        Perfil del comprador
                      </label>
                      <select
                        id="fin-profile"
                        value={perfil}
                        onChange={(e) => setPerfil(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#121417] px-4 py-2.5 text-sm text-white focus:border-[#C2451F] focus:outline-none"
                      >
                        {BUYER_PROFILES_SELECT.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fin-name"
                        className="block text-xs font-medium text-[#D0D4DC]"
                      >
                        Nombre o empresa
                      </label>
                      <input
                        ref={nameInputRef}
                        id="fin-name"
                        name="nombre"
                        type="text"
                        required
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        placeholder="Ej. Martín Echeverría"
                        className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#121417] px-4 py-2.5 text-sm text-white placeholder-[#6B707A] focus:border-[#C2451F] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="fin-contact"
                        className="block text-xs font-medium text-[#D0D4DC]"
                      >
                        Email o teléfono de contacto
                      </label>
                      <input
                        id="fin-contact"
                        name="contacto"
                        type="text"
                        required
                        value={contacto}
                        onChange={(e) => setContacto(e.target.value)}
                        placeholder="Ej. +54 9 351... o email@empresa.com"
                        className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#121417] px-4 py-2.5 text-sm text-white placeholder-[#6B707A] focus:border-[#C2451F] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="fin-msg"
                      className="block text-xs font-medium text-[#D0D4DC]"
                    >
                      Mensaje, propuesta o disponibilidad horaria (opcional)
                    </label>
                    <textarea
                      id="fin-msg"
                      name="mensaje"
                      rows={2}
                      value={mensaje}
                      onChange={(e) => setMensaje(e.target.value)}
                      placeholder="Indicá si querés recibir el dossier completo, coordinar visita o consultar financiación."
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#121417] px-4 py-2.5 text-sm text-white placeholder-[#6B707A] focus:border-[#C2451F] focus:outline-none"
                    />
                  </div>

                  <label className="flex items-start gap-2.5 text-xs text-[#B8BCC4] cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={aceptaPrivacidad}
                      onChange={(e) => setAceptaPrivacidad(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-white/25 bg-[#121417] accent-[#C2451F]"
                    />
                    <span>
                      Acepto el tratamiento de mis datos según la{' '}
                      <a
                        href="/politica-de-privacidad/"
                        className="text-white underline underline-offset-2 hover:text-[#E28A6B]"
                      >
                        Política de Privacidad
                      </a>
                      .
                    </span>
                  </label>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#C2451F] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#A93917] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2451F]"
                    >
                      <FileText className="h-4 w-4" aria-hidden="true" />
                      <span>Pedir el dossier</span>
                    </button>

                    <a
                      href={getWhatsAppUrl(whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent('click_whatsapp', {
                          origen: 'seccion_financiacion',
                          tema: selectedTopic,
                        })
                      }
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-lg bg-[#15803D] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#116932] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Escribir por WhatsApp</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#0E1013] py-8 text-xs text-[#9BA0AA]">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-5 px-6 sm:flex-row sm:items-center sm:justify-between lg:px-12">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <BrandLogo compact />
            <span aria-hidden="true">·</span>
            <span>{ASSET_INFO.address} · Córdoba Capital</span>
            <span aria-hidden="true">·</span>
            <a
              href={ASSET_INFO.phoneHref}
              onClick={() => trackEvent('click_phone', {origen: 'footer'})}
              className="font-mono hover:text-white transition-colors"
            >
              {ASSET_INFO.phoneDisplay}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href="#galeria-propiedad"
              className="hover:text-white transition-colors"
            >
              Galería
            </a>
            <a href="#activo" className="hover:text-white transition-colors">
              El Activo
            </a>
            <a href="#ubicacion" className="hover:text-white transition-colors">
              Ubicación
            </a>
            <a
              href="#preguntas-frecuentes"
              className="hover:text-white transition-colors"
            >
              Preguntas frecuentes
            </a>
            <a
              href="#financiacion"
              className="hover:text-white transition-colors"
            >
              Contacto
            </a>
            <a
              href="/politica-de-privacidad/"
              className="hover:text-white transition-colors"
            >
              Política de privacidad
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
