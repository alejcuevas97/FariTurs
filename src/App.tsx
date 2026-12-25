import { useCallback, useEffect, useState } from 'react'
import { ArrowUpRight, MessageCircle } from 'lucide-react'
import BookingSection from './components/booking/BookingSection'
import Footer from './components/layout/Footer'
import Header from './components/navigation/Header'
import { AboutSection, DestinationsSection, FAQSection, GallerySection, Hero, Lightbox, ServicesSection, StepsSection, VehicleSection } from './components/sections/Sections'
import { siteConfig, siteUrl, type Language } from './config/site'
import en from './i18n/en'
import es from './i18n/es'
import type { Dictionary } from './i18n/types'

type PlanRequest = { destination: string; serviceIndex: number | null; revision: number }
type LightboxImage = { src: string; alt: string }

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    const stored = window.localStorage.getItem('fariturs-language')
    return stored === 'en' || stored === 'es' ? stored : siteConfig.defaultLanguage
  })
  const [planRequest, setPlanRequest] = useState<PlanRequest>({ destination: '', serviceIndex: null, revision: 0 })
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null)
  const [bookingVisible, setBookingVisible] = useState(false)
  const copy: Dictionary = language === 'es' ? es : en

  useEffect(() => {
    const bookingSection = document.getElementById('booking')
    if (!bookingSection) return
    const updateVisibility = () => {
      const bounds = bookingSection.getBoundingClientRect()
      setBookingVisible(bounds.top < window.innerHeight && bounds.bottom > 0)
    }
    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    window.addEventListener('resize', updateVisibility)
    return () => {
      window.removeEventListener('scroll', updateVisibility)
      window.removeEventListener('resize', updateVisibility)
    }
  }, [])

  useEffect(() => {
    window.localStorage.setItem('fariturs-language', language)
    document.documentElement.lang = language
    document.title = copy.seo.title
    setMeta('description', copy.seo.description)
    setMeta('keywords', copy.seo.keywords.join(', '))
    setMeta('og:title', copy.seo.title, 'property')
    setMeta('og:description', copy.seo.description, 'property')
    setMeta('og:locale', language === 'es' ? 'es_CU' : 'en_US', 'property')
    const canonicalUrl = `${siteUrl ?? window.location.origin}/`
    setLink('canonical', canonicalUrl)
    setMeta('og:url', canonicalUrl, 'property')
    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: siteConfig.name,
      description: copy.seo.description,
      telephone: siteConfig.contact.whatsapp,
      areaServed: { '@type': 'Country', name: siteConfig.country },
      knowsLanguage: ['es', 'en'],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: siteConfig.contact.whatsapp,
        contactType: 'customer service',
        availableLanguage: ['Spanish', 'English'],
      },
    }
    let script = document.getElementById('business-structured-data') as HTMLScriptElement | null
    if (!script) {
      script = document.createElement('script')
      script.id = 'business-structured-data'
      script.type = 'application/ld+json'
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify(structuredData)
  }, [copy, language])

  const startPlan = useCallback((destination = '', serviceIndex: number | null = null) => {
    setPlanRequest((current) => ({ destination, serviceIndex, revision: current.revision + 1 }))
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const showImage = useCallback((src: string, alt: string) => setLightboxImage({ src, alt }), [])

  return (
    <>
      <Header language={language} copy={copy} onLanguageChange={setLanguage} />
      <main>
        <Hero copy={copy} onPlan={() => startPlan()} />
        <ServicesSection copy={copy} onPlan={startPlan} />
        <DestinationsSection copy={copy} onPlan={startPlan} />
        <VehicleSection copy={copy} onPlan={startPlan} language={language} />
        <AboutSection copy={copy} />
        <StepsSection copy={copy} />
        <GallerySection copy={copy} onImageOpen={showImage} />
        <BookingSection
          language={language}
          copy={copy}
          initialDestination={planRequest.destination}
          initialServiceIndex={planRequest.serviceIndex}
          requestRevision={planRequest.revision}
        />
        <FAQSection copy={copy} />
      </main>
      <Footer copy={copy} />
      {!bookingVisible && <a className="floating-whatsapp" href={siteConfig.contact.whatsappUrl} target="_blank" rel="noreferrer" aria-label={copy.common.whatsapp}>
        <MessageCircle size={20} /><span>{copy.common.whatsapp}</span><ArrowUpRight size={14} />
      </a>}
      <Lightbox image={lightboxImage} onClose={() => setLightboxImage(null)} closeLabel={copy.common.close} />
    </>
  )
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
