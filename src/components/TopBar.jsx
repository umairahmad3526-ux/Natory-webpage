import { Clock, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import LanguageSelector from './LanguageSelector';

export default function TopBar() {
  const { t } = useLanguage();

  return (
    <div className="top-bar">
      <div className="container top-bar-inner">
        <div className="top-bar-left">
          <span className="top-bar-item top-bar-hours">
            <Clock size={14} className="top-bar-icon" aria-hidden="true" />
            <span>
              {t.topBar.workingHoursLabel}: {t.topBar.workingHoursValue}
            </span>
          </span>
          <span className="top-bar-item top-bar-location">
            <MapPin size={14} className="top-bar-icon" aria-hidden="true" />
            <span>{t.topBar.location}</span>
          </span>
        </div>

        <div className="top-bar-right">
          <a
            href="tel:+905000000000"
            className="top-bar-item top-bar-phone"
            dir="ltr"
          >
            <Phone size={14} className="top-bar-icon" aria-hidden="true" />
            <span>{t.topBar.phone}</span>
          </a>
          <span className="top-bar-divider" aria-hidden="true" />
          <LanguageSelector />
        </div>
      </div>
    </div>
  );
}
