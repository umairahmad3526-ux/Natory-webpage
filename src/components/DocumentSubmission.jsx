import { useLanguage } from '../context/LanguageContext';
import '../styles/DocumentSubmission.css';

const WHATSAPP_BASE_URL = 'https://wa.me/905000000000';

function WhatsAppIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9.5 9.2c.2-.4.4-.4.6-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .6l-.4.5c-.1.1-.2.3-.1.5.3.6.9 1.2 1.5 1.5.2.1.4 0 .5-.1l.5-.4c.2-.1.4-.1.6 0l1.6.7c.3.1.4.3.4.5v.5c0 .2 0 .4-.4.6-.5.3-1.4.5-2.6.1-1.3-.4-2.8-1.5-3.8-2.9-.9-1.2-1.3-2.3-1.1-3.1.1-.4.4-.9.6-1.2z" />
    </svg>
  );
}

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
              <WhatsAppIcon />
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
