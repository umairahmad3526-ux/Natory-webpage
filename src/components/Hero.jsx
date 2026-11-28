import { ArrowRight } from 'lucide-react';
import heroBg from '../assets/images/hero-globe.jpg';
import { NOVATER_DATA } from '../data/novaterContent';
import { WhatsAppIcon } from './BrandGraphics';
import '../styles/Hero.css';

export default function Hero() {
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
            <span>{NOVATER_DATA.brand.eyebrow}</span>
            <span className="hero-eyebrow-line" aria-hidden="true" />
          </div>

          <h1 className="hero-heading">
            {NOVATER_DATA.hero.headingLine1}
            <br />
            <em>{NOVATER_DATA.hero.headingItalic}</em>{' '}
            {NOVATER_DATA.hero.headingRegularEnd}
          </h1>

          <p className="hero-subtitle">
            {NOVATER_DATA.hero.subtitleLine1}
            <br />
            {NOVATER_DATA.hero.subtitleLine2}
          </p>

          <div className="hero-actions">
            <a
              href="#services"
              className="hero-btn hero-btn-primary"
              onClick={scrollToServices}
            >
              <span>{NOVATER_DATA.hero.primaryCta}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
            <a
              href={NOVATER_DATA.footer.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-btn hero-btn-secondary"
            >
              <WhatsAppIcon size={16} />
              <span>{NOVATER_DATA.hero.secondaryCta}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Sweeping translucent plum ribbon matching reference */}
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
        <span className="hero-ribbon-text">
          {NOVATER_DATA.hero.diagonalQuote}
        </span>
      </div>
    </section>
  );
}
