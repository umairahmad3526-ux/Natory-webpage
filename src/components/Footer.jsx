import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import '../styles/Footer.css';

export default function Footer() {
  const { t } = useLanguage();
  const whatsappUrl = `https://wa.me/905000000000?text=${encodeURIComponent(
    t.documentSubmission.whatsappMessage
  )}`;

  return (
    <footer id="contact" className="footer">
      <div className="container footer-main">
        <div>
          <h3 className="footer-heading">{t.footer.companyHeading}</h3>
          <p className="footer-description">{t.footer.companyDescription}</p>
        </div>

        <div>
          <h3 className="footer-heading">{t.footer.contactHeading}</h3>
          <ul className="footer-list">
            <li className="footer-list-item">
              <Phone size={16} className="footer-icon" aria-hidden="true" />
              <div>
                <span className="footer-contact-label">
                  {t.footer.phoneLabel}
                </span>
                <a href="tel:+905000000000" className="footer-link" dir="ltr">
                  {t.footer.phoneValue}
                </a>
              </div>
            </li>

            <li className="footer-list-item">
              <MessageCircle
                size={16}
                className="footer-icon"
                aria-hidden="true"
              />
              <div>
                <span className="footer-contact-label">
                  {t.footer.whatsappLabel}
                </span>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                  dir="ltr"
                >
                  {t.footer.whatsappValue}
                </a>
              </div>
            </li>

            <li className="footer-list-item">
              <Mail size={16} className="footer-icon" aria-hidden="true" />
              <div>
                <span className="footer-contact-label">
                  {t.footer.emailLabel}
                </span>
                <a
                  href={`mailto:${t.footer.emailValue}`}
                  className="footer-link"
                  dir="ltr"
                >
                  {t.footer.emailValue}
                </a>
              </div>
            </li>

            <li className="footer-list-item">
              <Clock size={16} className="footer-icon" aria-hidden="true" />
              <div>
                <span className="footer-contact-label">
                  {t.footer.workingHoursLabel}
                </span>
                <span>{t.footer.workingHoursValue}</span>
              </div>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="footer-heading">{t.footer.locationHeading}</h3>
          <div className="footer-list-item" style={{ marginBottom: '8px' }}>
            <MapPin size={16} className="footer-icon" aria-hidden="true" />
            <strong>{t.footer.city}</strong>
          </div>
          <p className="footer-address-note">{t.footer.addressPlaceholder}</p>

          <div className="footer-map-wrap">
            <iframe
              title={t.footer.mapTitle}
              className="footer-map-iframe"
              src="https://www.google.com/maps?q=Istanbul,Turkey&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">{t.footer.copyright}</div>
      </div>
    </footer>
  );
}
