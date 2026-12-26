declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

export const analyticsId = 'G-N4QS3GVRFP'

export function initAnalytics() {
  if (!analyticsId || document.querySelector(`script[src*="gtag/js?id=${analyticsId}"]`)) return

  window.dataLayer = window.dataLayer || []
  window.gtag = window.gtag || function gtag(...args: unknown[]) {
    window.dataLayer?.push(args)
  }
  window.gtag('js', new Date())
  window.gtag('config', analyticsId, { anonymize_ip: true })

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${analyticsId}`
  document.head.appendChild(script)
}

export function trackEvent(name: string, parameters: Record<string, string | number | boolean> = {}) {
  window.gtag?.('event', name, parameters)
}
