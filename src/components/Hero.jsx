import { ArrowRight } from 'lucide-react';
import heroBg from '../assets/images/hero-globe.jpg';
import { useLanguage } from '../context/useLanguage';
import { WhatsAppIcon } from './BrandGraphics';
import '../styles/Hero.css';

export default function Hero() {
  const { t } = useLanguage();

  const scrollToServices = (event) => {
    event.preventDefault();
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="hero"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      <div className="hero-overlay" aria-hidden="true" />

      <div className="container hero-inner">
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span>{t.brand.eyebrow}</span>
            <span className="hero-eyebrow-line" aria-hidden="true" />
          </div>

          <h1 className="hero-heading">
            {t.hero.headingLine1}
            <br />
            <em>{t.hero.headingItalic}</em> {t.hero.headingRegularEnd}
          </h1>

          <p className="hero-subtitle">
            {t.hero.subtitleLine1}
            <br />
            {t.hero.subtitleLine2}
          </p>

          <div className="hero-actions">
            <a
              href="#services"
              className="hero-btn hero-btn-primary"
              onClick={scrollToServices}
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
            <a
              href={t.footer.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-btn hero-btn-secondary"
            >
              <WhatsAppIcon size={16} />
              <span>{t.hero.secondaryCta}</span>
            </a>
          </div>
        </div>

        {/* Dedicated clear visual frame on tablet/mobile so globe, books & vase are sharp and uncropped */}
        <div className="hero-mobile-visual" aria-hidden="true">
          <img src={heroBg} alt="" className="hero-mobile-img" />
          <div className="hero-mobile-ribbon">
            <span>{t.hero.diagonalQuote}</span>
          </div>
        </div>
      </div>

      {/* Sweeping translucent plum ribbon matching reference on desktop */}
      <div className="hero-ribbon-wrap" aria-hidden="true">
        <svg
          className="hero-ribbon-svg"
          viewBox="0 0 380 185"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="novaterRibbon" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#65496C" stopOpacity="0.58" />
              <stop offset="55%" stopColor="#4B2F52" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#3B2241" stopOpacity="0.96" />
            </linearGradient>
          </defs>
          <path
            d="M0 185C32 94 138 42 380 12V185H0Z"
            fill="url(#novaterRibbon)"
          />
          <path
            d="M0 185C36 100 144 49 380 20"
            stroke="rgba(255,255,255,0.42)"
            strokeWidth="1.5"
          />
        </svg>
        <span className="hero-ribbon-text">{t.hero.diagonalQuote}</span>
      </div>
    </section>
  );
}
