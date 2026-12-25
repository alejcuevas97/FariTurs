import type { Plugin } from 'vite'

function createStructuredData(siteUrl: string, language: 'es' | 'en') {
  const pageUrl = `${siteUrl}${language === 'en' ? '/en/' : '/'}`
  const description = language === 'es'
    ? 'Transporte privado turístico en Cuba para traslados de aeropuerto, viajes entre ciudades y rutas personalizadas. Solicita disponibilidad y cotización para hasta 10 pasajeros.'
    : 'Private tourist transportation in Cuba for airport transfers, intercity journeys and custom routes. Request availability and a quote for up to 10 passengers.'

  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: 'FariTurs',
        url: siteUrl,
        telephone: '+5354910187',
        description,
        knowsLanguage: ['Spanish', 'English'],
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+5354910187',
          contactType: 'customer service',
          availableLanguage: ['Spanish', 'English'],
          url: 'https://wa.me/5354910187',
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: 'FariTurs',
        publisher: { '@id': `${siteUrl}/#organization` },
        inLanguage: ['es', 'en'],
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#transport-service`,
        name: language === 'es' ? 'Transporte privado turístico en Cuba' : 'Private tourist transportation in Cuba',
        serviceType: language === 'es' ? 'Transporte privado' : 'Private transportation',
        description,
        provider: { '@id': `${siteUrl}/#organization` },
        areaServed: language === 'es' ? 'Diferentes ciudades y provincias de Cuba' : 'Multiple cities and provinces in Cuba',
        availableChannel: {
          '@type': 'ServiceChannel',
          serviceUrl: 'https://wa.me/5354910187',
          servicePhone: '+5354910187',
        },
      },
    ],
  })
}

function escapeHtmlAttribute(value: string) {
  const replacements: Record<string, string> = {
    '&': '&amp;',
    '"': '&quot;',
    '<': '&lt;',
    '>': '&gt;',
  }
  return value.replace(/[&"<>]/g, (character) => replacements[character])
}

export function createSeoHtmlPlugin(siteUrl: string, verificationToken?: string): Plugin {
  return {
    name: 'fariturs-seo-html',
    transformIndexHtml(html, context) {
      const language = context.filename.replace(/\\/g, '/').includes('/en/') ? 'en' : 'es'
      const verification = verificationToken
        ? `<meta name="google-site-verification" content="${escapeHtmlAttribute(verificationToken)}" />`
        : ''

      return html
        .replaceAll('https://fariturs.pages.dev', siteUrl)
        .replace('<!-- SEARCH_CONSOLE_VERIFICATION -->', verification)
        .replace('<!-- FARITURS_STRUCTURED_DATA -->', `<script id="business-structured-data" type="application/ld+json">${createStructuredData(siteUrl, language)}</script>`)
    },
  }
}

export function createSitemapPlugin(siteUrl: string): Plugin {
  const localizedUrls = [`${siteUrl}/`, `${siteUrl}/en/`]
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${localizedUrls.map((url) => `  <url>\n    <loc>${url}</loc>\n    <xhtml:link rel="alternate" hreflang="es" href="${siteUrl}/" />\n    <xhtml:link rel="alternate" hreflang="en" href="${siteUrl}/en/" />\n    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}/" />\n  </url>`).join('\n')}\n</urlset>\n`
  const robots = `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`

  return {
    name: 'fariturs-search-assets',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap })
    },
  }
}
