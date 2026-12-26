import { useEffect, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { heroSlides } from '../../data/heroSlides'
import { imageSrcSet, imageUrl } from '../../lib/images'
import type { Dictionary } from '../../i18n/types'

type HeroProps = {
  copy: Dictionary
  onPlan: () => void
}

const autoplayDelay = 7000

export default function Hero({ copy, onPlan }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const [isDocumentVisible, setIsDocumentVisible] = useState(!document.hidden)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const slide = heroSlides[activeIndex]
  const slideCopy = copy.hero.slides[activeIndex]

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches)
    mediaQuery.addEventListener('change', updatePreference)
    return () => mediaQuery.removeEventListener('change', updatePreference)
  }, [])

  useEffect(() => {
    const updateVisibility = () => setIsDocumentVisible(!document.hidden)
    document.addEventListener('visibilitychange', updateVisibility)
    return () => document.removeEventListener('visibilitychange', updateVisibility)
  }, [])

  useEffect(() => {
    if (isPaused || isFocused || !isDocumentVisible || prefersReducedMotion) return
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % heroSlides.length)
    }, autoplayDelay)
    return () => window.clearInterval(timer)
  }, [isDocumentVisible, isFocused, isPaused, prefersReducedMotion])

  const showPrevious = () => setActiveIndex((index) => (index - 1 + heroSlides.length) % heroSlides.length)
  const showNext = () => setActiveIndex((index) => (index + 1) % heroSlides.length)

  return (
    <section
      className="hero-section"
      id="home"
      role="region"
      aria-roledescription={copy.hero.carouselRole}
      aria-label={copy.hero.carouselLabel}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(event) => {
        if (event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget)) return
        setIsFocused(false)
      }}
    >
      <div className="hero-media" aria-hidden="true">
        <AnimatePresence initial={false}>
          <motion.img
            className="hero-image"
            key={slide.id}
            src={imageUrl(slide.photo.src, 2000)}
            srcSet={imageSrcSet(slide.photo.src)}
            sizes="100vw"
            alt=""
            loading={activeIndex === 0 ? 'eager' : 'lazy'}
            decoding="async"
            initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.035 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.85, ease: 'easeInOut' }}
          />
        </AnimatePresence>
        <div className="hero-shade" />
      </div>
      <div className="hero-content page-width">
        <motion.div className="hero-copy" key={slide.id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: prefersReducedMotion ? 0 : 0.55 }}>
          <span className="hero-eyebrow"><span />{copy.hero.eyebrow}</span>
          <h1>{copy.hero.title}</h1>
          <p className="hero-slide-location">{slideCopy.location}</p>
          <p className="hero-slide-description">{slideCopy.description}</p>
          <div className="hero-actions">
            <button className="button button-gold" type="button" onClick={onPlan}>{copy.hero.book}<ArrowUpRight size={17} /></button>
            <a className="hero-text-link" href="#destinations">{copy.hero.explore}<ArrowRight size={16} /></a>
          </div>
        </motion.div>
      </div>
      <a className="scroll-cue" href="#services"><span>{copy.hero.scroll}</span><ArrowDown size={16} /></a>
      <div className="hero-carousel-controls" role="group" aria-label={copy.hero.carouselControls}>
        <span className="hero-carousel-count" aria-hidden="true">{String(activeIndex + 1).padStart(2, '0')} <i>/</i> {String(heroSlides.length).padStart(2, '0')}</span>
        <div className="hero-carousel-progress" aria-hidden="true">
          {heroSlides.map((item, index) => (
            <span className={`hero-progress-segment${activeIndex === index ? ' is-active' : ''}`} key={item.id}>
              {activeIndex === index && !isPaused && !isFocused && !prefersReducedMotion && <span key={activeIndex} style={{ animationDuration: `${autoplayDelay}ms` }} />}
            </span>
          ))}
        </div>
        <button type="button" className="hero-carousel-button" onClick={showPrevious} aria-label={copy.hero.previousSlide}>
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          className="hero-carousel-button"
          onClick={() => {
            if (isPaused) {
              setIsPaused(false)
              setIsFocused(false)
            } else {
              setIsPaused(true)
            }
          }}
          aria-label={isPaused ? copy.hero.playSlides : copy.hero.pauseSlides}
        >
          {isPaused ? <Play size={15} /> : <Pause size={15} />}
        </button>
        <button type="button" className="hero-carousel-button" onClick={showNext} aria-label={copy.hero.nextSlide}>
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  )
}
