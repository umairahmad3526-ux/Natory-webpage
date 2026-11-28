import {
  ArrowRight,
  Handshake,
  Mail,
  ShieldCheck,
  Sparkles,
  Star,
  Zap,
} from 'lucide-react';
import officeImg from '../assets/images/office-reception.jpg';
import { useLanguage } from '../context/useLanguage';
import {
  BosphorusSilhouette,
  GalataSilhouette,
  NovaterLogo,
} from './BrandGraphics';
import '../styles/WhyChooseUs.css';

const PILLAR_ICONS = {
  trusted: ShieldCheck,
  fast: Zap,
  support: Handshake,
  standards: Star,
};

export default function WhyChooseUs({ onOpenModal }) {
  const { t } = useLanguage();

  return (
    <section id="corporate" className="why-section">
      <div className="container">
        <div className="bento-three-col">
          {/* Column 1: Office Reception Photo with White N Logo & NOVATER */}
          <div className="about-photo-card">
            <img
              src={officeImg}
              alt={t.brand.name}
              className="about-photo-img"
            />
            <div className="about-photo-brand" aria-hidden="true">
              <NovaterLogo light className="about-photo-logo" />
              <span className="about-photo-name">{t.brand.name}</span>
            </div>
          </div>

          {/* Column 2: HAKKIMIZDA */}
          <div className="about-copy-col">
            <div className="about-eyebrow">
              <span>{t.about.eyebrow}</span>
              <span className="about-eyebrow-line" aria-hidden="true" />
            </div>
            <h2 className="about-heading">{t.about.heading}</h2>
            <p className="about-description">{t.about.body}</p>
            <button
              type="button"
              className="about-cta-btn"
              onClick={() => onOpenModal('about')}
            >
              <span>{t.about.cta}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>

          {/* Column 3: Neden NOVATER? */}
          <aside className="why-card" aria-label={t.whyNovater.heading}>
            <span className="why-card-arc" aria-hidden="true" />
            <Sparkles size={15} className="why-card-sparkle" aria-hidden="true" />
            <h3 className="why-card-heading">{t.whyNovater.heading}</h3>
            <div className="why-pillars">
              {t.whyNovater.features.map((feat) => {
                const Icon = PILLAR_ICONS[feat.id] || ShieldCheck;
                return (
                  <div key={feat.id} className="why-pillar-item">
                    <Icon
                      size={22}
                      strokeWidth={1.65}
                      className="why-pillar-icon"
                      aria-hidden="true"
                    />
                    <span className="why-pillar-label">{feat.label}</span>
                  </div>
                );
              })}
            </div>
          </aside>
        </div>

        {/* F. Full-Width CTA Banner */}
        <div className="cta-banner-wrap">
          <div className="cta-banner">
            <BosphorusSilhouette className="cta-banner-left-art" />
            <div className="cta-banner-content">
              <div className="cta-banner-mail-icon" aria-hidden="true">
                <Mail size={19} strokeWidth={1.7} />
              </div>
              <div>
                <h3 className="cta-banner-heading">{t.ctaBanner.heading}</h3>
                <p className="cta-banner-subtitle">{t.ctaBanner.subtitle}</p>
              </div>
            </div>

            <button
              type="button"
              className="cta-banner-btn"
              onClick={() => onOpenModal('quote')}
            >
              <span>{t.ctaBanner.button}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
            <GalataSilhouette className="cta-banner-right-art" />
          </div>
        </div>
      </div>
    </section>
  );
}
