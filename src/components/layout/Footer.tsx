import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react'
import { siteConfig } from '../../config/site'
import { photos } from '../../data/photos'
import type { Dictionary } from '../../i18n/types'

export default function Footer({ copy }: { copy: Dictionary }) {
  return (
    <footer className="site-footer" id="contact">
      <div className="page-width">
        <div className="footer-top">
          <div className="footer-brand">
            <a className="wordmark footer-wordmark" href="#home"><span className="wordmark-mark">F</span><span>{siteConfig.name}<span className="wordmark-period">.</span></span></a>
            <p>{copy.footer.description}</p>
          </div>
          <div className="footer-column"><span>{copy.footer.explore}</span><a href="#services">{copy.nav.services}</a><a href="#destinations">{copy.nav.destinations}</a><a href="#vehicle">{copy.nav.vehicle}</a></div>
          <div className="footer-column"><span>{copy.footer.contact}</span><p>{copy.footer.coverage}</p><p>{copy.footer.request}</p></div>
          <div className="footer-contact">
            <a className="footer-contact-link" href={siteConfig.contact.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={17} />{copy.common.whatsapp}<ArrowUpRight size={14} /></a>
            <a className="footer-contact-link" href={`tel:${siteConfig.contact.whatsapp}`}><Phone size={17} />{siteConfig.contact.whatsapp}<ArrowUpRight size={14} /></a>
          </div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} {siteConfig.name}. {copy.footer.rights}</span><span className="footer-location"><i />{siteConfig.country.toUpperCase()}</span></div>
        <div className="photo-attributions"><span>{copy.footer.photoCredits}:</span>{Object.values(photos).map((photo) => <span key={photo.source}><a href={photo.source} target="_blank" rel="noreferrer">{photo.artist}</a>{photo.licenseUrl ? <> · <a href={photo.licenseUrl} target="_blank" rel="noreferrer">{photo.license}</a></> : <> · {photo.license}</>}</span>)}</div>
      </div>
    </footer>
  )
}
