import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, CarFront, Compass, Map, MessageCircle, Users, X } from 'lucide-react'
import { destinations } from '../../data/destinations'
import { photos } from '../../data/photos'
import { services } from '../../data/services'
import { siteConfig, type Language } from '../../config/site'
import { imageSrcSet, imageUrl } from '../../lib/images'
import type { Dictionary } from '../../i18n/types'

type SectionsProps = {
  copy: Dictionary
  onPlan: (destination?: string, serviceIndex?: number) => void
  onImageOpen: (src: string, alt: string) => void
}

export function Hero({ copy, onPlan }: Pick<SectionsProps, 'copy' | 'onPlan'>) {
  return (
    <section className="hero-section" id="home">
      <img className="hero-image" src={imageUrl(photos.havana.src, 2000)} srcSet={imageSrcSet(photos.havana.src)} sizes="100vw" alt={copy.hero.imageAlt} fetchPriority="high" decoding="async" />
      <div className="hero-shade" />
      <div className="hero-content page-width">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2 }}>
          <span className="hero-eyebrow"><span />{copy.hero.eyebrow}</span>
          <h1>{copy.hero.title}</h1>
          <p>{copy.hero.description}</p>
          <div className="hero-actions">
            <button className="button button-gold" type="button" onClick={() => onPlan()}>{copy.hero.book}<ArrowUpRight size={17} /></button>
            <a className="hero-text-link" href="#destinations">{copy.hero.explore}<ArrowRight size={16} /></a>
          </div>
        </motion.div>
        <div className="hero-caption"><span>{copy.hero.location}</span><span className="hero-caption-line" /></div>
      </div>
      <a className="scroll-cue" href="#services"><span>{copy.hero.scroll}</span><ArrowDown size={16} /></a>
      <div className="hero-index" aria-hidden="true">01 <span>/</span> 04</div>
    </section>
  )
}

export function ServicesSection({ copy, onPlan }: Pick<SectionsProps, 'copy' | 'onPlan'>) {
  const items = Object.entries(copy.services.items)
  return (
    <section className="services-section section-pad" id="services">
      <div className="page-width">
        <div className="section-heading services-heading">
          <div><span className="eyebrow">{copy.services.eyebrow}</span><h2 className="display-heading">{copy.services.title}</h2></div>
          <p>{copy.services.intro}</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => {
            const text = items[index][1]
            return (
              <motion.article className={`service-item service-item-${index + 1}`} key={service.id} {...reveal}>
                <button className="image-button service-image-wrap" type="button" onClick={() => onPlan(undefined, [0, 1, 2, 4][index])} aria-label={text.cta}>
                  <img src={imageUrl(service.photo.src, 1000)} srcSet={imageSrcSet(service.photo.src)} sizes="(max-width: 760px) 100vw, 40vw" alt={copy.services.imageAlts[index]} loading="lazy" decoding="async" style={{ objectPosition: service.imagePosition }} />
                  <span className="image-index">0{index + 1}</span>
                  <span className="image-arrow"><ArrowUpRight size={19} /></span>
                </button>
                <div className="service-copy">
                  <h3>{text.title}</h3>
                  <p>{text.description}</p>
                  <button className="text-link" type="button" onClick={() => onPlan(undefined, [0, 1, 2, 4][index])}>{text.cta}<ArrowRight size={15} /></button>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function DestinationsSection({ copy, onPlan }: Pick<SectionsProps, 'copy' | 'onPlan'>) {
  return (
    <section className="destinations-section section-pad" id="destinations">
      <div className="page-width">
        <div className="destination-heading">
          <div><span className="eyebrow">{copy.destinations.eyebrow}</span><h2 className="display-heading">{copy.destinations.title}</h2></div>
          <p>{copy.destinations.intro}</p>
        </div>
        <div className="destination-mosaic">
          {destinations.map((destination, index) => (
            <motion.article className={`destination-item ${destination.shape}`} key={destination.name} {...reveal}>
              <img src={imageUrl(destination.photo.src, 900)} srcSet={imageSrcSet(destination.photo.src)} sizes="(max-width: 760px) 50vw, 40vw" alt={`${destination.name}, Cuba`} loading="lazy" decoding="async" />
              <div className="destination-overlay" />
              <div className="destination-copy">
                <span className="destination-number">0{index + 1} / CUBA</span>
                <h3>{destination.name}</h3>
                <p>{copy.destinations.descriptions[index]}</p>
                <button type="button" onClick={() => onPlan(destination.name)}>{copy.destinations.cta} {destination.name}<ArrowUpRight size={15} /></button>
              </div>
            </motion.article>
          ))}
        </div>
        <p className="destination-note"><Compass size={16} />{copy.destinations.note}</p>
      </div>
    </section>
  )
}

export function VehicleSection({ copy, onPlan, language }: Pick<SectionsProps, 'copy' | 'onPlan'> & { language: Language }) {
  const vehicleName = getVehicleName(language)
  const [activeVehicleImage, setActiveVehicleImage] = useState<'exterior' | 'interior'>('exterior')
  const exteriorImage = '/dongfeng-yufeng-v9-transtur-reference.jpg'
  const interiorImage = '/dongfeng-yufeng-v9-interior.jpg'
  const mainVehicleImage = activeVehicleImage === 'exterior' ? exteriorImage : interiorImage
  return (
    <section className="vehicle-section section-pad" id="vehicle">
      <div className="vehicle-layout page-width">
        <motion.div className="vehicle-gallery" {...reveal}>
          <img className="vehicle-gallery-main" src={mainVehicleImage} sizes="(max-width: 760px) 100vw, 50vw" alt={formatVehicleText(copy.vehicle.imageAlt, language)} loading="eager" decoding="async" />
          <div className="vehicle-gallery-thumbs" aria-label={copy.vehicle.imageNote}>
            <button className={`vehicle-thumb${activeVehicleImage === 'exterior' ? ' is-active' : ''}`} type="button" onClick={() => setActiveVehicleImage('exterior')} aria-label={language === 'es' ? 'Ver exterior' : 'View exterior'}>
              <img src={exteriorImage} alt="" loading="lazy" decoding="async" />
              <span>{language === 'es' ? 'Exterior' : 'Exterior'}</span>
            </button>
            <button className={`vehicle-thumb${activeVehicleImage === 'interior' ? ' is-active' : ''}`} type="button" onClick={() => setActiveVehicleImage('interior')} aria-label={language === 'es' ? 'Ver interior' : 'View interior'}>
              <img src={interiorImage} alt="" loading="lazy" decoding="async" />
              <span>{language === 'es' ? 'Interior' : 'Interior'}</span>
            </button>
          </div>
          <span className="vehicle-photo-label">{copy.vehicle.imageNote}</span>
        </motion.div>
        <motion.div className="vehicle-copy" {...reveal}>
          <span className="eyebrow eyebrow-light">{formatVehicleText(copy.vehicle.eyebrow, language)}</span>
          <h2 className="display-heading">{copy.vehicle.title}</h2>
          <p>{formatVehicleText(copy.vehicle.description, language)}</p>
          <div className="vehicle-nameplate"><span>F</span><div><strong>{vehicleName}</strong><small>{copy.vehicle.service}</small></div></div>
          <div className="vehicle-capacity"><Users size={18} /><span>{copy.vehicle.capacity.replace('{{capacity}}', String(siteConfig.vehicle.capacity))}</span></div>
          <button className="button button-gold" type="button" onClick={() => onPlan(undefined, 4)}>{copy.vehicle.request}<ArrowRight size={17} /></button>
          <div className="vehicle-watermark" aria-hidden="true">10</div>
        </motion.div>
      </div>
    </section>
  )
}

export function AboutSection({ copy }: Pick<SectionsProps, 'copy'>) {
  const icons = [<MessageCircle key="message" />, <CarFront key="car" />, <Map key="map" />, <Users key="users" />]
  return (
    <section className="about-section section-pad" id="about">
      <div className="page-width">
        <div className="about-top">
          <div><span className="eyebrow">{copy.about.eyebrow}</span><h2 className="display-heading">{copy.about.title}</h2></div>
          <div className="about-intro"><p>{copy.about.intro}</p><span><Map size={15} />{copy.about.area}</span></div>
        </div>
        <div className="values-list">
          {copy.about.values.map(([number, title, description], index) => (
            <motion.article className="value-row" key={number} {...reveal}>
              <span className="value-number">{number}</span>
              <span className="value-icon">{icons[index]}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <ArrowUpRight className="value-arrow" size={18} />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function StepsSection({ copy }: Pick<SectionsProps, 'copy'>) {
  return (
    <section className="steps-section section-pad">
      <div className="page-width">
        <div className="section-heading steps-heading"><div><span className="eyebrow">{copy.steps.eyebrow}</span><h2 className="display-heading">{copy.steps.title}</h2></div><span className="steps-compass"><Compass size={42} strokeWidth={1} /></span></div>
        <div className="steps-grid">
          {copy.steps.items.map(([number, title, description], index) => (
            <motion.article className="step-item" key={number} {...reveal}>
              <div className="step-number"><span>{number}</span><i className={index === 2 ? 'last-step' : ''} /></div>
              <h3>{title}</h3><p>{description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function GallerySection({ copy, onImageOpen }: Pick<SectionsProps, 'copy' | 'onImageOpen'>) {
  const gallery = [photos.havana, photos.varadero, photos.vinales, photos.trinidad, photos.santaMaria]
  return (
    <section className="gallery-section section-pad">
      <div className="page-width">
        <div className="gallery-heading"><span className="eyebrow">{copy.gallery.eyebrow}</span><h2 className="display-heading">{copy.gallery.title}</h2></div>
        <div className="gallery-grid">
          {gallery.map((photo, index) => {
            const alt = copy.gallery.imageAlts[index]
            const src = imageUrl(photo.src, 1800)
            return <motion.button className={`gallery-image gallery-image-${index + 1}`} type="button" key={photo.src} onClick={() => onImageOpen(src, alt)} aria-label={`${copy.gallery.open}: ${alt}`} {...reveal}><img src={imageUrl(photo.src, 900)} srcSet={imageSrcSet(photo.src)} sizes="(max-width: 760px) 50vw, 40vw" alt={alt} loading="lazy" decoding="async" /><span><ArrowUpRight size={19} /></span></motion.button>
          })}
        </div>
      </div>
    </section>
  )
}

export function FAQSection({ copy, language }: Pick<SectionsProps, 'copy'> & { language: Language }) {
  const [active, setActive] = useState<number | null>(0)
  return (
    <section className="faq-section section-pad">
      <div className="faq-layout page-width">
        <div className="faq-heading"><span className="eyebrow">{copy.faq.eyebrow}</span><h2 className="display-heading">{copy.faq.title}</h2></div>
        <div className="faq-list">
          {copy.faq.items.map(([question, rawAnswer], index) => {
            const answer = formatVehicleText(rawAnswer, language)
            return (
            <article className={`faq-item${active === index ? ' is-active' : ''}`} key={question}>
              <button type="button" aria-expanded={active === index} onClick={() => setActive(active === index ? null : index)}><span>{question}</span><i>{active === index ? '−' : '+'}</i></button>
              <AnimatePresence initial={false}>
                {active === index && <motion.div className="faq-answer" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28 }}><p>{answer}</p></motion.div>}
              </AnimatePresence>
            </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function getVehicleName(language: Language) {
  const { brand, model, type } = siteConfig.vehicle
  return language === 'es'
    ? `${type.es} ${brand} ${model}`
    : `${brand} ${model} ${type.en}`
}

function formatVehicleText(text: string, language: Language) {
  return text
    .replace(/\{\{vehicleName\}\}/g, getVehicleName(language))
    .replace('{{capacity}}', String(siteConfig.vehicle.capacity))
}

export function Lightbox({ image, onClose, closeLabel }: { image: { src: string; alt: string } | null; onClose: () => void; closeLabel: string }) {
  useEffect(() => {
    if (!image) return
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [image, onClose])
  return (
    <AnimatePresence>
      {image && <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label={image.alt} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
        <button className="lightbox-close" type="button" onClick={onClose} aria-label={closeLabel}><X size={22} /></button>
        <motion.img src={image.src} alt={image.alt} initial={{ scale: 0.97 }} animate={{ scale: 1 }} onClick={(event) => event.stopPropagation()} />
        <span className="lightbox-caption">{image.alt}</span>
      </motion.div>}
    </AnimatePresence>
  )
}

const reveal = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.65, ease: 'easeOut' as const },
}
