import {useState} from 'react';
import {ArrowRight, FileText, MessageSquare} from 'lucide-react';
import {ASSET_IMAGES, ASSET_INFO, getWhatsAppUrl} from '../data/assetData';
import {trackEvent} from '../utils/analytics';
import type {DossierOrigin} from './DossierModal';

const HERO_FINANCING_WHATSAPP_MESSAGE =
  'Hola, estuve viendo el edificio de Bv. San Juan y quisiera conocer las alternativas de financiación directa que ofrece el propietario.';

interface HeroSectionProps {
  onOpenDossierModal: (origin: DossierOrigin) => void;
}

export function HeroSection({onOpenDossierModal}: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const heroSrcSet = `${ASSET_IMAGES.fachada480w} 480w, ${ASSET_IMAGES.fachada} ${ASSET_IMAGES.fachadaWidth}w`;

  return (
    <section
      id="presentacion"
      className="relative flex min-h-[88svh] lg:min-h-[90vh] items-end overflow-hidden bg-[#121417] text-white"
    >
      {!imageFailed ? (
        <>
          <img
            src={ASSET_IMAGES.fachada480w}
            alt=""
            aria-hidden="true"
            width={ASSET_IMAGES.fachadaWidth}
            height={ASSET_IMAGES.fachadaHeight}
            decoding="async"
            className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover object-center opacity-40 blur-2xl"
          />

          <div className="pointer-events-none absolute inset-x-0 top-14 bottom-10 flex items-start justify-center lg:inset-y-0 lg:right-0 lg:left-auto lg:w-[58%] lg:items-end lg:justify-end lg:pt-16 lg:bottom-0">
            <img
              src={ASSET_IMAGES.fachada}
              srcSet={heroSrcSet}
              sizes="(max-width: 1024px) 92vw, 58vw"
              alt="Fachada del edificio completo en bloque en venta en Bv. San Juan 600, Córdoba Capital"
              width={ASSET_IMAGES.fachadaWidth}
              height={ASSET_IMAGES.fachadaHeight}
              fetchPriority="high"
              decoding="async"
              onError={() => setImageFailed(true)}
              className="h-full w-auto max-w-full object-contain object-top lg:object-right-bottom"
            />
          </div>
        </>
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#1C2026] via-[#121417] to-[#262320]"
        />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C0E11] via-[#0C0E11]/92 via-65% to-[#0C0E11]/55 lg:bg-gradient-to-r lg:from-[#0C0E11] lg:via-[#0C0E11]/86 lg:to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0C0E11]/85 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0C0E11] to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-6 pt-32 pb-10 sm:pb-14 lg:px-12 lg:pt-36 lg:pb-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold leading-relaxed tracking-[0.1em] uppercase text-[#F09A7C] drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)] sm:text-[13px] sm:tracking-[0.16em]">
            GMAJ Desarrollos · Edificio completo en block · Zona Tribunales
          </p>

          <h1
            className="mt-3 font-display font-bold tracking-tight text-white leading-[1.04]"
            style={{
              fontSize: 'clamp(2.1rem, 4.1vw, 3.65rem)',
              textWrap: 'balance',
            }}
          >
            Edificio en venta en Bv. San Juan 600, Córdoba
          </h1>

          <div className="mt-5 max-w-xl border-l-[3px] border-[#C2451F] pl-4 sm:pl-5">
            <p className="font-display text-lg font-semibold leading-snug text-white sm:text-xl lg:text-[1.28rem]">
              Venta del edificio completo. Una única operación inmobiliaria, no
              se comercializa por unidades individuales.
            </p>
            <p className="mt-2 text-base font-normal leading-relaxed text-[#D0D4DC] sm:text-[1.06rem]">
              Activo inmobiliario en zona Tribunales de Córdoba Capital,
              compuesto por oficinas comerciales en planta baja, cuatro lofts en
              los pisos superiores y terraza propia. Una propiedad integral que
              combina explotación comercial y residencial, con ingresos
              provenientes de distintas unidades.
            </p>
          </div>

          <div className="mt-6 grid max-w-xl grid-cols-1 divide-y divide-white/15 overflow-hidden rounded-xl border border-white/25 bg-[#121417]/85 backdrop-blur-md sm:grid-cols-2 sm:divide-y-0 sm:divide-x">
            <div className="px-5 py-3.5">
              <span className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#C4C8D0]">
                Valor del edificio
              </span>
              <strong className="mt-1 block font-mono text-2xl font-semibold tracking-tight text-white tabular-nums sm:text-[1.75rem]">
                {ASSET_INFO.priceUsd}
              </strong>
            </div>

            <div className="px-5 py-3.5">
              <span className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#F09A7C]">
                Ingresos mensuales actuales
              </span>
              <strong className="mt-1 flex items-baseline gap-1.5 font-mono text-2xl font-semibold tracking-tight text-[#F09A7C] tabular-nums sm:text-[1.75rem]">
                <span>{ASSET_INFO.monthlyIncome}</span>
                <span className="text-sm font-medium text-white/85">/ mes</span>
              </strong>
            </div>
          </div>

          <div className="mt-5 max-w-xl border-l-[3px] border-[#F09A7C] pl-4 sm:pl-5">
            <p className="font-display text-base font-bold leading-snug text-[#F09A7C] sm:text-lg">
              Posibilidad de financiación directa del propietario.
            </p>
            <p className="mt-1 text-sm font-medium leading-relaxed text-[#ECEFF4] sm:text-[0.98rem]">
              Consultá las alternativas disponibles para adquirir el edificio.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenDossierModal('hero')}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#C2451F] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#C2451F]/20 transition-colors duration-150 hover:bg-[#A93917] sm:text-[0.95rem] sm:whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2451F]"
            >
              <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Solicitar dossier de inversión</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>

            <a
              href={getWhatsAppUrl(HERO_FINANCING_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', {origen: 'hero'})}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/35 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-150 hover:border-[#F09A7C]/70 hover:bg-white/15 sm:text-[0.95rem] sm:whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <MessageSquare className="h-4 w-4 shrink-0 text-[#F09A7C]" aria-hidden="true" />
              <span>Consultar condiciones de financiación</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
