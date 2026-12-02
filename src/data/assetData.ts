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

export interface BuyerProfile {
  id: string;
  eyebrow: string;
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
  width: number;
  height: number;
  category: Exclude<CarouselCategory, 'todas'>;
  sectorLabel: string;
  title: string;
  alt: string;
}

export const ASSET_IMAGES = {
  fachada: '/assets/aistudio/Gemini_Generated_Image_gnvlb3gnvlb3gnvl_f06a124e.jpg',
  fachadaWidth: 896,
  fachadaHeight: 1200,
} as const;

export const ASSET_INFO = {
  developerName: 'GMAJ DESARROLLOS',
  address: 'Bv. San Juan 600',
  district: 'Centro de Córdoba Capital · Zona Tribunales',
  priceUsd: 'USD 307.000',
  monthlyIncome: '+$3.000.000',
  coveredArea: '360 m²',
  terraceArea: '120 m²',
  age: '6 años',
  orientation: 'Noroeste',
  deed: 'Escritura',
  utilities: 'Todos los servicios',
  expenses: '$60.000',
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
    eyebrow: 'Renta activa desde el día uno',
    title: 'Inversores patrimoniales',
    description:
      'Adquirí un edificio completo con ingresos mensuales superiores a $3.000.000 distribuidos entre oficinas comerciales en PB y 4 lofts en pisos 2 y 3, sin depender de un único inquilino.',
  },
  {
    id: 'campo',
    eyebrow: 'Resguardo en ladrillo urbano',
    title: 'Gente de campo y familias',
    description:
      'Dolarizá y diversificá patrimonio en Bv. San Juan 600, una ubicación céntrica consolidada con escritura, baja expensa ($60.000) y cercanía a Ciudad Universitaria y Tribunales.',
  },
  {
    id: 'empresas',
    eyebrow: 'Sede propia + renta complementaria',
    title: 'Empresas y PyMEs',
    description:
      'Establecé oficinas o estudio profesional en planta baja con acceso directo a la calle y disponé de 4 lofts superiores para directivos, personal en tránsito o renta corporativa.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'bloque-vs-unidad',
    question:
      '¿El edificio se vende en bloque o se alquilan / venden unidades sueltas?',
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
    question: '¿Cómo se coordina una visita en Bv. San Juan 600?',
    answer:
      'Podés agendar una recorrida presencial directamente por WhatsApp al +54 9 351 204-2270 o eligiendo "Coordinar visita" en la sección de contacto. Coordinamos horarios privados con inversores, compradores del interior o empresas interesadas en el bloque completo.',
  },
];

export const PROPERTY_CAROUSEL_PHOTOS: CarouselPhoto[] = [
  {
    id: 'local-sala-seis',
    src: '/assets/aistudio/Gemini_Generated_Image_lgtmculgtmculgtm_e5f4d3e2.jpg',
    width: 1200,
    height: 896,
    category: 'local',
    sectorLabel: 'Oficinas · Planta Baja',
    title: 'Planta baja — Sector profesional equipado',
    alt: 'Oficina comercial en planta baja del edificio en Bv. San Juan 600 con recepción y escritorio profesional',
  },
  {
    id: 'local-sala-cinco',
    src: '/assets/aistudio/Gemini_Generated_Image_a5sd5ha5sd5ha5sd_4ab21f8f.jpg',
    width: 1200,
    height: 896,
    category: 'local',
    sectorLabel: 'Oficinas · Planta Baja',
    title: 'Planta baja — Oficina y circulación interior',
    alt: 'Sala privada de oficinas en planta baja del edificio en venta en Córdoba Capital',
  },
  {
    id: 'terraza-quincho',
    src: '/assets/aistudio/Gemini_Generated_Image_33vxs233vxs233vx_d9cfa9e6.jpg',
    width: 896,
    height: 1200,
    category: 'terraza',
    sectorLabel: 'Terraza Superior · 120 m²',
    title: 'Terraza propia con quincho techado y parrilla',
    alt: 'Terraza superior de 120 metros cuadrados con quincho techado en madera y asador en Bv. San Juan 600',
  },
  {
    id: 'loft-living-cortinas',
    src: '/assets/aistudio/2073984966_9bfa5115.webp',
    width: 1200,
    height: 900,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Estar luminoso con ventanal y salida al balcón',
    alt: 'Living luminoso de uno de los lofts de pisos 2 y 3 con sillón, televisor y ventanal hacia el balcón',
  },
  {
    id: 'loft-vista-amplia-1',
    src: '/assets/aistudio/2073984969_e26f4eee.webp',
    width: 1200,
    height: 900,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Planta abierta integrada — Estar, comedor y descanso',
    alt: 'Ambiente integrado de loft de 55 metros cuadrados con estar, mesa comedor y dormitorio',
  },
  {
    id: 'loft-cocina-1',
    src: '/assets/aistudio/2073984971_bb9b7bce.webp',
    width: 1200,
    height: 900,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Cocina equipada con mesada de granito y horno',
    alt: 'Cocina completa en unidad loft con mesada de granito, bacha de acero inoxidable y muebles de guardado',
  },
  {
    id: 'loft-vista-amplia-2',
    src: '/assets/aistudio/2073984976_184640c7.webp',
    width: 1200,
    height: 900,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Sector estar y comedor diario para renta temporaria',
    alt: 'Vista interior del loft amoblado para renta temporaria o corporativa en Córdoba Capital',
  },
  {
    id: 'loft-dormitorio-1',
    src: '/assets/aistudio/2073984983_2e003038.webp',
    width: 1200,
    height: 900,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Sector dormitorio con placard corredizo y luminarias',
    alt: 'Dormitorio de loft con cama matrimonial, luminarias cálidas y placard con puertas corredizas',
  },
  {
    id: 'loft-cocina-2',
    src: '/assets/aistudio/2073985006_8bfb466d.webp',
    width: 1200,
    height: 900,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Kitchenette completa con iluminación natural',
    alt: 'Vista frontal de cocina equipada en unidad loft con ventana exterior y ventilación natural',
  },
  {
    id: 'loft-ingreso-balcon',
    src: '/assets/aistudio/2073985027_e04d07ce.webp',
    width: 1200,
    height: 900,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Ingreso por puerta de madera y conexión al balcón',
    alt: 'Acceso interior al loft con puerta de madera lustrada y ventanal con salida al balcón',
  },
  {
    id: 'loft-perspectiva-fondo',
    src: '/assets/aistudio/2073985052_669668fe.webp',
    width: 1200,
    height: 900,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Perspectiva completa de la unidad hacia cocina',
    alt: 'Perspectiva amplia desde el dormitorio hacia el sector comedor y cocina del loft',
  },
  {
    id: 'loft-comedor-wa0149',
    src: '/assets/aistudio/IMG-20260114-WA0149_84c8d280.jpg',
    width: 1200,
    height: 1600,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Comedor equipado con mesa y cuatro sillas',
    alt: 'Comedor equipado con mesa para cuatro personas y living con televisor en loft de Bv. San Juan 600',
  },
  {
    id: 'loft-cocina-anafe-wa0150',
    src: '/assets/aistudio/IMG-20260114-WA0150_dd5116e9.jpg',
    width: 1600,
    height: 1200,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Anafe vitrocerámico, horno eléctrico y vajilla',
    alt: 'Detalle de cocina de loft equipada con anafe vitrocerámico, horno eléctrico y mesada',
  },
  {
    id: 'loft-living-wa0151',
    src: '/assets/aistudio/IMG-20260114-WA0151_d6e42e1a.jpg',
    width: 1200,
    height: 1600,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Área de estar amoblada con riel de iluminación',
    alt: 'Sala de estar amoblada con sillón, mesa ratona e iluminación de diseño en loft',
  },
  {
    id: 'loft-bano-wa0152',
    src: '/assets/aistudio/IMG-20260114-WA0152_d625bd03.jpg',
    width: 1200,
    height: 1600,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Baño completo revestido en porcelanato marmolado',
    alt: 'Baño completo de unidad loft revestido en porcelanato con espejo circular y vanitory moderno',
  },
  {
    id: 'loft-dormitorio-wa0153',
    src: '/assets/aistudio/IMG-20260114-WA0153_ad7d61b4.jpg',
    width: 1600,
    height: 1200,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Dormitorio luminoso con placard piso a techo',
    alt: 'Dormitorio luminoso con cama doble, lámparas colgantes y ventana al frente',
  },
  {
    id: 'loft-dormitorio-wa0154',
    src: '/assets/aistudio/IMG-20260114-WA0154_c9254b07.jpg',
    width: 1200,
    height: 1600,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Segunda vista de dormitorio y placard integrado',
    alt: 'Dormitorio equipado en tonos neutros con placard amplio de piso a techo',
  },
  {
    id: 'loft-cortinas-wa0155',
    src: '/assets/aistudio/IMG-20260114-WA0155_15065356.jpg',
    width: 1200,
    height: 1600,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Estar con luz natural sobre carpintería de aluminio',
    alt: 'Estar luminoso de loft junto a carpintería de aluminio y cortinas translúcidas',
  },
  {
    id: 'loft-pasillo-cocina-wa0156',
    src: '/assets/aistudio/IMG-20260114-WA0156_2a52e97b.jpg',
    width: 1200,
    height: 1600,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Circulación hacia cocina y sector heladera',
    alt: 'Pasillo interior hacia la cocina equipada con heladera y muebles de guardado',
  },
  {
    id: 'loft-bano-ducha-wa0157',
    src: '/assets/aistudio/IMG-20260114-WA0157_a12d08ff.jpg',
    width: 1200,
    height: 1600,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Sector ducha con grifería cromada y bacha',
    alt: 'Sector de ducha con grifería cromada y bacha moderna en baño del loft',
  },
  {
    id: 'loft-ventanal-balcon-wa0158',
    src: '/assets/aistudio/IMG-20260114-WA0158_513c02aa.jpg',
    width: 1200,
    height: 1600,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Carpintería negra y salida directa al balcón',
    alt: 'Puerta ventana en carpintería negra con salida al balcón en piso superior',
  },
  {
    id: 'loft-mesada-wa0159',
    src: '/assets/aistudio/IMG-20260114-WA0159_6bfd2ba5.jpg',
    width: 1200,
    height: 1600,
    category: 'lofts',
    sectorLabel: 'Pisos 2 y 3 · Lofts',
    title: 'Detalle de mesada, anafe eléctrico y bacha',
    alt: 'Mesada de granito gris con bacha de acero inoxidable y anafe eléctrico de dos hornallas',
  },
  {
    id: 'loft-balcon-vista-wa0160',
    src: '/assets/aistudio/IMG-20260114-WA0160_16c203dc.jpg',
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

export function getWhatsAppUrl(customMessage?: string): string {
  const rawPhone = import.meta.env.VITE_WHATSAPP_NUMBER || '5493512042270';
  const phone = rawPhone.replace(/\D/g, '') || '5493512042270';
  const message =
    customMessage ||
    'Hola GMAJ Desarrollos, quiero recibir el dossier y consultar por la compra del edificio completo en bloque en Bv. San Juan 600, Córdoba Capital (USD 307.000).';
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
