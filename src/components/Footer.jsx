import { Mail, MapPin, Phone } from 'lucide-react';
import { NOVATER_DATA } from '../data/novaterContent';
import {
  InstagramIcon,
  LinkedInIcon,
  NovaterLogo,
  WhatsAppIcon,
} from './BrandGraphics';
import '../styles/Footer.css';

export default function Footer({ onOpenModal }) {
  const scrollTo = (event, id) => {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-bar">
          {/* 1. Left: White N Sparkle Logo + NOVATER */}
          <a
            href="#home"
            className="footer-brand"
            onClick={(e) => scrollTo(e, 'home')}
          >
            <NovaterLogo light className="footer-brand-logo" />
            <span className="footer-brand-text">
              <span className="footer-brand-name">{NOVATER_DATA.brand.name}</span>
              <span className="footer-brand-sub">
                {NOVATER_DATA.brand.tagline}
              </span>
            </span>
          </a>

          {/* 2. Navigation Links separated by | */}
          <nav className="footer-nav" aria-label="Alt menü">
            <a
              href="#home"
              className="footer-nav-link"
              onClick={(e) => scrollTo(e, 'home')}
            >
              {NOVATER_DATA.nav.home}
            </a>
            <span className="footer-nav-sep">|</span>
            <a
              href="#services"
              className="footer-nav-link"
              onClick={(e) => scrollTo(e, 'services')}
            >
              {NOVATER_DATA.nav.services}
            </a>
            <span className="footer-nav-sep">|</span>
            <a
              href="#corporate"
              className="footer-nav-link"
              onClick={(e) => scrollTo(e, 'corporate')}
            >
              {NOVATER_DATA.nav.about}
            </a>
            <span className="footer-nav-sep">|</span>
            <button
              type="button"
              className="footer-nav-link"
              onClick={() => onOpenModal('quote')}
            >
              {NOVATER_DATA.nav.contact}
            </button>
          </nav>

          {/* 3. Contact Items with Icons */}
          <div className="footer-inline-contacts">
            <a
              href={NOVATER_DATA.footer.phoneHref}
              className="footer-inline-item"
            >
              <Phone size={12} aria-hidden="true" />
              <span>{NOVATER_DATA.footer.phone}</span>
            </a>
            <a
              href={`mailto:${NOVATER_DATA.footer.email}`}
              className="footer-inline-item"
            >
              <Mail size={12} aria-hidden="true" />
              <span>{NOVATER_DATA.footer.email}</span>
            </a>
            <span className="footer-inline-item">
              <MapPin size={12} aria-hidden="true" />
              <span>{NOVATER_DATA.footer.location}</span>
            </span>
          </div>

          {/* 4. Social Icons + | + Script Tagline */}
          <div className="footer-right-group">
            <div className="footer-socials">
              <a
                href="#contact"
                className="footer-social-link"
                aria-label="Instagram"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenModal('quote');
                }}
              >
                <InstagramIcon size={13} />
              </a>
              <a
                href="#contact"
                className="footer-social-link"
                aria-label="LinkedIn"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenModal('quote');
                }}
              >
                <LinkedInIcon size={13} />
              </a>
              <a
                href={NOVATER_DATA.footer.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon size={13} />
              </a>
            </div>
            <span className="footer-nav-sep">|</span>
            <span className="footer-motto">{NOVATER_DATA.footer.motto}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
