import { useEffect } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import { WhatsAppIcon } from './BrandGraphics';
import '../styles/Modal.css';

export default function InfoModal({
  activeTab,
  selectedServiceId,
  onSelectTab,
  onClose,
}) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!activeTab) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeTab, onClose]);

  if (!activeTab) return null;

  const selectedService = selectedServiceId
    ? t.services.items.find((item) => item.id === selectedServiceId)
    : null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog">
        <div className="modal-header">
          <div className="modal-tabs">
            <button
              type="button"
              className={`modal-tab ${activeTab === 'quote' ? 'is-active' : ''}`}
              onClick={() => onSelectTab('quote')}
            >
              {t.nav.quoteCta}
            </button>
            <button
              type="button"
              className={`modal-tab ${activeTab === 'faq' ? 'is-active' : ''}`}
              onClick={() => onSelectTab('faq')}
            >
              {t.nav.faq}
            </button>
            <button
              type="button"
              className={`modal-tab ${activeTab === 'about' ? 'is-active' : ''}`}
              onClick={() => onSelectTab('about')}
            >
              {t.nav.about}
            </button>
          </div>

          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label={t.nav.closeLabel}
          >
            <X size={17} aria-hidden="true" />
          </button>
        </div>

        {activeTab === 'service' && selectedService && (
          <div>
            <h2 className="modal-title">{selectedService.plainTitle}</h2>
            <p className="modal-subtitle">{selectedService.description}</p>
            <div className="modal-wa-wrap">
              <a
                href={t.footer.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="modal-wa-btn"
              >
                <WhatsAppIcon size={17} />
                <span>{t.modal.getQuoteWhatsAppCta}</span>
              </a>
            </div>
          </div>
        )}

        {activeTab === 'quote' && (
          <div>
            <h2 className="modal-title">{t.modal.quoteTitle}</h2>
            <p className="modal-subtitle">{t.modal.quoteSubtitle}</p>

            <ol className="modal-steps">
              {t.modal.steps.map((step) => (
                <li key={step.num} className="modal-step">
                  <span className="modal-step-num" aria-hidden="true">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="modal-step-title">{step.title}</h3>
                    <p className="modal-step-desc">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="modal-wa-wrap">
              <a
                href={t.footer.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="modal-wa-btn"
              >
                <WhatsAppIcon size={17} />
                <span>{t.modal.sendWhatsAppCta}</span>
              </a>
            </div>
          </div>
        )}

        {activeTab === 'faq' && (
          <div>
            <h2 className="modal-title">{t.modal.faqTitle}</h2>
            <div className="faq-list">
              {t.modal.faqs.map((item, idx) => (
                <div key={idx} className="faq-item">
                  <h3 className="faq-q">{item.q}</h3>
                  <p className="faq-a">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'about' && (
          <div>
            <h2 className="modal-title">{t.modal.aboutDetailsTitle}</h2>
            <p className="modal-subtitle">{t.about.body}</p>
            <ul className="about-highlights-list">
              {t.modal.aboutHighlights.map((highlight, idx) => (
                <li key={idx} className="about-highlight-row">
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
