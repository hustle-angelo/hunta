import { BRAND, CONTACT } from '../data'
import {
  ArrowUp,
  ArrowUpRight,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Sun,
} from './Icons'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer id="visit" className="footer banig banig--dark">
      <div className="container">
        <div className="footer__statement">
          <p className="eyebrow eyebrow--light">Visit Hunta</p>
          <div className="footer__statement-row">
            <h2>
              All dishes are cooked
              <br />
              <em>after ordering.</em>
            </h2>
            <p>
              Come hungry, stay a while. We are a neighbourhood table for
              heritage recipes, strong coffee, and the kind of meals that turn
              into stories.
            </p>
          </div>
        </div>

        <div className="footer__grid">
          <div className="footer__brand">
            <a className="brand" href="#top" aria-label={`${BRAND.name} — back to top`}>
              <span className="brand__mark" aria-hidden="true">
                <Sun size={24} />
              </span>
              <span className="brand__words">
                <strong>{BRAND.name}</strong>
                <small>Lutong Pamana</small>
              </span>
            </a>

            <p className="footer__tagline">{BRAND.tagline}</p>

            <div className="footer__socials">
              <a
                href={CONTACT.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hunta on Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href={CONTACT.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hunta on Facebook"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div className="footer__col">
            <h3>Hours</h3>
            <dl className="footer__hours">
              {CONTACT.hours.map((entry) => (
                <div key={entry.days}>
                  <dt>{entry.days}</dt>
                  <dd>{entry.time}</dd>
                </div>
              ))}
            </dl>
            <p className="footer__col-note">
              Party trays need 1–2 days notice. Kitchen last call is 30 minutes
              before closing.
            </p>
          </div>

          <div className="footer__col">
            <h3>Contact</h3>
            <address className="footer__contact">
              <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>
                <Phone size={17} />
                {CONTACT.phoneDisplay}
              </a>
              <a href={`mailto:${CONTACT.email}`}>
                <Mail size={17} />
                {CONTACT.email}
              </a>
              <span>
                <MapPin size={17} />
                {CONTACT.address}
              </span>
            </address>
          </div>

          <div className="footer__col footer__col--map">
            <h3>Find us</h3>
            <a
              className="footer__map"
              href={CONTACT.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Hunta location in Google Maps"
            >
              <span className="footer__map-art" aria-hidden="true">
                <svg viewBox="0 0 300 150" preserveAspectRatio="none">
                  <rect width="300" height="150" fill="#2f4a1f" />
                  <g stroke="rgba(255,241,222,.14)" strokeWidth="1.2" fill="none">
                    <path d="M-20 34 120 78 320 44M-20 112 110 84 320 118" />
                    <path d="M50 -10 82 160M152 -10 138 160M238 -10 260 160" />
                  </g>
                  <g stroke="rgba(255,241,222,.28)" strokeWidth="2" fill="none">
                    <path d="M-20 74 320 74" />
                    <path d="M110 -10 110 160" />
                  </g>
                  <g fill="rgba(255,241,222,.06)">
                    <rect x="18" y="14" width="54" height="34" rx="4" />
                    <rect x="156" y="18" width="48" height="30" rx="4" />
                    <rect x="230" y="96" width="54" height="34" rx="4" />
                    <rect x="34" y="96" width="42" height="30" rx="4" />
                  </g>
                  <circle cx="152" cy="74" r="14" fill="#FF9100" opacity=".2" />
                  <circle cx="152" cy="74" r="5" fill="#FF9100" />
                  <path
                    d="M152 92c8-10 13-17 13-24a13 13 0 1 0-26 0c0 7 5 14 13 24Z"
                    fill="#FF9100"
                    stroke="#2B1B10"
                    strokeWidth="1.2"
                  />
                  <circle cx="152" cy="67" r="4" fill="#2B1B10" />
                </svg>
              </span>
              <span className="footer__map-caption">
                <span>
                  <strong>12 Maginhawa Street</strong>
                  <small>Sikatuna Village, Quezon City</small>
                </span>
                <span className="footer__map-cta">
                  Open map
                  <ArrowUpRight size={15} />
                </span>
              </span>
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {year} {BRAND.name}. All rights reserved.
          </span>
          <span className="footer__bottom-note">
            Lutong pamana · cooked to order · Sample Only
          </span>
          <a href="#top">
            Back to top
            <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  )
}
