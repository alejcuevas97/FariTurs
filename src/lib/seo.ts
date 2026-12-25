import type { Language } from '../config/site'

type PageSeo = {
  title: string
  description: string
  keywords: readonly string[]
}

export function syncSeoMetadata(language: Language, seo: PageSeo, siteUrl: string) {
  document.documentElement.lang = language
  document.title = seo.title
  setMeta('description', seo.description)
  setMeta('keywords', seo.keywords.join(', '))
  setMeta('og:title', seo.title, 'property')
  setMeta('og:description', seo.description, 'property')
  setMeta('og:locale', language === 'es' ? 'es_CU' : 'en_US', 'property')
  setMeta('twitter:title', seo.title)
  setMeta('twitter:description', seo.description)
  const imageAlt = language === 'es' ? 'Vista de La Habana, Cuba' : 'View of Havana, Cuba'
  setMeta('og:image:alt', imageAlt, 'property')
  setMeta('twitter:image:alt', imageAlt)

  const pageUrl = `${siteUrl}${language === 'en' ? '/en/' : '/'}`
  setLink('canonical', pageUrl)
  setMeta('og:url', pageUrl, 'property')
  setAlternate('es', `${siteUrl}/`)
  setAlternate('en', `${siteUrl}/en/`)
  setAlternate('x-default', `${siteUrl}/`)
}

function setMeta(name: string, content: string, attribute = 'name') {
  let element = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${name}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, name)
    document.head.appendChild(element)
  }
  element.content = content
}

function setLink(rel: string, href: string) {
  let element = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!element) {
    element = document.createElement('link')
    element.rel = rel
    document.head.appendChild(element)
  }
  element.href = href
}

function setAlternate(language: string, href: string) {
  const selector = `link[rel="alternate"][hreflang="${language}"]`
  let element = document.querySelector<HTMLLinkElement>(selector)
  if (!element) {
    element = document.createElement('link')
    element.rel = 'alternate'
    element.hreflang = language
    document.head.appendChild(element)
  }
  element.href = href
}
