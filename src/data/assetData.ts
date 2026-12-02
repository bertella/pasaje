export interface InvestmentMetric {
  id: string;
  value: string;
  label: string;
}

export interface BuildingCompositionSummary {
  id: 'planta-baja' | 'lofts' | 'terraza';
  tag: string;
  title: string;
  summary: string;
}

export interface TechnicalSpecRow {
  label: string;
  value: string;
  detail: string;
  needsCompletion?: boolean;
}

export interface BuyerProfile {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
}

export interface PurchaseStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type CarouselCategory = 'todas' | 'local' | 'lofts' | 'terraza';

export interface CarouselPhoto {
  id: string;
  src: string;
  src480w: string;
  width: number;
  height: number;
  category: Exclude<CarouselCategory, 'todas'>;
  sectorLabel: string;
  title: string;
  alt: string;
  needsRealPhoto?: boolean;
}

export const ASSET_IMAGES = {
  fachada: '/images/edificio-en-bloque-venta-cordoba-bv-san-juan-600.webp',
  fachada480w:
    '/images/edificio-en-bloque-venta-cordoba-bv-san-juan-600-480w.webp',
  fachadaOg: '/images/edificio-en-bloque-venta-cordoba-bv-san-juan-600-og.jpg',
  fachadaWidth: 896,
  fachadaHeight: 1200,
  fachadaNeedsRealPhotoNote:
    '[COMPLETAR: reemplazar imagen de fachada generada con IA por fotografía real del frente en Bv. San Juan 600]',
} as const;

export const ASSET_INFO = {
  developerName: 'GMAJ DESARROLLOS',
  address: 'Bv. San Juan 600',
  district: 'Centro de Córdoba Capital · Zona Tribunales',
  barrio: '[COMPLETAR: barrio oficial / zona catastral exacta]',
  priceUsd: 'USD 307.000',
  monthlyIncome: '+$3.000.000',
  coveredArea: '360 m²',
  terraceArea: '120 m²',
  age: '6 años',
  orientation: 'Noroeste',
  deed: 'Escritura',
  utilities: 'Todos los servicios',
  expenses: '$60.000',
  phoneDisplay: '+54 9 351 204-2270',
  phoneHref: 'tel:+5493512042270',
  email: '[COMPLETAR: email comercial de GMAJ Desarrollos]',
  officeHours: '[COMPLETAR: días y horario de atención para visitas]',
} as const;

export const INVESTMENT_METRICS: InvestmentMetric[] = [
  {
    id: 'acquisition-value',
    value: 'USD 307.000',
    label: 'Venta exclusiva en bloque (edificio completo)',
  },
  {
    id: 'current-income',
    value: '+$3.000.000 / mes',
    label: 'Renta actual en funcionamiento',
  },
  {
    id: 'covered-surface',
    value: '360 m² cubiertos',
    label: 'Oficinas en PB + 4 lofts (pisos 2 y 3)',
  },
  {
    id: 'private-terrace',
    value: '120 m² propios',
    label: 'Terraza superior con quincho equipado',
  },
];

export const GENERAL_SPECS: Array<{label: string; value: string}> = [
  {label: 'Antigüedad', value: '6 años'},
  {label: 'Orientación', value: 'Noroeste'},
  {label: 'Dominio', value: 'Escritura'},
  {label: 'Servicios', value: 'Completos'},
  {label: 'Expensas', value: '$60.000'},
];

export const TECHNICAL_SPEC_ROWS: TechnicalSpecRow[] = [
  {
    label: 'Modalidad de venta',
    value: 'Edificio completo en bloque',
    detail: 'Operación integral (no se vende ni alquila por unidad individual)',
  },
  {
    label: 'Superficie cubierta total',
    value: '360 m²',
    detail: 'Distribuida entre planta baja comercial/oficinas y pisos 2 y 3',
  },
  {
    label: 'Planta Baja',
    value: '~100 m² cubiertos',
    detail:
      'Oficinas y local con 2 baños y 2 cocinas; actualmente alquilado a estudio jurídico',
  },
  {
    label: 'Pisos 2 y 3 (Lofts)',
    value: '4 lofts (~55 m² c/u)',
    detail:
      'Dos unidades por piso; combinan renta tradicional y piso 3 activo en Airbnb',
  },
  {
    label: 'Terraza superior',
    value: '120 m² propios',
    detail: 'Quincho techado, asador, baño completo y espacio social',
  },
  {
    label: 'Superficie de terreno / lote',
    value: '[COMPLETAR: m² totales del terreno y medidas frente x fondo]',
    detail: 'Dato catastral a confirmar en ficha técnica',
    needsCompletion: true,
  },
  {
    label: 'Cocheras',
    value: '[COMPLETAR: cantidad de cocheras o indicar si no posee]',
    detail: 'Disponibilidad dentro del edificio o convenio cercano',
    needsCompletion: true,
  },
  {
    label: 'Antigüedad y orientación',
    value: '6 años · Noroeste',
    detail: 'Estado de conservación moderno con escritura traslativa',
  },
  {
    label: 'Servicios y expensas',
    value: 'Todos los servicios · $60.000',
    detail: 'Infraestructura completa sobre corredor céntrico',
  },
  {
    label: 'Contratos y rentabilidad anual',
    value: '[COMPLETAR: plazo de contratos vigentes y tasa de retorno neta %]',
    detail: 'Renta mensual informada actualmente superior a $3.000.000',
    needsCompletion: true,
  },
];

export const BUILDING_COMPOSITION: BuildingCompositionSummary[] = [
  {
    id: 'planta-baja',
    tag: 'Planta Baja · ~100 m²',
    title: 'Oficinas y local comercial en planta baja',
    summary:
      'Dos baños y dos cocinas con frente directo sobre Bv. San Juan. Actualmente alquilado a estudio jurídico y profesional.',
  },
  {
    id: 'lofts',
    tag: 'Pisos 2 y 3 · 4 unidades',
    title: 'Dos lofts por piso (4 unidades en total)',
    summary:
      'Cuatro lofts de ~55 m² cada uno, modernos y luminosos. Combinan renta residencial tradicional y piso 3 activo en Airbnb.',
  },
  {
    id: 'terraza',
    tag: 'Terraza Superior · 120 m²',
    title: 'Terraza propia y quincho equipado',
    summary:
      'Remate exclusivo del edificio con quincho techado, asador, baño completo y espacio social privado.',
  },
];

export const BUYER_PROFILES: BuyerProfile[] = [
  {
    id: 'inversores',
    eyebrow: 'Inversión inmobiliaria en bloque Córdoba',
    title: 'Inversores patrimoniales',
    description:
      'Adquirí un edificio completo con ingresos mensuales superiores a $3.000.000 distribuidos entre oficinas comerciales en PB y 4 lofts en pisos 2 y 3, sin depender de un único inquilino.',
  },
  {
    id: 'campo',
    eyebrow: 'Resguardo en ladrillo urbano',
    title: 'Gente de campo y familias',
    description:
      'Dolarizá y diversificá patrimonio con este edificio en block en venta en Córdoba: ubicación consolidada en Bv. San Juan 600, escritura, expensas de $60.000 y cercanía a Ciudad Universitaria y Tribunales.',
  },
  {
    id: 'empresas',
    eyebrow: 'Sede propia + renta complementaria',
    title: 'Empresas y PyMEs',
    description:
      'Establecé oficinas o estudio profesional en planta baja con acceso directo a la calle y disponé de 4 lofts superiores para directivos, personal en tránsito o renta corporativa.',
  },
];

export const DOSSIER_INCLUDED_ITEMS: string[] = [
  'Ficha técnica completa de los 360 m² cubiertos (oficinas en PB y 4 lofts) más 120 m² de terraza.',
  'Detalle de ingresos actuales (+$3.000.000 mensuales) y composición de ocupación vigente.',
  'Alternativas de pago y financiación directa evaluables con GMAJ Desarrollos.',
  '[COMPLETAR: indicar si el dossier incluye planos municipales, detalle de impuestos/servicios y vencimiento de contratos]',
];

export const PURCHASE_PROCESS_STEPS: PurchaseStep[] = [
  {
    step: '01',
    title: 'Solicitud del dossier técnico',
    description:
      'Pedí el dossier desde el formulario o por WhatsApp para revisar superficies, composición de rentas y encaje para tu empresa o cartera.',
  },
  {
    step: '02',
    title: 'Visita privada en Bv. San Juan 600',
    description:
      'Recorremos la planta baja comercial, los 4 lofts en pisos 2 y 3 y la terraza con quincho junto a tu equipo técnico o asesor de confianza.',
  },
  {
    step: '03',
    title: 'Revisión documental y propuesta',
    description:
      'Validamos escritura y condiciones de los contratos vigentes para avanzar con una oferta y esquema de financiación directa o pago contado [COMPLETAR: plazos de reserva y escrituración].',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'que-es-edificio-en-bloque',
    question: '¿Qué significa comprar un edificio en bloque en Córdoba?',
    answer:
      'Comprar en bloque implica adquirir la totalidad del edificio de Bv. San Juan 600 como un único activo inmobiliario: las oficinas en planta baja (~100 m²), los 4 lofts de pisos 2 y 3 (~55 m² cada uno) y la terraza de 120 m², manteniendo control total del inmueble y sus rentas.',
  },
  {
    id: 'bloque-vs-unidad',
    question:
      '¿El edificio se vende en block o se alquilan / venden unidades sueltas?',
    answer:
      'La operación comprende exclusivamente la venta del edificio completo en bloque por USD 307.000. No está disponible para alquiler particular ni admite venta individual de lofts u oficinas.',
  },
  {
    id: 'contenido-dossier',
    question: '¿Qué incluye el dossier informativo de la propiedad?',
    answer:
      'El dossier reúne la ficha técnica completa de los 360 m² cubiertos y 120 m² de terraza, el desglose de superficies (oficinas en PB y 2 lofts por piso en niveles 2 y 3), detalle de ingresos actuales y alternativas de financiación directa.',
  },
  {
    id: 'agendar-visita',
    question: '¿Cómo se coordina una visita presencial en Bv. San Juan 600?',
    answer:
      'Podés agendar una recorrida presencial directamente por WhatsApp al +54 9 351 204-2270, llamando por teléfono o eligiendo "Coordinar visita" en el formulario de contacto. Coordinamos horarios privados con inversores, compradores del interior y empresas.',
  },
  {
    id: 'apto-inversion-renta',
    question:
      '¿Es apto para inversión inmobiliaria con renta activa desde el inicio?',
    answer:
      'Sí. El inmueble se encuentra en operación con una renta mensual informada superior a $3.000.000, combinando planta baja alquilada a un estudio jurídico, renta tradicional en lofts y piso 3 activo en Airbnb [COMPLETAR: fecha de vencimiento de contratos y porcentaje de renta neta anual].',
  },
  {
    id: 'documentacion-legal',
    question: '¿Qué documentación se entrega al comprador?',
    answer:
      'El edificio cuenta con escritura traslativa de dominio y todos los servicios instalados. Para avanzar con la operación se pone a disposición de escribanía la escritura y documentación vigente [COMPLETAR: detalle de planos aprobados, estado parcelario y libre deuda].',
  },
  {
    id: 'apto-sede-empresa',
    question: '¿Sirve para instalar una sede propia de empresa o estudio?',
    answer:
      'Sí. La venta de este edificio de oficinas y lofts en Córdoba permite utilizar los ~100 m² de planta baja con frente sobre Bv. San Juan 600 como sede operativa o estudio profesional, y destinar los 4 lofts superiores a alojamiento corporativo o renta complementaria.',
  },
];

export const PROPERTY_CAROUSEL_PHOTOS: CarouselPhoto[] = [
  {
    id: 'local-sala-seis',
    src: '/images/oficinas-planta-baja-estudio-juridico-bv-san-juan-600-cordoba.webp',
    src480w:
      '/images/oficinas-planta-baja-estudio-juridico-bv-san-juan-600-cordoba-480w.webp',
    width: 1200,
    height: 896,
    category: 'local',
    sectorLabel: 'Oficinas · Planta Baja',
    title: 'Planta baja — Sector profesional equipado',
    alt: 'Oficina comercial en planta baja del edificio en Bv. San Juan 600 con recepción y escritorio profesional',
    needsRealPhoto: true,
  },
  {
    id: 'local-sala-cinco',
    src: '/images/oficinas-planta-baja-privado-bv-san-juan-600-cordoba.webp',
    src480w:
      '/images/oficinas-planta-baja-privado-bv-san-juan-600-cordoba-480w.webp',
    width: 1200,
    height: 896,
    category: 'local',
    sectorLabel: 'Oficinas · Planta Baja',
    title: 'Planta baja — Oficina y circulación interior',
    alt: 'Sala privada de oficinas en planta baja del edificio en venta en Córdoba Capital',
    needsRealPhoto: true,
  },
  {
    id: 'terraza-quincho',
    src: '/images/terraza-quincho-parrilla-edificio-bv-san-juan-600-cordoba.webp',
    src480w:
      '/images/terraza-quincho-parrilla-edificio-bv-san-juan-600-cordoba-480w.webp',
    width: 896,
    height: 1200,
    category: 'terraza',
    sectorLabel: 'Terraza Superior · 120 m²',
    title: 'Terraza propia con quincho techado y parrilla',
    alt: 'Terraza superior de 120 metros cuadrados con quincho techado en madera y asador en Bv. San Juan 600',
    needsRealPhoto: true,
  },
  {
    id: 'loft-living-cortinas',
    src: '/images/loft-living-ventanal-balcon-bv-san-juan-600-cordoba.webp',
    src480w:
      '/images/loft-living-ventanal-balcon-bv-san-juan-600-cordoba-480w.webp',
    width: 1200,
    height: 900,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Estar luminoso con ventanal y salida al balcón',
    alt: 'Living luminoso de uno de los lofts de pisos 2 y 3 con sillón, televisor y ventanal hacia el balcón',
  },
  {
    id: 'loft-vista-amplia-1',
    src: '/images/loft-planta-abierta-comedor-dormitorio-cordoba.webp',
    src480w:
      '/images/loft-planta-abierta-comedor-dormitorio-cordoba-480w.webp',
    width: 1200,
    height: 900,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Planta abierta integrada — Estar, comedor y descanso',
    alt: 'Ambiente integrado de loft de 55 metros cuadrados con estar, mesa comedor y dormitorio',
  },
  {
    id: 'loft-cocina-1',
    src: '/images/loft-cocina-mesada-granito-bv-san-juan-600.webp',
    src480w: '/images/loft-cocina-mesada-granito-bv-san-juan-600-480w.webp',
    width: 1200,
    height: 900,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Cocina equipada con mesada de granito y horno',
    alt: 'Cocina completa en unidad loft con mesada de granito, bacha de acero inoxidable y muebles de guardado',
  },
  {
    id: 'loft-vista-amplia-2',
    src: '/images/loft-estar-comedor-renta-temporaria-cordoba.webp',
    src480w: '/images/loft-estar-comedor-renta-temporaria-cordoba-480w.webp',
    width: 1200,
    height: 900,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Sector estar y comedor diario para renta temporaria',
    alt: 'Vista interior del loft amoblado para renta temporaria o corporativa en Córdoba Capital',
  },
  {
    id: 'loft-dormitorio-1',
    src: '/images/loft-dormitorio-placard-corredizo-cordoba.webp',
    src480w: '/images/loft-dormitorio-placard-corredizo-cordoba-480w.webp',
    width: 1200,
    height: 900,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Sector dormitorio con placard corredizo y luminarias',
    alt: 'Dormitorio de loft con cama matrimonial, luminarias cálidas y placard con puertas corredizas',
  },
  {
    id: 'loft-cocina-2',
    src: '/images/loft-kitchenette-iluminacion-natural-cordoba.webp',
    src480w: '/images/loft-kitchenette-iluminacion-natural-cordoba-480w.webp',
    width: 1200,
    height: 900,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Kitchenette completa con iluminación natural',
    alt: 'Vista frontal de cocina equipada en unidad loft con ventana exterior y ventilación natural',
  },
  {
    id: 'loft-ingreso-balcon',
    src: '/images/loft-ingreso-puerta-madera-balcon-cordoba.webp',
    src480w: '/images/loft-ingreso-puerta-madera-balcon-cordoba-480w.webp',
    width: 1200,
    height: 900,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Ingreso por puerta de madera y conexión al balcón',
    alt: 'Acceso interior al loft con puerta de madera lustrada y ventanal con salida al balcón',
  },
  {
    id: 'loft-perspectiva-fondo',
    src: '/images/loft-perspectiva-general-cocina-comedor-cordoba.webp',
    src480w: '/images/loft-perspectiva-general-cocina-comedor-cordoba-480w.webp',
    width: 1200,
    height: 900,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Perspectiva completa de la unidad hacia cocina',
    alt: 'Perspectiva amplia desde el dormitorio hacia el sector comedor y cocina del loft',
  },
  {
    id: 'loft-comedor-wa0149',
    src: '/images/loft-comedor-equipado-cuatro-sillas-cordoba.webp',
    src480w: '/images/loft-comedor-equipado-cuatro-sillas-cordoba-480w.webp',
    width: 1200,
    height: 1600,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Comedor equipado con mesa y cuatro sillas',
    alt: 'Comedor equipado con mesa para cuatro personas y living con televisor en loft de Bv. San Juan 600',
  },
  {
    id: 'loft-cocina-anafe-wa0150',
    src: '/images/loft-cocina-anafe-vitroceramico-horno-cordoba.webp',
    src480w:
      '/images/loft-cocina-anafe-vitroceramico-horno-cordoba-480w.webp',
    width: 1600,
    height: 1200,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Anafe vitrocerámico, horno eléctrico y vajilla',
    alt: 'Detalle de cocina de loft equipada con anafe vitrocerámico, horno eléctrico y mesada',
  },
  {
    id: 'loft-living-wa0151',
    src: '/images/loft-area-estar-amoblada-iluminacion-cordoba.webp',
    src480w: '/images/loft-area-estar-amoblada-iluminacion-cordoba-480w.webp',
    width: 1200,
    height: 1600,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Área de estar amoblada con riel de iluminación',
    alt: 'Sala de estar amoblada con sillón, mesa ratona e iluminación de diseño en loft',
  },
  {
    id: 'loft-bano-wa0152',
    src: '/images/loft-bano-completo-porcelanato-marmolado-cordoba.webp',
    src480w:
      '/images/loft-bano-completo-porcelanato-marmolado-cordoba-480w.webp',
    width: 1200,
    height: 1600,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Baño completo revestido en porcelanato marmolado',
    alt: 'Baño completo de unidad loft revestido en porcelanato con espejo circular y vanitory moderno',
  },
  {
    id: 'loft-dormitorio-wa0153',
    src: '/images/loft-dormitorio-luminoso-placard-cordoba.webp',
    src480w: '/images/loft-dormitorio-luminoso-placard-cordoba-480w.webp',
    width: 1600,
    height: 1200,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Dormitorio luminoso con placard piso a techo',
    alt: 'Dormitorio luminoso con cama doble, lámparas colgantes y ventana al frente',
  },
  {
    id: 'loft-dormitorio-wa0154',
    src: '/images/loft-dormitorio-cama-matrimonial-cordoba.webp',
    src480w: '/images/loft-dormitorio-cama-matrimonial-cordoba-480w.webp',
    width: 1200,
    height: 1600,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Segunda vista de dormitorio y placard integrado',
    alt: 'Dormitorio equipado en tonos neutros con placard amplio de piso a techo',
  },
  {
    id: 'loft-cortinas-wa0155',
    src: '/images/loft-living-luz-natural-carpinteria-cordoba.webp',
    src480w: '/images/loft-living-luz-natural-carpinteria-cordoba-480w.webp',
    width: 1200,
    height: 1600,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Estar con luz natural sobre carpintería de aluminio',
    alt: 'Estar luminoso de loft junto a carpintería de aluminio y cortinas translúcidas',
  },
  {
    id: 'loft-pasillo-cocina-wa0156',
    src: '/images/loft-circulacion-cocina-heladera-cordoba.webp',
    src480w: '/images/loft-circulacion-cocina-heladera-cordoba-480w.webp',
    width: 1200,
    height: 1600,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Circulación hacia cocina y sector heladera',
    alt: 'Pasillo interior hacia la cocina equipada con heladera y muebles de guardado',
  },
  {
    id: 'loft-bano-ducha-wa0157',
    src: '/images/loft-bano-sector-ducha-griferia-cordoba.webp',
    src480w: '/images/loft-bano-sector-ducha-griferia-cordoba-480w.webp',
    width: 1200,
    height: 1600,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Sector ducha con grifería cromada y bacha',
    alt: 'Sector de ducha con grifería cromada y bacha moderna en baño del loft',
  },
  {
    id: 'loft-ventanal-balcon-wa0158',
    src: '/images/loft-puerta-balcon-carpinteria-negra-cordoba.webp',
    src480w: '/images/loft-puerta-balcon-carpinteria-negra-cordoba-480w.webp',
    width: 1200,
    height: 1600,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Carpintería negra y salida directa al balcón',
    alt: 'Puerta ventana en carpintería negra con salida al balcón en piso superior',
  },
  {
    id: 'loft-mesada-wa0159',
    src: '/images/loft-detalle-mesada-anafe-bacha-cordoba.webp',
    src480w: '/images/loft-detalle-mesada-anafe-bacha-cordoba-480w.webp',
    width: 1200,
    height: 1600,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Detalle de mesada, anafe eléctrico y bacha',
    alt: 'Mesada de granito gris con bacha de acero inoxidable y anafe eléctrico de dos hornallas',
  },
  {
    id: 'loft-balcon-vista-wa0160',
    src: '/images/loft-balcon-cielorraso-madera-bv-san-juan-600.webp',
    src480w: '/images/loft-balcon-cielorraso-madera-bv-san-juan-600-480w.webp',
    width: 1200,
    height: 1600,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Balcón con cielorraso de madera y vista al bulevar',
    alt: 'Balcón del edificio con cielorraso revestido en madera y vista abierta hacia Bv. San Juan en Córdoba',
  },
];

export const LANDMARK_QUERIES = [
  {
    id: 'caneda',
    label: 'La Cañada de Córdoba',
    blocks: '2 cuadras',
    walkTime: '2 min a pie',
  },
  {
    id: 'tribunales',
    label: 'Palacio de Justicia · Tribunales I',
    blocks: '4 cuadras',
    walkTime: '5 min a pie',
  },
  {
    id: 'sobremonte',
    label: 'Paseo Sobremonte',
    blocks: '5 cuadras',
    walkTime: '6 min a pie',
  },
  {
    id: 'patio-olmos',
    label: 'Patio Olmos / Av. Vélez Sarsfield',
    blocks: '6 cuadras',
    walkTime: '8 min a pie',
  },
];

export function buildPhotoSrcSet(photo: {
  src: string;
  src480w: string;
  width: number;
}): string {
  return `${photo.src480w} 480w, ${photo.src} ${photo.width}w`;
}

export function getWhatsAppUrl(customMessage?: string): string {
  const rawPhone = import.meta.env.VITE_WHATSAPP_NUMBER || '5493512042270';
  const phone = rawPhone.replace(/\D/g, '') || '5493512042270';
  const message =
    customMessage ||
    'Hola GMAJ Desarrollos, quiero recibir el dossier y consultar por la compra del edificio completo en bloque en Bv. San Juan 600, Córdoba Capital (USD 307.000).';
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
