export const siteConfig = {
  name: 'FariTurs',
  country: 'Cuba',
  tagline: {
    es: 'Descubre Cuba a tu manera.',
    en: 'Discover Cuba Your Way.',
  },
  defaultLanguage: 'es',
  languages: ['es', 'en'],
  vehicle: {
    brand: 'Dongfeng',
    model: 'Yufeng V9+',
    type: {
      es: 'minibús',
      en: 'minibus',
    },
    capacity: 10,
  },
  contact: {
    whatsapp: '+5354910187',
    whatsappUrl: 'https://wa.me/5354910187',
  },
  operatingArea: 'Multiple cities and provinces',
} as const

export const siteUrl = (import.meta.env.VITE_SITE_URL || 'https://fariturs.pages.dev').replace(/\/+$/, '')

export type Language = (typeof siteConfig.languages)[number]
