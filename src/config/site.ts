const DEFAULT_SITE_URL = 'https://pasaje-lime.vercel.app';

function resolveSiteUrl(): string {
  const fromDefine =
    typeof __SITE_URL__ !== 'undefined' && __SITE_URL__ ? __SITE_URL__ : '';
  const fromViteEnv =
    typeof import.meta !== 'undefined' && import.meta.env?.VITE_SITE_URL
      ? import.meta.env.VITE_SITE_URL
      : '';
  const raw = fromDefine || fromViteEnv || DEFAULT_SITE_URL;
  return raw.replace(/\/+$/, '');
}

export const SITE_URL = resolveSiteUrl();

export const SITE_META = {
  siteName: 'GMAJ Desarrollos',
  title: 'Edificio en Bloque en Venta Córdoba | Bv. San Juan 600',
  description:
    'Edificio en bloque en venta en Córdoba Capital, Bv. San Juan 600: oficinas en PB, 4 lofts y terraza propia. Ideal inversores o empresas. Pedí el dossier.',
  ogImagePath: '/images/edificio-en-bloque-venta-cordoba-bv-san-juan-600-og.jpg',
  ogImageAlt:
    'Edificio completo en bloque en venta en Bv. San Juan 600, Córdoba Capital — GMAJ Desarrollos',
} as const;
