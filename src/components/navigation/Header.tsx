import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { siteConfig, type Language } from '../../config/site'
import type { Dictionary } from '../../i18n/types'
import { trackEvent } from '../../lib/analytics'

type HeaderProps = {
  language: Language
  copy: Dictionary
}

export default function Header({ language, copy }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const links = [
    ['#services', copy.nav.services],
    ['#destinations', copy.nav.destinations],
    ['#vehicle', copy.nav.vehicle],
    ['#about', copy.nav.about],
  ]

  return (
    <header className="site-header">
      <a className="wordmark" href="#home" onClick={closeMenu} aria-label={`FariTurs, ${copy.nav.home}`}>
        <span className="wordmark-mark">F</span>
        <span>{siteConfig.name}<span className="wordmark-period">.</span></span>
      </a>
      <nav className={`primary-nav ${menuOpen ? 'is-open' : ''}`} aria-label={language === 'es' ? 'Navegación principal' : 'Main navigation'}>
        {links.map(([href, label]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
        <div className="mobile-nav-actions">
          <LanguageToggle language={language} />
          <a className="header-cta" href="#booking" onClick={closeMenu}>{copy.nav.book}<ArrowUpRight size={15} /></a>
        </div>
      </nav>
      <div className="header-actions">
        <LanguageToggle language={language} />
        <a className="header-cta desktop-cta" href="#booking">{copy.nav.book}<ArrowUpRight size={15} /></a>
      </div>
      <button className="menu-toggle" type="button" aria-label={menuOpen ? copy.common.close : copy.common.menu} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
    </header>
  )
}

function LanguageToggle({ language }: { language: Language }) {
  return (
    <nav className="language-toggle" aria-label={language === 'es' ? 'Seleccionar idioma' : 'Select language'}>
      <a href="/" aria-current={language === 'es' ? 'page' : undefined} onClick={() => trackEvent('language_change', { language: 'es' })}>ES</a>
      <span aria-hidden="true">/</span>
      <a href="/en/" aria-current={language === 'en' ? 'page' : undefined} onClick={() => trackEvent('language_change', { language: 'en' })}>EN</a>
    </nav>
  )
}
