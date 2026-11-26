import { CheckCircle2, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import '../styles/WhyChooseUs.css';

export default function WhyChooseUs() {
  const { t } = useLanguage();

  return (
    <section id="corporate" className="why-section">
      <div className="container">
        <div className="why-grid">
          <div className="why-content">
            <h2 className="why-heading">{t.whyChooseUs.heading}</h2>
            {t.whyChooseUs.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="why-paragraph">
                {paragraph}
              </p>
            ))}

            <ul className="why-highlights">
              {t.whyChooseUs.highlights.map((item, idx) => (
                <li key={idx} className="why-highlight-item">
                  <CheckCircle2
                    size={18}
                    className="why-highlight-icon"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="why-stat-card" aria-label={t.whyChooseUs.statLabel}>
            <Star
              size={30}
              fill="currentColor"
              className="why-stat-star"
              aria-hidden="true"
            />
            <div className="why-stat-value">{t.whyChooseUs.statValue}</div>
            <div className="why-stat-label">{t.whyChooseUs.statLabel}</div>
            <div className="why-stat-subtext">{t.whyChooseUs.statSubtext}</div>
          </aside>
        </div>
      </div>
    </section>
  );
}
