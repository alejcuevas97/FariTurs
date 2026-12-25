import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

function normalizeSiteUrl(value: string | undefined) {
  if (!value) return undefined
  if (!/^https:\/\/[^/]+\/?$/.test(value)) {
    throw new Error('VITE_SITE_URL must be the HTTPS origin of the deployed site, such as https://example.com.')
  }
  return new URL(value).origin
}

function sitemapPlugin(siteUrl?: string): Plugin {
  const sitemap = siteUrl
    ? `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${siteUrl}/</loc>\n  </url>\n</urlset>\n`
    : ''
  const robots = `User-agent: *\nAllow: /\n${siteUrl ? `Sitemap: ${siteUrl}/sitemap.xml\n` : ''}`

  return {
    name: 'fariturs-search-assets',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
      if (siteUrl) this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')
  const siteUrl = normalizeSiteUrl(env.VITE_SITE_URL?.trim())

  return {
    plugins: [react(), sitemapPlugin(siteUrl)],
  }
})
