import { ArrowRight, Clock, MapPin } from 'lucide-react';
import { NOVATER_DATA } from '../data/novaterContent';
import { InstagramIcon, LinkedInIcon, WhatsAppIcon } from './BrandGraphics';

export default function TopBar({ onOpenModal }) {
  return (
    <div className="top-bar">
      <div className="container top-bar-inner">
        <div className="top-bar-left">
          <span className="top-bar-item">
            <MapPin size={12} className="top-bar-icon" aria-hidden="true" />
            <span>{NOVATER_DATA.topBar.location}</span>
          </span>
          <span className="top-bar-divider" aria-hidden="true" />
          <span className="top-bar-item top-bar-hours">
            <Clock size={12} className="top-bar-icon" aria-hidden="true" />
            <span>{NOVATER_DATA.topBar.workingHours}</span>
          </span>
        </div>

        <div className="top-bar-right">
          <div className="top-bar-socials" aria-label="Sosyal medya">
            <a
              href="#contact"
              className="top-bar-social-circle"
              aria-label="Instagram"
              onClick={(e) => {
                e.preventDefault();
                onOpenModal('quote');
              }}
            >
              <InstagramIcon size={11} />
            </a>
            <a
              href="#contact"
              className="top-bar-social-circle"
              aria-label="LinkedIn"
              onClick={(e) => {
                e.preventDefault();
                onOpenModal('quote');
              }}
            >
              <LinkedInIcon size={11} />
            </a>
            <a
              href={NOVATER_DATA.footer.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="top-bar-social-circle"
              aria-label="WhatsApp"
            >
              <WhatsAppIcon size={11} />
            </a>
          </div>

          <button
            type="button"
            className="top-bar-quote-btn"
            onClick={() => onOpenModal('quote')}
          >
            <span>{NOVATER_DATA.topBar.quoteCta}</span>
            <ArrowRight size={12} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
