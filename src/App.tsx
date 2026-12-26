import { useCallback, useEffect, useState } from 'react'
import { ArrowUpRight, MessageCircle } from 'lucide-react'
import BookingSection from './components/booking/BookingSection'
import Footer from './components/layout/Footer'
import Header from './components/navigation/Header'
import { AboutSection, DestinationsSection, FAQSection, GallerySection, Lightbox, ServicesSection, StepsSection, VehicleSection } from './components/sections/Sections'
import Hero from './components/sections/Hero'
import { siteConfig, siteUrl, type Language } from './config/site'
import en from './i18n/en'
import es from './i18n/es'
import type { Dictionary } from './i18n/types'
import { initAnalytics, trackEvent } from './lib/analytics'
import { syncSeoMetadata } from './lib/seo'

type PlanRequest = { destination: string; serviceIndex: number | null; revision: number }
type LightboxImage = { src: string; alt: string }

export default function App() {
  const language: Language = window.location.pathname.startsWith('/en') ? 'en' : siteConfig.defaultLanguage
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
    initAnalytics()
    syncSeoMetadata(language, copy.seo, siteUrl)
  }, [copy, language])

  const startPlan = useCallback((destination = '', serviceIndex: number | null = null) => {
    trackEvent('begin_trip_request', {
      language,
      destination: destination || 'not_selected',
      service_index: serviceIndex ?? 'not_selected',
    })
    setPlanRequest((current) => ({ destination, serviceIndex, revision: current.revision + 1 }))
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const showImage = useCallback((src: string, alt: string) => setLightboxImage({ src, alt }), [])

  return (
    <>
      <Header language={language} copy={copy} />
      <main>
        <Hero copy={copy} onPlan={() => startPlan()} />
        <ServicesSection copy={copy} onPlan={startPlan} />
        <DestinationsSection copy={copy} onPlan={startPlan} />
        <VehicleSection copy={copy} onPlan={startPlan} onImageOpen={showImage} language={language} />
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
        <FAQSection copy={copy} language={language} />
      </main>
      <Footer copy={copy} />
      {!bookingVisible && <a className="floating-whatsapp" href={siteConfig.contact.whatsappUrl} target="_blank" rel="noreferrer" aria-label={copy.common.whatsapp} onClick={() => trackEvent('whatsapp_click', { language, placement: 'floating' })}>
        <MessageCircle size={20} /><span>{copy.common.whatsapp}</span><ArrowUpRight size={14} />
      </a>}
      <Lightbox image={lightboxImage} onClose={() => setLightboxImage(null)} closeLabel={copy.common.close} />
    </>
  )
}
