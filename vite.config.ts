import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { createSeoHtmlPlugin, createSitemapPlugin } from './build/seoPlugins'

function normalizeSiteUrl(value: string | undefined) {
  if (!value) return 'https://fariturs.pages.dev'
  if (!/^https:\/\/[^/]+\/?$/.test(value)) {
    throw new Error('VITE_SITE_URL must be the HTTPS origin of the deployed site, such as https://example.com.')
  }
  return new URL(value).origin
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')
  const siteUrl = normalizeSiteUrl(env.VITE_SITE_URL?.trim())
  const verificationToken = env.VITE_GOOGLE_SITE_VERIFICATION?.trim()

  return {
    plugins: [react(), createSeoHtmlPlugin(siteUrl, verificationToken), createSitemapPlugin(siteUrl)],
    build: {
      rollupOptions: {
        input: {
          main: 'index.html',
          en: 'en/index.html',
        },
      },
    },
  }
})
