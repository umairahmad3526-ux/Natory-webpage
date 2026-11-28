import { useLanguage } from '../context/LanguageContext';
import { WhatsAppIcon } from './BrandGraphics';
import '../styles/DocumentSubmission.css';

const WHATSAPP_BASE_URL = 'https://wa.me/905000000000';

export default function DocumentSubmission() {
  const { t } = useLanguage();
  const whatsappUrl = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
    t.documentSubmission.whatsappMessage
  )}`;

  return (
    <section id="document-submission" className="submission-section">
      <div className="container">
        <div className="submission-card">
          <h2 className="submission-heading">
            {t.documentSubmission.heading}
          </h2>
          <p className="submission-intro">{t.documentSubmission.intro}</p>

          <ol className="submission-steps">
            {t.documentSubmission.steps.map((step) => (
              <li key={step.number} className="submission-step">
                <span className="submission-step-badge" aria-hidden="true">
                  {step.number}
                </span>
                <div>
                  <h3 className="submission-step-title">{step.title}</h3>
                  <p className="submission-step-desc">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="submission-cta-wrap">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn"
            >
              <WhatsAppIcon size={22} />
              <span className="whatsapp-btn-text">
                <span className="whatsapp-btn-title">
                  {t.documentSubmission.whatsappCta}
                </span>
                <span className="whatsapp-btn-sub">
                  {t.documentSubmission.whatsappSublabel}
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
