import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  FileText,
  MapPin,
  Phone,
} from 'lucide-react';
import {ASSET_INFO, getWhatsAppVisitUrl} from '../data/assetData';
import {trackEvent} from '../utils/analytics';
import {BrandLogo} from './BrandLogo';
import type {DossierOrigin} from './DossierModal';

interface FinancingContactSectionProps {
  onOpenDossierModal: (origin: DossierOrigin) => void;
}

export function FinancingContactSection({
  onOpenDossierModal,
}: FinancingContactSectionProps) {
  return (
    <>
      <section
        id="financiacion"
        className="bg-[#121417] py-16 text-white lg:py-20"
      >
        <div className="mx-auto max-w-[1360px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#E28A6B]">
                05 · Visitas y contacto directo
              </p>
              <h2
                className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl leading-[1.1]"
                style={{textWrap: 'balance'}}
              >
                Coordiná una visita privada en Bv. San Juan 600
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#B8BCC4]">
                Comercialización exclusiva del edificio completo en bloque en{' '}
                {ASSET_INFO.address}, Córdoba Capital (sin venta por unidad ni
                alquiler individual). Si ya analizaste el activo o querés
                recorrerlo junto a tu asesor, coordinamos tu visita presencial.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#D0D4DC]">
                <div className="flex items-center gap-2">
                  <MapPin
                    className="h-4 w-4 shrink-0 text-[#E28A6B]"
                    aria-hidden="true"
                  />
                  <span>
                    {ASSET_INFO.address}, {ASSET_INFO.district}
                  </span>
                </div>

                <div className="flex items-center gap-2">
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
              </div>
            </div>

            <div className="lg:col-span-6 rounded-xl border border-white/10 bg-[#1A1D22] p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-white">
                Elegí tu próximo paso
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#B8BCC4]">
                Agenda una recorrida privada por las oficinas de planta baja,
                los 4 lofts y la terraza, o descargá el dossier comercial de
                inversión antes de visitar.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={getWhatsAppVisitUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('visit_request', {origen: 'seccion_contacto'})
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#C2451F] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#A93917] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2451F]"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Coordinar visita privada</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => onOpenDossierModal('seccion_contacto')}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-3.5 text-sm font-medium text-white transition-colors duration-150 hover:border-white/50 hover:bg-white/15 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Solicitar dossier de inversión</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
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
              Preguntas
            </a>
            <a
              href="#proceso-dossier"
              className="hover:text-white transition-colors"
            >
              Dossier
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
